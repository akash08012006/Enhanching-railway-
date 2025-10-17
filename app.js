# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/railway_nav
REDIS_URL=redis://localhost:6379

# Server Configuration
PORT=3001
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
FRONTEND_URL=http://localhost:3000

# API Keys
MAPBOX_TOKEN=your_mapbox_access_token_here
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY=your_firebase_private_key
FIREBASE_CLIENT_EMAIL=your_firebase_client_email

# Frontend Environment Variables
REACT_APP_API_URL=http://localhost:3001
REACT_APP_MAPBOX_TOKEN=your_mapbox_access_token_here
REACT_APP_SOCKET_URL=http://localhost:3001

# File Upload Configuration
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Security
CORS_ORIGIN=http://localhost:3000
SESSION_SECRET=your_session_secret_here

# Email Configuration (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_email_password

# SMS Configuration (Optional)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Analytics (Optional)
GOOGLE_ANALYTICS_ID=your_ga_id
MIXPANEL_TOKEN=your_mixpanel_token

# Monitoring (Optional)
SENTRY_DSN=your_sentry_dsn
LOG_LEVEL=info

// Example: compute something, then attempt a network fetch (fails if no server)
try {
	// simple computation
	const result = fibonacci(20);
	out.textContent = 'Fibonacci(20) = ' + result + '\n\n';

	// optional fetch to local API (falls back to a message)
	const apiUrl = (typeof ENV !== 'undefined' && ENV.API_URL) ? ENV.API_URL : '/api/health';
	let fetchText;
	try {
		const resp = await fetch(apiUrl, { method: 'GET' });
		if (!resp.ok) throw new Error('Network response not OK: ' + resp.status);
		const text = await resp.text();
		fetchText = 'Fetch success: ' + text;
	} catch (err) {
		fetchText = 'Fetch failed (expected if no server running): ' + err.message;
	}
	out.textContent += fetchText;
} catch (err) {
	out.textContent = 'Error: ' + err.message;
}

function fibonacci(n) {
	if (n <= 1) return n;
	let a = 0, b = 1;
	for (let i = 2; i <= n; i++) {
		const c = a + b;
		a = b;
		b = c;
	}
	return b;
}

document.getElementById('runBtn').addEventListener('click', async () => {
  const out = document.getElementById('out');
  out.textContent = 'Running...';
  try {
    const resp = await fetch('/api/health', { method: 'GET' });
    if (!resp.ok) throw new Error('Status ' + resp.status);
    const json = await resp.json();
    out.textContent = JSON.stringify(json, null, 2);
  } catch (err) {
    out.textContent = 'Fetch failed: ' + err.message;
  }
});

document.getElementById('healthBtn').addEventListener('click', async () => {
  const out = document.getElementById('out');
  out.textContent = 'Checking /api/health...';
  try {
    const r = await fetch('/api/health');
    const j = await r.json();
    out.textContent = JSON.stringify(j, null, 2);
  } catch (e) {
    out.textContent = 'Error: ' + e.message;
  }
});

document.getElementById('usersBtn').addEventListener('click', async () => {
  const out = document.getElementById('out');
  out.textContent = 'Loading /api/users...';
  try {
    const r = await fetch('/api/users');
    const j = await r.json();
    out.textContent = JSON.stringify(j, null, 2);
  } catch (e) {
    out.textContent = 'Error: ' + e.message;
  }
});

// new: fetch and display users
document.getElementById('showUsersBtn').addEventListener('click', async () => {
  const usersEl = document.getElementById('users');
  const note = document.getElementById('usersNote');
  usersEl.innerHTML = '';
  note.textContent = 'Loading...';
  try {
    const resp = await fetch('/api/users');
    if (!resp.ok) throw new Error('Status ' + resp.status);
    const data = await resp.json();
    if (!data.ok) {
      note.textContent = 'Error: ' + (data.error || 'unknown');
      return;
    }
    note.textContent = `Loaded ${data.count} user(s)`;
    data.users.forEach(u => {
      const li = document.createElement('li');
      li.textContent = `${u.id} — ${u.name} <${u.email}>`;
      usersEl.appendChild(li);
    });
    if (data.users.length === 0) note.textContent = 'No users';
  } catch (err) {
    note.textContent = 'Fetch failed: ' + err.message;
  }
});