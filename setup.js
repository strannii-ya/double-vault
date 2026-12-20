'use strict';
(()=>{
const $=id=>document.getElementById(id), q=Quest;
const init=q.fromHash(), restored=q.unpack(init.get('plan'));
function loadDraft(){
 const raw=q.read('draft');
 if(!raw.startsWith('{'))return q.unpack(raw);
 try{const saved=JSON.parse(raw);return q.check(saved,true)?saved:null}catch{return null}
}
let data=restored||loadDraft()||q.fresh(), current=1, timer;
if(!restored&&data.date<q.today())data.date=q.today();
const artwork=new Image();
artwork.onload=()=>houseInk(artwork,$('houseArt'));
artwork.src='house.webp';
const defaultHint=$('hint').textContent;
$('installHelp').append(document.querySelector('#page3 .install').cloneNode(true));
const base=new URL('./',location.href).href;
const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text!=null)el.textContent=text;if(cls)el.className=cls;return el};
const icon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 21l1-6L17 2l5 5L9 20zm1-6 5 5m5-15 5 5"/></svg>';
function toast(text){clearTimeout(timer);$('toast').textContent=text;timer=setTimeout(()=>$('toast').textContent='',3600)}
function openPanel(id){
 for(const name of ['instructions','manual','confirm'])$(name).hidden=id!==name;
 $('info').showModal()
}
$('dismiss').onclick=()=>$('info').close();
$('how').onclick=()=>openPanel('instructions');
function confirmAction(title,body,accept,fn){
 $('confirmTitle').textContent=title;$('confirmHelp').textContent=body;$('accept').textContent=accept;
 $('accept').onclick=()=>{$('info').close();fn()};openPanel('confirm')
}
async function copy(url,friends=false){
 const label=friends?'Ссылка для друзей':'Ссылка для ребёнка';
 try{await navigator.clipboard.writeText(url);toast(label+' скопирована')}catch{
  $('manualTitle').textContent=label;$('manualURL').value=url;openPanel('manual');$('manualURL').select()
 }
}
async function share(url,friends=false){
 if(navigator.share){
  try{await navigator.share({title:'Тайна нарисованного дома',text:friends?'Домашний квест для детей. Настройте игру и распечатайте карточки.':'Тайна нарисованного дома. Секретное задание для тебя!',url});return}
  catch(e){if(e.name==='AbortError')return}
 }
 await copy(url,friends)
}
$('friends').onclick=()=>share(base,true);
$('send').hidden=!navigator.share;
function remember(){
 if(q.check(data,true))q.write('draft',q.check(data)?q.pack(data):JSON.stringify(data))
}
function fields(){
 $('player').value=data.name;$('day').value=data.date;
 document.querySelectorAll('input[name=kind]').forEach(input=>{
  input.checked=(input.value==='music')===data.notes;
  input.closest('label').classList.toggle('selected',input.checked)
 })
}
function readFields(){
 data.name=$('player').value.trim().replace(/\s+/g,' ');data.date=$('day').value;
 data.notes=document.querySelector('input[name=kind]:checked').value==='music';
 document.querySelectorAll('input[name=kind]').forEach(i=>i.closest('label').classList.toggle('selected',i.checked));
 $('error').hidden=true;remember()
}
$('page1').addEventListener('input',readFields);
$('page1').addEventListener('change',readFields);
function show(n,scroll=true){
 current=n;
 for(const k of [1,2,3])$('page'+k).hidden=k!==n;
 document.querySelectorAll('nav button').forEach(b=>{
  b.classList.toggle('done',Number(b.dataset.go)<n);
  if(Number(b.dataset.go)===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')
 });
 $('error').hidden=true;
 document.body.classList.toggle('later',n!==1);
 if(n===3)result();
 if(scroll)window.scrollTo({top:0,behavior:'instant'})
}
function error(n,el,msg){
 show(n,false);
 $('error').textContent=msg;$('error').hidden=false;toast(msg);
 if(el){el.focus();el.scrollIntoView({block:'center'})}
}
function go(n){
 if(current===1)readFields();
 if(n!==1){
  if(!q.validName(data.name))return error(1,$('player'),'Напишите короткое имя буквами или оставьте поле пустым.');
  if(!q.validDate(data.date))return error(1,$('day'),'Выберите дату игры с 2000 по 2099 год.')
 }
 if(n===3){
  const seen=new Set();
  for(const [i,v] of data.route.entries()){
   const [,label,riddle]=q.place(v);
   const dup=seen.has(label.trim().toLowerCase());
   if(!label.trim()||!riddle.trim()||dup){
    rows[i].toggle(true);
    return error(2,rows[i].root.querySelector(!riddle.trim()&&label.trim()?'textarea':'input')||rows[i].select,dup?'Для каждой карточки и подарка нужно своё место.':'Заполните место и загадку или выберите готовый тайник.')
   }
   seen.add(label.trim().toLowerCase())
  }
  if(!q.check(data))return error(2,null,'Проверьте текст своих тайников.')
 }
 remember();show(n)
}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
function createRow(i){
 const root=make('div',null,i===8?'row gift':'row');
 const top=make('div',null,'rowmain'),label=make('label',null,'num');
 label.htmlFor='place'+i;
 if(i===8)label.innerHTML='<svg><use href="#parcel"/></svg>';else label.textContent=i+1;
 const select=make('select');select.id=label.htmlFor;
 const where=i===8?'Подарок':'Карточка № '+(i+1);
 select.setAttribute('aria-label',where);
 const used=make('optgroup');used.label='Поменять местами';
 const edit=make('button');edit.innerHTML=icon;edit.setAttribute('aria-label','Загадка и место · '+where);
 const body=make('div',null,'explain');body.id='explain'+i;edit.setAttribute('aria-controls',body.id);
 function toggle(open){
  body.hidden=!open;edit.setAttribute('aria-expanded',String(open));
  if(open&&Array.isArray(data.route[i]))body.querySelector('input')?.focus()
 }
 function options(){
  const key=data.route[i];select.replaceChildren();used.replaceChildren();
  for(const [id,[name]] of Object.entries(q.spots)){
   const other=data.route.indexOf(id);
   if(other<0||other===i)select.add(new Option(name,id));
   else used.append(new Option(name+' · '+(other===8?'подарок':'№ '+(other+1)),id))
  }
  select.add(new Option(Array.isArray(key)&&key[0]||'Свой тайник…','*'));
  if(used.childElementCount)select.append(used);
  select.value=typeof key==='string'?key:'*'
 }
 function details(){
  const key=data.route[i],[,name,text]=q.place(key);body.replaceChildren();
  if(typeof key==='string'){
   const customize=make('button','Изменить текст','link');
   customize.onclick=()=>{data.route[i]=[name,text];details();sync();remember();toggle(true)};
   body.append(make('p',text),make('p',name),customize)
  }else{
   const group=make('div',null,'custom');
   for(const [j,tag] of ['input','textarea'].entries()){
    const l=make('label',j?'Загадка для ребёнка':'Точное место для подсказки');
    const field=make(tag);field.maxLength=j?104:36;field.value=key[j];if(j)field.rows=3;
    field.placeholder=j?'У меня четыре лапы и мягкое брюхо…':'Под плюшевым медведем';
    const count=make('span',null,'counter');count.setAttribute('aria-hidden','true');
    const updateCount=()=>{
     count.textContent=field.value.length+' / '+field.maxLength;
     count.classList.toggle('full',field.value.length>=field.maxLength)
    };
    updateCount();field.oninput=()=>{
     key[j]=field.value.replace(/\s+/g,' ').trim();
     if(!j)select.selectedOptions[0].textContent=key[j]||'Свой тайник…';
     updateCount();$('error').hidden=true;remember()
    };
    l.prepend(count);l.append(field);group.append(l)
   }
   body.append(group)
  }
 }
 edit.onclick=()=>toggle(body.hidden);
 select.onchange=()=>{
  const val=select.value,other=data.route.indexOf(val),prev=data.route[i];
  if(other>=0&&other!==i){data.route[other]=prev;rows[other].details();rows[other].toggle(Array.isArray(prev));toast('Тайники поменялись местами')}
  data.route[i]=val==='*'?['','']:val;sync();details();toggle(val==='*');remember()
 };
 top.append(label,select,edit);root.append(top,body);$('route').append(root);
 options();details();toggle(false);return {select,root,toggle,details,options}
}
const rows=Array.from({length:9},(_,i)=>createRow(i));
function sync(){rows.forEach(row=>row.options());$('error').hidden=true}
function rebuild(){
 sync();rows.forEach(r=>{r.details();r.toggle(false)});
 fields();remember()
}
$('defaults').onclick=()=>confirmAction('Вернуть тайники?','Свои загадки и места заменятся готовым маршрутом. Дата, имя и набор заданий сохранятся.','Вернуть маршрут',()=>{data.route=[...q.original];rebuild();show(2)});
$('new').onclick=()=>confirmAction('Подготовить новую игру?','Мы очистим эту форму. Ранее отправленные ссылки продолжат работать.','Новая игра',()=>{data=q.fresh();rebuild();show(1)});
function result(){
 const info=q.describe(data),url=q.link('play.html',data);
 const src='family/'+(data.notes?'notes':'cards');
 $('print').href=q.link('print.html',data);
 $('preview').href=$('pdf').href=src+'.pdf';$('thumb').src=src+'.png';
 $('readyName').textContent=[data.name,info.long,data.notes?'С нотами':'С рисунками'].filter(Boolean).join(' · ');
 const a=$('answers');a.replaceChildren(make('p','Первый замок · '+info.date+' → '+info.first));
 for(let i=0;i<8;i++){
  const row=make('div');row.append(make('b',(i+1)+' '+q.signs[i]),make('span',q.place(data.route[i])[1]),make('strong',q.codes[i]));a.append(row)
 }
 a.append(make('p','Последний замок · □ ☆ ○ + ♡ △ → '+info.last),make('p','Подарок — '+q.place(data.route[8])[1]));
 $('test').href=url+'&preview=1';$('copy').onclick=()=>copy(url);$('send').onclick=()=>share(url);
 let svg='';
 try{svg=window.questQR(url)}catch{}
 $('qr').innerHTML=svg;$('qr').hidden=!svg;
 $('hint').textContent=svg?defaultHint:'Для длинной ссылки используйте кнопку копирования. Если меняете настройки, отправьте новую ссылку.';
 $('plan').open=false
}
fields();remember();show(restored?3:1,false);
if(init.has('plan')){
 if(!restored)toast('Не удалось прочитать настройки. Проверьте маршрут.');
 try{history.replaceState(null,'',location.pathname)}catch{}
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();
