const messages = [
"You’re my favorite person. Always."
];


const bouquet = document.getElementById('bouquet');
const roseTpl = document.getElementById('roseTpl').innerHTML;


messages.forEach((msg, i) => {
const html = roseTpl
.replace('VAR', 120 * i)
.replace('MSG', msg);
bouquet.insertAdjacentHTML('beforeend', html);
});


// ------- Letter Modal & Typewriter -------
const letter = document.getElementById('letter');
const openLetter = document.getElementById('openLetter');
const closeLetter = document.getElementById('closeLetter');
const replay = document.getElementById('replay');
const letterText = document.getElementById('letterText');


const apology = `My love,\n\nI’m sorry. I let my frustration speak louder than my heart, and I know that hurt you. You are the person I never want to lose.\n\nI promise to listen more, to be gentle with your feelings, and to show you through actions—not just words—how much you mean to me.\n\nIf you can forgive me, I will keep choosing us every day, and I will do better, for you and for us.\n\nWith all my love,\nYours.`;


function typeWriter(txt, speed=22){
letterText.textContent = '';
let i = 0;
const id = setInterval(() => {
letterText.textContent += txt.charAt(i);
i++;
if(i >= txt.length) clearInterval(id);
}, speed);
}


openLetter.addEventListener('click', () => { letter.showModal(); typeWriter(apology); });
closeLetter.addEventListener('click', () => letter.close());
replay.addEventListener('click', () => typeWriter(apology));


// Close on backdrop click
letter.addEventListener('click', (e)=>{ const d = e.target.closest('dialog'); if(!d) return; const r = d.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom){ d.close(); } });


// ------- Music Controls -------
const bgm = document.getElementById('bgm');
document.getElementById('playMusic').addEventListener('click', async () =>{
if(bgm.paused){
try{ await bgm.play(); }catch(err){ console.warn('Autoplay blocked; user must interact again.', err); }
} else { bgm.pause(); }
});


// ------- CTA + Heart Confetti -------
const yesBtn = document.getElementById('yes');
const maybeBtn = document.getElementById('maybe');
const ctaMsg = document.getElementById('ctaMsg');


yesBtn.addEventListener('click', () => {
ctaMsg.textContent = 'Thank you for giving us another chance. I won’t waste it.';
burstHearts();
});
maybeBtn.addEventListener('click', () => {
ctaMsg.textContent = 'Take your time. I’m here, ready to listen when you are.';
});


function burstHearts(count=28){
for(let i=0;i<count;i++){
const h = document.createElement('div');
h.className = 'heart';
h.textContent = Math.random() > .5 ? '💖' : '💗';
h.style.left = Math.random()*100 + 'vw';
h.style.animationDuration = (3 + Math.random()*2) + 's';
h.style.fontSize = (16 + Math.random()*18) + 'px';
document.body.appendChild(h);
setTimeout(()=>h.remove(), 5000);
}
}


// Optional: smooth scroll on hash links
document.addEventListener('click', (e)=>{
const a = e.target.closest('a[href^="#"]');
if(!a) return; e.preventDefault();
document.querySelector(a.getAttribute('href'))?.scrollIntoView({behavior:'smooth'});
})