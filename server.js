// Replace the top-of-file requires with a safe wrapper to surface missing modules clearly.
const missing = [];
function tryRequire(name) {
	try {
		return require(name);
	} catch (err) {
		// Only treat MODULE_NOT_FOUND for the requested module as missing
		if (err && err.code === 'MODULE_NOT_FOUND' && err.message && err.message.includes(`'${name}'`)) {
			missing.push(name);
			return null;
		}
		// rethrow unexpected errors
		throw err;
	}
}

const dotenv = tryRequire('dotenv');
const express = tryRequire('express');
const cors = tryRequire('cors');

// core modules (always present)
const http = require('http');
const path = require('path');
const fs = require('fs');
const os = require('os');
const url = require('url');

if (dotenv) dotenv.config();

const PORT = parseInt(process.env.PORT, 10) || 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

if (missing.length) {
	console.warn('Warning: Missing optional/required packages:', missing.join(', '));
	console.warn('To install them run:');
	console.warn('  npm install --save ' + missing.join(' '));
	console.warn('The server will continue: if express is missing a lightweight fallback HTTP server will be used.');
}

// If express is available, use original express-based server
if (express) {
	const app = express();
	app.use((cors && cors({ origin: CORS_ORIGIN })) || ((req, res, next) => next()));
	app.use(express.json());
	app.use(express.static(path.join(__dirname)));

	// health endpoint
	app.get('/api/health', (req, res) => {
	  res.json({ status: 'ok', port: PORT, env: process.env.NODE_ENV || 'development' });
	});

	// new: users endpoint (reads data/users.json or returns fallback)
	app.get('/api/users', (req, res) => {
	  const dataPath = path.join(__dirname, 'data', 'users.json');
	  try {
		if (fs.existsSync(dataPath)) {
		  const raw = fs.readFileSync(dataPath, 'utf8');
		  const users = JSON.parse(raw);
		  return res.json({ ok: true, count: users.length, users });
		} else {
		  // fallback sample users
		  const users = [
			{ id: 1, name: 'Alice', email: 'alice@example.com' },
			{ id: 2, name: 'Bob', email: 'bob@example.com' },
			{ id: 3, name: 'Charlie', email: 'charlie@example.com' }
		  ];
		  return res.json({ ok: true, count: users.length, users, note: 'fallback sample users (data/users.json missing)' });
		}
	  } catch (err) {
		console.error('Failed to read users:', err && err.message);
		return res.status(500).json({ ok: false, error: err && err.message });
	  }
	});

	// diagnostic endpoint
	app.get('/__status', (req, res) => {
	  res.json({
		pid: process.pid,
		port: PORT,
		env: process.env.NODE_ENV || 'development',
		listening: server && typeof server.address === 'function' ? server.address() : null,
		interfaces: os.networkInterfaces()
	  });
	});

	// fallback 404
	app.use((req, res) => res.status(404).send('Not found'));

	const server = app.listen(PORT, '0.0.0.0', () => {
	  console.log(`Server starting: http://localhost:${PORT}`);
	  console.log(`CORS_ORIGIN=${CORS_ORIGIN}`);
	  console.log(`NODE_ENV=${process.env.NODE_ENV || 'development'}`);
	  const indexPath = path.join(__dirname, 'index.html');
	  if (!fs.existsSync(indexPath)) {
		console.warn('Warning: index.html not found at project root. Create index.html or change static path.');
	  } else {
		console.log('index.html found — open http://localhost:' + PORT + ' in your browser');
	  }
	});

	server.on('listening', () => {
	  try {
		const addr = server.address();
		console.log('Listening on', addr);
		console.log('Network interfaces:', os.networkInterfaces());
	  } catch (e) {
		console.warn('Could not read server.address():', e && e.message);
	  }
	});

	server.on('error', (err) => {
	  if (err && err.code === 'EADDRINUSE') {
		console.error(`Port ${PORT} is already in use (EADDRINUSE).`);
		console.error('Options: change PORT in .env, or kill the process using that port:');
		console.error('  Windows: netstat -ano | findstr :' + PORT);
		console.error('           taskkill /PID <PID> /F');
	  } else if (err && err.code === 'EACCES') {
		console.error(`Permission denied for port ${PORT} (EACCES). Try a different port or run with elevated privileges.`);
	  } else {
		console.error('Server listen error:', err);
	  }
	  process.exit(1);
	});

	process.on('SIGINT', () => {
	  console.log('SIGINT received: shutting down server');
	  server.close(() => {
		console.log('Server closed');
		process.exit(0);
	  });
	});

	process.on('uncaughtException', (err) => {
	  console.error('Uncaught exception:', err);
	  process.exit(1);
	});
	process.on('unhandledRejection', (reason) => {
	  console.error('Unhandled rejection:', reason);
	  process.exit(1);
	});

} else {
	// Lightweight fallback HTTP server (no external deps required)
	function safeJoin(base, requested) {
	  const resolved = path.resolve(base, '.' + requested);
	  if (!resolved.startsWith(path.resolve(base))) return null;
	  return resolved;
	}

	const server = http.createServer((req, res) => {
	  try {
		const parsed = new URL(req.url, `http://localhost:${PORT}`);
		const p = parsed.pathname;

		if (p === '/api/health') {
		  res.writeHead(200, { 'Content-Type': 'application/json' });
		  return res.end(JSON.stringify({ status: 'ok', port: PORT, env: process.env.NODE_ENV || 'development' }));
		}
		if (p === '/__status') {
		  res.writeHead(200, { 'Content-Type': 'application/json' });
		  return res.end(JSON.stringify({
			pid: process.pid,
			port: PORT,
			env: process.env.NODE_ENV || 'development',
			interfaces: os.networkInterfaces()
		  }));
		}

		// serve static files (index.html by default)
		let filePath = p === '/' ? '/index.html' : p;
		const abs = safeJoin(__dirname, filePath);
		if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
		  res.writeHead(404, { 'Content-Type': 'text/plain' });
		  return res.end('Not found');
		}

		// basic mime type guessing
		const ext = path.extname(abs).toLowerCase();
		const mimes = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
		const mime = mimes[ext] || 'application/octet-stream';
		res.writeHead(200, { 'Content-Type': mime });
		fs.createReadStream(abs).pipe(res);
	  } catch (e) {
		res.writeHead(500, { 'Content-Type': 'text/plain' });
		res.end('Server error');
	  }
	});

	server.listen(PORT, '0.0.0.0', () => {
	  console.log(`Fallback HTTP server running: http://localhost:${PORT}`);
	  const indexPath = path.join(__dirname, 'index.html');
	  if (!fs.existsSync(indexPath)) {
		console.warn('Warning: index.html not found at project root. Create index.html or change static path.');
	  } else {
		console.log('index.html found — open http://localhost:' + PORT + ' in your browser');
	  }
	});

	server.on('error', (err) => {
	  if (err && err.code === 'EADDRINUSE') {
		console.error(`Port ${PORT} is already in use (EADDRINUSE).`);
		console.error('Options: change PORT in .env, or kill the process using that port:');
		console.error('  Windows: netstat -ano | findstr :' + PORT);
		console.error('           taskkill /PID <PID> /F');
	  } else if (err && err.code === 'EACCES') {
		console.error(`Permission denied for port ${PORT} (EACCES). Try a different port or run with elevated privileges.`);
	  } else {
		console.error('Server listen error:', err);
	  }
	  process.exit(1);
	});

	process.on('SIGINT', () => {
	  console.log('SIGINT received: shutting down server');
	  server.close(() => {
		console.log('Server closed');
		process.exit(0);
	  });
	});

	process.on('uncaughtException', (err) => {
	  console.error('Uncaught exception:', err);
	  process.exit(1);
	});
	process.on('unhandledRejection', (reason) => {
	  console.error('Unhandled rejection:', reason);
	  process.exit(1);
	});
}
