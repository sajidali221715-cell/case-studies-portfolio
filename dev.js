const fs = require('fs');
const path = require('path');
const { spawn, execSync } = require('child_process');
const http = require('http');
const net = require('net');
const httpProxy = require('http-proxy');

const rootDir = __dirname;
const proxyPort = 3000;

// Create proxy instance
const proxy = httpProxy.createProxyServer({ ws: true });

// Log errors
proxy.on('error', (err, req, res) => {
  console.error('Proxy Error:', err.message);
  if (res && !res.headersSent) {
    res.writeHead(502, { 'Content-Type': 'text/plain' });
    res.end('Bad Gateway: Dev server starting or unavailable.');
  }
});

// Project dev configurations
const projects = {
  carosa: {
    port: 3001,
    dir: path.join(rootDir, 'projects', 'carosa'),
    configFile: 'next.config.mjs',
    configContent: `/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/carosa',
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"]
  }
};
export default nextConfig;`,
    buildCommand: 'npx next dev -p 3001 -H 127.0.0.1'
  },
  way: {
    port: 3002,
    dir: path.join(rootDir, 'projects', 'way'),
    configFile: 'next.config.ts',
    configContent: `import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  basePath: '/way',
  reactStrictMode: true,
  images: {
    unoptimized: true
  }
};
export default nextConfig;`,
    buildCommand: 'npx next dev -p 3002 -H 127.0.0.1'
  },
  rhv: {
    port: 3003,
    dir: path.join(rootDir, 'projects', 'rhv'),
    configFile: 'next.config.mjs',
    configContent: `const nextConfig = {
  basePath: '/rhv',
  images: {
    unoptimized: true
  }
};
export default nextConfig;`,
    buildCommand: 'npx next dev -p 3003 -H 127.0.0.1'
  },
  cricdope: {
    port: 3004,
    dir: path.join(rootDir, 'projects', 'cricdope'),
    configFile: 'next.config.ts',
    configContent: `import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  basePath: '/cricdope',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};
export default nextConfig;`,
    buildCommand: 'npx next dev -p 3004 -H 127.0.0.1'
  },
  builderspool: {
    port: 3005,
    dir: path.join(rootDir, 'projects', 'builderspool'),
    buildCommand: 'npx vite --port 3005 --strictPort --host 127.0.0.1 --base=/builderspool/'
  },
  mfa: {
    port: 3006,
    dir: path.join(rootDir, 'projects', 'mfa'),
    buildCommand: 'npx vite --port 3006 --strictPort --host 127.0.0.1 --base=/mfa/'
  }
};

// Store active processes and config backups for cleanup
const activeProcesses = {};
const configBackups = {};

// Ensure cleanup on termination
function cleanup() {
  console.log('\n🧹 Cleaning up development processes...');
  for (const name in activeProcesses) {
    if (activeProcesses[name]) {
      console.log(`Stopping dev server for ${name}...`);
      activeProcesses[name].kill('SIGINT');
    }
  }

  // Restore configurations
  for (const projectPath in configBackups) {
    const backup = configBackups[projectPath];
    if (backup.content !== null) {
      fs.writeFileSync(backup.path, backup.content, 'utf-8');
    } else if (fs.existsSync(backup.path)) {
      fs.unlinkSync(backup.path);
    }
  }
  process.exit(0);
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
process.on('exit', cleanup);

// Check if a port is open
function isPortOpen(port) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    const onError = () => {
      socket.destroy();
      resolve(false);
    };
    socket.setTimeout(200);
    socket.once('error', onError);
    socket.once('timeout', onError);
    socket.connect(port, '127.0.0.1', () => {
      socket.end();
      resolve(true);
    });
  });
}

// Start dev server for a project
async function startDevServer(name) {
  const proj = projects[name];
  if (!proj) return;

  if (activeProcesses[name]) return;

  console.log(`\n⚙️ Preparing development server for ${name.toUpperCase()}...`);

  // 1. Install dependencies if node_modules is missing
  const nodeModulesPath = path.join(proj.dir, 'node_modules');
  if (!fs.existsSync(nodeModulesPath)) {
    console.log(`📦 Dependency folder missing. Installing dependencies in projects/${name}...`);
    try {
      execSync('npm install --no-audit --no-fund', { stdio: 'inherit', cwd: proj.dir });
    } catch (err) {
      console.error(`❌ Failed to install dependencies in projects/${name}:`, err.message);
      return;
    }
  }

  // 2. Inject config if Next.js
  if (proj.configFile) {
    const configPath = path.join(proj.dir, proj.configFile);
    if (!configBackups[configPath]) {
      configBackups[configPath] = {
        path: configPath,
        content: fs.existsSync(configPath) ? fs.readFileSync(configPath, 'utf-8') : null
      };
    }
    fs.writeFileSync(configPath, proj.configContent, 'utf-8');
  }

  // 3. Spawn process
  console.log(`🚀 Starting dev server: "${proj.buildCommand}"`);
  const parts = proj.buildCommand.split(' ');
  const proc = spawn(parts[0], parts.slice(1), {
    cwd: proj.dir,
    shell: true,
    stdio: 'inherit'
  });

  activeProcesses[name] = proc;

  proc.on('close', () => {
    console.log(`ℹ️ Process for ${name} closed.`);
    delete activeProcesses[name];
  });

  // 4. Wait for server port to be open
  console.log(`⏳ Waiting for ${name} to start on port ${proj.port}...`);
  let retries = 50;
  while (retries > 0) {
    const open = await isPortOpen(proj.port);
    if (open) {
      console.log(`✅ ${name.toUpperCase()} dev server ready!`);
      return;
    }
    await new Promise(r => setTimeout(r, 400));
    retries--;
  }
  console.error(`❌ Timeout waiting for ${name} dev server on port ${proj.port}`);
}

// Match project from request URL
function getProjectFromUrl(url) {
  const cleanUrl = url.split('?')[0];
  const firstSeg = cleanUrl.split('/')[1];
  if (projects[firstSeg]) {
    return firstSeg;
  }
  return null;
}

// Start root server
const server = http.createServer(async (req, res) => {
  const cleanUrl = req.url.split('?')[0];

  // Auto-redirect to add trailing slash if navigating to Vite project root (e.g. /mfa -> /mfa/)
  // Next.js handles non-trailing slash URLs by default and redirects trailing slash to non-trailing.
  const segments = cleanUrl.split('/');
  if (segments.length === 2 && projects[segments[1]]) {
    const proj = projects[segments[1]];
    if (!proj.configFile) { // Vite projects do not have configFile configured
      res.writeHead(301, { Location: `/${segments[1]}/` + (req.url.split('?')[1] ? '?' + req.url.split('?')[1] : '') });
      res.end();
      return;
    }
  }

  const project = getProjectFromUrl(req.url);

  if (project) {
    // Lazy start dev server if needed
    if (!activeProcesses[project]) {
      await startDevServer(project);
    }
    // Forward request
    proxy.web(req, res, { target: `http://127.0.0.1:${projects[project].port}` });
  } else {
    // Serve landing page statically or search project public folders for absolute assets
    const homeDir = path.join(rootDir, 'portfolio-home');
    let filePath = path.join(homeDir, req.url === '/' ? 'index.html' : req.url);
    
    let fileFound = fs.existsSync(filePath) && !fs.statSync(filePath).isDirectory();

    // Prevent directory traversal when loading from homeDir
    if (fileFound && !filePath.startsWith(homeDir)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    if (!fileFound && req.url !== '/') {
      // Decode URL to handle spaces/special characters
      const decodedUrl = decodeURIComponent(req.url.split('?')[0]);
      
      const searchPaths = [
        path.join(rootDir, 'projects', 'way', 'public', decodedUrl),
        path.join(rootDir, 'projects', 'carosa', 'public', decodedUrl),
        path.join(rootDir, 'projects', 'cricdope', 'public', decodedUrl),
        path.join(rootDir, 'projects', 'rhv', 'public', decodedUrl),
        path.join(rootDir, 'projects', 'mfa', 'public', decodedUrl),
        path.join(rootDir, 'projects', 'builderspool', decodedUrl)
      ];

      for (const sp of searchPaths) {
        if (fs.existsSync(sp) && !fs.statSync(sp).isDirectory()) {
          filePath = sp;
          fileFound = true;
          break;
        }
      }
    }

    if (!fileFound) {
      filePath = path.join(homeDir, 'index.html');
    }

    // Determine content type
    const ext = path.extname(filePath);
    let contentType = 'text/html';
    if (ext === '.css') contentType = 'text/css';
    if (ext === '.js') contentType = 'application/javascript';
    if (ext === '.png') contentType = 'image/png';
    if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';
    if (ext === '.svg') contentType = 'image/svg+xml';

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('Not Found');
      } else {
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
      }
    });
  }
});

server.on('error', (err) => {
  console.error('\n❌ Server error:', err.message);
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${proxyPort} is already in use. Please stop the other process and try again.`);
  }
  process.exit(1);
});

// Handle upgrade for WebSockets (HMR support)
server.on('upgrade', async (req, socket, head) => {
  const project = getProjectFromUrl(req.url);
  if (project) {
    if (!activeProcesses[project]) {
      await startDevServer(project);
    }
    proxy.ws(req, socket, head, { target: `ws://127.0.0.1:${projects[project].port}` });
  } else {
    socket.destroy();
  }
});

server.listen(proxyPort, () => {
  console.log(`\n🔥 Case Studies Portfolio Server running at http://localhost:${proxyPort}`);
  console.log('✨ Navigate to any project card, and its development server will start automatically.');
});
