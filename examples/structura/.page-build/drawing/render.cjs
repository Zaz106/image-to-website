const {chromium}=require('playwright'),http=require('http'),fs=require('fs');
const S=http.createServer((q,s)=>{try{const f=__dirname+q.url.split('?')[0];s.setHeader('content-type',f.endsWith('js')?'text/javascript':'text/html');s.end(fs.readFileSync(f))}catch{s.statusCode=404;s.end()}}).listen(8931);
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();p.on('console',m=>console.log(m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8931/model.html');await p.waitForFunction('window.ready',{timeout:40000});
for(let i=0;i<4;i++)for(let j=0;j<2;j++)fs.writeFileSync(`t${i}${j}.png`,Buffer.from((await p.evaluate(([i,j])=>tile(i,j),[i,j])).split(',')[1],'base64'));
await b.close();S.close()})().catch(e=>{console.log(e);process.exit(1)});
