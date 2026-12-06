function reveal(n){document.getElementById('a'+n).style.display='block'}

function setupScratchCard(){
  const canvas = document.getElementById('scratchCanvas');
  const card = document.getElementById('scratchCard');
  if(!canvas || !card) return;
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let cleared = false;

  function paintCover(){
    const rect = card.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.globalCompositeOperation = 'source-over';
    const gradient = ctx.createLinearGradient(0,0,rect.width,rect.height);
    gradient.addColorStop(0,'#e9a2bd');
    gradient.addColorStop(1,'#c85b88');
    ctx.fillStyle = gradient;
    ctx.fillRect(0,0,rect.width,rect.height);
    ctx.fillStyle = '#fff8fb';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 22px Arial';
    ctx.fillText('SCRATCH TO WIN',rect.width/2,rect.height/2-8);
    ctx.font = '26px Arial';
    ctx.fillText('♡',rect.width/2,rect.height/2+30);
    ctx.globalCompositeOperation = 'destination-out';
  }

  function point(e){
    const rect = canvas.getBoundingClientRect();
    return {x:e.clientX-rect.left,y:e.clientY-rect.top};
  }
  function scratch(e){
    if(!drawing || cleared) return;
    const p = point(e);
    ctx.beginPath();
    ctx.arc(p.x,p.y,22,0,Math.PI*2);
    ctx.fill();
    checkProgress();
  }
  function checkProgress(){
    const pixels = ctx.getImageData(0,0,canvas.width,canvas.height).data;
    let transparent = 0;
    for(let i=3;i<pixels.length;i+=32){
      if(pixels[i] < 30) transparent++;
    }
    if(transparent/(pixels.length/32) > 0.42){
      cleared = true;
      canvas.style.transition = 'opacity .5s ease';
      canvas.style.opacity = '0';
      setTimeout(()=>canvas.remove(),550);
    }
  }
  canvas.addEventListener('pointerdown',e=>{
    if(cleared) return;
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    scratch(e);
  });
  canvas.addEventListener('pointermove',scratch);
  canvas.addEventListener('pointerup',()=>drawing=false);
  canvas.addEventListener('pointercancel',()=>drawing=false);
  paintCover();
  window.addEventListener('resize',()=>{if(!cleared) paintCover()});
}
window.addEventListener('load',setupScratchCard);
