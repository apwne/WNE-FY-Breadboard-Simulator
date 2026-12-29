import http from 'http';import fs from 'fs';import path from 'path';
const root=process.env.ROOT||path.resolve(import.meta.dirname,'..');const mt={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.wasm':'application/wasm'};
export const srv=http.createServer((q,s)=>{let p=path.normalize(decodeURIComponent(new URL(q.url,'http://x').pathname));if(p==='/')p='/index.html';const f=root+p;
 if(!fs.existsSync(f)){s.writeHead(404);return s.end();}
 s.writeHead(200,{'content-type':mt[path.extname(f)]||'text/plain','Cross-Origin-Opener-Policy':'same-origin','Cross-Origin-Embedder-Policy':'require-corp'});s.end(fs.readFileSync(f));});
