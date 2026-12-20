// A fixed seed keeps the horizon and stars in place across theme changes.
const canvas = document.querySelector('canvas');
function draw(){
  const dark = root.dataset.theme === 'dark';
  const scale = canvas.clientWidth < 760 ? 2 : 3;
  const w = canvas.width = Math.ceil(canvas.clientWidth/scale);
  const h = canvas.height = Math.ceil(canvas.clientHeight/scale);
  const c = canvas.getContext('2d');
  let seed = 728;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function rect(x,y,a,b,color){
    c.fillStyle=color;
    c.fillRect(Math.floor(x),Math.floor(y),a,b);
  }
  const water=h-39;
  const sun=Math.floor(w*.52), top=water-31;
  for(let i=0;i<w*h/670;i++){
    const x=rand()*w,y=rand()*water;
    if(!dark)continue;
    rect(x,y,1,1,'rgba(197,211,255,'+(rand()*.45+.08)+')');
    if(i%22===0){
      rect(x-1,y,3,1,'#ffdfa359');
      rect(x,y-1,1,3,'#ffdfa359');
    }
  }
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
  ridge(0);ridge(1);ridge(2);
  rect(0,water,w,40,dark?'#232e4a':'#93a6bb');
  for(let j=0;j<23;j++){
    for(let i=0;i<w/7;i++)rect(rand()*w,water+j,1+Math.round(rand()*9),1,rand()>.5?'#fff5d91f':'#101f4226');
    rect(sun+rand()*(j+4)-j/2-5,water+j,2+Math.floor(rand()*8),1,gold+'aa');
  }
  ridge(3);
  rect(0,h-21,w,21,layers[3]);
}
new ResizeObserver(draw).observe(document.body);
