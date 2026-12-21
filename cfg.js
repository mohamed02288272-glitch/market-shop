/* cfg.js: بيطبق إعدادات لوحة التحكم على برنامج العملاء */
(function(){
let cfg=sg('ss_cfg',{});
const H=s=>document.querySelector(s);
const els={title:H('.br h1'),sub:H('.br p'),banT:H('.ban b'),banS:H('.ban small')},def={};
for(const k in els)def[k]=els[k].textContent;
const nt=document.createElement('div');nt.className='ban';nt.style.fontWeight='800';H('.ban').before(nt);
function apply(){
 const c=P.find(p=>p.id==='_cfg');
 if(c){cfg=c;sv('ss_cfg',c)}
 const hc=cfg.hideCats||[];
 P=P.filter(p=>p.id!=='_cfg'&&!p.hide&&!hc.includes(p.cat));
 P.forEach(p=>{
  if(p._n===undefined){p._n=p.name;p._r=p.retail;if(p.cname)p.name=p.cname;if(p.cprice>0)p.retail=p.cprice}
  const i=IM[nz(p._n)];if(i)IM[nz(p.name)]=i;
 });
 for(const k in els)els[k].textContent=cfg[k]||def[k];
 nt.textContent=(cfg.closed?'⛔ استقبال الطلبات متوقف مؤقتًا ':'')+(cfg.notice?'📢 '+cfg.notice:'');
 nt.hidden=!nt.textContent;
}
const orp=rp;rp=function(){apply();orp()};
const ocard=card;card=function(p){const h=ocard(p);return p.retail<p._r?h.replace('<small>ج.م','<small><s>'+fm(p._r)+'</s> 🔥 ج.م'):h};
const osnd=snd;snd=function(){
 if(cfg.closed)return toast('استقبال الطلبات متوقف مؤقتًا');
 const o=window.open;
 if(cfg.wa)window.open=(u,t)=>o.call(window,u.replace(WA,cfg.wa),t);
 try{osnd()}finally{window.open=o}
};
})();
