"""
NOISY_ECHIDNA Research Institute - Challenge Portal
Division 5 Graduate Security Specialist Screening

Inspired by Division 5's Round 1 screening challenge.
This version adds a reconnaissance layer: candidates must discover
the secret exposed in client-side code.

Vulnerability: CWE-312 - Cleartext Storage of Sensitive Information (OWASP A02:2021)
"""

from flask import Flask, request, jsonify, render_template
from datetime import datetime, timedelta
import hashlib
import secrets
import time

app = Flask(__name__)

# Server configuration
SECRET = "division5-super-secret-key-that-is-very-secret"  # Hidden in challenge.js
EXPIRY_SECONDS = 60  # 60 second window for time pressure
ISSUED_SEEDS = {}  # {seed: expiry_datetime}

def now_utc():
    """Get current UTC time"""
    return datetime.utcnow()

def cleanup_expired_seeds():
    """Remove expired seeds from storage"""
    current = now_utc()
    expired = [seed for seed, expiry in ISSUED_SEEDS.items() if current > expiry]
    for seed in expired:
        del ISSUED_SEEDS[seed]

@app.route('/')
def index():
    """Serve the landing page"""
    return render_template('index.html')

@app.route('/api/seed', methods=['GET'])
def get_seed():
    """
    Issue a time-limited seed for the challenge.
    
    Returns:
        JSON with seed and expiration time
    """
    cleanup_expired_seeds()
    
    # Generate random seed (16 hex characters)
    seed = secrets.token_hex(8)
    expiry = now_utc() + timedelta(seconds=EXPIRY_SECONDS)
    
    # Store seed with expiry
    ISSUED_SEEDS[seed] = expiry
    
    return jsonify({
        "seed": seed,
        "expiresAt": expiry.isoformat() + "Z",
        "hint": "Good researchers always check their resources carefully."
    })

@app.route('/api/invite', methods=['POST'])
def invite():
    """
    Verify the candidate's invite code.
    
    Expected JSON body:
        {
            "seed": "<seed from /api/seed>",
            "code": "<32-char MD5 hex>"
        }
    
    Returns:
        Success: 200 with flag
        Failure: 400/403 with error message
    """
    cleanup_expired_seeds()
    
    try:
        body = request.get_json(force=True)
    except:
        return jsonify({
            "result": "fail",
            "message": "Invalid JSON"
        }), 400
    
    seed = str(body.get("seed", ""))
    code = str(body.get("code", "")).lower()
    
    # Verify seed exists
    if seed not in ISSUED_SEEDS:
        return jsonify({
            "result": "fail",
            "message": "Invalid or unknown seed"
        }), 400
    
    # Check expiry
    expiry = ISSUED_SEEDS[seed]
    if now_utc() > expiry:
        return jsonify({
            "result": "fail",
            "message": "Seed expired - request a new one"
        }), 403
    
    # Compute expected hash
    # Algorithm: MD5(reverse(seed) + SECRET)
    reversed_seed = seed[::-1]
    expected = hashlib.md5((reversed_seed + SECRET).encode('utf-8')).hexdigest()
    
    # Verify code
    if code == expected:
        # Remove seed to prevent reuse
        del ISSUED_SEEDS[seed]
        
        return jsonify({
            "result": "ok",
            "message": "Welcome to the NOISY_ECHIDNA team!",
            "flag": "FLAG{good_researchers_check_all_their_sources_thoroughly}"
        }), 200
    else:
        return jsonify({
            "result": "fail",
            "message": "Invalid invite code"
        }), 403

@app.route('/api/status', methods=['GET'])
def status():
    """Health check endpoint"""
    cleanup_expired_seeds()
    return jsonify({
        "status": "ok",
        "active_seeds": len(ISSUED_SEEDS),
        "expiry_window": f"{EXPIRY_SECONDS} seconds"
    })

if __name__ == '__main__':
    print("[+] NOISY_ECHIDNA Challenge Portal Starting...")
    print(f"[+] Seed expiry window: {EXPIRY_SECONDS} seconds")
    print(f"[+] Server running on http://0.0.0.0:5000")
    print("[!] Navigate to http://localhost:5000 to begin")
    app.run(host='0.0.0.0', port=5000, debug=False)
