/* Case 5 and Case 6: open one in the middle, the other peeks. The text is in index.html, the look is in cases.css */
(function(){
var el=document.querySelector('.oap');if(!el)return;
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,D=5200,off=null,cur=-1;
var w=el.querySelector('.owr'),ks=[].slice.call(el.querySelectorAll('.k'));
/* story tabs: play by themselves until someone picks one */
function run(ol){var b=[].slice.call(ol.querySelectorAll('.stp button')),s=[].slice.call(ol.querySelectorAll('.stsl')),bar=ol.querySelector('.stp'),k=0,auto=!RM,vis=false,tm;
 function go(i){k=(i+b.length)%b.length;b.forEach(function(x,j){x.classList.toggle('on',j===k);x.setAttribute('aria-pressed',j===k)});s.forEach(function(x,j){x.classList.toggle('on',j===k)});clearTimeout(tm);if(auto&&vis){bar.classList.add('auto');tm=setTimeout(function(){go(k+1)},D)}}
 bar.style.setProperty('--dur',D+'ms');
 b.forEach(function(x,i){x.onclick=function(){auto=false;bar.classList.remove('auto');go(i)}});
 var io=new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v===vis)return;vis=v;if(v)go(k);else clearTimeout(tm)},{threshold:.25});io.observe(ol);go(0);
 return function(){io.disconnect();clearTimeout(tm);auto=false;bar.classList.remove('auto')}}
function phone(){return innerWidth<=640}
function size(){el.style.setProperty('--ow',w.clientWidth*(phone()?1:parseFloat(getComputedStyle(el).getPropertyValue('--r')))-2+'px')}
function set(i,quiet){if(i===cur&&!quiet)return;if(off){off();off=null}var was=cur;cur=i;
 el.classList.toggle('o0',i===0);el.classList.toggle('o1',i===1);
 ks.forEach(function(k,j){k.classList.toggle('on',j===i);k.querySelector('.ol').inert=j!==i;k.querySelector('.cl').inert=j===i});
 [].forEach.call(el.querySelectorAll('.pk'),function(p,j){p.inert=i<0||i===j});
 if(i>-1){off=run(ks[i].querySelector('.ol'));ks[i].querySelector('.xb').focus({preventScroll:true});if(phone())setTimeout(function(){if(cur===i)window.scrollTo({top:ks[i].getBoundingClientRect().top+scrollY-84,behavior:'smooth'})},520)}
 else if(was>-1)ks[was].querySelector('.cl').focus({preventScroll:true})}
ks.forEach(function(k,i){k.querySelector('.cl').onclick=function(){set(i)};k.querySelector('.xb').onclick=function(){set(-1)}});
[].forEach.call(el.querySelectorAll('.pk'),function(p,i){p.onclick=function(){set(i)}});
function viewer(){return document.querySelector('.alb:not([hidden]),.rlb:not([hidden])')}
document.addEventListener('click',function(e){if(cur>-1&&!e.target.closest('.oap .owr,.alb,.rlb'))set(-1)});
document.addEventListener('keydown',function(e){if(cur>-1&&e.key==='Escape'&&!viewer())set(-1)});
/* one small sideways swipe opens the other project. Up and down still scrolls the page */
var acc=0,last=0,done=false,x0=null,y0=0,pid,moved=false;
w.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();var n=Date.now();if(n-last>140){acc=0;done=false}last=n;if(done)return;acc+=e.deltaX;if(Math.abs(acc)>18){done=true;set(acc>0?1:0)}},{passive:false});
w.addEventListener('pointerdown',function(e){moved=false;if(e.button||e.target.closest('.stp'))return;x0=e.clientX;y0=e.clientY;pid=e.pointerId});
addEventListener('pointercancel',function(){x0=null});
addEventListener('pointerup',function(e){if(x0===null||e.pointerId!==pid)return;var dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){moved=true;setTimeout(function(){moved=false},60);set(dx<0?1:0)}});
w.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);
/* full-screen viewer, uses the same coverflow as Cases 1 to 3 */
var V={loop:['Loop',[['home','Home','The next payment comes first'],['subs','Subscriptions','What you pay, sorted by next date'],['pay','Payments','What is due in the next 30 days'],['rep','Reports','Where the money goes, by category'],['add','Add','Pick from a list of Indian services'],['trial','Free trial','Keep it or cancel before it turns paid']]],
 fd:['FilingDesk',[['dash','Dashboard','Your to-do list for the day'],['approve','Check values','The paper on the left, the AI values on the right'],['documents','Documents','Every file with its next step'],['return','Return','Totals fill in as documents are approved'],['reports','Reports','How well the AI reads each form']]]};
function view(id){var lb=document.getElementById('caselb-'+id),v=V[id];if(!lb){lb=document.createElement('div');lb.id='caselb-'+id;lb.className='alb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label',v[0]+' screens');
 lb.innerHTML='<div class="albBar"><span>'+v[0]+' · '+v[1].length+' screens</span><button type="button" aria-label="Close">×</button></div><div class="albS c5lbS'+(id==='fd'?' uxW':'')+'">'+v[1].map(function(m){return '<figure><img src="assets/cases/'+id+'-'+m[0]+'.webp" alt="'+v[0]+', '+m[1]+'"'+(id==='fd'?' style="aspect-ratio:1520/950;border-width:0"':'')+'><figcaption><b>'+m[1]+'</b><span>'+m[2]+'</span></figcaption></figure>'}).join('')+'</div><div class="albN"></div>';
 document.body.appendChild(lb);lb.querySelector('.albBar button').onclick=function(){lb.hidden=true};
 addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden){lb.hidden=true;e.stopImmediatePropagation()}},true)}
 lb.querySelector('.albS').dataset.start=0;lb.hidden=false}
w.addEventListener('click',function(e){var z=e.target.closest('.zoomable');if(z)view(z.dataset.z)});
addEventListener('resize',size);size();set(-1,true);
})();
