const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = { '/': ['index.html', 'text/html; charset=utf-8'], '/main.js': ['main.js', 'text/javascript; charset=utf-8'] };
function start(port = Number(process.env.PORT || 4173)) {
  const server = http.createServer((req, res) => {
    const file = files[req.url];
    if (!file) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': file[1] });
    res.end(fs.readFileSync(path.join(__dirname, '..', 'public', file[0])));
  });
  return new Promise((resolve, reject) => server.once('error', reject).listen(port, '127.0.0.1', () => resolve(server)));
}
module.exports = { start };
if (require.main === module) start().then(server => console.log('Agenda local: http://127.0.0.1:' + server.address().port)).catch(err => { console.error(err); process.exitCode = 1; });
