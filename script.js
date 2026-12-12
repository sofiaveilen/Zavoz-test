// ===== ВОПРОСЫ (формулировки без изменений) =====
const QUESTIONS = [
 {q:"Почему мне понравился Тимур поворотник?", a:["он был очень красивый","он ростом как мой папа","мне понравился изначально солопов","он похож на никитоса из кракова"], s:{e:"🔄🧍‍♂️🏔️",t:"Тимур Поворотник × Никитос",c:["#ff2e93","#7a2cff"]}},
 {q:"Продолжи фразу: вот я возьму мохито если оно будет стоить…", a:["3 евро","бесплатно","5 евро","до 8 евро"], s:{e:"🍹💶💃",t:"Мохито, евро и мемная Зендея",c:["#19e3ff","#7a2cff"]}},
 {q:"Где лечили маму одного из орлов?", a:["нова клиника","гэлиос","стоматология солоповых","у мамы артема титкова"], s:{e:"🏥🦅🩺",t:"Клиника с орлами",c:["#ffe600","#ff7a00"]}},
 {q:"Сережка Кати баунти?", a:["Никитос (голден сэндс)","Назар Шахтер","Костя","Ваня Дикий"], s:{e:"💍🍫🐗",t:"Ваня Дикий в деле",c:["#ff7a00","#ff2e93"]}},
 {q:"___ красивый, ___ отличная, ___ замечательное, что пропущено?", text:true, s:{e:"🌅👯✨",t:"Три красивых слова",c:["#7a2cff","#19e3ff"]}},
 {q:"Какой фильм говорил посмотреть Скайлер?", a:["спайдер мен с зендеей","бетмен","звездные войны","осд"], s:{e:"🦇🍿🕷️",t:"Бэтмен и Зендея в кино",c:["#1a0b33","#7a2cff"]}},
 {q:"и когда ___ ___ и усик ещё брбрбам был - что пропущено?", a:["Хайлайты боксировали","хайвейты боксировали","хейвейды кикбоксировали","хайвейты танцевали"], s:{e:"🥊🏟️🔔",t:"Боксёрский ринг",c:["#ff2e93","#ffe600"]}},
 {q:"Что делать в двух словах если у меня кризис?", a:["боксировать","ананас","остановись, проанализируй","страдать"], s:{e:"🔧😱🍍",t:"Паша Техник: кризис",c:["#ff7a00","#7a2cff"]}},
 {q:"Кто писал «всем привет, кате 🖕🏾»?", a:["саркис","олег","сама катя","даня сларк"], s:{e:"💌🖕🏾🕶️",t:"Скалли Милано одобряет",c:["#19e3ff","#ff2e93"]}},
 {q:"Кто за нами шел во время фразы «Соня ПРИВЕТ»?", a:["моньков","монькова","машкина","Альберт"], s:{e:"👋🚶‍♂️👀",t:"Соня, привет! Моньков рядом",c:["#ffe600","#19e3ff"]}},
 {q:"С кем мы будем жить в турции в одном номере?", a:["друг с другом","втроем с Тимуром поворотником","с лехой южным","с Никой гелетой в стиральной машинке и Саркисом на мотоцикле"], s:{e:"🇹🇷🧺🏍️",t:"Турция: стиралка и мотоцикл",c:["#ff2e93","#ff7a00"]}},
 {q:"Кто админ трухи?", a:["катя баунти","Тимур поворотник","катя батончик джэк","катя ждёт 2 года"], s:{e:"🍫💻🛠️",t:"Катя Баунти и админка",c:["#7a2cff","#ff2e93"]}},
 {q:"Ешь молись __?", a:["люби","еби","беги","пидор"], s:{e:"🍝🙏❤️",t:"«Ешь, молись, люби»: мемная обложка",c:["#ffe600","#ff2e93"]}},
 {q:"Самый верный знакомый?", a:["альберт","альберт","Альберт","кирпокс"], s:{e:"👑🕴️💎",t:"АЛЬБЕРТ. Максимум пафоса",c:["#1a0b33","#ffe600"]}},
 {q:"Я посадил __?", a:["дерево","ричарда","сережу Марченко","Катю баунти"], s:{e:"🌳🪴🧑‍🌾",t:"Ричард и дерево",c:["#19e3ff","#00c46a"]}},
 {q:"Сколько лет моему Привату?", a:["2 года","3,5 года","1,5 года","4 года"], s:{e:"📱💳🏦",t:"Приват на телефоне",c:["#00c46a","#19e3ff"]}},
 {q:"Почему мы шлюхи?", a:["потому что","ты у меня под шконкой и мы всех срем","я у тебя под шконкой и мы всех срем","честно сама не помню"], s:{e:"👯‍♀️🎉🥳",t:"Мемная компания друзей",c:["#ff2e93","#7a2cff"]}},
 {q:"Как будет называться наша следующая книга?", a:["перезавоз","завоз Катюхи и сферчика 2","перезавоза не существует","завозище"], s:{e:"📕🚫📚",t:"«Перезавоза не существует»",c:["#ff7a00","#1a0b33"]}}
];

// ===== ПРАВИЛЬНЫЕ ОТВЕТЫ (отдельно от вопросов; индекс варианта 0=А, 1=Б, 2=В, 3=Г) =====
const CORRECT = [3,2,1,3,null,1,1,3,3,0,3,3,1,2,1,1,0,2];
const Q5_WORDS = ["закат","компания","настроение"];

const COMMENTS = [
 {max:5, t:"ТЫ не завоз 💀"},
 {max:10, t:"ну катюх айда 😏"},
 {max:14, t:"Кать. 😐"},
 {max:17, t:"Легенда, пришита. Айда. 😎"},
 {max:18, t:"ТЫ и есть завоз, айда пацаны 👑🔥"}
];

const $ = id => document.getElementById(id);
let cur = 0, score = 0, picked = null;

// фон с плавающими эмодзи
(function(){const bg=$("bg");"🦇🥤🥊🍫🌅🏍️🧺🍹✨🍍".split(/(?:)/u).forEach((e,i)=>{for(let k=0;k<2;k++){const s=document.createElement("span");s.textContent=e;s.style.left=Math.random()*95+"%";s.style.animationDelay=(-Math.random()*12)+"s";s.style.animationDuration=(10+Math.random()*10)+"s";bg.appendChild(s);}});})();

function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));$(id).classList.add("active");window.scrollTo(0,0);}

function norm(s){return s.toLowerCase().replace(/ё/g,"е").trim();}
function checkText(v){
  const words = norm(v).split(/[\s,;.]+/).filter(Boolean);
  return Q5_WORDS.every(w => words.includes(w));
}

function render(){
  const d = QUESTIONS[cur];
  picked = null;
  $("counter").textContent = `Вопрос ${cur+1} из ${QUESTIONS.length}`;
  const p = Math.round(cur/QUESTIONS.length*100);
  $("pct").textContent = p+"%"; $("barFill").style.width = p+"%";
  $("scene").style.setProperty("--c1", d.s.c[0]); $("scene").style.setProperty("--c2", d.s.c[1]);
  $("scene").innerHTML = `<span class="emo">${d.s.e}</span><span class="cap">${d.s.t}</span>`;
  $("qtext").textContent = d.q;
  const box = $("answers"); box.innerHTML = "";
  const L = ["А","Б","В","Г"];
  if(d.text){
    box.hidden = true; $("textWrap").hidden = false; $("textInput").value = "";
  } else {
    box.hidden = false; $("textWrap").hidden = true;
    d.a.forEach((t,i)=>{
      const b = document.createElement("button");
      b.className = "ans"; b.type = "button"; b.textContent = `${L[i]}) ${t}`;
      b.onclick = () => { picked = i; box.querySelectorAll(".ans").forEach(x=>x.classList.remove("sel")); b.classList.add("sel"); $("nextBtn").disabled = false; };
      box.appendChild(b);
    });
  }
  $("nextBtn").disabled = true;
  $("nextBtn").textContent = cur === QUESTIONS.length-1 ? "ПОКАЗАТЬ РЕЗУЛЬТАТ" : "ДАЛЕЕ";
  const c = $("card"); c.classList.remove("swap"); void c.offsetWidth; c.classList.add("swap");
}

$("textInput").addEventListener("input", e => { $("nextBtn").disabled = !e.target.value.trim(); });
$("textInput").addEventListener("keydown", e => { if(e.key==="Enter" && !$("nextBtn").disabled) $("nextBtn").click(); });

$("nextBtn").onclick = () => {
  const d = QUESTIONS[cur];
  if(d.text){ if(checkText($("textInput").value)) score++; }
  else if(picked === CORRECT[cur]) score++;
  cur++;
  cur < QUESTIONS.length ? render() : finish();
};

function finish(){
  const total = QUESTIONS.length, pct = Math.round(score/total*100);
  show("result");
  $("percent").textContent = pct+"%";
  $("verdict").textContent = COMMENTS.find(c => score <= c.max).t;
  $("trophy").textContent = score===18 ? "👑" : score>=15 ? "🏆" : score>=11 ? "🥈" : score>=6 ? "🥉" : "💀";
  let n = 0; $("scoreNum").textContent = 0;
  const t = setInterval(()=>{ n++; $("scoreNum").textContent = n; if(n>=score) clearInterval(t); }, 70);
  if(score===0) $("scoreNum").textContent = 0;
}

function start(){ cur = 0; score = 0; show("quiz"); render(); }
$("startBtn").onclick = start;
$("againBtn").onclick = start;

$("shareBtn").onclick = async () => {
  const pct = Math.round(score/QUESTIONS.length*100);
  const text = `Я прошла ЗАВОЗ ТЕСТ: ${score}/18 (${pct}%) — ${$("verdict").textContent}\nПройди и ты:`;
  const url = location.href.split("#")[0];
  try{
    if(navigator.share){ await navigator.share({title:"ЗАВОЗ ТЕСТ", text, url}); return; }
    await navigator.clipboard.writeText(text+" "+url);
    toast("Скопировано! Кидай друзьям 🔥");
  }catch(e){ if(e && e.name!=="AbortError") toast("Не вышло поделиться, скопируй ссылку вручную"); }
};
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2500);}
