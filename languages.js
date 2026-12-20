// Heading breaks, intro, Patreon, interval, WeChat, instructions, download,
// thanks, theme choices, original brightness, language label.
const translations = {
  'zh-TW': ['支持我的|開源專案','我是 LRolinx，喜歡開發桌面工具，也做遊戲實驗。如果我的程式幫到了你，歡迎請我喝杯咖啡。','透過 Patreon 贊助','每月','微信讚賞','用微信掃描，或儲存後從相簿辨識','儲存讚賞碼','感謝你的支持，贊助完全自願。','亮色','跟隨系統','暗色','外觀','原始亮度','語言'],
  ja: ['オープンソース|開発を応援','LRolinx です。デスクトップツールや実験的なゲームを作っています。お役に立てたら、コーヒーを一杯ごちそうしてください。','Patreon で応援','月額','WeChat','WeChat でスキャンするか、保存した画像を読み込んでください。','コードを保存','ご支援ありがとうございます。支援は任意です。','ライト','システム設定','ダーク','外観','元の明るさ','言語'],
  ko: ['오픈 소스|개발 후원하기','안녕하세요, LRolinx입니다. 데스크톱 도구와 실험적인 게임을 만듭니다. 제 코드가 도움이 됐다면 커피 한 잔으로 응원해 주세요.','Patreon에서 후원','월','WeChat','위챗에서 스캔하거나 저장한 이미지를 불러오세요.','코드 저장','자발적인 후원에 감사드립니다.','라이트','시스템 설정','다크','테마','원래 밝기','언어'],
  es: ['Apoya mis|proyectos|de código abierto','Soy LRolinx. Creo herramientas de escritorio y experimento con videojuegos. Si mi código te ha servido, puedes invitarme a un café.','Apoyar en Patreon','mes','WeChat','Escanea con WeChat o abre la imagen guardada.','Guardar código','Gracias por tu apoyo. Aportar es opcional.','Claro','Sistema','Oscuro','Tema','Brillo original','Idioma'],
  fr: ['Soutenez mes|projets|open source','Je suis LRolinx. Je crée des outils de bureau et des jeux expérimentaux. Si mon code vous a été utile, vous pouvez m’offrir un café.','Soutenir sur Patreon','mois','WeChat','Scannez avec WeChat ou ouvrez l’image enregistrée.','Enregistrer le code','Merci pour votre soutien. Tout don est facultatif.','Clair','Système','Sombre','Thème','Luminosité d’origine','Langue'],
  de: ['Unterstütze|meine Open-|Source-Projekte','Ich bin LRolinx. Ich entwickle Desktop-Tools und experimentiere mit Spielen. Wenn dir mein Code hilft, kannst du mir einen Kaffee spendieren.','Auf Patreon fördern','Monat','WeChat','Mit WeChat scannen oder das gespeicherte Bild öffnen.','Code speichern','Danke für deine freiwillige Unterstützung.','Hell','System','Dunkel','Design','Originalhelligkeit','Sprache'],
  pt: ['Apoie meus|projetos de|código aberto','Sou LRolinx. Crio ferramentas para computador e jogos experimentais. Se meu código ajudou você, que tal me pagar um café?','Apoiar no Patreon','mês','WeChat','Escaneie com o WeChat ou abra a imagem salva.','Salvar código','Obrigado pelo apoio. A contribuição é opcional.','Claro','Sistema','Escuro','Tema','Brilho original','Idioma'],
  ru: ['Поддержите|мои открытые|проекты','Я LRolinx. Создаю программы для компьютера и экспериментирую с играми. Если мой код вам помог, можете угостить меня кофе.','Поддержать на Patreon','мес.','WeChat','Отсканируйте код в WeChat или откройте сохранённое изображение.','Сохранить код','Спасибо за добровольную поддержку!','Светлая','Как в системе','Тёмная','Тема','Исходная яркость','Язык']
};
const selector = document.querySelector('#lang');
const menu = document.querySelector('#languages');
const choices = [...menu.querySelectorAll('button')];
const follow = choices[0];
const languageName = code => choices.find(b=>b.dataset.lang===code)?.textContent;
const altNodes = [...document.querySelectorAll('[data-en]')];
const english = altNodes.map(n=>n.innerHTML);
function detect(){
  for(const locale of navigator.languages.length ? navigator.languages : [navigator.language]){
    const code=locale.split('-')[0].toLowerCase();
    if(code==='zh')return /-(Hant|TW|HK|MO)\b/i.test(locale)?'zh-TW':'zh-CN';
    if(code==='en'||Object.hasOwn(translations,code))return code;
  }
  return 'en';
}
let selected=preference('lang','auto');
if(!languageName(selected))selected='auto';
function localize(){
  const lang=selected==='auto'?detect():selected;
  root.lang=lang;
  const t=translations[lang];
  const zh=lang==='zh-CN';
  if(t){
    const [first,accent,last]=t[0].split('|');
    const em=document.createElement('em');
    em.textContent=accent;
    altNodes[0].replaceChildren(first,document.createElement('br'),em);
    if(last)altNodes[0].append(document.createElement('br'),last);
    altNodes.slice(1).forEach((n,i)=>n.textContent=t[i+1]);
    document.querySelector('h1[data-en]').style.fontSize='';
  }else if(!zh){
    altNodes.forEach((n,i)=>n.innerHTML=english[i]);
  }
  document.title=zh?'支持 LRolinx':t?'LRolinx · '+t[0].replaceAll('|',' '):'Sponsor LRolinx';
  const labels=t?t.slice(8):zh?['亮色','跟随系统','暗色','外观','原始亮度','语言']:['Light','System','Dark','Theme','Original brightness','Language'];
  follow.textContent=labels[1];
  const current=languageName(lang);
  selector.querySelector('span').textContent=current;
  selector.title=labels[5]+' · '+current;
  selector.setAttribute('aria-label',selector.title);
  menu.setAttribute('aria-label',labels[5]);
  choices.forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===selected));
  document.querySelector('.modes').setAttribute('aria-label',labels[3]);
  buttons.forEach((b,i)=>{b.title=labels[i];b.setAttribute('aria-label',labels[i])});
  qr.title=(zh?'微信赞赏码':'WeChat')+' · '+labels[4];
  qr.setAttribute('aria-label',qr.title);
  document.querySelector('.eyebrow').textContent='GITHUB / LROLINX';
}
function toggleMenu(open,restore=false){
  menu.hidden=!open;
  selector.setAttribute('aria-expanded',String(open));
  if(open)menu.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  if(restore)selector.focus({preventScroll:true});
}
selector.onclick=()=>toggleMenu(menu.hidden);
for(const b of choices){
  if(b!==follow)b.lang=b.dataset.lang;
  b.onclick=()=>{
    selected=b.dataset.lang;
    save('lang',selected);
    localize();
    toggleMenu(false,true);
  };
}
const languageBox=selector.parentElement;
languageBox.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!menu.hidden){e.preventDefault();toggleMenu(false,true);return}
  const step={ArrowDown:1,ArrowUp:-1,ArrowLeft:-1,ArrowRight:1}[e.key];
  if(!step)return;
  e.preventDefault();
  if(menu.hidden){toggleMenu(true);return}
  choices[(choices.indexOf(e.target)+step+choices.length)%choices.length].focus();
});
function dismiss(e){
  if(!menu.hidden&&!languageBox.contains(e.target))toggleMenu(false);
}
document.addEventListener('pointerdown',dismiss);
document.addEventListener('focusin',dismiss);
window.addEventListener('languagechange',localize);
localize();
