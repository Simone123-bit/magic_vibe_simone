import http from 'node:http';
import {readFile} from 'node:fs/promises';
const page=new URL('./index.html',import.meta.url);
const server=http.createServer(async(req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 if(pathname==='/favicon.ico'){res.writeHead(204);res.end();return;}
 if(!['/','/index.html'].includes(pathname)){res.writeHead(404);res.end('Not found');return;}
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});res.end();return;}
 try{const html=await readFile(page);res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:html);}
 catch{res.writeHead(500);res.end('Unable to read index.html');}
});
server.on('error',error=>{console.error(error.message);process.exitCode=1;});
server.listen(Number(process.env.PORT||4175),'127.0.0.1',()=>console.log('Preview: http://127.0.0.1:'+server.address().port+'/'));
