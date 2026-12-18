const fs=require('fs'),vm=require('vm'),assert=require('assert');
function env(dir){const code=fs.readFileSync(dir+'/check.cjs','utf8').split('assert.equal(run("lessons.length")')[0];const c=vm.createContext({require,console,__dirname:dir});vm.runInContext(code,c);return e=>vm.runInContext('JSON.stringify(run('+JSON.stringify(e)+'))',c)}
const before=env(process.argv[2]),after=env(__dirname);
for(const e of ['lessons','allWords','questions27','course30','planDays','dialogues29','newLessons30','defaultState']){let a=JSON.parse(before(e)),b=JSON.parse(after(e));if(e==='defaultState'){assert.deepEqual(b.week31,{});delete b.week31}assert.deepEqual(b,a,e)}
let prev=JSON.parse(before('({...state,done:[1,2,1000],course30:[1,2,180],work30:{1000:{listen:true,read:true,speak:false,write:true,draft:"练习",date:dateKey()}},question27:{g601:{box:1,attempts:1,correct:1,last:true,date:dateKey(),due:addDate(1)}}})'));
let expr='clean('+JSON.stringify(prev)+')';let a=JSON.parse(before(expr)),b=JSON.parse(after(expr));assert.deepEqual(b.week31,{});delete b.week31;assert.deepEqual(b,a);
console.log('PASS exact comparison: all 1000 lesson and question objects, allWords, 180-day plans, dialogues, prior default and migrated state unchanged.');
