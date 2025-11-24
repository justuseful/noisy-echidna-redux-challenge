# Build Instructions - NOISY_ECHIDNA Division 5 Redux

## Prerequisites

**Option 1: Docker (Recommended)**
- Docker (version 20.10 or higher)
- Docker Compose (version 2.0 or higher)

**Option 2: Local Python**
- Python 3.9+ 
- pip

---

## Option 1: Docker Deployment (Recommended)

### Step 1: Build the Container
```bash
docker-compose build
```

### Step 2: Start the Challenge
```bash
docker-compose up -d
```

###Step 3: Verify It's Running
```bash
curl http://localhost:5000/api/status
```

Expected output:
```json
{
  "status": "ok",
  "active_seeds": 0,
  "expiry_window": "60 seconds"
}
```

### Step 4: Access the Challenge

**Web Interface:**
```
Open browser to: http://localhost:5000
```

**API Direct:**
```bash
curl http://localhost:5000/api/seed
```

### Step 5: Stop the Challenge
```bash
docker-compose down
```

---

## Option 2: Local Development

### Step 1: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 2: Run the Application
```bash
python app.py
```

### Step 3: Access the Challenge

Open browser to `http://localhost:5000` or use curl:
```bash
curl http://localhost:5000/
```

---

## Testing the Build

### Quick Smoke Test

```bash
# 1. Check status
curl http://localhost:5000/api/status

# 2. Request a seed
curl http://localhost:5000/api/seed | jq .

# 3. Try the automated solver
python solve.py
```

Expected solver output:
- Requests seed
- Brute forces ~42 passwords
- Captures flag in <10 seconds

---

## Troubleshooting

### Port 5000 Already in Use

**Option A:** Change port in `docker-compose.yml`
```yaml
ports:
  - "8080:5000"  # Use port 8080 instead
```

**Option B:** Stop conflicting service
```bash
# On macOS, AirPlay Receiver often uses port 5000
sudo lsof -i :5000
kill -9 <PID>
```

### Container Won't Start

Check logs:
```bash
docker-compose logs -f
```

### Solver Can't Connect

Ensure challenge is running:
```bash
curl http://localhost:5000/api/status
```

If connection refused, verify Docker container is up:
```bash
docker ps | grep division5
```

---

## File Structure

```
division5-redux/
├── app.py                    # Flask application
├── requirements.txt          # Python dependencies
├── Dockerfile               # Container definition
├── docker-compose.yml       # Orchestration config
├── solve.py                 # Automated solver
├── README.md                # Challenge description
├── BUILD.md                 # This file
├── WALKTHROUGH.md           # Solution guide
├── static/
│   └── js/
│       └── challenge.js     # The vulnerability!
└── templates/
    └── index.html           # Landing page
```

---

## Security Notes

**⚠️ This challenge intentionally contains security vulnerabilities for educational purposes.**

**Do not:**
- Deploy to production environments
- Expose to public internet
- Use any code patterns in real applications

**This is a CTF challenge designed to teach about:**
- Information disclosure
- Client-side secret exposure
- Race conditions
- Reconnaissance techniques

---

## Architecture

```
┌──────────────┐
│   Browser    │
│  (Player)    │
└──────┬───────┘
       │ HTTP
       │
┌──────▼───────┐
│   Flask App  │
│  (Port 5000) │
│              │
│  Endpoints:  │
│  /           │
│  /api/seed   │
│  /api/invite │
│  /static/*   │
└──────────────┘
```

---

## Performance Notes

- **Seed Generation:** < 1ms
- **Hash Computation:** < 1ms per attempt
- **Brute Force (100 passwords):** 5-10 seconds
- **Memory Usage:** ~50MB (Flask + Python)
- **Concurrent Users:** Handles 100+ simultaneous seeds

---

## Development Tips

**Enable Debug Mode:**
```python
# In app.py, change last line to:
app.run(host='0.0.0.0', port=5000, debug=True)
```

**View Logs:**
```bash
docker-compose logs -f
```

**Restart After Changes:**
```bash
docker-compose restart
```

**Rebuild After Code Changes:**
```bash
docker-compose down
docker-compose build
docker-compose up -d
```

---

*Division 5 - NOISY_ECHIDNA Team*
