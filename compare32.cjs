const fs=require('fs'),vm=require('vm'),assert=require('assert');
function env(dir){const code=fs.readFileSync(dir+'/check.cjs','utf8').split('assert.equal(run("lessons.length")')[0];const c=vm.createContext({require,console,__dirname:dir});vm.runInContext(code,c);return e=>JSON.parse(vm.runInContext('JSON.stringify(run('+JSON.stringify(e)+'))',c))}
const before=env(process.argv[2]),after=env(__dirname);
for(const e of ['lessons','allWords','questions27','course30','planDays','dialogues29','weeks31','defaultState']){let a=before(e),b=after(e);if(e==='defaultState'){assert.deepEqual(b.practice32,{});delete b.practice32}assert.deepEqual(b,a,e)}
let a=before('detail31'),b=after('detail31');for(const k of Object.keys(a))assert.deepEqual(b[k],a[k]);
let prev=before('({...state,done:[1,2,1000],course30:[1,2,180],week31:{1:{total:6,score:5,best:6,attempts:2,date:dateKey(),wrong:[1]}},work30:{1000:{listen:true,read:true,speak:false,write:true,draft:"练习",date:dateKey()}},question27:{g601:{box:1,attempts:1,correct:1,last:true,date:dateKey(),due:addDate(1)}}})');
let expr='clean('+JSON.stringify(prev)+')',old=before(expr),next=after(expr);assert.deepEqual(next.practice32,{});delete next.practice32;assert.deepEqual(next,old);
console.log('PASS exact 3.1 comparison: all lesson and question objects, vocabulary, schedules, 50 prior details, weekly records and old migrated state unchanged.');
