/* Shared by the setup, the print view and the playable quest. No server-side state. */
const Quest=(()=>{
'use strict';
const spots={
 "p": [
  "Подушка",
  "Под подушкой на кровати",
  "По утрам на мне остаётся ямка от твоей головы. Приподними меня и загляни вниз."
 ],
 "m": [
  "Зеркало",
  "У нижнего края зеркала",
  "Подмигни двойнику за стеклом. Он тут же подмигнёт в ответ. Осмотри нижний край стекла."
 ],
 "b": [
  "Книжная полка",
  "Между книгами на полке",
  "Здесь сказки и приключения стоят в ряд, повернувшись к тебе корешками. Поищи между ними."
 ],
 "t": [
  "Телевизор",
  "Рядом с телевизором",
  "У меня много каналов, но по ним не ходят корабли. Всеми командует один пульт. Поищи рядом со мной."
 ],
 "s": [
  "Обувь",
  "Между ботинками в прихожей",
  "Два братца с язычками весь день шагают в ногу. Дома отдыхают у входа. Поищи между ними."
 ],
 "w": [
  "Подоконник",
  "На подоконнике со стороны комнаты",
  "Я похож на узкую полку. На мне можно вырастить целый сад, а за стеклом уже улица. Осмотри меня."
 ],
 "j": [
  "Куртка",
  "В кармане куртки в прихожей",
  "После прогулки я вишу у входа и отдыхаю. Проверь, куда ты прячешь руки, когда забываешь варежки."
 ],
 "c": [
  "Стул",
  "Под сиденьем обеденного стула",
  "За обедом ты опираешься спиной на мою спинку. Загляни под моё сиденье."
 ],
 "f": [
  "Холодильник",
  "В холодильнике на нижней полке",
  "На кухне я храню кусочек зимы. Откроешь дверцу — зажжётся свет. Посмотри на нижней полке."
 ],
 "d": [
  "Диван",
  "Между спинкой и сиденьем дивана",
  "На мне можно и растянуться во весь рост, и посидеть втроём. Поищи между спинкой и сиденьем."
 ],
 "a": [
  "Рюкзак",
  "Внутри рюкзака",
  "У меня две лямки. В дорогу я беру твои вещи, а ты берёшь меня на спину. Загляни внутрь."
 ],
 "o": [
  "Игрушки",
  "Среди игрушек",
  "Где плюшевый медведь может подружиться с роботом, а динозавр — прокатиться на машинке? Поищи там."
 ],
 "l": [
  "Полотенце",
  "За полотенцем для рук",
  "Чем лучше я сушу твои ладони, тем мокрее становлюсь. Загляни за меня."
 ],
 "n": [
  "Письменный стол",
  "На столе для занятий",
  "Где ты раскрываешь тетрадь, даёшь ручке побегать по строчкам и решаешь задачки? Осмотри это место."
 ],
 "y": [
  "Пианино",
  "На подставке для нот у пианино",
  "По моим чёрным и белым ступенькам бегают пальцы. Поищи там, куда ставят ноты."
 ],
 "g": [
  "Банка с фасолью",
  "В банке с сухой фасолью, под крышкой",
  "Моё имя состоит из двух нот, а из меня варят суп. Найди на кухне, где хранят эти сухие бобы."
 ],
 "u": [
  "Зонт",
  "Рядом со сложенным зонтом",
  "Я складная крыша на одной ножке. В дождь меня берут на прогулку. Поищи рядом со мной."
 ],
 "h": [
  "Шкаф с одеждой",
  "Внизу шкафа под висящей одеждой",
  "За дверцами прячутся плечики без голов и рукава без рук. Поищи внизу, под рукавами."
 ],
 "r": [
  "Часы",
  "Рядом с часами со стрелками",
  "Две стрелки бегут по кругу. Длинная за час делает целый круг, а короткая едва сдвигается. Поищи рядом."
 ],
 "k": [
  "Кружка",
  "В пустой кружке на кухне",
  "У меня есть ручка, за которую ты берёшься, чтобы сделать глоток чая или какао. Загляни внутрь."
 ],
 "z": [
  "Настольная игра",
  "В коробке с настольной игрой",
  "У фишек и кубика есть общий дом с крышкой. Из него они выходят на игровое поле. Загляни к ним домой."
 ],
 "e": [
  "Коврик у входа",
  "Под ковриком в прихожей",
  "Я встречаю гостей в прихожей и забираю с подошв уличную пыль. Приподними мой уголок."
 ],
 "i": [
  "Пенал",
  "В пенале",
  "Я тесный домик для ручек, карандашей и ластика. На уроке меня кладут на парту. Загляни внутрь."
 ],
 "v": [
  "Носки",
  "Среди чистых носков",
  "После стирки эти пары иногда теряют друг друга. Поищи там, где они ждут, пока их наденут на ноги."
 ],
 "x": [
  "Шапка",
  "Внутри шапки",
  "На улице я прячу твои уши от мороза и порчу причёску. Загляни туда, где обычно твоя макушка."
 ]
};
const original='pmbtswjcf';
const signs=['△','○','□','+','♡','☾','☆','◇'];
const codes=['536274','841629','417283','318456','952714','682937','ФАСОЛЬ','290538'];
const months='января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ');
function today(){
 const d=new Date(),two=n=>String(n).padStart(2,'0');
 return [d.getFullYear(),two(d.getMonth()+1),two(d.getDate())].join('-')
}
function fresh(){return {name:'',date:today(),notes:false,route:[...original]}}
function validName(n){return typeof n==='string'&&n.length<=16&&(!n||/^[\p{L}]+(?:[ -][\p{L}]+)*$/u.test(n))}
function validDate(v){if(typeof v!=='string'||!/^20\d\d-\d\d-\d\d$/.test(v))return false;const d=new Date(v+'T00:00:00Z');return !isNaN(+d)&&d.toISOString().slice(0,10)===v}
function place(x){return Array.isArray(x)?['Свой тайник',x[0],x[1]]:spots[x]}
function check(o,partial=false){
 if(!o||!validDate(o.date)||!validName(o.name)||typeof o.notes!=='boolean'||!Array.isArray(o.route)||o.route.length!==9)return false;
 const clean=(s,n)=>typeof s==='string'&&(partial||s.trim())&&s.length<=n&&!/[\x00-\x1f\x7f]/.test(s);
 if(!o.route.every(v=>typeof v==='string'?v.length===1&&Object.hasOwn(spots,v):Array.isArray(v)&&v.length===2&&clean(v[0],36)&&clean(v[1],104)))return false;
 return partial||new Set(o.route.map(p=>place(p)[1].trim().toLowerCase())).size===9
}
function describe(o){
 const [y,m,d]=o.date.split('-'),date=d+'.'+m+'.'+y;
 return {date,long:+d+' '+months[+m-1]+' '+y,stamp:d+'/'+m,first:d+m+y.slice(-2),last:'372451',
  titles:[o.notes?'Нотный шифр':'Тайный шифр','Отражение','По следу','Радиоперехват','Двойники','Шесть часов',o.notes?'Две ноты':'Буквы вразброс','Последний замок'],
  help:[o.notes?'Найди первую ноту. Это соль, значит первая цифра — 5.':'Найди каждый рисунок в табличке внизу. У конверта цифра 5.',
  'Поверни карточку лицом к зеркалу. Читай отражение слева направо.',
  'Веди пальцем по светлой дорожке. Коснись пройденной клетки, чтобы вернуться.',
  'Пропусти первую цифру, запиши вторую. Дальше пропускай и записывай по очереди.',
  'Убери обе копии каждой парной цифры. Например, обе тройки.',
  'Вспомни, как сказать время днём. Например, 16 часов — это 4 часа дня.',
  o.notes?'Первая нота — фа. Вторая на ступеньку выше. Произнеси их слитно.':'Сначала найди букву с номером 1, потом с номером 2 и так до 6.',
  'Сначала введи шесть цифр с карточки. Знаки понадобятся на чердаке.'],
  methods:[o.notes?'Цифры по названиям нот':'Цифры под рисунками','Прочитать в зеркале','От луны до звезды','Каждая вторая цифра','Цифры без пары','Время по циферблату',o.notes?'Фа и соль':'Буквы по номерам','Код на карточке']
 }
}
function encode(bytes){
 return btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
}
function payload(o){
 if(!check(o))throw Error('invalid settings');
 return new TextEncoder().encode(JSON.stringify([1,o.name,o.date,+o.notes,o.route]))
}
// Keep the original token as the stable key for saved progress.
function pack(o){return encode(payload(o))}
function shareToken(o){
 const bytes=payload(o),plain=encode(bytes);
 if(typeof QuestZip==='undefined'||!o.route.some(Array.isArray))return plain;
 const zipped='z'+encode(QuestZip.deflate(bytes,{level:9}));
 return zipped.length<plain.length?zipped:plain
}
function expand(bytes){
 const stream=new QuestZip.Inflate({windowBits:15,chunkSize:8192});
 // A valid route fits in one chunk. Reject oversized or incomplete input.
 let result;
 stream.onData=chunk=>{
  if(result||chunk.length>=8192)throw Error('oversized settings');
  result=chunk
 };
 if(!stream.push(bytes,false)||!stream.ended||stream.err||stream.strm.avail_in||!result)throw Error('invalid link');
 return result
}
function unpack(token){
 try{
  if(!token||token.length>8500||!/^[\w-]+$/.test(token))return null;
  const zipped=token[0]==='z',body=zipped?token.slice(1):token;
  const bytes=Uint8Array.from(atob(body.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  if(encode(bytes)!==body)return null;
  const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(zipped?expand(bytes):bytes));
  if(!Array.isArray(data)||data.length!==5||data[0]!==1||![0,1].includes(data[3]))return null;
  const o={name:data[1],date:data[2],notes:!!data[3],route:data[4]};
  return check(o)?o:null
 }catch{return null}
}
const fromHash=()=>new URLSearchParams(location.hash.slice(1));
function link(file,o){const url=new URL(file,location.href);url.hash='q='+shareToken(o);return url.href}
function read(key){try{return localStorage.getItem('house.'+key)||''}catch{return ''}}
function write(key,v){try{localStorage.setItem('house.'+key,v)}catch{}}
function game(){
 const p=fromHash(),token=p.get('q');
 if(token!==null)return unpack(token);
 if(p.has('to')){const o=fresh();if(validName(p.get('to')))o.name=p.get('to');return o}
 return unpack(read('lastGame'))||fresh()
}
return {spots,original,signs,codes,today,validName,validDate,fresh,place,check,describe,pack,unpack,fromHash,link,read,write,game}
})();
