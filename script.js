const TWITTER_URL = "https://x.com/_qonnect";
const PUMP_FUN_URL = "";

const links = { twitter: TWITTER_URL, pump: PUMP_FUN_URL };
document.querySelectorAll('[data-link]').forEach(link => {
  const url = links[link.dataset.link];
  if (url) link.href = url;
  else {
    link.setAttribute('aria-disabled', 'true');
    link.title = 'frequency not live yet';
    link.tabIndex = 0;
    link.addEventListener('click', event => {
      event.preventDefault();
      document.getElementById('transmission').textContent = 'this frequency is not live yet.';
    });
    link.addEventListener('keydown', event => { if (event.key === 'Enter') link.click(); });
  }
});

const gallery = document.getElementById('gallery');
const viewer = document.getElementById('viewer');
let selected = 1;
function showMeme(number) {
  selected = ((number - 1 + 9) % 9) + 1;
  document.getElementById('full-meme').src = `assets/${selected}.jpg`;
  document.getElementById('full-meme').alt = `quantum connection meme ${selected}`;
  document.getElementById('file-name').textContent = `qonnect_${String(selected).padStart(2, '0')}.jpg`;
  document.getElementById('image-count').textContent = `${selected} / 9`;
  if (!viewer.open) viewer.showModal();
}
for (let i = 1; i <= 9; i++) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'meme';
  button.setAttribute('aria-label', `Open quantum connection meme ${i}`);
  button.innerHTML = `<img src="assets/${i}.jpg" alt="quantum connection meme ${i}" loading="lazy" width="400" height="400"><span>qonnect_${String(i).padStart(2, '0')}.jpg <em>[ open ]</em></span>`;
  button.addEventListener('click', () => showMeme(i));
  gallery.appendChild(button);
}
document.getElementById('close-viewer').addEventListener('click', () => viewer.close());
document.getElementById('previous').addEventListener('click', () => showMeme(selected - 1));
document.getElementById('next').addEventListener('click', () => showMeme(selected + 1));
viewer.addEventListener('click', event => { if (event.target === viewer) { const r = viewer.getBoundingClientRect(); if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) viewer.close(); } });
document.addEventListener('keydown', event => {
  if (!viewer.open) return;
  if (event.key === 'ArrowLeft') showMeme(selected - 1);
  if (event.key === 'ArrowRight') showMeme(selected + 1);
});

const canvas = document.getElementById('ether');
const context = canvas.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let width, height, particles = [], frame = 0, animationId;
function resize() {
  width = innerWidth; height = innerHeight;
  const scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * scale; canvas.height = height * scale;
  context.setTransform(scale, 0, 0, scale, 0, 0);
  particles = Array.from({length: Math.min(48, Math.floor(width / 25))}, () => ({x: Math.random() * width, y: Math.random() * height, speed: .15 + Math.random() * .3, phase: Math.random() * 6}));
  if (reducedMotion.matches) draw();
}
function draw() {
  context.clearRect(0, 0, width, height);
  context.lineWidth = 1;
  for (const p of particles) {
    if (!reducedMotion.matches) { p.y -= p.speed; p.x += Math.sin(frame * .006 + p.phase) * .15; if (p.y < -10) p.y = height + 10; }
    context.fillStyle = '#97a8ff88'; context.fillRect(p.x, p.y, 2, 2);
    for (const q of particles) {
      const distance = Math.hypot(p.x - q.x, p.y - q.y);
      if (distance > 0 && distance < 135) {
        context.strokeStyle = `rgba(110,100,255,${(1-distance/135)*.17})`;
        context.beginPath(); context.moveTo(p.x,p.y); context.lineTo(q.x,q.y); context.stroke();
      }
    }
  }
  for(let j = 0; j < 3; j++) {
    context.strokeStyle = ['#7955ff35','#54cfff25','#a879ff25'][j];
    context.beginPath();
    for(let x = 0; x <= width; x += 8) {
      const y = height * (.2 + j * .3) + Math.sin(x * .008 + frame * .008 + j) * 60 + Math.sin(x * .035 - frame * .01) * 12;
      if(x === 0) context.moveTo(x,y); else context.lineTo(x,y);
    }
    context.stroke();
  }
  frame++;
}
function animate() { draw(); animationId = requestAnimationFrame(animate); }
function startAnimation() { cancelAnimationFrame(animationId); if (!document.hidden && !reducedMotion.matches) animate(); else draw(); }
window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', startAnimation);
reducedMotion.addEventListener('change', startAnimation);
resize(); startAnimation();
