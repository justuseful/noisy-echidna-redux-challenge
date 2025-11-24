# NOISY_ECHIDNA Division 5 Redux Challenge

## Challenge Description

The NOISY_ECHIDNA Research Institute is recruiting for their Graduate Offensive Security Specialist program. To assess candidates' technical skills, they've deployed an API-based verification system.

Your task: Complete the technical screening challenge to receive your conditional offer.

**Category:** Web / API  
**Difficulty:** Easy-Medium  
**Points:** 100

---

## Inspiration

This challenge is inspired by and builds upon **Division 5's Round 1 screening challenge**. While the original challenge provided candidates with the authentication secret to test execution speed, this version adds a reconnaissance layer: candidates must discover the exposed secrets through their own investigation.

### Evolution from Round 1

- **Original:** Compute MD5(reverse(seed) + known_secret) before time expires
- **Redux:** FIND the exposed secret, THEN compute hash before time expires

---

## Challenge Objective

Find the flag hidden in the authentication system. The flag format is: `FLAG{...}`

---

## Accessing the Challenge

**API Endpoint:** `http://localhost:5000`

**Landing Page:** Open your browser to see the application portal

---

## Quick Start

### Option 1: Using cURL

```bash
# 1. Request a seed
curl http://localhost:5000/api/seed

# 2. Find the secret (hint: check the page resources)
# 3. Compute: MD5(reverse(seed) + secret)
# 4. Submit before expiry

curl -X POST http://localhost:5000/api/invite \
  -H "Content-Type: application/json" \
  -d '{"seed":"YOUR_SEED","code":"YOUR_MD5_HASH"}'
```

### Option 2: Automated Solver

```bash
python solve.py
```

---

## Hints

1. 🔍 Good researchers always check their sources thoroughly
2. 📁 Modern web applications often expose more than they intend
3. ⏱️ You have 60 seconds per seed - work quickly!
4. 🎯 The secret is hiding in plain sight

---

## Learning Objectives

This challenge demonstrates:
- **Information Disclosure (OWASP A02:2021)** - Sensitive data exposed client-side
- **Time-based constraints** - Working under pressure (race condition)
- **Reconnaissance skills** - Finding hidden resources
- **Brute force techniques** - Testing multiple candidates efficiently

---

## Why This Vulnerability Matters

**Real-world impact:**
- API keys exposed in JavaScript bundles
- Secrets hardcoded in client-side code
- Configuration files served publicly
- Credentials in HTML comments

This is one of the most common findings in penetration tests and bug bounty programs.

---

## Flag

The flag will be returned upon successful completion of the challenge.

Format: `FLAG{...}`

---

## Acknowledgments

This challenge pays homage to **Division 5's Round 1 screening puzzle**, which tested candidates on their ability to quickly compute time-limited hashes. This enhanced version adds layers of reconnaissance and information disclosure to create a more comprehensive security challenge.

Special thanks to Division 5 for creating engaging technical challenges for the security community.

---

*NOISY_ECHIDNA Research Institute*  
*A Division 5 Initiative*
