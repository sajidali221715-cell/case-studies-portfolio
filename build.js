const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = __dirname;
const distDir = path.join(rootDir, 'dist');

console.log('🚀 Starting Case Studies Portfolio Unified Build...');

// Helper to run commands in a directory and print output
function runCmd(cmd, dir) {
  console.log(`\n📂 Running: "${cmd}" in ${path.relative(rootDir, dir) || 'root'}`);
  execSync(cmd, { stdio: 'inherit', cwd: dir });
}

// Custom recursive copy helper
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

try {
  // 1. Recreate root dist directory
  if (fs.existsSync(distDir)) {
    console.log('🧹 Cleaning old dist folder...');
    fs.rmSync(distDir, { recursive: true, force: true });
  }
  fs.mkdirSync(distDir, { recursive: true });

  // 2. Copy landing page (portfolio-home) to dist root
  console.log('🏠 Copying portfolio-home landing page...');
  const homeSrc = path.join(rootDir, 'portfolio-home');
  copyDir(homeSrc, distDir);

  // 3. Define projects and their build process
  const projects = [
    {
      name: 'builderspool',
      type: 'vite',
      dir: path.join(rootDir, 'projects', 'builderspool'),
      buildCommand: 'npx vite build --base=/builderspool/',
      outputFolder: 'dist'
    },
    {
      name: 'mfa',
      type: 'vite',
      dir: path.join(rootDir, 'projects', 'mfa'),
      buildCommand: 'npx vite build --base=/mfa/',
      outputFolder: 'dist'
    },
    {
      name: 'carosa',
      type: 'next',
      dir: path.join(rootDir, 'projects', 'carosa'),
      configFile: 'next.config.mjs',
      configContent: `/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/carosa',
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"]
  }
};
export default nextConfig;`,
      buildCommand: 'npx next build',
      outputFolder: 'out'
    },
    {
      name: 'way',
      type: 'next',
      dir: path.join(rootDir, 'projects', 'way'),
      configFile: 'next.config.ts',
      configContent: `import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/way',
  reactStrictMode: true,
  images: {
    unoptimized: true
  }
};
export default nextConfig;`,
      buildCommand: 'npx next build',
      outputFolder: 'out'
    },
    {
      name: 'rhv',
      type: 'next',
      dir: path.join(rootDir, 'projects', 'rhv'),
      configFile: 'next.config.mjs',
      configContent: `const nextConfig = {
  output: 'export',
  basePath: '/rhv',
  images: {
    unoptimized: true
  }
};
export default nextConfig;`,
      buildCommand: 'npx next build',
      outputFolder: 'out'
    },
    {
      name: 'cricdope',
      type: 'next',
      dir: path.join(rootDir, 'projects', 'cricdope'),
      configFile: 'next.config.ts',
      configContent: `import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: 'export',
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
      buildCommand: 'npx next build',
      outputFolder: 'out',
      preBuild: () => {
        const matchFile = path.join(rootDir, 'projects', 'cricdope', 'src', 'app', 'match', '[id]', 'page.tsx');
        const playerFile = path.join(rootDir, 'projects', 'cricdope', 'src', 'app', 'player', '[id]', 'page.tsx');
        const newsFile = path.join(rootDir, 'projects', 'cricdope', 'src', 'app', 'news', '[id]', 'page.tsx');

        console.log('🔧 Appending temporary generateStaticParams to CricDope dynamic pages...');
        
        // Backup
        fs.copyFileSync(matchFile, matchFile + '.bak');
        fs.copyFileSync(playerFile, playerFile + '.bak');
        fs.copyFileSync(newsFile, newsFile + '.bak');

        // Append generateStaticParams
        fs.appendFileSync(matchFile, '\nexport function generateStaticParams() { return [{ id: "liverpool-1" }, { id: "liverpool-2" }, { id: "upcoming-1" }, { id: "upcoming-2" }]; }\n');
        fs.appendFileSync(playerFile, '\nexport function generateStaticParams() { return [{ id: "player-1" }, { id: "player-2" }]; }\n');
        fs.appendFileSync(newsFile, '\nexport function generateStaticParams() { return [{ id: "news-1" }]; }\n');
      },
      postBuild: () => {
        const matchFile = path.join(rootDir, 'projects', 'cricdope', 'src', 'app', 'match', '[id]', 'page.tsx');
        const playerFile = path.join(rootDir, 'projects', 'cricdope', 'src', 'app', 'player', '[id]', 'page.tsx');
        const newsFile = path.join(rootDir, 'projects', 'cricdope', 'src', 'app', 'news', '[id]', 'page.tsx');

        console.log('🧹 Reverting CricDope dynamic pages to original state...');

        // Restore
        if (fs.existsSync(matchFile + '.bak')) {
          fs.copyFileSync(matchFile + '.bak', matchFile);
          fs.unlinkSync(matchFile + '.bak');
        }
        if (fs.existsSync(playerFile + '.bak')) {
          fs.copyFileSync(playerFile + '.bak', playerFile);
          fs.unlinkSync(playerFile + '.bak');
        }
        if (fs.existsSync(newsFile + '.bak')) {
          fs.copyFileSync(newsFile + '.bak', newsFile);
          fs.unlinkSync(newsFile + '.bak');
        }
      }
    }
  ];

  // 4. Build projects sequentially
  for (const project of projects) {
    console.log(`\n📦 Building Project: ${project.name.toUpperCase()}...`);
    
    // Check if project folder exists
    if (!fs.existsSync(project.dir)) {
      throw new Error(`Project directory not found: ${project.dir}`);
    }

    // Install dependencies (try npm ci first, fallback to npm install if lockfile is out of sync)
    const nodeModulesPath = path.join(project.dir, 'node_modules');
    if (!fs.existsSync(nodeModulesPath)) {
      try {
        runCmd('npm ci', project.dir);
      } catch (err) {
        console.log(`⚠️ npm ci failed for ${project.name}. Falling back to npm install...`);
        runCmd('npm install --no-audit --no-fund', project.dir);
      }
    } else {
      console.log(`ℹ️ node_modules already exists for ${project.name}, skipping install.`);
    }

    let originalConfig = null;
    const configPath = path.join(project.dir, project.configFile || '');

    // Inject temporary config for Next.js projects
    if (project.type === 'next') {
      console.log(`🔧 Injecting temporary configuration into ${project.configFile}...`);
      if (fs.existsSync(configPath)) {
        originalConfig = fs.readFileSync(configPath, 'utf8');
      }
      fs.writeFileSync(configPath, project.configContent, 'utf8');
    }

    // Run pre-build hook if defined
    if (project.preBuild) {
      project.preBuild();
    }

    try {
      // Run the project build
      runCmd(project.buildCommand, project.dir);

      // Copy built assets to root dist folder
      const srcOut = path.join(project.dir, project.outputFolder);
      const destOut = path.join(distDir, project.name);
      
      console.log(`🚚 Copying build output from ${project.outputFolder} to dist/${project.name}...`);
      if (!fs.existsSync(srcOut)) {
        throw new Error(`Build output directory not found: ${srcOut}`);
      }
      copyDir(srcOut, destOut);

    } finally {
      // Run post-build hook if defined
      if (project.postBuild) {
        project.postBuild();
      }

      // Revert temporary config changes
      if (project.type === 'next') {
        if (originalConfig !== null) {
          console.log(`🧹 Reverting changes in ${project.configFile}...`);
          fs.writeFileSync(configPath, originalConfig, 'utf8');
        } else if (fs.existsSync(configPath)) {
          console.log(`🧹 Removing temporary ${project.configFile}...`);
          fs.unlinkSync(configPath);
        }
      }
    }
  }

  // 5. Merge all public/static assets from projects to the root dist folder for path resolving
  console.log('\n🚚 Merging static assets to root dist folder for absolute path resolving...');
  const assetSources = [
    { src: path.join(rootDir, 'projects', 'way', 'public'), dest: distDir },
    { src: path.join(rootDir, 'projects', 'carosa', 'public'), dest: distDir },
    { src: path.join(rootDir, 'projects', 'cricdope', 'public'), dest: distDir },
    { src: path.join(rootDir, 'projects', 'rhv', 'public'), dest: distDir },
    { src: path.join(rootDir, 'projects', 'mfa', 'public'), dest: distDir },
    // For builderspool, copy the raw assets: onboarding_workers.png, onboarding_delivery.png, onboarding_materials.png
    { src: path.join(rootDir, 'projects', 'builderspool', 'onboarding_workers.png'), file: true, dest: path.join(distDir, 'onboarding_workers.png') },
    { src: path.join(rootDir, 'projects', 'builderspool', 'onboarding_delivery.png'), file: true, dest: path.join(distDir, 'onboarding_delivery.png') },
    { src: path.join(rootDir, 'projects', 'builderspool', 'onboarding_materials.png'), file: true, dest: path.join(distDir, 'onboarding_materials.png') }
  ];

  for (const source of assetSources) {
    if (source.file) {
      if (fs.existsSync(source.src)) {
        fs.copyFileSync(source.src, source.dest);
      }
    } else {
      if (fs.existsSync(source.src)) {
        copyDir(source.src, source.dest);
      }
    }
  }

  console.log('\n✨ All projects built and merged successfully!');
  console.log(`📂 Unified deployment files are in: ${distDir}`);

} catch (error) {
  console.error('\n❌ Build process failed:', error.message);
  process.exit(1);
}
