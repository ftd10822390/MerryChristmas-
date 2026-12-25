const snow=document.getElementById('snow');
for(let i=0;i<85;i++){const f=document.createElement('span');f.className='flake';f.textContent=Math.random()>.5?'❄':'•';f.style.left=Math.random()*100+'vw';f.style.fontSize=(8+Math.random()*13)+'px';f.style.animationDuration=(7+Math.random()*13)+'s';f.style.animationDelay=(-Math.random()*20)+'s';snow.appendChild(f)}

const song=document.getElementById('christmasSong');
const greeting=document.getElementById('sreeGreeting');
const musicToggle=document.getElementById('musicToggle');
let musicEnabled=true;

function startMusic(){
  if(!musicEnabled) return;
  song.play().then(()=>{musicToggle.textContent='♫ Music: On';}).catch(()=>{musicToggle.textContent='♫ Tap for music';});
}
function pauseMusic(){song.pause();}
musicToggle.addEventListener('click',()=>{
  musicEnabled=!musicEnabled;
  if(musicEnabled) startMusic();
  else {pauseMusic();musicToggle.textContent='♫ Music: Off';}
});

function go(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  const el=document.getElementById(id);el.classList.add('active');
  if(id==='arrival'){
    const a=document.getElementById('santaFlight');
    a.style.animation='none';void a.offsetWidth;a.style.animation='';
  }
  if(id==='welcome'){greeting.pause();greeting.currentTime=0;song.currentTime=0;}
}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.go==='arrival') startMusic();
  go(b.dataset.go);
}));

document.getElementById('openGift').addEventListener('click',()=>{
  const reveal=document.getElementById('reveal');
  if(!reveal.classList.contains('hidden')) return;
  reveal.classList.remove('hidden');
  document.getElementById('openGift').textContent='🎉';
  pauseMusic();
  greeting.currentTime=0;
  greeting.play().catch(()=>{});
});
greeting.addEventListener('ended',()=>{if(musicEnabled) startMusic();});
