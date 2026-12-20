// A fixed seed keeps the horizon and stars in place across theme changes.
const scene = document.querySelector('.scene');
const [sky, light, mountains, hills, shore, forest] = scene.children;
const stars = sky.firstElementChild;
const scenery = [light, mountains, hills, shore, forest];
const streak=document.createElement('canvas');
sky.after(streak);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let animation=0;
function draw(){
  cancelAnimationFrame(animation);
  const dark = root.dataset.theme === 'dark';
  const scale = scene.clientWidth < 760 ? 2 : 3;
  const w = Math.ceil(light.clientWidth/scale);
  const h = Math.ceil(light.clientHeight/scale);
  for(const layer of [...scenery,streak]){
    layer.width=w;
    layer.height=h;
  }
  // Cover the viewport corners at every angle without stretching the sky.
  const side=Math.ceil(Math.hypot(w,h));
  stars.width=stars.height=side;
  stars.style.width=stars.style.height=side*scale+'px';
  let c=stars.getContext('2d');
  let seed = 728;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function rect(x,y,a,b,color){
    c.fillStyle=color;
    c.fillRect(Math.floor(x),Math.floor(y),a,b);
  }
  const water=h-39-24/scale;
  const sun=Math.floor(w*.52), top=water-31;
  const sparks=[];
  for(let i=0;i<side*side/670;i++){
    const x=rand()*side,y=rand()*side;
    if(!dark)continue;
    rect(x,y,1,1,'rgba(197,211,255,'+(rand()*.45+.08)+')');
    if(i%3===0) sparks.push([Math.floor(x),Math.floor(y),i*.71,1.1+i%13*.13]);
    if(i%22===0){
      rect(x-1,y,3,1,'#ffdfa359');
      rect(x,y-1,1,3,'#ffdfa359');
    }
  }
  seed=729;
  c=light.getContext('2d');
  const glow=c.createRadialGradient(sun,top,4,sun,top,55);
  glow.addColorStop(0,dark?'#ffab6840':'#ffb76580');
  glow.addColorStop(1,'#ffbc6f00');
  rect(0,0,w,h,glow);
  const gold=dark?'#ffdc9d':'#ff994d';
  for(let y=-9;y<=9;y++){
    let r=Math.round(Math.sqrt(85-y*y));
    rect(sun-r,top+y,2*r+1,1,gold);
  }
  for(let i=0;i<30;i++){
    const x=rand()*w,y=water-rand()*30-12;
    rect(x,y,Math.round(rand()*28)+3,1,dark?'#ffc19a19':'#ffffff85');
  }
  function pine(x,y,size,color){
    rect(x,y-size,1,size+1,color);
    for(let j=2;j<size-1;j++){
      const r=Math.floor(j*.23*(j%4===0?.65:1));
      rect(x-r,y-size+j,r*2+1,1,color);
    }
  }
  const layers=dark?['#394162','#28334f','#1a253d','#0e172a']:['#c2b6bd','#8e99b0','#526a85','#20354c'];
  function ridge(k){
    let noise=0;
    for(let x=0;x<w;x++){
      noise=noise*.92+rand()*1.7-.85;
      const d=Math.abs(x/w-.52)*2;
      const peak=Math.abs(Math.sin(x*.031+k*2))*13+Math.sin(x*.09+k)*3;
      const rise=(k===3?28:31-k*8)*d+peak*(.2+d*.7);
      const y=Math.round(water+(k===3?40:4*k)-rise+noise);
      rect(x,y,1,h-y,layers[k]);
      if(k>=2&&rand()<.29)pine(x,y,Math.floor(4+d*rand()*(k===3?24:12)),layers[k]);
    }
  }
  c=mountains.getContext('2d');
  ridge(0);
  c=hills.getContext('2d');
  ridge(1);
  c=shore.getContext('2d');
  ridge(2);
  rect(0,water,w,h-water,dark?'#232e4a':'#93a6bb');
  for(let j=0;j<23;j++){
    for(let i=0;i<w/7;i++)rect(rand()*w,water+j,1+Math.round(rand()*9),1,rand()>.5?'#fff5d91f':'#101f4226');
    rect(sun+rand()*(j+4)-j/2-5,water+j,2+Math.floor(rand()*8),1,gold+'aa');
  }
  c=forest.getContext('2d');
  ridge(3);
  rect(0,water+18,w,h-water,layers[3]);
  if(reduced.matches||document.hidden)return;

  const skyInk=stars.getContext('2d');
  const trail=streak.getContext('2d');
  const lake=shore.getContext('2d');
  const ripples=Array.from({length:w},()=>[
    rand()*w, Math.floor(rand()*21), rand()*6.28, 1+rand()*2, 2+rand()*6
  ]);
  function shimmer(t){
    // Only repaint the strip of water beneath the shore.
    lake.fillStyle=dark?'#232e4a':'#93a6bb';
    lake.fillRect(0,water,w,23);
    for(const [x,y,phase,speed,length] of ripples){
      const wave=Math.sin(phase+t*speed);
      lake.fillStyle=phase<3?'#fff5d9':'#101f42';
      lake.globalAlpha=.06+.24*Math.pow((wave+1)/2,3);
      lake.fillRect(Math.floor(x+wave*2),water+y,Math.round(length),1);
    }
    for(let j=0;j<22;j++){
      const wave=Math.sin(j*12.1+t*2.4);
      const x=sun+Math.sin(j*4.1+t*.93)*(2+j*.38);
      lake.globalAlpha=.52+.29*wave;
      lake.fillStyle=gold;
      lake.fillRect(Math.round(x-3),water+j,Math.round(5+wave*3),1);
      lake.globalAlpha=Math.pow((1+Math.cos(t*3+j*2.41))/2,6)*.85;
      lake.fillStyle='#fff4ce';
      lake.fillRect(Math.round(x+wave*6),water+j,3,1);
    }
    lake.globalAlpha=1;
  }
  let next=4+Math.random()*4, meteor;
  function night(t){
    for(const [x,y,phase,speed] of sparks){
      skyInk.clearRect(x,y,1,1);
      skyInk.fillStyle='#e1eaff';
      skyInk.globalAlpha=.14+.7*Math.pow((1+Math.sin(t*speed+phase))/2,2);
      skyInk.fillRect(x,y,1,1);
    }
    if(t>=next){
      meteor={x:w*(.46+Math.random()*.28),y:Math.min(h*.17,45),start:t};
      next=t+16+Math.random()*22;
    }
    if(!meteor)return;
    trail.clearRect(0,0,w,h);
    const p=(t-meteor.start)/1.25;
    if(p>=1){meteor=null;return}
    const distance=Math.min(w*.32,145);
    const length=Math.min(40,distance*.42);
    for(let i=0;i<length;i++){
      const d=p*distance-i;
      if(d<0)break;
      trail.globalAlpha=Math.sin(Math.PI*p)*(1-i/length)**2;
      trail.fillStyle=i<3?'#fff2cb':'#b9d6ff';
      trail.fillRect(Math.round(meteor.x-d),Math.round(meteor.y+d*.49),2,i<2?2:1);
    }
  }
  let last=0,elapsed=0;
  function animate(now){
    animation=requestAnimationFrame(animate);
    const delta=now-last;
    if(delta<(meteor?30:65))return;
    elapsed+=Math.min(delta,100)/1000;
    last=now;
    if(dark)night(elapsed);
    shimmer(elapsed);
  }
  animation=requestAnimationFrame(animate);
}
reduced.addEventListener('change',draw);
document.addEventListener('visibilitychange',draw);
new ResizeObserver(draw).observe(document.body);

// Only composite cached layers on pointer movement. The light and reflection
// share a horizontal offset so they stay aligned across the lake.
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (any-hover: hover) and (any-pointer: fine)');
const depths = [[sky,5,3],[light,3,1],[mountains,6,2],[hills,10,3],[shore,3,1],[forest,19,6]];
let frame=0;
function moveScene(x,y){
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
    for(const [layer,dx,dy] of depths){
      layer.style.transform='translate3d('+(-x*dx)+'px,'+(-y*dy)+'px,0)';
    }
  });
}
function trackPointer(event){
  if(event.pointerType!=='mouse')return;
  moveScene(2*event.clientX/innerWidth-1,2*event.clientY/innerHeight-1);
}
function resetScene(){moveScene(0,0)}
function configureMotion(){
  if(motion.matches)window.addEventListener('pointermove',trackPointer);
  else window.removeEventListener('pointermove',trackPointer);
  resetScene();
}
motion.addEventListener('change',configureMotion);
document.documentElement.addEventListener('pointerleave',resetScene);
window.addEventListener('blur',resetScene);
configureMotion();
