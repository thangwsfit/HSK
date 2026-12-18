const fs=require('fs'),vm=require('vm'),assert=require('assert');
function env(dir){const code=fs.readFileSync(dir+'/check.cjs','utf8').split('assert.equal(run("lessons.length")')[0];const c=vm.createContext({require,console,__dirname:dir});vm.runInContext(code,c);return e=>JSON.parse(vm.runInContext('JSON.stringify(run('+JSON.stringify(e)+'))',c))}
const before=env(process.argv[2]),after=env(__dirname);
for(const e of ['lessons','allWords','questions27','course30','planDays','dialogues29','weeks31','practice32','tokens33','dialogs33','detail31','understand34','finalQuestions34()','defaultState']){let a=before(e),b=after(e);if(e==='defaultState'){assert.deepEqual(b.intermediate35,{day:1,done:[],records:{},dialog:[]});delete b.intermediate35}assert.deepEqual(b,a,e)}
let prev=before('({...state,done:[1,2,1000],course30:[1,2,180],understand34:{17:{listen:{attempts:2,correct:1,last:true,date:dateKey()}}},final34:[{date:dateKey(),total:30,score:30,skills:{pinyin:6,hsk1:6,hsk2:6,listen:6,read:6}}]})');
let expr='clean('+JSON.stringify(prev)+')',old=before(expr),next=after(expr);assert.deepEqual(next.intermediate35,{day:1,done:[],records:{},dialog:[]});delete next.intermediate35;assert.deepEqual(next,old);
console.log('PASS exact 3.4 data and state comparison: 1000 lessons, 1000 questions, vocabulary, schedules, 150 detailed lessons, comprehension, final and prior state unchanged.');
