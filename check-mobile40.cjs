const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=__dirname,mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png'};
const server=http.createServer((req,res)=>{const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname.replace(/^\/HSK\//,''))||'index.html',file=path.resolve(root,rel);if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(fs.readFileSync(file))});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/HSK/',browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox'],headless:true});

try{
 const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'}),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 const noOverflow=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await page.goto(url);await page.getByText('Phiên bản 4.0 · Pinyin đến HSK 9',{exact:true}).waitFor();await noOverflow();
 await page.getByRole('button',{name:'Học ngày 1',exact:true}).click();await page.getByRole('heading',{name:'Giáo trình 180 ngày',exact:true}).waitFor();await noOverflow();
 await page.getByRole('button',{name:'Bắt đầu kiểm tra'}).click();
 await page.getByRole('button',{name:'xin chào',exact:true}).click();await page.getByRole('button',{name:'Câu tiếp theo'}).click();
 await page.getByRole('button',{name:'Xin chào! Tôi tên Tiểu Minh.',exact:true}).click();await page.getByRole('button',{name:'Câu tiếp theo'}).click();
 await page.getByRole('button',{name:'Thanh mẫu',exact:true}).click();await page.getByRole('button',{name:'Xem kết quả'}).click();
 await page.locator('#say40').check();await page.locator('#write40').fill('你好！我叫小明。');await page.getByRole('button',{name:'Kiểm tra chữ viết'}).click();
 await page.getByText('Chép chính xác.',{exact:true}).waitFor();await page.getByRole('button',{name:'Lưu kết quả'}).click();await noOverflow();await page.reload();
 assert(await page.evaluate(()=>state.course30.includes(1)&&state.learning40.results[1].write&&state.learning40.results[1].say&&state.learning40.results[1].score===3));
 await page.locator('#day40').selectOption('180');await noOverflow();
 await page.goto(url+'#review40');await page.getByRole('heading',{name:'Ôn tập thích ứng'}).waitFor();await noOverflow();
 await page.goto(url+'#sounds40');await page.getByRole('heading',{name:'Phòng luyện phát âm'}).waitFor();await page.locator('#sounds40').selectOption('20');await page.getByText('lǜ',{exact:true}).first().waitFor();await noOverflow();
 await page.setViewportSize({width:1366,height:768});await page.goto(url+'#dashboard39');await page.getByRole('heading',{name:'Tiến độ giáo trình 4.0'}).waitFor();await noOverflow();
 assert.deepEqual(errors,[]);console.log('PASS Chromium 390px and 1366px: guided day, scored answers, writing, self-assessed speaking, reload, adaptive review, sound selection, dashboard, no horizontal overflow/no JS errors.')
}finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1})
