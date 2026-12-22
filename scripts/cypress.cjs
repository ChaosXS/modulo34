const { start } = require('./server.cjs');
const { spawn } = require('node:child_process');
(async () => {
  const server = await start();
  try {
    const code = await new Promise((resolve, reject) => {
      const child = spawn(process.execPath, [require('node:path').join(require('node:path').dirname(require.resolve('cypress/package.json')), 'bin/cypress'), process.argv[2] || 'run'], { stdio: 'inherit' });
      child.once('error', reject);
      child.once('exit', code => resolve(code ?? 1));
    });
    process.exitCode = code;
  } finally { server.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
