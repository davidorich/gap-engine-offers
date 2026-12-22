// Preview cart. On the real store, the platform's own cart and checkout replace this file.
(()=>{const P={jalapeno:['Jalapeño Cucumber',9],forged:['Forged in Fire',10],garlic:['Garlic Death Grip',10],lord:['Lord of Heat',10]};
let c={};try{c=JSON.parse(localStorage.getItem('hhcart'))||{}}catch(e){}
const d=document.querySelector('.cart'),box=d.querySelector('[data-lines]'),n=()=>Object.values(c).reduce((a,b)=>a+b,0);
function draw(){try{localStorage.setItem('hhcart',JSON.stringify(c))}catch(e){}
document.querySelectorAll('[data-count]').forEach(x=>x.textContent=n());const k=Object.keys(P).filter(i=>c[i]);
const t=k.reduce((a,i)=>a+c[i]*P[i][1],0);
box.innerHTML=k.length?'<ul>'+k.map(i=>`<li><span>${P[i][0]}</span><span>$${c[i]*P[i][1]}</span><span class="step"><button type="button" data-less="${i}" aria-label="One less ${P[i][0]}">-</button><span>${c[i]}</span><button type="button" data-more="${i}" aria-label="One more ${P[i][0]}">+</button></span></li>`).join('')+`</ul><p class="tot"><strong>Total before shipping</strong><span class="price">$${t}</span></p><button class="go" type="button" data-pay>Check out</button><p data-msg role="status">USPS works out the shipping at checkout. All sales are final.</p>`:'<p style="margin-top:20px">Nothing in here yet.</p>'}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset;let hit=1;
if(a.add){const q=a.qty?+document.querySelector('[data-q]').textContent:1;a.add.split(' ').forEach(i=>c[i]=(c[i]||0)+q);draw();if(!d.open)d.showModal()}
else if('open' in a){draw();d.showModal()}else if('close' in a)d.close();
else if(a.more){c[a.more]++;draw()}else if(a.less){if(--c[a.less]<1)delete c[a.less];draw()}
else if(a.q1){const q=document.querySelector('[data-q]');q.textContent=Math.max(1,+q.textContent+ +a.q1)}
else if('pay' in a)box.querySelector('[data-msg]').textContent='This is a preview, so nothing is charged. On the live store this opens the real checkout.';else hit=0;
if(a.more||a.less){const s=box.querySelector(`[data-${a.more?'more':'less'}="${a.more||a.less}"]`);(s||d.querySelector('[data-close]')).focus()}});
d.addEventListener('click',e=>{if(e.target===d)d.close()});draw()})();
