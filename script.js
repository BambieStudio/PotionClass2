const IMG={
 "professor": "assets/professor.png",
 "board": "assets/board.png",
 "mortar": "assets/mortar.png",
 "tap": "assets/tap.png",
 "bin": "assets/bin.png",
 "cauldron": "assets/cauldron.png",
 "flowers2": "assets/flowers2.png",
 "bowlPetals": "assets/bowlPetals.png",
 "herbs": "assets/herbs.png",
 "crystals2": "assets/crystals2.png",
 "bowlPowder": "assets/bowlPowder.png",
 "chamomileSeeds": "assets/chamomileSeeds.png",
 "bowl": "assets/bowl.png",
 "dewVial": "assets/dewVial.png",
 "HerbeCiseles": "assets/HerbeCiseles.png",
 "bowlButterfly": "assets/bowlButterfly.png",
 "roseWhole": "assets/roseWhole.png",
 "rosePetals": "assets/rosePetals.png",
 "chamomileBouquet": "assets/chamomileBouquet.png",
 "pearlsLoose": "assets/pearlsLoose.png",
 "pouch": "assets/pouch.png",
 "moonFlower": "assets/moonFlower.png",
 "honeyOpen": "assets/honeyOpen.png",
 "featherSingle": "assets/featherSingle.png",
 "fiole": "assets/fiole.png",
 "eleve1happy": "assets/eleve1happy.png",
 "eleve1unhappy": "assets/eleve1unhappy.png",
 "eleve2happy": "assets/eleve2happy.png",
 "eleve2unhappy": "assets/eleve2unhappy.png",
 "eleve3happy": "assets/eleve3happy.png",
 "eleve3unhappy": "assets/eleve3unhappy.png",
 "eleve4happy": "assets/eleve4happy.png",
 "eleve4unhappy": "assets/eleve4unhappy.png",
 "bg1": "assets/bg1.jpg"
},$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
$$('[data-i]').forEach(e=>e.src=IMG[e.dataset.i]);
document.documentElement.style.setProperty('--bg',`url(${IMG.bg1})`);
let LANG=(()=>{try{const v=localStorage.getItem('atelier_lang');if(v)return v}catch(e){}return(navigator.language||'fr').startsWith('fr')?'fr':'en'})();
const EN={"Fleurs": "Flowers", "Pétales coupés": "Cut petals", "Herbes": "Herbs", "Herbes ciselées": "Chopped herbs", "Cristaux": "Crystals", "Poudre de cristal": "Crystal powder", "Graines": "Seeds", "Graines moulues": "Ground seeds", "Eau claire": "Clear water", "Rosée": "Dew", "Ailes": "Wings", "Rose": "Rose", "Pétales de rose": "Rose petals", "Camomille": "Chamomile", "Camomille ciselée": "Chopped chamomile", "Perles": "Pearls", "Nacre moulue": "Ground pearl", "Fleur de lune": "Moonflower", "Miel": "Honey", "Plume": "Feather", "Potion de Sérénité": "Serenity Potion", "Élixir de Clarté": "Clarity Elixir", "Tisane des Songes": "Dream Tea", "Sirop anti-hoquet": "Hiccup Syrup", "Philtre des Étoiles": "Star Philter", "Baume de Rose": "Rose Balm", "Infusion Lunaire": "Moon Infusion", "Élixir de Nacre": "Pearl Elixir", "Nectar de Courage": "Courage Nectar", "J’ai la migraine…": "I have a headache…", "Je vois tout flou !": "Everything is blurry!", "Je n’arrive plus à dormir.": "I can’t sleep anymore.", "Hic ! Un sortilège… hic !": "Hic! A spell… hic!", "J’ai le trac pour le bal.": "I’m nervous about the ball.", "Je me suis brûlé en cours de dragons !": "I got burnt in dragon class!", "Je fais des cauchemars…": "I keep having nightmares…", "J’ai perdu ma voix…": "I lost my voice…", "J’ai peur de voler sur un balai.": "I’m afraid of flying a broom.", "Nouvelle recette : retiens-la bien !": "New recipe: remember it well!", "Tu la connais : de mémoire !": "You know this one: from memory!", "Jeté.": "Thrown away.", "Ça ne va pas là.": "That doesn’t go there.", "Parfait !": "Perfect!", "Touche le chaudron quand le trait est dans le vert !": "Tap the cauldron when the line is in the green!", "Presque ! Attends le vert, rien ne presse.": "Almost! Wait for the green, no rush.", "Verse l’eau dans le chaudron.": "Pour the water into the cauldron.", "Choisis d’abord un ingrédient.": "Pick an ingredient first.", "Prêt ! Mets-le dans le chaudron.": "Ready! Put it in the cauldron.", "Touche la fiole pour la remplir et la servir !": "Tap the vial to fill and serve it!", "Merci, je me sens mieux !": "Thank you, I feel better!", "Trop long, je m’en vais !": "Too slow, I’m leaving!", "Touche maintenant un poste.": "Now tap a station.", "Touche la planche plusieurs fois.": "Tap the board several times.", "Touche le mortier plusieurs fois.": "Tap the mortar several times.", "Bien !": "Nice!", "pièces": "coins", "Journée": "Day", "élève": "student", "Record": "Best", "Journée suivante": "Next day", "Rejouer": "Play again", "Couper": "Cut", "Broyer": "Grind", "Robinet": "Tap", "Jeter": "Bin", "Chaudron": "Cauldron", "Continue, tu progresses !": "Keep going, you’re improving!", "Beau travail, apprenti !": "Nice work, apprentice!", "Excellent, bravo !": "Excellent, well done!", "Cours de Potions": "Potion Class", "École de haute magie": "School of High Magic", "Prépare les ingrédients, verse-les dans l’ordre, remue, puis sers la fiole. Chaque recette n’est montrée qu’une fois !": "Prepare the ingredients, pour them in order, stir, then serve the vial. Each recipe is shown only once!", "Entrer en classe": "Enter the classroom"};
const T=x=>LANG=='en'&&EN[x]||x;
const D={flowers:['flowers2','Fleurs'],petals:['bowlPetals','Pétales coupés'],herbs:['herbs','Herbes'],chopped:['HerbeCiseles','Herbes ciselées'],crystals:['crystals2','Cristaux'],powder:['bowlPowder','Poudre de cristal'],seeds:['chamomileSeeds','Graines'],ground:['bowl','Graines moulues'],water:['bowl','Eau claire'],vial:['dewVial','Rosée'],butterfly:['bowlButterfly','Ailes'],rose:['roseWhole','Rose'],rosePetals:['rosePetals','Pétales de rose'],chamomile:['chamomileBouquet','Camomille'],camCut:['chamomileBouquet','Camomille ciselée'],pearls:['pearlsLoose','Perles'],nacre:['pouch','Nacre moulue'],moon:['moonFlower','Fleur de lune'],honey:['honeyOpen','Miel'],feather:['featherSingle','Plume']};
const WORK={board:{flowers:['petals',4],herbs:['chopped',4],rose:['rosePetals',4],chamomile:['camCut',4]},mortar:{crystals:['powder',5],seeds:['ground',5],pearls:['nacre',5]}};
const R=[['Potion de Sérénité','#8fa8ff',['petals','powder','vial'],'J’ai la migraine…'],['Élixir de Clarté','#86dcc8',['water','chopped','butterfly'],'Je vois tout flou !'],['Tisane des Songes','#b59bff',['water','ground','petals'],'Je n’arrive plus à dormir.'],['Sirop anti-hoquet','#ff9bc4',['chopped','ground','vial','butterfly'],'Hic ! Un sortilège… hic !'],['Philtre des Étoiles','#ffd36b',['water','powder','chopped','petals','butterfly'],'J’ai le trac pour le bal.'],['Baume de Rose','#ff9fb0',['rosePetals','honey','water'],'Je me suis brûlé en cours de dragons !'],['Infusion Lunaire','#cfd8ff',['moon','camCut','honey'],'Je fais des cauchemars…'],['Élixir de Nacre','#f4ecff',['water','nacre','feather','moon'],'J’ai perdu ma voix…'],['Nectar de Courage','#ffb45c',['rosePetals','nacre','honey','camCut','feather'],'J’ai peur de voler sur un balai.']];
const DAYS=[[0,5,0],[6,1,6,2],[7,8,3,4,7]];
let day=0,n,S,score=0,combo=0,errs=0,known=new Set(),sel=null,drag=null,skip=false,on=false;
const item=(k,src)=>`<button class="item" data-k="${k}" data-src="${src}"><img src="${IMG[D[k][0]]}" alt="">${T(D[k][1])}</button>`;
const msg=t=>$('#msg').textContent=T(t);
const shelf=()=>$('#shelf').innerHTML=['flowers','herbs','rose','chamomile','moon','feather','crystals','seeds','pearls','honey','vial','butterfly'].map(k=>item(k,'shelf')).join('');
let ac,quiet=false;
function note(f,d,v,w=0){if(quiet||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+w;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d)}
const chime=()=>[523,659,784].forEach((f,i)=>note(f,.6,.06,i*.1));
const TUNE=[262,330,392,440,392,330,294,392,440,523,440,392];let beat=0;
setInterval(()=>{if(document.hidden)return;const f=TUNE[beat%12];note(f*2,1.6,.018);if(beat%4==0)note(f/2,3,.025);beat++},750);
function overlay(t,p,b){on=false;$('#oT').textContent=t;$('#oP').textContent=p;$('#go').textContent=T(b);$('#ov').hidden=false}
function next(){
 if(n>=DAYS[day].length)return endDay();
 const i=DAYS[day][n],r=R[i],max=70+r[2].length*10-day*5;
 S={r,i,step:0,t:max,max,hold:{},w:0,phase:'prep',stir:0,show:!known.has(i),mis:0};$('#fiole').hidden=true;known.add(i);sel=null;on=true;
 $('#stu').src=IMG['eleve'+(n%4+1)+'unhappy'];$('#say').textContent=T(r[3]);$('#gauge').style.visibility='hidden';
 msg(S.show?'Nouvelle recette : retiens-la bien !':'Tu la connais : de mémoire !');draw()}
function draw(){
 $('#day').textContent=`${T('Journée')} ${day+1}, ${T('élève')} ${n+1}/${DAYS[day].length}`;$('#score').textContent=`🪙 ${score}`+(combo>1?` 🔥 ${combo}`:'');
 $('#name').textContent=T(S.r[0]);
 $('#steps').innerHTML=S.r[2].map((k,j)=>`<span class="${j<S.step?'done':j==S.step?'now':''}">${j<S.step||S.show?T(D[k][1]):'???'}</span>`).join('');
 for(const z of ['board','mortar','tap']){const h=S.hold[z];$(`[data-z=${z}] .hold`).innerHTML=h?item(h,z):'';if(h&&WORK[z]?.[h])$(`[data-z=${z}] .item`).classList.add('raw')}
 $$('.item').forEach(e=>e.classList.toggle('sel',!!sel&&e.dataset.k===sel.k&&e.dataset.src===sel.src));
 const l=$('#liq').style;l.background=S.r[1];l.opacity=S.step/S.r[2].length}
function drop(z,k,src){
 sel=null;
 if(z=='bin'){if(src!='shelf')delete S.hold[src];msg('Jeté.')}
 else if(z=='cauldron'){if(S.phase!='prep')return;delete S.hold[src];
  if(k===S.r[2][S.step]){S.step++;note(660,.3,.07);note(880,.4,.05,.08);msg('Parfait !');if(S.step==S.r[2].length){S.phase='stir';zone();$('#gauge').style.visibility='visible';msg('Touche le chaudron quand le trait est dans le vert !')}}
  else{S.mis++;note(180,.4,.08);S.t-=6;msg(LANG=='en'?`Oops! Not now: ${T(D[k][1])}. -6 s`:`Aïe ! Pas maintenant : ${T(D[k][1])}. -6 s`)}}
 else if(src=='shelf'&&WORK[z]?.[k]&&!S.hold[z]){S.hold[z]=k;S.w=0;msg(z=='board'?'Touche la planche plusieurs fois.':'Touche le mortier plusieurs fois.')}
 else msg('Ça ne va pas là.');
 draw()}
function zone(){const w=60-S.stir*5,s=$('#gauge i').style;s.width=w+'%';s.left=50-w/2+'%'}
const needle=()=>(1-Math.cos(performance.now()/1100))*50;
function work(z){
 if(z=='cauldron'&&S.phase=='bottle')return pourOut();
 if(z=='cauldron'&&S.phase=='stir'){if(Math.abs(needle()-50)<=(60-S.stir*5)/2+3){note(440+S.stir*110,.4,.07);if(++S.stir==3)return bottle();zone();msg(T('Bien !')+` ${S.stir}/3`)}else{msg('Presque ! Attends le vert, rien ne presse.')}return}
 if(z=='tap'){if(!S.hold.tap){S.hold.tap='water';msg('Verse l’eau dans le chaudron.')}return draw()}
 const k=S.hold[z],w=WORK[z]?.[k];if(!w)return msg('Choisis d’abord un ingrédient.');
 $(`[data-z=${z}]`).animate([{transform:'rotate(-4deg)'},{transform:'rotate(4deg)'},{transform:'none'}],150);
 if(++S.w>=w[1]){S.hold[z]=w[0];S.w=0;msg('Prêt ! Mets-le dans le chaudron.');draw()}else msg(`${S.w}/${w[1]}`)}
function bottle(){S.phase='bottle';$('#gauge').style.visibility='hidden';const f=$('#fiole');f.hidden=false;f.style.filter=`drop-shadow(0 0 8px ${S.r[1]}) drop-shadow(0 0 18px ${S.r[1]})`;f.animate([{transform:'scale(.3)',opacity:0},{transform:'scale(1)',opacity:1}],400);chime();msg('Touche la fiole pour la remplir et la servir !')}
function pourOut(){S.phase='done';on=false;$('#liq').style.opacity=0;const f=$('#fiole'),a=f.getBoundingClientRect(),b=$('#stu').getBoundingClientRect();
 note(520,.3,.06);note(780,.5,.05,.15);
 f.animate([{transform:'none'},{transform:'rotate(-12deg) scale(1.1)',offset:.3},{transform:`translate(${b.x+b.width/2-a.x-a.width/2}px,${b.y+b.height/2-a.y-a.height/2}px) scale(.3)`}],{duration:900,easing:'ease-in-out'}).onfinish=()=>{f.hidden=true;serve(true)}}
function serve(ok){
 on=false;S.phase='done';
 if(ok){chime();combo=S.mis?0:combo+1;const g=Math.round((50+60*Math.max(0,S.t)/S.max)*(1+.25*Math.max(0,Math.min(4,combo-1))));score+=g;errs+=S.mis;msg(`+${g} `+T('pièces'))}else{combo=0;errs+=3}
 $('#stu').src=IMG['eleve'+(n%4+1)+(ok?'happy':'unhappy')];$('#say').textContent=ok?'Merci, je me sens mieux !':'Trop long, je m’en vais !';
 draw();n++;setTimeout(next,1800)}
function endDay(){
 const a=errs/DAYS[day].length,st=a<.5?3:a<1.5?2:1,last=day==2;let best=score;
 try{best=Math.max(score,+localStorage.getItem('atelier_best')||0);localStorage.setItem('atelier_best',best)}catch(e){}
 overlay('★'.repeat(st)+'☆'.repeat(3-st),T(['Continue, tu progresses !','Beau travail, apprenti !','Excellent, bravo !'][st-1])+` ${score} ${T('pièces')}. ${T('Record')} : ${best}.`,last?'Rejouer':'Journée suivante');
 if(last){day=0;score=0;combo=0;known.clear()}else day++}
function act(el){
 if(!on)return;const it=el.closest('.item'),z=el.closest('[data-z]')?.dataset.z;
 if(it&&!it.classList.contains('raw')){const k=it.dataset.k,src=it.dataset.src;sel=sel&&sel.k==k&&sel.src==src?null:{k,src};msg(sel?'Touche maintenant un poste.':'');draw()}
 else if(z){sel&&!(z=='cauldron'&&S.phase!='prep')?drop(z,sel.k,sel.src):work(z)}}
$('#snd').onclick=e=>{e.stopPropagation();quiet=!quiet;$('#snd').textContent=quiet?'🔇':'🎵'};
$('#go').onclick=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}$('#ov').hidden=true;n=0;errs=0;next()};
$('#book').onclick=()=>{if(!on||S.show)return;S.t-=5;S.show=true;draw();const c=S;setTimeout(()=>{if(S===c){S.show=false;draw()}},4000)};
addEventListener('click',e=>{if(skip){skip=false;return}act(e.target)});
addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches('.st')){e.preventDefault();act(e.target)}});
addEventListener('pointerdown',e=>{skip=false;const it=e.target.closest('.item');if(it&&on)drag={k:it.dataset.k,src:it.dataset.src,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(!drag)return;if(!drag.g&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8){document.body.insertAdjacentHTML('beforeend',item(drag.k,'ghost'));drag.g=document.body.lastChild;drag.g.classList.add('ghost')}
 if(drag.g){drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px'}});
addEventListener('pointerup',e=>{const d=drag;drag=null;if(!d?.g)return;d.g.remove();skip=true;const z=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-z]');if(z&&on)drop(z.dataset.z,d.k,d.src)});
addEventListener('pointercancel',()=>{drag?.g?.remove();drag=null});
setInterval(()=>{if(!on||S.phase=='stir'||S.phase=='bottle')return;S.t-=.1;$('#pat').style.width=Math.max(0,100*S.t/S.max)+'%';if(S.t<=0)serve(false)},100);
(function f(){if(S)$('#gauge b').style.left=needle()+'%';requestAnimationFrame(f)})();
function setLang(l){LANG=l;try{localStorage.setItem('atelier_lang',l)}catch(e){}document.documentElement.lang=l;$$('.i').forEach(e=>{e.dataset.fr??=e.textContent;e.textContent=T(e.dataset.fr)});$$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l==l));document.title=T('Cours de Potions');shelf()}
$$('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
$('#start').onclick=()=>{$('#home').hidden=true;$('#go').click()};
setLang(LANG);
