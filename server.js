import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const types = new Map(Object.entries({
  'index.html':'text/html', 'style.css':'text/css', 'game.js':'text/javascript',
  'engine.js':'text/javascript', 'ridge.svg':'image/svg+xml'
}));
const port = Number(process.env.PORT || 4077);
createServer(async (req, res) => {
  const file = req.url.split('?')[0].slice(1) || 'index.html';
  if (!types.has(file)) return res.writeHead(404).end();
  try {
    const data = await readFile(new URL('./public/' + file, import.meta.url));
    res.writeHead(200, {'Content-Type':types.get(file)}).end(data);
  } catch {
    res.writeHead(500).end();
  }
}).listen(port,'127.0.0.1', () => console.log('http://127.0.0.1:' + port));
