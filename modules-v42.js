// Hán Lộ 4.2: dictation and reference-based writing lab; additive records.
function cleanLearning42(raw){
 const out={records:{},mode:'listen',level:'all',scope:'all',id:'w1'};
 if(!raw||typeof raw!=='object')return out;
 if(['listen','write'].includes(raw.mode))out.mode=raw.mode;
 if(['all','1','2','3','4','5','6','7','8','9'].includes(raw.level))out.level=raw.level;
 if(['all','wrong','new'].includes(raw.scope))out.scope=raw.scope;
 const validId=k=>/^(w([1-9]|[12][0-9]|3[0-6])|d([1-9]|1[0-9]|2[0-4])[ab])$/.test(k);
 if(validId(raw.id))out.id=raw.id;
 for(let [k,r] of Object.entries(raw.records||{})){let [mode,id,...extra]=k.split(':');if(extra.length||!['listen','write'].includes(mode)||!validId(id)||!r||typeof r!=='object')continue;
 let attempts=Number.isInteger(r.attempts)&&r.attempts>=0?Math.min(99999,r.attempts):0;
 let last=attempts&&Number.isInteger(r.last)&&r.last>=0&&r.last<=100?r.last:null;
 let best=attempts&&Number.isInteger(r.best)&&r.best>=0&&r.best<=100?r.best:null;
 out.records[k]={draft:typeof r.draft==='string'?r.draft.slice(0,350):'',attempts,last,best,date:validDate21(r.date)?r.date:null,assisted:r.assisted===true};
 }
 return out;
}
const writing42=(window.HSK42_WRITING||[]).map((d,i)=>({id:'w'+(i+1),level:d[0],title:d[1],zh:d[2],py:d[3],vi:d[4],hint:d[5],source:'Câu mới 4.2'}));
const samples42=[...writing42,...dialogues41.flatMap((d,i)=>[0,1].map(n=>({id:'d'+(i+1)+(n?'b':'a'),level:d[0],title:d[1]+' · '+(n?'B':'A'),zh:d[2+n*3],py:d[3+n*3],vi:d[4+n*3],hint:'Đoạn hội thoại 4.1. Tập trung vào trật tự từ và từ vựng.',source:'Hội thoại 4.1'})))];
const samplesById42=new Map(samples42.map(x=>[x.id,x]));
const blank42=()=>({draft:'',attempts:0,last:null,best:null,date:null,assisted:false});
let result42=null,show42=false,locked42=false;
function recordKey42(s=state.learning42){return s.mode+':'+s.id}
function record42(){return state.learning42.records[recordKey42()]||blank42()}
function normalize42(s){return Array.from(String(s??'').normalize('NFC').replace(/[\s\p{P}\p{Z}]/gu,''))}
function diff42(input,target){
 let a=normalize42(input),b=normalize42(target),n=a.length,m=b.length;if(n>350||m>350)return null;
 let dp=Array.from({length:n+1},()=>Array(m+1).fill(0));
 for(let i=0;i<=n;i++)dp[i][0]=i; for(let j=0;j<=m;j++)dp[0][j]=j;
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 let edits=[],i=n,j=m;while(i||j){if(i&&j&&dp[i][j]===dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){edits.push({type:a[i-1]===b[j-1]?'same':'replace',typed:a[--i],expected:b[--j]})}else if(j&&dp[i][j]===dp[i][j-1]+1){edits.push({type:'missing',typed:'',expected:b[--j]})}else{edits.push({type:'extra',typed:a[--i],expected:''})}}
 return {distance:dp[n][m],score:dp[n][m]===0?100:Math.min(99,Math.max(0,Math.round(100*(1-dp[n][m]/Math.max(1,n,m))))),exact:dp[n][m]===0,edits:edits.reverse()};
}
function pool42(s=state.learning42){return samples42.filter(q=>(s.level==='all'||String(q.level)===s.level)&& (s.scope==='all'||s.scope==='new'&&!s.records[s.mode+':'+q.id]?.attempts||s.scope==='wrong'&&s.records[s.mode+':'+q.id]?.attempts>0&&(s.records[s.mode+':'+q.id].last<100||s.records[s.mode+':'+q.id].assisted)))}
function stats42(){let r=Object.values(state.learning42.records).filter(x=>x.attempts>0);return {count:r.length,exact:r.filter(x=>x.best===100).length,wrong:r.filter(x=>x.last<100||x.assisted).length,attempts:r.reduce((n,x)=>n+x.attempts,0)}}
function persistDraft42(value){let s=state.learning42;if(!samplesById42.has(s.id)||typeof value!=='string')return false;let r=record42(),draft=value.slice(0,350);if(r.draft===draft)return true;s.records[recordKey42()]={...r,draft};save();return true}
function saveDraft42(){if(persistDraft42(byId('draft42').value))toast('Đã lưu bản nháp trên thiết bị.')}
function selectLab42(field,value){let s=state.learning42;if(field==='id'){if(!samplesById42.has(value)||!pool42(s).some(q=>q.id===value))return;s.id=value}else if(field==='mode'&&['listen','write'].includes(value))s.mode=value;else if(field==='level'&&['all','1','2','3','4','5','6','7','8','9'].includes(value))s.level=value;else if(field==='scope'&&['all','wrong','new'].includes(value))s.scope=value;else return;
 let p=pool42(s);if(p.length&&!p.some(q=>q.id===s.id))s.id=p[0].id;result42=null;show42=false;locked42=false;save();renderLab42()
}
function listenLab42(rate){let q=samplesById42.get(state.learning42.id);if(q)speakAt26(q.zh,rate)}
function showAnswer42(){if(!locked42){show42=true;persistDraft42(byId('draft42').value);renderLab42()}}
function checkLab42(){
 let s=state.learning42,q=samplesById42.get(s.id),input=byId('draft42').value;if(!q||locked42||!normalize42(input).length)return;
 let result=diff42(input,q.zh);if(!result){toast('Nội dung quá dài, tối đa 350 ký tự.');return}
 let r=record42();result42={...result,input,assisted:show42};locked42=true;
 s.records[recordKey42()]={draft:input.slice(0,350),attempts:Math.min(99999,r.attempts+1),last:result.score,best:show42?r.best:Math.max(r.best??0,result.score),date:dateKey(),assisted:show42};markDay();save();renderLab42()
}
function retryLab42(){let s=state.learning42;if(!pool42(s).some(q=>q.id===s.id))s.scope='all';result42=null;show42=false;locked42=false;persistDraft42('');renderLab42()}
function nextLab42(){let s=state.learning42,p=pool42(s),i=p.findIndex(q=>q.id===s.id);if(p.length)selectLab42('id',p[(i+1)%p.length].id);else renderLab42()}
function openWrong42(){let s=state.learning42;s.scope='wrong';s.level='all';let p=pool42();if(!p.length){let alt=s.mode==='listen'?'write':'listen',other=pool42({...s,mode:alt});if(other.length){s.mode=alt;p=other}}if(p.length)s.id=p[0].id;result42=null;show42=false;locked42=false;save();go('lab42')}
function diffHTML42(r){return '<div class="diff42" aria-label="Đối chiếu theo ký tự">'+r.edits.map(e=>e.type==='same'?'<span class="match42" title="Đúng">'+esc(e.typed)+'</span>':e.type==='replace'?'<span class="replace42" title="Thay '+esc(e.typed)+' bằng '+esc(e.expected)+'"><s>'+esc(e.typed)+'</s> → '+esc(e.expected)+'</span>':e.type==='missing'?'<span class="missing42" title="Thiếu ký tự">+'+esc(e.expected)+'</span>':'<span class="extra42" title="Thừa ký tự">−<s>'+esc(e.typed)+'</s></span>').join('')+'</div>'}
function renderLab42(){
 let s=state.learning42,p=pool42(s),q=samplesById42.get(s.id),a=stats42(),r=record42();
 if(p.length&&!p.some(x=>x.id===s.id)&&!locked42){s.id=p[0].id;q=p[0];r=record42()}
 let h=head('Phòng luyện chép và dịch','84 câu mẫu (36 câu mới, 48 câu hội thoại đã có), phân cấp tham khảo HSK 1–9. So trùng ký tự, không chấm đúng sai ngữ pháp hoặc ý nghĩa các cách diễn đạt khác.')+'<div class="metricgrid39">'+metric39(a.count,'Câu / chế độ đã làm','lab42')+metric39(a.exact,'Khớp mẫu không mở đáp án','lab42')+metric39(a.wrong,'Cần luyện lại','lab42')+metric39(a.attempts,'Lượt kiểm tra','lab42')+'</div><section class="card"><div class="filter41"><label>Chế độ<select id="lab-mode42" class="select">'+choicesSelect41([['listen','Nghe chép chữ Hán'],['write','Dịch Việt → Trung']],s.mode)+'</select></label><label>Cấp tham khảo<select id="lab-level42" class="select">'+choicesSelect41([['all','Tất cả'],...Array.from({length:9},(_,i)=>[String(i+1),'HSK '+(i+1)])],s.level)+'</select></label><label>Danh sách<select id="lab-scope42" class="select">'+choicesSelect41([['all','Tất cả câu'],['wrong','Cần luyện lại'],['new','Chưa kiểm tra']],s.scope)+'</select></label></div><p>'+p.length+' câu trong bộ lọc.</p>'+(p.length?'<label>Chọn câu<select id="lab-id42" class="select">'+choicesSelect41(p.map(x=>[x.id,'HSK '+x.level+' · '+x.title+' · '+x.source]),s.id)+'</select></label>':'<p>Không còn câu trong danh sách này. Chuyển bộ lọc để tiếp tục.</p>')+'</section>';
 if((p.length||locked42)&&q){let viewAnswer=show42||locked42;h+='<section class="card"><h2>'+esc(q.title)+'</h2><p class="muted">'+esc(q.source)+' · HSK '+q.level+' tham khảo</p>'+(s.mode==='write'?'<p class="prompt42">'+esc(q.vi)+'</p><details><summary>Gợi ý cấu trúc</summary><p>'+esc(q.hint)+'</p></details>':'<p>Nghe câu rồi gõ chữ Hán giản thể. Nếu không có giọng tiếng Trung trên thiết bị, chuyển sang dịch.</p><div class="actions26"><button class="btn" onclick="listenLab42(0.65)">Nghe chậm</button><button class="btn outline" onclick="listenLab42(1)">Nghe tự nhiên</button></div>')+'<label>Nhập câu tiếng Trung<textarea id="draft42" rows="4" maxlength="350" class="select" placeholder="Nhập chữ Hán…" '+(locked42?'disabled':'')+'>'+esc(r.draft)+'</textarea></label><p class="muted">Không phân biệt dấu câu, khoảng trắng. Chữ phồn thể có thể không khớp chữ giản thể.</p><div class="actions26">'+(locked42?'<button class="btn" onclick="retryLab42()">Làm lại</button><button class="btn outline" onclick="nextLab42()">Câu tiếp theo</button>':'<button class="btn" onclick="checkLab42()">Đối chiếu câu</button><button class="btn outline" onclick="saveDraft42()">Lưu bản nháp</button><button class="btn outline" onclick="showAnswer42()" '+(show42?'disabled':'')+'>Xem câu mẫu</button>')+'</div></section>';
 if(viewAnswer)h+='<section class="card"><h2>Mẫu tham khảo</h2><p class="zh sentence40">'+esc(q.zh)+' '+audioButton(q.zh)+'</p><p>'+esc(q.py)+'</p><p>'+esc(q.vi)+'</p><p>'+esc(q.hint)+'</p>'+(show42&&!locked42?'<p>Đã mở đáp án; lượt tiếp theo được ghi là có hỗ trợ, không cập nhật điểm tốt nhất độc lập.</p>':'')+'</section>';
 if(result42&&locked42)h+='<section class="card"><h2>'+result42.score+'% khớp chữ Hán mẫu</h2><p>'+ (result42.exact?'Khớp nguyên văn sau chuẩn hóa.':'Có '+result42.distance+' thao tác thay đổi ký tự so với câu mẫu.')+' '+(result42.assisted?'Đã xem mẫu trước khi làm.':'Chưa xem mẫu trước khi đối chiếu.')+'</p>'+diffHTML42(result42)+'<p>Thay = ký tự sai khác; + = thiếu; − = thừa. Cách dịch khác có thể hợp lý dù không khớp mẫu.</p></section>';
 if(r.attempts)h+='<section class="card"><h2>Tiến độ câu này</h2><p>'+r.attempts+' lượt · gần nhất '+r.last+'% · tốt nhất chưa xem mẫu '+(r.best===null?'—':r.best+'%')+'</p></section>';
 }
 byId('main').innerHTML=h;byId('lab-mode42').onchange=e=>selectLab42('mode',e.target.value);byId('lab-level42').onchange=e=>selectLab42('level',e.target.value);byId('lab-scope42').onchange=e=>selectLab42('scope',e.target.value);
 if(p.length)byId('lab-id42').onchange=e=>selectLab42('id',e.target.value);
 if((p.length||locked42)&&q&&!locked42)byId('draft42').onchange=e=>persistDraft42(e.target.value)
}
function audit42(){let bad=samples42.filter(q=>!q.zh||!q.py||!q.vi||!q.hint||!Number.isInteger(q.level)||q.level<1||q.level>9||normalize42(q.zh).length>350||!normalize42(q.zh).length);return {total:samples42.length,original:writing42.length,bad:bad.map(q=>q.id),unique:new Set(samples42.map(q=>q.id)).size}}
function panel42(){let a=stats42();return '<section class="card panel40"><div><h2>Luyện chép và dịch · 4.2</h2><p>84 câu mẫu · '+a.count+' bài đã kiểm tra · '+a.wrong+' mục cần luyện lại.</p></div><div class="actions26">'+button39('lab42','Mở phòng luyện','')+'<button class="btn outline" onclick="openWrong42()">Ôn câu chưa khớp</button></div></section>'}
const homeBefore42=renderHome;renderHome=function(){homeBefore42();let m=byId('main');m.innerHTML=m.innerHTML.replace('Phiên bản 4.1 ·','Phiên bản 4.2 ·').replace('<div class="metricgrid39">',panel42()+'<div class="metricgrid39">')};
const dashboardBefore42=renderDashboard39;renderDashboard39=function(){dashboardBefore42();byId('main').insertAdjacentHTML('beforeend',panel42())};
const auditBefore42=renderAudit39;renderAudit39=function(){auditBefore42();let a=audit42();byId('main').insertAdjacentHTML('beforeend','<section class="card"><h2>Kiểm tra 4.2</h2><p>'+a.total+' câu mẫu · '+a.original+' câu mới · '+a.unique+' ID riêng · '+a.bad.length+' lỗi cấu trúc.</p><p>Mức HSK là tham khảo; so trùng ký tự không xác nhận ngữ pháp hay khả năng dịch.</p></section>')};
