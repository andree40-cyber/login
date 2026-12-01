var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),(()=>{let e=e=>document.getElementById(e),t=e(`pageLoader`),n=performance.now();function r(){if(!t)return;let e=Math.max(0,600-(performance.now()-n));window.setTimeout(()=>{t.classList.add(`is-hidden`),t.setAttribute(`aria-hidden`,`true`),window.setTimeout(()=>t.remove(),400)},e)}document.readyState===`complete`?r():window.addEventListener(`load`,r,{once:!0}),window.setTimeout(r,5e3);let i=e(`velocity`),a=e(`angle`),o=e(`gravity`),s=e(`targetHeight`),c=e(`targetTime`),l=e(`fitGraphBtn`),u=e(`trajectoryCanvas`),d=u.getContext(`2d`),f=e(`launchBtn`),p=e(`launchText`),m=e(`resetBtn`),h=e(`simStatus`),g=e(`playbackSpeed`),_=(e,t=2)=>Number(e).toLocaleString(`es-PE`,{minimumFractionDigits:t,maximumFractionDigits:t}),v,y=0,b=!1,x=0,S=0,C=1700,w=!1,T=!1,E=0,D=0,O=(()=>{let e=Math.PI/4,t=9.81;return{g:t,vx:50*Math.cos(e),vy:50*Math.sin(e),T:100*Math.sin(e)/t}})(),k=new Image;k.addEventListener(`load`,()=>ye()),k.src=document.querySelector(`.hero-rocket`).src;let A=600,j=370,M=e(`soundToggle`),N=e(`soundVolume`),P=e(`soundIcon`),F=e(`soundLabel`),I=e(`audioHint`),ee=window.AudioContext||window.webkitAudioContext,L=e(`simControls`),te=e(`controlsIndicator`),ne=!0,R=null,re=null,z=null,ie=null,ae=null,oe=Array.from(L.querySelectorAll(`input, select, button`)).filter(e=>e!==f&&e!==m);ee||(M.disabled=!0,M.setAttribute(`aria-label`,`El navegador no admite audio`),I.textContent=`El navegador no admite Web Audio; la simulación funciona igualmente sin sonido.`);function B(){M.setAttribute(`aria-pressed`,String(ne)),F.textContent=ne?`Sonido activado`:`Sonido silenciado`,P.textContent=ne?`🔊`:`🔇`,N.disabled=!ne,U(N)}function se(e){oe.forEach(t=>{t.disabled=t===M?e||!ee:t===N?e||!ne:e}),L.classList.toggle(`is-flight-locked`,e),te.textContent=e?`BLOQUEADO`:`ACTIVO`}function ce(){if(!ee)return null;try{if(!R){R=new ee,re=R.createGain(),re.gain.value=.36*Number(N.value)/100,re.connect(R.destination),ae=R.createBuffer(1,Math.ceil(R.sampleRate*2),R.sampleRate);let e=ae.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}return R.state===`suspended`&&R.resume().catch(()=>{}),R}catch{return I.textContent=`No fue posible iniciar el audio en este navegador.`,null}}function V(e,t,n,r,i,a,o){let s=R,c=s.createOscillator(),l=s.createGain();c.type=t,c.frequency.setValueAtTime(Math.max(20,n),i),c.frequency.exponentialRampToValueAtTime(Math.max(20,r),i+a),l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(o,i+.045),l.gain.exponentialRampToValueAtTime(1e-4,i+a),c.connect(l),l.connect(e),c.start(i),c.stop(i+a+.025)}function le(e,t,n,r,i,a,o){let s=R,c=s.createBufferSource(),l=s.createBiquadFilter(),u=s.createGain();c.buffer=ae,l.type=t,l.Q.value=.7,l.frequency.setValueAtTime(Math.max(30,n),i),l.frequency.exponentialRampToValueAtTime(Math.max(30,r),i+a),u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(o,i+Math.min(.08,a*.17)),u.gain.exponentialRampToValueAtTime(1e-4,i+a),c.connect(l),l.connect(u),u.connect(e),c.start(i),c.stop(i+a+.02)}function ue(e){let t=R.currentTime+.012;le(e,`lowpass`,220,1900,t,1.7,.78),V(e,`sawtooth`,65,160,t,1.35,.23),V(e,`sine`,95,48,t,.62,.36)}function H(e){let t=R,n=t.currentTime,r=t.createBufferSource(),i=t.createBiquadFilter(),a=t.createGain();r.buffer=ae,r.loop=!0,i.type=`bandpass`,i.frequency.value=900,i.Q.value=.54,a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.22,n+.55),r.connect(i),i.connect(a),a.connect(e);let o=t.createOscillator(),s=t.createGain();o.type=`triangle`,o.frequency.value=380,s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(.016,n+.55),o.connect(s),s.connect(e),r.start(n),o.start(n),ie={source:r,gain:a,filter:i,whine:o,whineGain:s}}function de(){if(!ie||!R)return;let e=R.currentTime,t=ie;for(let n of[t.gain,t.whineGain]){let t=Math.max(1e-4,n.gain.value);n.gain.cancelScheduledValues(e),n.gain.setValueAtTime(t,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.16)}try{t.source.stop(e+.19),t.whine.stop(e+.19)}catch{}ie=null}function fe(){if(R&&(de(),z)){let e=R.currentTime,t=z.gain;t.cancelScheduledValues(e),t.setValueAtTime(Math.max(1e-4,t.value),e),t.exponentialRampToValueAtTime(1e-4,e+.13),z=null}}function pe(e){if(!ne)return;let t=ce();t&&(fe(),z=t.createGain(),z.gain.value=1,z.connect(re),e&&ue(z),H(z),I.textContent=e?`🚀 ¡Despegue! Sonido del motor encendido.`:`💨 Sonido del viento durante el vuelo.`)}function me(){if(!ie||!R||!ne)return;let e=R.currentTime,t=Number(g.value),n=.12+.11*Math.sin(Math.PI*y);ie.gain.gain.setTargetAtTime(n,e,.12),ie.filter.frequency.setTargetAtTime(650+350*y+t*90,e,.16),ie.whine.frequency.setTargetAtTime(320+t*75+y*210,e,.19),y>.2&&y<.95&&(I.textContent=`💨 En el aire: se escucha el viento mientras el cohete avanza.`)}function he(){if(!ne||!z||!R)return;de();let e=R.currentTime+.012;le(z,`lowpass`,4500,160,e,1.5,1.02),le(z,`highpass`,2600,600,e,.26,.48),V(z,`sine`,125,33,e,.84,.7),V(z,`triangle`,280,57,e,.48,.19),I.textContent=`💥 ¡Impacto! El proyectil ha llegado al suelo.`}M.addEventListener(`click`,()=>{ne=!ne,ne?(I.textContent=`🔊 Sonido activado: despegue, vuelo e impacto.`,b&&pe(!1)):(fe(),I.textContent=`🔇 Efectos silenciados. La simulación sigue funcionando.`),B()}),N.addEventListener(`input`,()=>{U(N),re&&R&&re.gain.setTargetAtTime(.36*Number(N.value)/100,R.currentTime,.035)}),B();function U(e){let t=Number(e.min),n=Number(e.max),r=Number(e.value);e.style.setProperty(`--fill`,`${(r-t)/(n-t)*100}%`)}function ge(){let e=Number(i.value),t=Number(a.value)*Math.PI/180,n=Number(o.value),r=e*Math.cos(t),s=e*Math.sin(t),c=2*s/n;return{v:e,theta:t,g:n,vx:r,vy:s,T:c,R:r*c,H:s*s/(2*n)}}function _e(){v=ge(),e(`velocityValue`).textContent=`${_(v.v,1)} m/s`,e(`angleValue`).textContent=`${a.value}°`,e(`gravityValue`).textContent=`${_(o.value)} m/s²`,e(`rangeResult`).textContent=_(v.R),e(`heightResult`).textContent=_(v.H),e(`timeResult`).textContent=_(v.T);let t=Math.sin(v.theta),n=Number(i.min),r=Number(i.max),l=(n*t)**2/(2*v.g),u=(r*t)**2/(2*v.g),d=2*n*t/v.g,f=2*r*t/v.g;s.min=String(l),s.max=String(u),c.min=String(d),c.max=String(f),s.value=String(v.H),c.value=String(v.T),e(`targetHeightValue`).textContent=`${_(v.H)} m`,e(`targetTimeValue`).textContent=`${_(v.T)} s`,e(`heightMinLabel`).textContent=`${_(l,l<10?2:0)} m`,e(`heightMaxLabel`).textContent=`${_(u,u<10?2:0)} m`,e(`timeMinLabel`).textContent=`${_(d)} s`,e(`timeMaxLabel`).textContent=`${_(f)} s`,[i,a,o,s,c].forEach(U),document.querySelectorAll(`[data-gravity]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(Math.abs(Number(e.dataset.gravity)-v.g)<.02))})}function W(){E=Math.max(50,v.R*1.22),D=Math.max(15,v.H*1.37)}function G(){!E||!D?W():(E=Math.max(E,v.R*1.12),D=Math.max(D,v.H*1.19))}function ve(e){return{x:v.vx*e,y:Math.max(0,v.vy*e-.5*v.g*e*e)}}function K(){let e=u.getBoundingClientRect(),t=Math.max(200,e.width),n=Math.max(190,e.height),r=Math.min(window.devicePixelRatio||1,2);A=t,j=n,u.width=Math.round(t*r),u.height=Math.round(n*r),d.setTransform(r,0,0,r,0,0),ye()}function q(e,t,n,r){if(d.save(),d.translate(e,t),d.rotate(n+Math.PI/4),k.complete&&k.naturalWidth){let e=A<450?58:80,t=e*k.naturalHeight/k.naturalWidth;d.shadowColor=`#fc658b`,d.shadowBlur=10,d.drawImage(k,-e*.52,-t*.5,e,t)}else d.fillStyle=`#ff637d`,d.beginPath(),d.arc(0,0,5,0,Math.PI*2),d.fill();d.restore()}function ye(){if(!d||!v)return;d.clearRect(0,0,A,j);let t={left:A<450?37:54,right:26,top:57,bottom:51},n=A-t.left-t.right,r=j-t.top-t.bottom,i=j-t.bottom,a=Math.max(1,E),o=Math.max(1,D),s=!b&&y===0&&T?.48:y,c=e=>t.left+e/a*n,l=e=>i-e/o*r;d.font=`10px system-ui, sans-serif`,d.textAlign=`right`,d.textBaseline=`middle`;for(let e=0;e<=4;e++){let n=t.top+e/4*r;d.strokeStyle=`#7b99ce17`,d.lineWidth=1,d.setLineDash([3,7]),d.beginPath(),d.moveTo(t.left,n),d.lineTo(A-t.right,n),d.stroke(),d.fillStyle=`#6f87ae`,d.fillText(_(o*(1-e/4),0),t.left-8,n)}d.textAlign=`center`,d.textBaseline=`top`;for(let e=0;e<=5;e++){let r=t.left+e/5*n;d.strokeStyle=`#7b99ce13`,d.beginPath(),d.moveTo(r,t.top),d.lineTo(r,i),d.stroke(),d.fillStyle=`#6f87ae`,d.fillText(_(a*e/5,0),r,i+14)}d.setLineDash([]),d.save(),d.beginPath(),d.setLineDash([2,8]),d.strokeStyle=`#8baac65a`,d.lineWidth=1.4;for(let e=0;e<=130;e++){let t=O.T*e/130,n=O.vx*t,r=Math.max(0,O.vy*t-.5*O.g*t*t);e?d.lineTo(c(n),l(r)):d.moveTo(c(n),l(r))}d.stroke(),d.restore(),d.strokeStyle=`#476c97`,d.lineWidth=1.2,d.beginPath(),d.moveTo(t.left,i),d.lineTo(A-t.right,i),d.stroke();let u=ve(v.T/2),f=c(u.x),p=l(u.y),m=c(v.R);d.setLineDash([4,5]),d.strokeStyle=`#967ddd75`,d.beginPath(),d.moveTo(f,p),d.lineTo(f,i),d.stroke(),d.setLineDash([]),d.fillStyle=`#c09dff`,d.beginPath(),d.arc(f,p,4.5,0,Math.PI*2),d.fill(),d.font=`bold 10px system-ui, sans-serif`,d.fillStyle=`#c2afff`,d.textAlign=`center`,d.fillText(`ALTURA MÁX.`,f,Math.max(t.top-10,p-20)),d.strokeStyle=`#4376d5a0`,d.lineWidth=2,d.setLineDash([4,5]),d.beginPath();for(let e=0;e<=190;e++){let t=ve(v.T*e/190);e?d.lineTo(c(t.x),l(t.y)):d.moveTo(c(t.x),l(t.y))}d.stroke(),d.setLineDash([]);let h=d.createLinearGradient(t.left,i,m,p);h.addColorStop(0,`#5fbdff`),h.addColorStop(.55,`#85deff`),h.addColorStop(1,`#ad97ff`),d.beginPath();for(let e=0;e<=Math.max(1,Math.round(190*s));e++){let t=ve(v.T*Math.min(e/190,s));e?d.lineTo(c(t.x),l(t.y)):d.moveTo(c(t.x),l(t.y))}if(s>0){let e=ve(v.T*s);d.lineTo(c(e.x),l(e.y))}if(d.strokeStyle=h,d.lineWidth=3.4,d.shadowColor=`#4bc7ff`,d.shadowBlur=9,d.stroke(),d.shadowBlur=0,d.fillStyle=`#71d6ff`,d.beginPath(),d.arc(t.left,i,4.5,0,Math.PI*2),d.fill(),d.font=`bold 10px system-ui, sans-serif`,d.textAlign=`left`,d.fillStyle=`#7edaff`,d.fillText(`INICIO`,t.left,i-20),d.fillStyle=`#64e2b8`,d.beginPath(),d.arc(m,i,5,0,Math.PI*2),d.fill(),d.textAlign=`right`,d.fillStyle=`#79e6c3`,d.fillText(`IMPACTO`,Math.min(A-8,m),i-20),s<1){if(w){let e=v.T*s,t=ve(e),i=v.vx*n/a,u=-(v.vy-v.g*e)*r/o;q(c(t.x),l(t.y),Math.atan2(u,i),s)}}else d.strokeStyle=`#76ecc3`,d.lineWidth=2,d.beginPath(),d.arc(m,i,10,0,Math.PI*2),d.stroke();let g=ve(v.T*s);e(`liveTime`).textContent=`${_(v.T*s)} s`,e(`liveHeight`).textContent=`${_(g.y)} m`,e(`liveTimeLabel`).textContent=T&&!b&&y===0?`Tiempo estimado`:`Tiempo transcurrido`,e(`liveHeightLabel`).textContent=T&&!b&&y===0?`Altura prevista`:`Altura actual`}function be(){b?(p.textContent=`Pausar simulación`,h.textContent=`EN VUELO`):y>=1?(p.textContent=`Lanzar proyectil`,h.textContent=`VUELO COMPLETADO`):y>0?(p.textContent=`Continuar simulación`,h.textContent=`EN PAUSA`):T?(p.textContent=`Lanzar proyectil`,h.textContent=`AJUSTANDO EN VIVO`):(p.textContent=`Lanzar proyectil`,h.textContent=`LISTO PARA LANZAR`),se(b),h.style.color=b?`#79dbff`:`#78e1cb`}function xe(){b=!1,cancelAnimationFrame(x),x=0,S=0,be()}function Se(){fe(),xe(),y=0,T=!1,w=!1,ye(),be(),I.textContent=ne?`🔊 Audio listo: despegue, viento e impacto.`:`🔇 Efectos silenciados.`}function Ce(e){if(!b)return;let t=S?Math.min(e-S,80):0;S=e,y=Math.min(1,y+t/C*Number(g.value)),ye(),me(),y>=1?(he(),xe()):x=requestAnimationFrame(Ce)}function we(){_e(),G(),b||(w=!1),y>=1&&(y=0),!b&&y===0&&(T=!0),ye(),be(),b&&me()}[i,a,o].forEach(e=>e.addEventListener(`input`,we)),s.addEventListener(`input`,()=>{let e=Number(a.value)*Math.PI/180,t=Number(o.value),n=Math.sqrt(2*t*Number(s.value))/Math.sin(e);i.value=String(Math.min(Number(i.max),Math.max(Number(i.min),n))),we()}),c.addEventListener(`input`,()=>{let e=Number(a.value)*Math.PI/180,t=Number(o.value)*Number(c.value)/(2*Math.sin(e));i.value=String(Math.min(Number(i.max),Math.max(Number(i.min),t))),we()}),document.querySelectorAll(`[data-gravity]`).forEach(e=>e.addEventListener(`click`,()=>{o.value=e.dataset.gravity,we()})),l.addEventListener(`click`,()=>{W(),ye()}),f.addEventListener(`click`,()=>{if(b){fe(),xe(),I.textContent=`⏸ Simulación y sonido en pausa.`;return}let e=y<=0||y>=1;y>=1&&(y=0),e&&(C=Math.min(14e3,Math.max(1700,v.T*860))),w=!0,T=!1,pe(e),b=!0,S=0,be(),ye(),x=requestAnimationFrame(Ce)}),m.addEventListener(`click`,Se),_e(),W(),be(),`ResizeObserver`in window?new ResizeObserver(K).observe(e(`graphWrap`)):window.addEventListener(`resize`,K),requestAnimationFrame(K);let Te=e(`menuToggle`),Ee=e(`navLinks`);if(Te.addEventListener(`click`,()=>{let e=Ee.classList.toggle(`open`);Te.setAttribute(`aria-expanded`,String(e)),Te.setAttribute(`aria-label`,e?`Cerrar menú`:`Abrir menú`)}),Ee.querySelectorAll(`a`).forEach(e=>e.addEventListener(`click`,()=>{Ee.classList.remove(`open`),Te.setAttribute(`aria-expanded`,`false`)})),`IntersectionObserver`in window){let e=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&(t.target.classList.add(`visible`),e.unobserve(t.target))}),{threshold:.08});document.querySelectorAll(`.reveal`).forEach(t=>e.observe(t))}else document.querySelectorAll(`.reveal`).forEach(e=>e.classList.add(`visible`));if(`IntersectionObserver`in window){let e=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&document.querySelectorAll(`.nav-links a`).forEach(t=>t.classList.toggle(`active`,t.getAttribute(`href`)===`#`+e.target.id))}),{rootMargin:`-28% 0px -64% 0px`});document.querySelectorAll(`main section[id]`).forEach(t=>e.observe(t))}})();var n=`1.3.30`;function r(e,t,n){return Math.max(e,Math.min(t,n))}function i(e,t,n){return(1-n)*e+n*t}function a(e,t,n,r){return i(e,t,1-Math.exp(-n*r))}function o(e,t){return(e%t+t)%t}var s=.05,c=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=r(0,this.currentTime/this.duration,1);t=n>=1;let i=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=a(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<s&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function l(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var u=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=l(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},d=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},f=100/6,p={passive:!1};function m(e,t){return e===1?f:e===2?t:1}var h=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new d;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,p),this.element.addEventListener(`touchstart`,this.onTouchStart,p),this.element.addEventListener(`touchmove`,this.onTouchMove,p),this.element.addEventListener(`touchend`,this.onTouchEnd,p)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,p),this.element.removeEventListener(`touchstart`,this.onTouchStart,p),this.element.removeEventListener(`touchmove`,this.onTouchMove,p),this.element.removeEventListener(`touchend`,this.onTouchEnd,p)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:n,deltaMode:r}=e,i=m(r,this.window.width),a=m(r,this.window.height);t*=i,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:t,deltaY:n,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},g=e=>Math.min(1,1.001-2**(-10*e)),_=new WeakMap,v=class e{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new c;emitter=new d;dimensions;virtualScroll;static get(e){return _.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:r=e,smoothWheel:i=!0,syncTouch:a=!1,syncTouchLerp:o=.075,touchInertiaExponent:s=1.7,duration:c,easing:l,lerp:d=.1,infinite:f=!1,orientation:p=`vertical`,gestureOrientation:m=p===`horizontal`?`both`:`vertical`,touchMultiplier:v=1,wheelMultiplier:y=1,autoResize:b=!0,prevent:x,virtualScroll:S,overscroll:C=!0,autoRaf:w=!1,anchors:T=!1,autoToggle:E=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:O=!1,naiveDimensions:k=O,stopInertiaOnNavigate:A=!1,respectReducedMotion:j=!0}={}){window.lenisVersion=n,window.lenis||(window.lenis={}),window.lenis.version=n,p===`horizontal`&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),e&&e!==document.documentElement||(e=window),typeof c==`number`&&typeof l!=`function`?l=g:typeof l==`function`&&typeof c!=`number`&&(c=1),this.options={wrapper:e,content:t,eventsTarget:r,smoothWheel:i,syncTouch:a,syncTouchLerp:o,touchInertiaExponent:s,duration:c,easing:l,lerp:d,infinite:f,gestureOrientation:m,orientation:p,touchMultiplier:v,wheelMultiplier:y,autoResize:b,prevent:x,virtualScroll:S,overscroll:C,autoRaf:w,anchors:T,autoToggle:E,allowNestedScroll:D,naiveDimensions:k,stopInertiaOnNavigate:A,respectReducedMotion:j},this.dimensions=new u(e,t,{autoResize:b}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new h(r,{touchMultiplier:v,wheelMultiplier:y}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),_.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),_.get(this.rootElement)===this&&_.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,n=decodeURIComponent(e.hash);this.scrollTo(n,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.internalReset()};onPointerDown=e=>{e.button===1&&this.internalReset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=e=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let i=r.type.includes(`touch`),a=r.type.includes(`wheel`);if(i&&this.isIos&&(r.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=r.type===`touchstart`||r.type===`touchmove`;let o=t===0&&n===0;if(this.options.syncTouch&&i&&r.type===`touchstart`&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}let s=this.options.gestureOrientation===`vertical`&&n===0||this.options.gestureOrientation===`horizontal`&&t===0,c=this.options.allowNestedScroll===`smooth`;if(o||s&&!c)return;let l=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`;if(this._adopter&&l!==(this.isHorizontal?`horizontal`:`vertical`))return;let u=r.composedPath();u=u.slice(0,u.indexOf(this.rootElement));let d=this.options.prevent,f=e=>typeof d==`function`&&d?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||l===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||l===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||i&&e.hasAttribute?.(`data-lenis-prevent-touch`)||a&&e.hasAttribute?.(`data-lenis-prevent-wheel`),p=u.find(e=>e instanceof HTMLElement&&(f(e)||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:n})));if(p){c&&(a&&this.options.smoothWheel||i&&this.options.syncTouch)&&!u.slice(u.indexOf(p)).some(e=>e instanceof HTMLElement&&f(e))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(s)return;let m=this.options.syncTouch&&i||this.options.smoothWheel&&a,h=!m&&r.type===`touchmove`&&!r.cancelable;if(this.isStopped||this.isLocked&&!h){r.cancelable&&r.preventDefault();return}if(!m){this.isScrolling=`native`,this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation===`both`?g=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation===`horizontal`&&(g=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let _=i&&this.options.syncTouch,v=i&&r.type===`touchend`;v&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,..._?{lerp:v?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();this.options.autoRaf&&this._rafId===null&&(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:a=!0,lerp:o=a?this.options.lerp:void 0,duration:s=a?this.options.duration:void 0,easing:c=a?this.options.easing:void 0,onStart:l,onComplete:u,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(a?n=!0:(o=1,s=void 0,c=void 0)),(this.isStopped||this._isLocked)&&!d)return;let p=e,m=t;if(typeof p==`string`&&[`top`,`left`,`start`,`#`].includes(p))p=0;else if(typeof p==`string`&&[`bottom`,`right`,`end`].includes(p))p=this.limit;else{let e=null;if(typeof p==`string`?(e=p.startsWith(`#`)?document.getElementById(p.slice(1)):document.querySelector(p),e||(p===`#top`?p=0:console.warn(`Lenis: Target not found`,p))):p instanceof Element&&(e=p),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);p=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof p==`number`){if(p+=m,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let e=p-this.animatedScroll;e>this.limit/2?p-=this.limit:e<-this.limit/2&&(p+=this.limit)}}else p=r(0,p,this.limit);p===this.targetScroll?(l?.(this),u?.(this)):(this.userData=f??{},n?(this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(a||(this.targetScroll=p),typeof s==`number`&&typeof c!=`function`?c=g:typeof c==`function`&&typeof s!=`number`&&(s=1),this.animate.fromTo(this.animatedScroll,p,{duration:s,easing:c,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling=`smooth`,l?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),a&&(this.targetScroll=e),t||this.emit(),t&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(_.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(t,n){let r=getComputedStyle(t),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&t.scrollWidth>t.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new e({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),n.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?o(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};function y(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function b(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var x={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},S={duration:.5,overwrite:!1,delay:0},C,w,T,E=1e8,D=1/E,O=Math.PI*2,k=O/4,A=0,j=Math.sqrt,M=Math.cos,N=Math.sin,P=function(e){return typeof e==`string`},F=function(e){return typeof e==`function`},I=function(e){return typeof e==`number`},ee=function(e){return e===void 0},L=function(e){return typeof e==`object`},te=function(e){return e!==!1},ne=function(){return typeof window<`u`},R=function(e){return F(e)||P(e)},re=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},z=Array.isArray,ie=/random\([^)]+\)/g,ae=/,\s*/g,oe=/(?:-?\.?\d|\.)+/gi,B=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,se=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ce=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,V=/[+-]=-?[.\d]+/,le=/[^,'"\[\]\s]+/gi,ue=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,H,de,fe,pe,me={},he={},U,ge=function(e){return(he=We(e,me))&&ur},_e=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},W=function(e,t){return!t&&console.warn(e)},G=function(e,t){return e&&(me[e]=t)&&he&&(he[e]=t)||me},ve=function(){return 0},K={suppressEvents:!0,isStart:!0,kill:!1},q={suppressEvents:!0,kill:!1},ye={suppressEvents:!0},be={},xe=[],Se={},Ce,we={},Te={},Ee=30,De=[],Oe=``,ke=function(e){var t=e[0],n,r;if(L(t)||F(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=De.length;r--&&!De[r].targetTest(t););n=De[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new bn(e[r],n)))||e.splice(r,1);return e},Ae=function(e){return e._gsap||ke(Dt(e))[0]._gsap},je=function(e,t,n){return(n=e[t])&&F(n)?e[t]():ee(n)&&e.getAttribute&&e.getAttribute(t)||n},Me=function(e,t){return(e=e.split(`,`)).forEach(t)||e},Ne=function(e){return Math.round(e*1e5)/1e5||0},Pe=function(e){return Math.round(e*1e7)/1e7||0},Fe=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Ie=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Le=function(){var e=xe.length,t=xe.slice(0),n,r;for(Se={},xe.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Re=function(e){return!!(e._initted||e._startAt||e.add)},ze=function(e,t,n,r){xe.length&&!w&&Le(),e.render(t,n,r||!!(w&&t<0&&Re(e))),xe.length&&!w&&Le()},Be=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(le).length<2?t:P(e)?e.trim():e},Ve=function(e){return e},He=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Ue=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},We=function(e,t){for(var n in t)e[n]=t[n];return e},Ge=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=L(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},Ke=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},qe=function(e){var t=e.parent||H,n=e.keyframes?Ue(z(e.keyframes)):He;if(te(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Je=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Ye=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Xe=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Ze=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Qe=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},$e=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},et=function(e,t,n,r){return e._startAt&&(w?e._startAt.revert(q):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},tt=function e(t){return!t||t._ts&&e(t.parent)},nt=function(e){return e._repeat?rt(e._tTime,e=e.duration()+e._rDelay)*e:0},rt=function(e,t){var n=Math.floor(e=Pe(e/t));return e&&n===e?n-1:n},it=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},at=function(e){return e._end=Pe(e._start+(e._tDur/Math.abs(e._ts||e._rts||D)||0))},ot=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Pe(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),at(e),n._dirty||Qe(n,e)),e},st=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=it(e.rawTime(),t),(!t._dur||xt(0,t.totalDuration(),n)-t._tTime>D)&&t.render(n,!0)),Qe(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-D}},ct=function(e,t,n,r){return t.parent&&Ze(t),t._start=Pe((I(n)?n:!n&&ft(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==H?vt(e,n,t):e._time)+t._delay),t._end=Pe(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Ye(e,t,`_first`,`_last`,e._sort?`_start`:0),ft(t)||(e._recent=t),r||st(e,t),e._ts<0&&ot(e,e._tTime),e},lt=function(e,t){return(me.ScrollTrigger||_e(`scrollTrigger`,t))&&me.ScrollTrigger.create(t,e)},ut=function(e,t,n,r,i){if(kn(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!w&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Ce!==on.frame)return xe.push(e),e._lazy=[i,r],1},dt=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},ft=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},pt=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&dt(e)&&(e._initted||!ft(e))||(e._ts<0||e._dp._ts<0)&&!ft(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=xt(0,e._tDur,t),l=rt(s,o),e._yoyo&&l&1&&(a=1-a),l!==rt(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||w||r||e._zTime===D||!t&&e._zTime){if(!e._initted&&ut(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?D:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&et(e,t,n,!0),e._onUpdate&&!n&&Wt(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Wt(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Ze(e,1),!n&&!w&&(Wt(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},mt=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},ht=function(e,t,n,r){var i=e._repeat,a=Pe(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Pe(a*(i+1)+e._rDelay*i):a,o>0&&!r&&ot(e,e._tTime=e._tDur*o),e.parent&&at(e),n||Qe(e.parent,e),e},gt=function(e){return e instanceof Sn?Qe(e):ht(e,e._dur)},_t={_start:0,endTime:ve,totalDuration:ve},vt=function e(t,n,r){var i=t.labels,a=t._recent||_t,o=t.duration()>=E?a.endTime(!1):t._dur,s,c,l;return P(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(z(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},yt=function(e,t,n){var r=I(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=te(s.vars.inherit)&&s.parent;a.immediateRender=te(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new In(t[0],a,t[i+1])},bt=function(e,t){return e||e===0?t(e):t},xt=function(e,t,n){return n<e?e:n>t?t:n},St=function(e,t){return!P(e)||!(t=ue.exec(e))?``:t[1]},Ct=function(e,t,n){return bt(n,function(n){return xt(e,t,n)})},wt=[].slice,Tt=function(e,t){return e&&L(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&L(e[0]))&&!e.nodeType&&e!==de},Et=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return P(e)&&!t||Tt(e,1)?(r=n).push.apply(r,Dt(e)):n.push(e)})||n},Dt=function(e,t,n){return T&&!t&&T.selector?T.selector(e):P(e)&&!n&&(fe||!sn())?wt.call((t||pe).querySelectorAll(e),0):z(e)?Et(e,n):Tt(e)?wt.call(e,0):e?[e]:[]},Ot=function(e){return e=Dt(e)[0]||W(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return Dt(t,n.querySelectorAll?n:n===e?W(`Invalid scope`)||pe.createElement(`div`):e)}},kt=function(e){return e.sort(function(){return .5-Math.random()})},At=function(e){if(F(e))return e;var t=L(e)?e:{each:e},n=hn(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return P(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,E])[1],!S){for(b=-E;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===E?0:s?f*u/S-.5:r/S|0,b=0,x=E,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):j(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&kt(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=St(t.amount||t.each)||0,n=n&&f<0?mn(n):n}return f=(p[e]-p.min)/p.max||0,Pe(p.b+(n?n(f):f)*p.v)+p.u}},jt=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Pe(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(I(n)?0:St(n))}},Mt=function(e,t){var n=z(e),r,i;return!n&&L(e)&&(r=n=e.radius||E,e.values?(e=Dt(e.values),(i=!I(e[0]))&&(r*=r)):e=jt(e.increment)),bt(t,n?F(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=E,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||I(t)?s:s+St(t)}:jt(e))},Nt=function(e,t,n,r){return bt(z(e)?!t:n===!0?!!(n=0):!r,function(){return z(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Pt=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},Ft=function(e,t){return function(n){return e(parseFloat(n))+(t||St(n))}},It=function(e,t,n){return Vt(e,t,0,1,n)},Lt=function(e,t,n){return bt(n,function(n){return e[~~t(n)]})},Rt=function e(t,n,r){var i=n-t;return z(t)?Lt(t,e(0,t.length),n):bt(r,function(e){return(i+(e-t)%i)%i+t})},zt=function e(t,n,r){var i=n-t,a=i*2;return z(t)?Lt(t,e(0,t.length-1),n):bt(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Bt=function(e){return e.replace(ie,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(ae);return Nt(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Vt=function(e,t,n,r,i){var a=t-e,o=r-n;return bt(i,function(t){return n+((t-e)/a*o||0)})},Ht=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=P(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(z(t)&&!z(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=We(z(t)?[]:{},t));if(!u){for(c in n)wn.call(s,t,c,`get`,n[c]);a=function(e){return Gn(e,s)||(o?t.p:t)}}}return bt(r,a)},Ut=function(e,t,n){var r=e.labels,i=E,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Wt=function(e,t,n){var r=e.vars,i=r[t],a=T,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&xe.length&&Le(),o&&(T=o),l=s?i.apply(c,s):i.call(c),T=a,l},Gt=function(e){return Ze(e),e.scrollTrigger&&e.scrollTrigger.kill(!!w),e.progress()<1&&Wt(e,`onInterrupt`),e},Kt,qt=[],Jt=function(e){if(e){if(e=!e.name&&e.default||e,ne()||e.headless){var t=e.name,n=F(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:ve,render:Gn,add:wn,kill:qn,modifier:Kn,rawVars:0},a={targetTest:0,get:0,getSetter:Vn,aliases:{},register:0};if(sn(),e!==r){if(we[t])return;He(r,He(Ke(e,i),a)),We(r.prototype,We(i,Ke(e,a))),we[r.prop=t]=r,e.targetTest&&(De.push(r),be[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}G(t,r),e.register&&e.register(ur,r,Xn)}else qt.push(e)}},Yt=255,Xt={aqua:[0,Yt,Yt],lime:[0,Yt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Yt],navy:[0,0,128],white:[Yt,Yt,Yt],olive:[128,128,0],yellow:[Yt,Yt,0],orange:[Yt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Yt,0,0],pink:[Yt,192,203],cyan:[0,Yt,Yt],transparent:[Yt,Yt,Yt,0]},Zt=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Yt+.5|0},Qt=function(e,t,n){var r=e?I(e)?[e>>16,e>>8&Yt,e&Yt]:0:Xt.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Xt[e])r=Xt[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Yt,r&Yt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Yt,e&Yt]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(oe),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Zt(s+1/3,i,a),r[1]=Zt(s,i,a),r[2]=Zt(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(B),n&&r.length<4&&(r[3]=1),r}else r=e.match(oe)||Xt.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Yt,a=r[1]/Yt,o=r[2]/Yt,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},$t=function(e){var t=[],n=[],r=-1;return e.split(tn).forEach(function(e){var i=e.match(se)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},en=function(e,t,n){var r=``,i=(e+r).match(tn),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=Qt(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=$t(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(tn,`1`).split(se),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(tn),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},tn=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Xt)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),nn=/hsl[a]?\(/,rn=function(e){var t=e.join(` `),n;if(tn.lastIndex=0,tn.test(t))return n=nn.test(t),e[1]=en(e[1],n),e[0]=en(e[0],n,$t(e[1])),!0},an,on=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){U&&(!fe&&ne()&&(de=fe=window,pe=de.document||{},me.gsap=ur,(de.gsapVersions||(de.gsapVersions=[])).push(ur.version),ge(he||de.GreenSockGlobals||!de.gsap&&de||{}),qt.forEach(Jt)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},an=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),an=0,l=ve},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),sn(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),sn=function(){return!an&&on.wake()},cn={},ln=/^[\d.\-M][\d.\-,\s]/,un=/["']/g,dn=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(un,``).trim():+c,r=s.substr(o+1).trim();return t},fn=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},pn=function(e){var t=(e+``).split(`(`),n=cn[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[dn(t[1])]:fn(e).split(`,`).map(Be)):cn._CE&&ln.test(e)?cn._CE(``,e):n},mn=function(e){return function(t){return 1-e(1-t)}},hn=function(e,t){return e&&(F(e)?e:cn[e]||pn(e))||t},gn=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return Me(e,function(e){for(var t in cn[e]=me[e]=i,cn[a=e.toLowerCase()]=n,i)cn[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=cn[e+`.`+t]=i[t]}),i},_n=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},vn=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/O*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*N((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:_n(s);return a=O/a,c.config=function(n,r){return e(t,n,r)},c},yn=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:_n(r);return i.config=function(n){return e(t,n)},i};Me(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;gn(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),cn.Linear.easeNone=cn.none=cn.Linear.easeIn,gn(`Elastic`,vn(`in`),vn(`out`),vn()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};gn(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),gn(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),gn(`Circ`,function(e){return-(j(1-e*e)-1)}),gn(`Sine`,function(e){return e===1?1:-M(e*k)+1}),gn(`Back`,yn(`in`),yn(`out`),yn()),cn.SteppedEase=cn.steps=me.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-D;return function(e){return((r*xt(0,a,e)|0)+i)*n}}},S.ease=cn[`quad.out`],Me(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return Oe+=e+`,`+e+`Params,`});var bn=function(e,t){this.id=A++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:je,this.set=t?t.getSetter:Vn},xn=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ht(this,+e.duration,1,1),this.data=e.data,T&&(this._ctx=T,T.data.push(this)),an||on.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,ht(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(sn(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(ot(this,e),!n._dp||n.parent||st(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&ct(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===D||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),ze(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+nt(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+nt(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?rt(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-D?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?it(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-D?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(xt(-Math.abs(this._delay),i,n),t!==!1),at(this),$e(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{sn(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==D,r;if(n)for(this._tTime-=D,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+D){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=Pe(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&ct(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(te(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?it(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=ye);var t=w;return w=e,Re(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),w=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,gt(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,gt(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(vt(this,e),te(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,te(t)),this._dur||(this._zTime=-D),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-D:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-D,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-D)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=F(e)?e:Ve,a=function(){var e=t.then;t.then=null,n&&n(),F(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Gt(this)},e}();He(xn.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-D,_prom:0,_ps:!1,_rts:1});var Sn=function(e){b(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=te(t.sortChildren),H&&ct(t.parent||H,y(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&lt(y(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return yt(0,arguments,this),this},n.from=function(e,t,n){return yt(1,arguments,this),this},n.fromTo=function(e,t,n,r){return yt(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,qe(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new In(e,t,vt(this,n),1),this},n.call=function(e,t,n){return ct(this,In.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new In(e,n,vt(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,qe(n).immediateRender=te(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,qe(r).immediateRender=te(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Pe(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==H&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Pe(o%f),o===i?(d=this._repeat,c=a):(_=Pe(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=rt(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Pe(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Wt(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=mt(this,Pe(r),Pe(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Wt(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-D);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||w&&Re(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-D:D);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-D)._zTime=c>=r?1:-1,this._ts))return this._start=g,at(this),this.render(e,t,n);this._onUpdate&&!t&&Wt(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Ze(this,1),t||e<0&&!r||!o&&!r&&i||(Wt(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(I(t)||(t=vt(this,t,e)),!(e instanceof xn)){if(z(e))return e.forEach(function(e){return n.add(e,t)}),this;if(P(e))return this.addLabel(e,t);if(F(e))e=In.delayedCall(0,e);else return this}return this===e?this:ct(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-E);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof In?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return P(e)?this.removeLabel(e):F(e)?this.killTweensOf(e):(e.parent===this&&Xe(this,e),e===this._recent&&(this._recent=this._last),Qe(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Pe(on.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=vt(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=In.delayedCall(0,t||ve,n);return r.data=`isPause`,this._hasPause=1,ct(this,r,vt(this,e))},n.removePause=function(e){var t=this._first;for(e=vt(this,e);t;)t._start===e&&t.data===`isPause`&&Ze(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)Dn!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=Dt(e),i=this._first,a=I(t),o;i;)i instanceof In?Ie(i._targets,r)&&(a?(!Dn||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=vt(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=In.to(n,He({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||D,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&ht(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,He({startAt:{time:vt(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Ut(this,vt(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Ut(this,vt(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+D)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Pe(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return Qe(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),Qe(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=E,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,ct(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Pe(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;ht(n,n===H&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(H._ts&&(ze(H,it(e,H)),Ce=on.frame),on.frame>=Ee){Ee+=x.autoSleep||120;var t=H._first;if((!t||!t._ts)&&x.autoSleep&&on._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||on.sleep()}}},t}(xn);He(Sn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Cn=function(e,t,n,r,i,a,o){var s=new Xn(this._pt,e,t,0,1,Wn,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Bt(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(ce)||[];u=ce.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Fe(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=ce.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(V.test(r)||g)&&(s.e=0),this._pt=s,s},wn=function(e,t,n,r,i,a,o,s,c,l){F(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?F(u)?c?e[t.indexOf(`set`)||!F(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=F(u)?c?zn:Rn:Ln,p;if(P(r)&&(~r.indexOf(`random(`)&&(r=Bt(r)),r.charAt(1)===`=`&&(p=Fe(d,r)+(St(d)||0),(p||p===0)&&(r=p))),!l||d!==r||On)return!isNaN(d*r)&&r!==``?(p=new Xn(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Un:Hn,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&_e(t,r),Cn.call(this,e,t,d,r,f,s||x.stringFilter,c))},Tn=function(e,t,n,r,i){if(F(e)&&(e=Nn(e,i,t,n,r)),!L(e)||e.style&&e.nodeType||z(e)||re(e))return P(e)?Nn(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=Nn(e[o],i,t,n,r);return a},En=function(e,t,n,r,i,a){var o,s,c,l;if(we[e]&&(o=new we[e]).init(i,o.rawVars?t[e]:Tn(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Xn(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==Kt))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},Dn,On,kn=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!C,b=t.timeline,x=i.easeReverse||d,T,O,k,A,j,M,N,P,F,I,ee,L,ne;if(!b||f&&a||(a=`none`),t._ease=hn(a,S.ease),t._rEase=x&&(hn(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(P=g[0]?Ae(g[0]).harness:0,L=P&&i[P.prop],T=Ke(i,be),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?q:K),h._lazy=0),o){if(Ze(t._startAt=In.set(g,He({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&te(c),startAt:null,delay:0,onUpdate:l&&function(){return Wt(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(w||!s&&!p)&&t._startAt.revert(q),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),k=He({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&te(c),immediateRender:s,stagger:0,parent:_},T),L&&(k[P.prop]=L),Ze(t._startAt=In.set(g,k)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(w?t._startAt.revert(q):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,D,D);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&te(c)||c&&!m,O=0;O<g.length;O++){if(j=g[O],N=j._gsap||ke(g)[O]._gsap,t._ptLookup[O]=I={},Se[N.id]&&xe.length&&Le(),ee=v===g?O:v.indexOf(j),P&&(F=new P).init(j,L||T,t,ee,v)!==!1&&(t._pt=A=new Xn(t._pt,j,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(e){I[e]=A}),F.priority&&(M=1)),!P||L)for(k in T)we[k]&&(F=En(k,T,t,ee,j,v))?F.priority&&(M=1):I[k]=A=wn.call(t,j,k,`get`,T[k],ee,v,0,i.stringFilter);t._op&&t._op[O]&&t.kill(j,t._op[O]),y&&t._pt&&(Dn=t,H.killTweensOf(j,I,t.globalTime(n)),ne=!t.parent,Dn=0),t._pt&&c&&(Se[N.id]=1)}M&&Yn(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!ne,f&&n<=0&&b.render(E,!0,!0)},An=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return On=1,e.vars[t]=`+=0`,kn(e,o),On=0,s?W(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=Ne(n)+St(u.e)),u.b&&(u.b=l.s+St(u.b))},jn=function(e,t){var n=e[0]?Ae(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=We({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},Mn=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(z(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},Nn=function(e,t,n,r,i){return F(e)?e.call(t,n,r,i):P(e)&&~e.indexOf(`random(`)?Bt(e):e},Pn=Oe+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,Fn={};Me(Pn+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return Fn[e]=1}),Pn=Pn.split(`,`);var In=function(e){b(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:qe(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||H,g=(z(t)||re(t)?I(t[0]):`length`in n)?[t]:Dt(t),_,v,b,S,w,T,E,O;if(a._targets=g.length?ke(g):W(`GSAP target `+t+` not found. https://gsap.com`,!x.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||R(s)||R(c)){n=a.vars;var k=n.easeReverse||n.yoyoEase;if(_=a.timeline=new Sn({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=y(a),_._start=0,u||R(s)||R(c)){if(S=g.length,E=u&&At(u),L(u))for(w in u)~Pn.indexOf(w)&&(O||={},O[w]=u[w]);for(v=0;v<S;v++)b=Ke(n,Fn),b.stagger=0,k&&(b.easeReverse=k),O&&We(b,O),T=g[v],b.duration=+Nn(s,y(a),v,T,g),b.delay=(+Nn(c,y(a),v,T,g)||0)-a._delay,!u&&S===1&&b.delay&&(a._delay=c=b.delay,a._start+=c,b.delay=0),_.to(T,b,E?E(v,T,g):0),_._ease=cn.none;_.duration()?s=c=0:a.timeline=0}else if(f){qe(He(_.vars.defaults,{ease:`none`})),_._ease=hn(f.ease||n.ease||`none`);var A=0,j,M,N;if(z(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(w in b={},f)w===`ease`||w===`easeEach`||Mn(w,f[w],b,f.easeEach);for(w in b)for(j=b[w].sort(function(e,t){return e.t-t.t}),A=0,v=0;v<j.length;v++)M=j[v],N={ease:M.e,duration:(M.t-(v?j[v-1].t:0))/100*s},N[w]=M.v,_.to(g,N,A),A+=N.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!C&&(Dn=y(a),H.killTweensOf(g),Dn=0),ct(h,y(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Pe(h._time)&&te(l)&&tt(y(a))&&h.data!==`nested`)&&(a._tTime=-D,a.render(Math.max(0,-c)||0)),m&&lt(y(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-D&&!o?i:e<D?0:e,c,l,u,d,f,p,m,h;if(!a)pt(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Pe(s%d),s===i?(u=this._repeat,c=a):(f=Pe(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=rt(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Pe(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(ut(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Wt(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&et(this,e,t,n),Wt(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Wt(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&et(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Ze(this,1),!t&&(!o||r)&&(s||r||p)&&(Wt(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){an||on.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||kn(this,a),o=this._ease(a/this._dur),An(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(ot(this,0),this.parent||Ye(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Gt(this):this.scrollTrigger&&this.scrollTrigger.kill(!!w),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,Dn&&Dn.vars.overwrite!==!0)._first||Gt(this),this.parent&&n!==this.timeline.totalDuration()&&ht(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?Dt(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Je(r,i))return t===`all`&&(this._pt=0),Gt(this);for(s=this._op=this._op||[],t!==`all`&&(P(t)&&(d={},Me(t,function(e){return d[e]=1}),t=d),t=jn(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||Xe(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Gt(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return yt(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return yt(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return H.killTweensOf(e,t,n)},t}(xn);He(In.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),Me(`staggerTo,staggerFrom,staggerFromTo`,function(e){In[e]=function(){var t=new Sn,n=wt.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Ln=function(e,t,n){return e[t]=n},Rn=function(e,t,n){return e[t](n)},zn=function(e,t,n,r){return e[t](r.fp,n)},Bn=function(e,t,n){return e.setAttribute(t,n)},Vn=function(e,t){return F(e[t])?Rn:ee(e[t])&&e.setAttribute?Bn:Ln},Hn=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Un=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Wn=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Gn=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Kn=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},qn=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Xe(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Jn=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Yn=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Xn=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Hn,this.d=o||this,this.set=s||Ln,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Jn,this.m=e,this.mt=n,this.tween=t},e}();Me(Oe+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return be[e]=1}),me.TweenMax=me.TweenLite=In,me.TimelineLite=me.TimelineMax=Sn,H=new Sn({sortChildren:!1,defaults:S,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),x.stringFilter=rn;var Zn=[],Qn={},$n=[],er=0,tr=0,nr=function(e){return(Qn[e]||$n).map(function(e){return e()})},rr=function(){var e=Date.now(),t=[];e-er>2&&(nr(`matchMediaInit`),Zn.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=de.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),nr(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),er=e,nr(`matchMedia`))},ir=function(){function e(e,t){this.selector=t&&Ot(t),this.data=[],this._r=[],this.isReverted=!1,this.id=tr++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){F(e)&&(n=t,t=e,e=F);var r=this,i=function(){var e=T,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=Ot(n)),T=r,a=t.apply(r,arguments),F(a)&&r._r.push(a),T=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===F?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=T;T=null,e(this),T=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof In&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof Sn?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof In)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Zn.length;r--;)Zn[r].id===this.id&&Zn.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(rr):e.removeEventListener(`change`,rr)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),ar=function(){function e(e){this.contexts=[],this.scope=e,T&&T.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){L(e)||(e={matches:e});var r=new ir(0,n||this.scope),i=r.conditions={},a,o,s;for(o in T&&!r.selector&&(r.selector=T.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=de.matchMedia(e[o]),a&&(Zn.indexOf(r)<0&&Zn.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(rr):a.addEventListener(`change`,rr),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),or={registerPlugin:function(){[...arguments].forEach(function(e){return Jt(e)})},timeline:function(e){return new Sn(e)},getTweensOf:function(e,t){return H.getTweensOf(e,t)},getProperty:function(e,t,n,r){P(e)&&(e=Dt(e)[0]);var i=Ae(e||{}).get,a=n?Ve:Be;return n===`native`&&(n=``),e&&(t?a((we[t]&&we[t].get||i)(e,t,n,r)):function(t,n,r){return a((we[t]&&we[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=Dt(e),e.length>1){var r=e.map(function(e){return ur.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=we[t],o=Ae(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;Kt._pt=0,r.init(e,n?t+n:t,Kt,0,[e]),r.render(1,r),Kt._pt&&Gn(1,Kt)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=ur.to(e,He((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return H.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=hn(e.ease,S.ease)),Ge(S,e||{})},config:function(e){return Ge(x,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!we[e]&&!me[e]&&W(t+` effect requires `+e+` plugin.`)}),Te[t]=function(e,t,r){return n(Dt(e),He(t||{},i),r)},a&&(Sn.prototype[t]=function(e,n,r){return this.add(Te[t](e,L(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){cn[e]=hn(t)},parseEase:function(e,t){return arguments.length?hn(e,t):cn},getById:function(e){return H.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Sn(e),r,i;for(n.smoothChildTiming=te(e.smoothChildTiming),H.remove(n),n._dp=0,n._time=n._tTime=H._time,r=H._first;r;)i=r._next,(t||!(!r._dur&&r instanceof In&&r.vars.onComplete===r._targets[0]))&&ct(n,r,r._start-r._delay),r=i;return ct(H,n,0),n},context:function(e,t){return e?new ir(e,t):T},matchMedia:function(e){return new ar(e)},matchMediaRefresh:function(){return Zn.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||rr()},addEventListener:function(e,t){var n=Qn[e]||(Qn[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Qn[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Rt,wrapYoyo:zt,distribute:At,random:Nt,snap:Mt,normalize:It,getUnit:St,clamp:Ct,splitColor:Qt,toArray:Dt,selector:Ot,mapRange:Vt,pipe:Pt,unitize:Ft,interpolate:Ht,shuffle:kt},install:ge,effects:Te,ticker:on,updateRoot:Sn.updateRoot,plugins:we,globalTimeline:H,core:{PropTween:Xn,globals:G,Tween:In,Timeline:Sn,Animation:xn,getCache:Ae,_removeLinkedListItem:Xe,reverting:function(){return w},context:function(e){return e&&T&&(T.data.push(e),e._ctx=T),T},suppressOverwrites:function(e){return C=e}}};Me(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return or[e]=In[e]}),on.add(Sn.updateRoot),Kt=or.to({},{duration:0});var sr=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},cr=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=sr(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},lr=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(P(n)&&(r={},Me(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}cr(e,n)}}}},ur=or.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)w?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},lr(`roundProps`,jt),lr(`modifiers`),lr(`snap`,Mt))||or;In.version=Sn.version=ur.version=`3.15.1`,U=1,ne()&&sn(),cn.Power0,cn.Power1,cn.Power2,cn.Power3,cn.Power4,cn.Linear,cn.Quad,cn.Cubic,cn.Quart,cn.Quint,cn.Strong,cn.Elastic,cn.Back,cn.SteppedEase,cn.Bounce,cn.Sine,cn.Expo,cn.Circ;var dr,fr,pr,mr,hr,gr,_r,vr=function(){return typeof window<`u`},yr={},br=180/Math.PI,xr=Math.PI/180,Sr=Math.atan2,Cr=1e8,wr=/([A-Z])/g,Tr=/(left|right|width|margin|padding|x)/i,Er=/[\s,\(]\S/,Dr={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},Or=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},kr=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Ar=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},jr=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Mr=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Nr=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Pr=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Fr=function(e,t,n){return e.style[t]=n},Ir=function(e,t,n){return e.style.setProperty(t,n)},Lr=function(e,t,n){return e._gsap[t]=n},Rr=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},zr=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},Br=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Vr=`transform`,Hr=Vr+`Origin`,Ur=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in yr&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=Dr[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=ci(i,e)}):this.tfm[t]=o.x?o[t]:ci(i,t),t===Hr&&(this.tfm.zOrigin=o.zOrigin);else return Dr.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Vr)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Hr,n,``)),t=Vr}(a||n)&&this.props.push(t,n,a[t])},Wr=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Gr=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(wr,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=_r(),i&&i.isStart||n[Vr]||(Wr(n),r.zOrigin&&n[Hr]&&(n[Hr]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Kr=function(e,t){var n={target:e,props:[],revert:Gr,save:Ur};return e._gsap||ur.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},qr,Jr=function(e,t){var n=fr.createElementNS?fr.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):fr.createElement(e);return n&&n.style?n:fr.createElement(e)},Yr=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(wr,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Zr(n)||n,1)||``},Xr=`O,Moz,ms,Ms,Webkit`.split(`,`),Zr=function(e,t,n){var r=(t||hr).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Xr[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Xr[i]:``)+e},Qr=function(){vr()&&window.document&&(dr=window,fr=dr.document,pr=fr.documentElement,hr=Jr(`div`)||{style:{}},Jr(`div`),Vr=Zr(Vr),Hr=Vr+`Origin`,hr.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,qr=!!Zr(`perspective`),_r=ur.core.reverting,mr=1)},$r=function(e){var t=e.ownerSVGElement,n=Jr(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),pr.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),pr.removeChild(n),i},ei=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ti=function(e){var t,n;try{t=e.getBBox()}catch{t=$r(e),n=1}return t&&(t.width||t.height)||n||(t=$r(e)),t&&!t.width&&!t.x&&!t.y?{x:+ei(e,[`x`,`cx`,`x1`])||0,y:+ei(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},ni=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!ti(e))},ri=function(e,t){if(t){var n=e.style,r;t in yr&&t!==Hr&&(t=Vr),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(wr,`-$1`).toLowerCase())):n.removeAttribute(t)}},ii=function(e,t,n,r,i,a){var o=new Xn(e._pt,t,n,0,1,a?Pr:Nr);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},ai={deg:1,rad:1,turn:1},oi={grid:1,flex:1},si=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=hr.style,c=Tr.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||ai[i]||ai[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&ni(t),(p||o===`%`)&&(yr[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],Ne(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==fr&&h.appendChild||(h=fr.body),g=h._gsap,g&&p&&g.width&&c&&g.time===on.time&&!g.uncache)return Ne(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:ri(t,n)}else(p||o===`%`)&&!oi[Yr(h,`display`)]&&(s.position=Yr(t,`position`)),h===t&&(s.position=`static`),h.appendChild(hr),m=hr[u],h.removeChild(hr),s.position=`absolute`;return c&&p&&(g=Ae(h),g.time=on.time,g.width=h[u]),Ne(f?m*a/d:m&&a?d/m*a:0)},ci=function(e,t,n,r){var i;return mr||Qr(),t in Dr&&t!==`transform`&&(t=Dr[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),yr[t]&&t!==`transform`?(i=bi(e,r),i=t===`transformOrigin`?i.svg?i.origin:xi(Yr(e,Hr))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=pi[t]&&pi[t](e,t,n)||Yr(e,t)||je(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?si(e,t,i,n)+n:i},li=function(e,t,n,r){if(!n||n===`none`){var i=Zr(t,e,1),a=i&&Yr(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Yr(e,`borderTopColor`))}var o=new Xn(this._pt,e.style,t,0,1,Wn),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Yr(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Yr(e,t)||r,m?e.style[t]=m:ri(e,t)),l=[n,r],rn(l),n=l[0],r=l[1],d=n.match(se)||[],b=r.match(se)||[],b.length){for(;u=se.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Fe(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=se.lastIndex-v.length,v||(v=v||x.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=si(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?Pr:Nr;return V.test(r)&&(o.e=0),this._pt=o,o},ui={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},di=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=ui[n]||n,t[1]=ui[r]||r,t.join(` `)},fi=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],yr[o]&&(s=1,o=o===`transformOrigin`?Hr:Vr),ri(n,o);s&&(ri(n,Vr),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,bi(n,1),a.uncache=1,Wr(r)))}},pi={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Xn(e._pt,t,n,0,0,fi);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},mi=[1,0,0,1,0,0],hi={},gi=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},_i=function(e){var t=Yr(e,Vr);return gi(t)?mi:t.substr(7).match(B).map(Ne)},vi=function(e,t){var n=e._gsap||Ae(e),r=e.style,i=_i(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?mi:i):(i===mi&&!e.offsetParent&&e!==pr&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,pr.appendChild(e)),i=_i(e),s?r.display=s:ri(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):pr.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},yi=function(e,t,n,r,i,a){var o=e._gsap,s=i||vi(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==mi&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=ti(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Hr]=`0px 0px`,a&&(ii(a,o,`xOrigin`,c,y),ii(a,o,`yOrigin`,l,b),ii(a,o,`xOffset`,u,o.xOffset),ii(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},bi=function(e,t){var n=e._gsap||new bn(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Yr(e,Hr)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,ee,L,te,ne,R;return n.svg=!!(e.getCTM&&ni(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Vr]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Vr]===`none`?``:s[Vr])),r.scale=r.rotate=r.translate=`none`),C=vi(e,n.svg),n.svg&&(n.uncache?(P=e.getBBox(),c=n.xOrigin-P.x+`px `+(n.yOrigin-P.y)+`px`,N=``):N=!t&&e.getAttribute(`data-svg-origin`),yi(e,N||c,!!N||n.originIsAbsolute,n.smooth!==!1,C)),b=n.xOrigin||0,S=n.yOrigin||0,C!==mi&&(D=C[0],O=C[1],k=C[2],A=C[3],l=j=C[4],u=M=C[5],C.length===6?(f=Math.sqrt(D*D+O*O),p=Math.sqrt(A*A+k*k),m=D||O?Sr(O,D)*br:0,_=k||A?Sr(k,A)*br+m:0,_&&(p*=Math.abs(Math.cos(_*xr))),n.svg&&(l-=b-(b*D+S*k),u-=S-(b*O+S*A))):(R=C[6],te=C[7],I=C[8],ee=C[9],L=C[10],ne=C[11],l=C[12],u=C[13],d=C[14],w=Sr(R,L),h=w*br,w&&(T=Math.cos(-w),E=Math.sin(-w),N=j*T+I*E,P=M*T+ee*E,F=R*T+L*E,I=j*-E+I*T,ee=M*-E+ee*T,L=R*-E+L*T,ne=te*-E+ne*T,j=N,M=P,R=F),w=Sr(-k,L),g=w*br,w&&(T=Math.cos(-w),E=Math.sin(-w),N=D*T-I*E,P=O*T-ee*E,F=k*T-L*E,ne=A*E+ne*T,D=N,O=P,k=F),w=Sr(O,D),m=w*br,w&&(T=Math.cos(w),E=Math.sin(w),N=D*T+O*E,P=j*T+M*E,O=O*T-D*E,M=M*T-j*E,D=N,j=P),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=Ne(Math.sqrt(D*D+O*O+k*k)),p=Ne(Math.sqrt(M*M+R*R)),w=Sr(j,M),_=Math.abs(w)>2e-4?w*br:0,y=ne?1/(ne<0?-ne:ne):0),n.svg&&(N=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!gi(Yr(e,Vr)),N&&e.setAttribute(`transform`,N))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Ne(f),n.scaleY=Ne(p),n.rotation=Ne(m)+o,n.rotationX=Ne(h)+o,n.rotationY=Ne(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Hr]=xi(c)),n.xOffset=n.yOffset=0,n.force3D=x.force3D,n.renderTransform=n.svg?Oi:qr?Di:Ci,n.uncache=0,n},xi=function(e){return(e=e.split(` `))[0]+` `+e[1]},Si=function(e,t,n){var r=St(t);return Ne(parseFloat(t)+parseFloat(si(e,`x`,n+`px`,r)))+r},Ci=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,Di(e,t)},wi=`0deg`,Ti=`0px`,Ei=`) `,Di=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==wi||l!==wi)){var x=parseFloat(l)*xr,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*xr,w=Math.cos(x),a=Si(_,a,S*w*-v),o=Si(_,o,-Math.sin(x)*-v),s=Si(_,s,C*w*-v+v)}h!==Ti&&(y+=`perspective(`+h+Ei),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==Ti||o!==Ti||s!==Ti)&&(y+=s!==Ti||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+Ei),c!==wi&&(y+=`rotate(`+c+Ei),l!==wi&&(y+=`rotateY(`+l+Ei),u!==wi&&(y+=`rotateX(`+u+Ei),(d!==wi||f!==wi)&&(y+=`skew(`+d+`, `+f+Ei),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+Ei),_.style[Vr]=y||`translate(0, 0)`},Oi=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=xr,c*=xr,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=xr,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=Ne(b),x=Ne(x),S=Ne(S),C=Ne(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=si(f,`x`,a,`px`),y=si(f,`y`,o,`px`)),(p||m||h||g)&&(v=Ne(v+p-(p*b+m*S)+h),y=Ne(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=Ne(v+r/100*w.width),y=Ne(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Vr]=w)},ki=function(e,t,n,r,i){var a=360,o=P(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?br:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*Cr)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*Cr)%a-~~(s/a)*a)),e._pt=u=new Xn(e._pt,t,n,r,s,kr),u.e=c,u.u=`deg`,e._props.push(n),u},Ai=function(e,t){for(var n in t)e[n]=t[n];return e},ji=function(e,t,n){var r=Ai({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Vr]=t,o=bi(n,1),ri(n,Vr),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Vr],a[Vr]=t,o=bi(n,1),a[Vr]=c),yr)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=St(c),p=St(l),u=f===p?parseFloat(c):si(n,s,c,p),d=parseFloat(l),e._pt=new Xn(e._pt,o,s,u,d-u,Or),e._pt.u=p||0,e._props.push(s));Ai(o,r)};Me(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});pi[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return ci(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var Mi={name:`css`,register:Qr,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,S,C,w,T;for(m in mr||Qr(),this.styles=this.styles||Kr(e),w=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(we[m]&&En(m,t,n,r,e,i)))){if(f=typeof l,p=pi[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Bt(l)),p)p(this,e,m,l,n)&&(C=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,tn.lastIndex=0,tn.test(c)||(h=St(c),g=St(l),g?h!==g&&(c=si(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),w.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],P(c)&&~c.indexOf(`random(`)&&(c=Bt(c)),St(c+``)||c===`auto`||(c+=x.units[m]||St(ci(e,m))||``),(c+``).charAt(1)===`=`&&(c=ci(e,m))):c=ci(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in Dr&&(m===`autoAlpha`&&(d===1&&ci(e,`visibility`)===`hidden`&&u&&(d=0),w.push(`visibility`,0,o.visibility),ii(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=Dr[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in yr,v){if(this.styles.save(m),T=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Yr(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var E=e.style.perspective;e.style.perspective=l,l=Yr(e,`perspective`),E?e.style.perspective=E:ri(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||bi(e,t.parseTransform),S=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Xn(this._pt,o,Vr,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Xn(this._pt,b,`scaleY`,b.scaleY,(_?Fe(b.scaleY,_+u):u)-b.scaleY||0,Or),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){w.push(Hr,0,o[Hr]),l=di(l),b.svg?yi(e,l,0,S,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&ii(this,b,`zOrigin`,b.zOrigin,g),ii(this,o,m,xi(c),xi(l)));continue}else if(m===`svgOrigin`){yi(e,l,1,S,0,this);continue}else if(m in hi){ki(this,b,m,d,_?Fe(d,_+l):l);continue}else if(m===`smoothOrigin`){ii(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){ji(this,l,e);continue}}else m in o||(m=Zr(m)||m);if(v||(u||u===0)&&(d||d===0)&&!Er.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=St(l)||(m in x.units?x.units[m]:h),h!==g&&(d=si(e,m,c,g)),this._pt=new Xn(this._pt,v?b:o,m,d,(_?Fe(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?Mr:Or),this._pt.u=g||0,v&&T!==l?(this._pt.b=c,this._pt.e=T,this._pt.r=jr):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=Ar);else if(m in o)li.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){_e(m,l);continue}v||(m in o?w.push(m,0,o[m]):typeof e[m]==`function`?w.push(m,2,e[m]()):w.push(m,1,c||e[m])),a.push(m)}}C&&Yn(this)},render:function(e,t){if(t.tween._time||!_r())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ci,aliases:Dr,getSetter:function(e,t,n){var r=Dr[t];return r&&r.indexOf(`,`)<0&&(t=r),t in yr&&t!==Hr&&(e._gsap.x||ci(e,`x`))?n&&gr===n?t===`scale`?Rr:Lr:(gr=n||{})&&(t===`scale`?zr:Br):e.style&&!ee(e.style[t])?Fr:~t.indexOf(`-`)?Ir:Vn(e,t)},core:{_removeProperty:ri,_getMatrix:vi}};ur.utils.checkPrefix=Zr,ur.core.getStyleSaver=Kr,(function(e,t,n,r){var i=Me(e+`,`+t+`,`+n,function(e){yr[e]=1});Me(t,function(e){x.units[e]=`deg`,hi[e]=1}),Dr[i[13]]=e+`,`+t,Me(r,function(e){var t=e.split(`:`);Dr[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),Me(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){x.units[e]=`px`}),ur.registerPlugin(Mi);var Ni=ur.registerPlugin(Mi)||ur;Ni.core.Tween;function Pi(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function Fi(e,t,n){return t&&Pi(e.prototype,t),n&&Pi(e,n),e}var Ii,Li,Ri,zi,Bi,Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi=function(){return Ii||typeof window<`u`&&(Ii=window.gsap)&&Ii.registerPlugin&&Ii},Xi=1,Zi=[],Qi=[],$i=[],ea=Date.now,ta=function(e,t){return t},na=function(){var e=Wi.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Qi),r.push.apply(r,$i),Qi=n,$i=r,ta=function(e,n){return t[e](n)}},ra=function(e,t){return~$i.indexOf(e)&&$i[$i.indexOf(e)+1][t]},ia=function(e){return!!~Gi.indexOf(e)},aa=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},oa=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},sa=`scrollLeft`,ca=`scrollTop`,la=function(){return Ki&&Ki.isPressed||Qi.cache++},ua=function(e,t){var n=function n(r){if(r||r===0){Xi&&Ri.history.scrollRestoration!==`manual`&&(Ri.history.scrollRestoration=`manual`);var i=Ki&&Ki.isPressed;r=n.v=Math.round(r)||(Ki&&Ki.iOS?1:0),e(r),n.cacheID=Qi.cache,i&&ta(`ss`,r)}else(t||Qi.cache!==n.cacheID||ta(`ref`))&&(n.cacheID=Qi.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},da={s:sa,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:ua(function(e){return arguments.length?Ri.scrollTo(e,fa.sc()):Ri.pageXOffset||zi[sa]||Bi[sa]||Vi[sa]||0})},fa={s:ca,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:da,sc:ua(function(e){return arguments.length?Ri.scrollTo(da.sc(),e):Ri.pageYOffset||zi[ca]||Bi[ca]||Vi[ca]||0})},pa=function(e,t){return(t&&t._ctx&&t._ctx.selector||Ii.utils.toArray)(e)[0]||(typeof e==`string`&&Ii.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},ma=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},ha=function(e,t){var n=t.s,r=t.sc;ia(e)&&(e=zi.scrollingElement||Bi);var i=Qi.indexOf(e),a=r===fa.sc?1:2;!~i&&(i=Qi.push(e)-1),Qi[i+a]||aa(e,`scroll`,la);var o=Qi[i+a],s=o||(Qi[i+a]=ua(ra(e,n),!0)||(ia(e)?r:ua(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=Ii.getProperty(e,`scrollBehavior`)===`smooth`),s},ga=function(e,t,n){var r=e,i=e,a=ea(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=ea();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=ea();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},_a=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},va=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},ya=function(){Wi=Ii.core.globals().ScrollTrigger,Wi&&Wi.core&&na()},ba=function(e){return Ii=e||Yi(),!Li&&Ii&&typeof document<`u`&&document.body&&(Ri=window,zi=document,Bi=zi.documentElement,Vi=zi.body,Gi=[Ri,zi,Bi,Vi],Ii.utils.clamp,Ji=Ii.core.context||function(){},Ui=`onpointerenter`in Vi?`pointer`:`mouse`,Hi=xa.isTouch=Ri.matchMedia&&Ri.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in Ri||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,qi=xa.eventTypes=(`ontouchstart`in Bi?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in Bi?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return Xi=0},500),Li=1),Wi||ya(),Li};da.op=fa,Qi.cache=0;var xa=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){Li||ba(Ii)||console.warn(`Please gsap.registerPlugin(Observer)`),Wi||ya();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,I=e.onDisable,ee=e.onClick,L=e.scrollSpeed,te=e.capture,ne=e.allowClicks,R=e.lockAxis,re=e.onLockAxis;this.target=i=pa(i)||Bi,this.vars=e,u&&=Ii.utils.toArray(u),t||=1e-9,n||=0,d||=1,L||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(Ri.getComputedStyle(Vi).lineHeight)||22;var z,ie,ae,oe,B,se,ce,V=this,le=0,ue=0,H=e.passive||!s&&e.passive!==!1,de=ha(i,da),fe=ha(i,fa),pe=de(),me=fe(),he=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&qi[0]===`pointerdown`,U=ia(i),ge=i.ownerDocument||zi,_e=[0,0,0],W=[0,0,0],G=0,ve=function(){return G=ea()},K=function(e,t){return(V.event=e)&&u&&ma(e.target,u)||t&&he&&e.pointerType!==`touch`||A&&A(e,t)},q=function(){V._vx.reset(),V._vy.reset(),ie.pause(),c&&c(V)},ye=function(){var e=V.deltaX=va(_e),n=V.deltaY=va(W),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(V,e,n,_e,W),r&&(v&&V.deltaX>0&&v(V),y&&V.deltaX<0&&y(V),S&&S(V),T&&V.deltaX<0!=le<0&&T(V),le=V.deltaX,_e[0]=_e[1]=_e[2]=0),i&&(x&&V.deltaY>0&&x(V),b&&V.deltaY<0&&b(V),C&&C(V),E&&V.deltaY<0!=ue<0&&E(V),ue=V.deltaY,W[0]=W[1]=W[2]=0),(oe||ae)&&(k&&k(V),ae&&=(p&&ae===1&&p(V),h&&h(V),0),oe=!1),se&&!(se=!1)&&re&&re(V),B&&=(P(V),!1),z=0},be=function(e,t,n){_e[n]+=e,W[n]+=t,V._vx.update(e),V._vy.update(t),o?z||=requestAnimationFrame(ye):ye()},xe=function(e,t){R&&!ce&&(V.axis=ce=Math.abs(e)>Math.abs(t)?`x`:`y`,se=!0),ce!==`y`&&(_e[2]+=e,V._vx.update(e,!0)),ce!==`x`&&(W[2]+=t,V._vy.update(t,!0)),o?z||=requestAnimationFrame(ye):ye()},Se=function(e){if(!K(e,1)){e=_a(e,s);var t=e.clientX,r=e.clientY,i=t-V.x,a=r-V.y,o=V.isDragging;V.x=t,V.y=r,(o||(i||a)&&(Math.abs(V.startX-t)>=n||Math.abs(V.startY-r)>=n))&&(ae||=o?2:1,o||(V.isDragging=!0),xe(i,a))}},Ce=V.onPress=function(e){K(e,1)||e&&e.button||(V.axis=ce=null,ie.pause(),V.isPressed=!0,e=_a(e),le=ue=0,V.startX=V.x=e.clientX,V.startY=V.y=e.clientY,V._vx.reset(),V._vy.reset(),aa(j?i:ge,qi[1],Se,H,!0),V.deltaX=V.deltaY=0,g&&g(V))},we=V.onRelease=function(e){if(!K(e,1)){oa(j?i:ge,qi[1],Se,!0);var t=!isNaN(V.y-V.startY),n=V.isDragging,r=n&&(Math.abs(V.x-V.startX)>3||Math.abs(V.y-V.startY)>3),a=_a(e);!r&&t&&(V._vx.reset(),V._vy.reset(),s&&ne&&Ii.delayedCall(.08,function(){if(ea()-G>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(ge.createEvent){var t=ge.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,Ri,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),V.isDragging=V.isGesturing=V.isPressed=!1,c&&n&&!j&&ie.restart(!0),ae&&ye(),m&&n&&m(V),_&&_(V,r)}},Te=function(e){return e.touches&&e.touches.length>1&&(V.isGesturing=!0)&&M(e,V.isDragging)},Ee=function(){return(V.isGesturing=!1)||N(V)},De=function(e){if(!K(e)){var t=de(),n=fe();be((t-pe)*L,(n-me)*L,1),pe=t,me=n,c&&ie.restart(!0)}},Oe=function(e){if(!K(e)){e=_a(e,s),P&&(B=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?Ri.innerHeight:1)*d;be(e.deltaX*t,e.deltaY*t,0),c&&!j&&ie.restart(!0)}},ke=function(e){if(!K(e)){var t=e.clientX,n=e.clientY,r=t-V.x,i=n-V.y;V.x=t,V.y=n,oe=!0,c&&ie.restart(!0),(r||i)&&xe(r,i)}},Ae=function(e){V.event=e,D(V)},je=function(e){V.event=e,O(V)},Me=function(e){return K(e)||_a(e,s)&&ee(V)};ie=V._dc=Ii.delayedCall(l||.25,q).pause(),V.deltaX=V.deltaY=0,V._vx=ga(0,50,!0),V._vy=ga(0,50,!0),V.scrollX=de,V.scrollY=fe,V.isDragging=V.isGesturing=V.isPressed=!1,Ji(this),V.enable=function(e){return V.isEnabled||(aa(U?ge:i,`scroll`,la),r.indexOf(`scroll`)>=0&&aa(U?ge:i,`scroll`,De,H,te),r.indexOf(`wheel`)>=0&&aa(i,`wheel`,Oe,H,te),(r.indexOf(`touch`)>=0&&Hi||r.indexOf(`pointer`)>=0)&&(aa(i,qi[0],Ce,H,te),aa(ge,qi[2],we),aa(ge,qi[3],we),ne&&aa(i,`click`,ve,!0,!0),ee&&aa(i,`click`,Me),M&&aa(ge,`gesturestart`,Te),N&&aa(ge,`gestureend`,Ee),D&&aa(i,Ui+`enter`,Ae),O&&aa(i,Ui+`leave`,je),k&&aa(i,Ui+`move`,ke)),V.isEnabled=!0,V.isDragging=V.isGesturing=V.isPressed=oe=ae=!1,V._vx.reset(),V._vy.reset(),pe=de(),me=fe(),e&&e.type&&Ce(e),F&&F(V)),V},V.disable=function(){V.isEnabled&&(Zi.filter(function(e){return e!==V&&ia(e.target)}).length||oa(U?ge:i,`scroll`,la),V.isPressed&&(V._vx.reset(),V._vy.reset(),oa(j?i:ge,qi[1],Se,!0)),oa(U?ge:i,`scroll`,De,te),oa(i,`wheel`,Oe,te),oa(i,qi[0],Ce,te),oa(ge,qi[2],we),oa(ge,qi[3],we),oa(i,`click`,ve,!0),oa(i,`click`,Me),oa(ge,`gesturestart`,Te),oa(ge,`gestureend`,Ee),oa(i,Ui+`enter`,Ae),oa(i,Ui+`leave`,je),oa(i,Ui+`move`,ke),V.isEnabled=V.isPressed=V.isDragging=!1,I&&I(V))},V.kill=V.revert=function(){V.disable();var e=Zi.indexOf(V);e>=0&&Zi.splice(e,1),Ki===V&&(Ki=0)},Zi.push(V),j&&ia(i)&&(Ki=V),V.enable(f)},Fi(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();xa.version=`3.15.1`,xa.create=function(e){return new xa(e)},xa.register=ba,xa.getAll=function(){return Zi.slice()},xa.getById=function(e){return Zi.filter(function(t){return t.vars.id===e})[0]},Yi()&&Ii.registerPlugin(xa);var J,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,eo,to=1,no=Date.now,ro=no(),io=0,ao=0,oo=function(e,t,n){var r=Co(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},so=function(e,t){return t&&(!Co(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},co=function e(){return ao&&requestAnimationFrame(e)},lo=function(){return Pa=1},uo=function(){return Pa=0},fo=function(e){return e},po=function(e){return Math.round(e*1e5)/1e5||0},mo=function(){return typeof window<`u`},ho=function(){return J||mo()&&(J=window.gsap)&&J.registerPlugin&&J},go=function(e){return!!~Da.indexOf(e)},_o=function(e){return(e===`Height`?Za:Ca[`inner`+e])||Ta[`client`+e]||Ea[`client`+e]},vo=function(e){return ra(e,`getBoundingClientRect`)||(go(e)?function(){return Gs.width=Ca.innerWidth,Gs.height=Za,Gs}:function(){return Jo(e)})},yo=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=ra(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?_o(i):e[`client`+i])||0}},bo=function(e,t){return!t||~$i.indexOf(e)?vo(e):function(){return Gs}},xo=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=ra(e,n))?a()-vo(e)()[i]:go(e)?(Ta[n]||Ea[n])-_o(r):e[n]-e[`offset`+r])},So=function(e,t){for(var n=0;n<za.length;n+=3)(!t||~t.indexOf(za[n+1]))&&e(za[n],za[n+1],za[n+2])},Co=function(e){return typeof e==`string`},wo=function(e){return typeof e==`function`},To=function(e){return typeof e==`number`},Eo=function(e){return typeof e==`object`},Do=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},Oo=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},ko=Math.abs,Ao=`left`,jo=`top`,Mo=`right`,No=`bottom`,Po=`width`,Fo=`height`,Io=`Right`,Lo=`Left`,Ro=`Top`,zo=`Bottom`,Bo=`padding`,Vo=`margin`,Ho=`Width`,Uo=`Height`,Wo=`px`,Go=function(e){return Ca.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Ko=function(e){var t=Go(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},qo=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Jo=function(e,t){var n=t&&Go(e)[Fa]!==`matrix(1, 0, 0, 1, 0, 0)`&&J.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Yo=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},Xo=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},Zo=function(e){return function(t){return J.utils.snap(Xo(e),t)}},Qo=function(e){var t=J.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},$o=function(e){return function(t,n){return Qo(Xo(e))(t,n.direction)}},es=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},ts=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},ns=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},rs=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},is={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},as={toggleActions:`play`,anticipatePin:0},os={top:0,left:0,center:.5,bottom:1,right:1},ss=function(e,t){if(Co(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in os?os[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},cs=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=wa.createElement(`div`),m=go(n)||ra(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?Ea:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===fa?Mo:No)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],ls(p,0,r,_),p},ls=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+Ho]=1,i[`border`+o+Ho]=0,i[n.p]=t+`px`,J.set(e,i)},us=[],ds={},fs,ps=function(){return no()-io>34&&(fs||=requestAnimationFrame(Is))},ms=function(){(!Ua||!Ua.isPressed||Ua.startX>Ea.clientWidth)&&(Qi.cache++,Ua?fs||=requestAnimationFrame(Is):Is(),io||bs(`scrollStart`),io=no())},hs=function(){Ka=Ca.innerWidth,Ga=Ca.innerHeight},gs=function(e){Qi.cache++,(e===!0||!Na&&!Ha&&!wa.fullscreenElement&&!wa.webkitFullscreenElement&&(!Wa||Ka!==Ca.innerWidth||Math.abs(Ca.innerHeight-Ga)>Ca.innerHeight*.25))&&Oa.restart(!0)},_s={},vs=[],ys=function e(){return ns(Qs,`scrollEnd`,e)||Ms(!0)},bs=function(e){return _s[e]&&_s[e].map(function(e){return e()})||vs},xs=[],Ss=function(e){for(var t=0;t<xs.length;t+=5)(!e||xs[t+4]&&xs[t+4].query===e)&&(xs[t].style.cssText=xs[t+1],xs[t].getBBox&&xs[t].setAttribute(`transform`,xs[t+2]||``),xs[t+3].uncache=1)},Cs=function(){Qi.cache++,Qi.forEach(function(e){return wo(e)&&(e.rec=e())})},ws=function(e,t){var n;for(Ia=0;Ia<us.length;Ia++)n=us[Ia],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Qa=!0,t&&Ss(t),t||bs(`revert`)},Ts=function(e,t){Qi.cache++,(t||!Es)&&Qi.forEach(function(e){return wo(e)&&e.cacheID++&&(e.rec=0)}),Co(e)&&(Ya=e,Ca.history.scrollRestoration!==e&&(Ca.history.scrollRestoration=e))},Es,Ds=0,Os,ks=function(){if(Os!==Ds){var e=Os=Ds;requestAnimationFrame(function(){return e===Ds&&Ms(!0)})}},As=function(){Ea.appendChild(Xa),Za=!Ua&&Xa.offsetHeight||Ca.innerHeight,Ea.removeChild(Xa)},js=function(e){return ka(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},Ms=function(e,t){if(Ta=wa.documentElement,Ea=wa.body,Da=[Ca,wa,Ta,Ea],io&&!e&&!Qa)ts(Qs,`scrollEnd`,ys);else{As(),Es=Qs.isRefreshing=!0,Qa||Cs();var n=bs(`refreshInit`);Ba&&Qs.sort(),t||ws(),Qi.forEach(function(e){wo(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),us.slice(0).forEach(function(e){return e.refresh()}),Qa=!1,us.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),$a=1,js(!0),us.forEach(function(e){var t=xo(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),js(!1),$a=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),Qi.forEach(function(e){wo(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),Ts(Ya,1),Oa.pause(),Ds++,Es=2,Is(2),us.forEach(function(e){return wo(e.vars.onRefresh)&&e.vars.onRefresh(e)}),Es=Qs.isRefreshing=!1,bs(`refresh`)}},Ns=0,Ps=1,Fs,Is=function(e){if(e===2||!Es&&!Qa){Qs.isUpdating=!0,Fs&&Fs.update(0);var t=us.length,n=no(),r=n-ro>=50,i=t&&us[0].scroll();if(Ps=Ns>i?-1:1,Es||(Ns=i),r&&(io&&!Pa&&n-io>200&&(io=0,bs(`scrollEnd`)),ja=ro,ro=n),Ps<0){for(Ia=t;Ia-->0;)us[Ia]&&us[Ia].update(0,r);Ps=1}else for(Ia=0;Ia<t;Ia++)us[Ia]&&us[Ia].update(0,r);Qs.isUpdating=!1}fs=0},Ls=[Ao,jo,No,Mo,Vo+zo,Vo+Io,Vo+Ro,Vo+Lo,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],Rs=Ls.concat([Po,Fo,`boxSizing`,`max`+Ho,`max`+Uo,`position`,Vo,Bo,Bo+Ro,Bo+Io,Bo+zo,Bo+Lo]),zs=function(e,t,n){Hs(n);var r=e._gsap;if(r.spacerIsNative)Hs(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},Bs=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=Ls.length,a=t.style,o=e.style,s;i--;)s=Ls[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[No]=o[Mo]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[Po]=Yo(e,da)+Wo,a[Fo]=Yo(e,fa)+Wo,a[Bo]=o[Vo]=o[jo]=o[Ao]=`0`,Hs(r),o[Po]=o[`max`+Ho]=n[Po],o[Fo]=o[`max`+Uo]=n[Fo],o[Bo]=n[Bo],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Vs=/([A-Z])/g,Hs=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||J.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(Vs,`-$1`).toLowerCase())}},Us=function(e){for(var t=Rs.length,n=e.style,r=[],i=0;i<t;i++)r.push(Rs[i],n[Rs[i]]);return r.t=e,r},Ws=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},Gs={left:0,top:0},Ks=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){wo(e)&&(e=e(s)),Co(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?ss(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),To(e))f&&(e=J.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&ls(o,n,r,!0);else{wo(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=pa(t,s)||Ea,y=Jo(_)||{},y&&(y.left||y.top)||Go(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=Jo(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=ss(v[0],y[r.d]),x=ss(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&ls(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,ls(a,C,r,w&&C>20||!w&&(u?Math.max(Ea[h],Ta[h]):a.parentNode[h])<=C+1),u&&(c=Jo(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+Wo))}return f&&_&&(h=Jo(_),f.seek(d),g=Jo(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},qs=/(webkit|moz|length|cssText|inset)/i,Js=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===Ea){for(a in e._stOrig=i.cssText,o=Go(e),o)!+a&&!qs.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;J.core.getCache(e).uncache=1,t.appendChild(e)}},Ys=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t),r}},Xs=function(e,t,n){var r={};r[t.p]=`+=`+n,J.set(e,r)},Zs=function(e,t){var n=ha(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=Ys(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){Qi.cache++,t.tween&&Is()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=J.to(e,a),l};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},ts(e,`wheel`,n.wheelHandler),Qs.isTouch&&ts(e,`touchmove`,n.wheelHandler),i},Qs=function(){function e(t,n){Sa||e.register(J)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),Ja(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ao)this.update=this.refresh=this.kill=fo;else{t=qo(Co(t)||To(t)||t.nodeType?{trigger:t}:t,as);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?da:fa,T=!l&&l!==0,E=pa(t.scroller||Ca),D=J.core.getCache(E),O=go(E),k=(`pinType`in t?t.pinType:ra(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:as.markers,N=O?0:parseFloat(Go(E)[`border`+w.p2+Ho])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},I=yo(E,O,w),ee=bo(E,O),L=0,te=0,ne=0,R=ha(E,w),re,z,ie,ae,oe,B,se,ce,V,le,ue,H,de,fe,pe,me,he,U,ge,_e,W,G,ve,K,q,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):R,ae=R(),Qa&&R.rec==null&&(R.rec=ae),P.vars=t,n||=t.animation,`refreshPriority`in t&&(Ba=1,t.refreshPriority===-9999&&(Fs=P)),D.tweenScroll=D.tweenScroll||{top:Zs(E,fa),left:Zs(E,da)},P.tweenTo=re=D.tweenScroll[w.p],P.scrubDuration=function(e){Ee=To(e)&&e,Ee?Te?Te.duration(e):Te=J.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:Ee,paused:!0,onComplete:function(){return h&&h(P)}}):(Te&&Te.progress(1).kill(),Te=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),Ce=0,o||=n.vars.id),v&&((!Eo(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in Ea.style&&J.set(O?[Ea,Ta]:E,{scrollBehavior:`auto`}),Qi.forEach(function(e){return wo(e)&&e.target===(O?wa.scrollingElement||Ta:E)&&(e.smooth=!1)}),ie=wo(v.snapTo)?v.snapTo:v.snapTo===`labels`?Zo(n):v.snapTo===`labelsDirectional`?$o(n):v.directional===!1?J.utils.snap(v.snapTo):function(e,t){return Qo(v.snapTo)(e,no()-te<500?0:t.direction)},De=v.duration||{min:.1,max:2},De=Eo(De)?Aa(De.min,De.max):Aa(De,De),Oe=J.delayedCall(v.delay||Ee/2||.1,function(){var e=R(),t=no()-te<500,r=re.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!Pa&&L!==e){var i=(e-B)/fe,a=n&&!T?n.totalProgress():i,o=t?0:(a-we)/(no()-ja)*1e3||0,s=J.utils.clamp(-i,1-i,ko(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=ie(c,P),To(l)||(l=c),u=Math.max(0,Math.round(B+l*fe)),e<=se&&e>=B&&u!==e){if(r&&!r._initted&&r.data<=ko(u-e))return;v.inertia===!1&&(s=l-i),re(u,{duration:De(ko(Math.max(ko(c-a),ko(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:ko(u-e),onInterrupt:function(){return Oe.restart(!0)&&p&&Oo(P,p)},onComplete:function(){P.update(),L=R(),n&&!T&&(Te?Te.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),Ce=we=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&Oo(P,m)}},e,s*fe,u-e-s*fe),f&&Oo(P,f,re.tween)}}else P.isActive&&L!==e&&Oe.restart(!0)}).pause()),o&&(ds[o]=P),u=P.trigger=pa(u||d!==!0&&d),Me=u&&u._gsap&&u._gsap.stRevert,Me&&=Me(P),d=d===!0?u:pa(d),Co(a)&&(a={targets:u,className:a}),d&&(f===!1||f===Vo||(f=!f&&d.parentNode&&d.parentNode.style&&Go(d.parentNode).display===`flex`?!1:Bo),P.pin=d,z=J.core.getCache(d),z.spacer?pe=z.pinState:(b&&(b=pa(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),z.spacerIsNative=!!b,b&&(z.spacerState=Us(b))),z.spacer=U=b||wa.createElement(`div`),U.classList.add(`pin-spacer`),o&&U.classList.add(`pin-spacer-`+o),z.pinState=pe=Us(d)),t.force3D!==!1&&J.set(d,{force3D:!0}),P.spacer=U=z.spacer,Se=Go(d),K=Se[f+w.os2],_e=J.getProperty(d),W=J.quickSetter(d,w.a,Wo),Bs(d,U,Se),he=Us(d)),M){H=Eo(M)?qo(M,is):is,le=cs(`scroller-start`,o,E,w,H,0),ue=cs(`scroller-end`,o,E,w,H,0,le),ge=le[`offset`+w.op.d2];var Ne=pa(ra(E,`content`)||E);ce=this.markerStart=cs(`start`,o,Ne,w,H,ge,0,x),V=this.markerEnd=cs(`end`,o,Ne,w,H,ge,0,x),x&&(je=J.quickSetter([ce,V],w.a,Wo)),!k&&!($i.length&&ra(E,`fixedMarkers`)===!0)&&(Ko(O?Ea:E),J.set([le,ue],{force3D:!0}),ye=J.quickSetter(le,w.a,Wo),xe=J.quickSetter(ue,w.a,Wo))}if(x){var Pe=x.vars.onUpdate,Fe=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),Pe&&Pe.apply(x,Fe||[])})}if(P.previous=function(){return us[us.indexOf(P)-1]},P.next=function(){return us[us.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=Na;r!==P.isReverted&&(r&&(ke=Math.max(R(),P.scroll.rec||0),ne=P.progress,Ae=n&&n.progress()),ce&&[ce,V,le,ue].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(Na=P,P.update(r)),!d||y&&P.isActive||(r?zs(d,U,pe):Bs(d,U,Go(d),q)),r||P.update(r),Na=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!Na&&P.enabled||i){if(d&&r&&io)ts(e,`scrollEnd`,ys);else{!Es&&F&&F(P),Na=P,re.tween&&!a&&(re.tween.kill(),re.tween=0),Te&&Te.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=I(),l=ee(),m=x?x.duration():xo(E,w),h=fe<=.01||!fe,g=0,_=o||0,v=Eo(a)?a.end:t.end,b=t.endTrigger||u,S=Eo(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&pa(t.pinnedContainer,P),D=u&&Math.max(0,us.indexOf(P))||0,A=D,j,z,ie,H,ge,W,K,ye,xe,Se,Ce,we,Ee;for(M&&Eo(a)&&(we=J.getProperty(le,w.p),Ee=J.getProperty(ue,w.p));A-->0;)W=us[A],W.end||W.refresh(0,1)||(Na=P),K=W.pin,K&&(K===u||K===d||K===C)&&!W.isReverted&&(Se||=[],Se.unshift(W),W.revert(!0,!0)),W!==us[A]&&(D--,A--);for(wo(S)&&(S=S(P)),S=oo(S,`start`,P),B=Ks(S,u,s,w,R(),ce,le,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),wo(v)&&(v=v(P)),Co(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(Co(S)?S.split(` `)[0]:``)+v:(g=ss(v.substr(2),s),v=Co(S)?S:(x?J.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,B):B)+g,b=u)),v=oo(v,`end`,P),se=Math.max(B,Ks(v||(b?`100% 0`:m),b,s,w,R()+g,V,ue,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)W=us[A]||{},K=W.pin,K&&W.start-W._pinPush<=B&&!x&&W.end>0&&(j=W.end-(P._startClamp?Math.max(0,W.start):W.start),(K===u&&W.start-W._pinPush<B||K===C)&&isNaN(S)&&(g+=j*(1-W.progress)),K===d&&(_+=j));if(B+=g,se+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!Es&&(P._endClamp=se||-.001,se=Math.min(se,xo(E,w))),fe=se-B||(B-=.01)&&.001,h&&(ne=J.utils.clamp(0,1,J.utils.normalize(B,se,ke))),P._pinPush=_,ce&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+R()),J.set([ce,V],j)),d&&!($a&&P.end>=xo(E,w)))j=Go(d),H=w===fa,ie=R(),G=parseFloat(_e(w.a))+_,!m&&se>1&&(Ce=(O?wa.scrollingElement||Ta:E).style,Ce={style:Ce,value:Ce[`overflow`+w.a.toUpperCase()]},O&&Go(Ea)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(Ce.style[`overflow`+w.a.toUpperCase()]=`scroll`)),Bs(d,U,j),he=Us(d),z=Jo(d,!0),ye=k&&ha(E,H?da:fa)(),f?(q=[f+w.os2,fe+_+Wo],q.t=U,A=f===Bo?Yo(d,w)+fe+_:0,A&&(q.push(w.d,A+Wo),U.style.flexBasis!==`auto`&&(U.style.flexBasis=A+Wo)),Hs(q),C&&us.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&R(ke)):(A=Yo(d,w),A&&U.style.flexBasis!==`auto`&&(U.style.flexBasis=A+Wo)),k&&(ge={top:z.top+(H?ie-B:ye)+Wo,left:z.left+(H?ye:ie-B)+Wo,boxSizing:`border-box`,position:`fixed`},ge[Po]=ge[`max`+Ho]=Math.ceil(z.width)+Wo,ge[Fo]=ge[`max`+Uo]=Math.ceil(z.height)+Wo,ge[Vo]=ge[Vo+Ro]=ge[Vo+Io]=ge[Vo+zo]=ge[Vo+Lo]=`0`,ge[Bo]=j[Bo],ge[Bo+Ro]=j[Bo+Ro],ge[Bo+Io]=j[Bo+Io],ge[Bo+zo]=j[Bo+zo],ge[Bo+Lo]=j[Bo+Lo],me=Ws(pe,ge,y),Es&&R(0)),n?(xe=n._initted,Va(1),n.render(n.duration(),!0,!0),ve=_e(w.a)-G+fe+_,be=Math.abs(fe-ve)>1,k&&be&&me.splice(me.length-2,2),n.render(0,!0,!0),xe||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Va(0)):ve=fe,Ce&&(Ce.value?Ce.style[`overflow`+w.a.toUpperCase()]=Ce.value:Ce.style.removeProperty(`overflow-`+w.a));else if(u&&R()&&!x)for(z=u.parentNode;z&&z!==Ea;)z._pinOffset&&(B-=z._pinOffset,se-=z._pinOffset),z=z.parentNode;Se&&Se.forEach(function(e){return e.revert(!1,!0)}),P.start=B,P.end=se,ae=oe=Es?ke:R(),x||Es||Qa||(ae<ke&&R(ke),P.scroll.rec=0),P.revert(!1,!0),te=no(),Oe&&(L=-1,Oe.restart(!0)),Na=0,n&&T&&(n._initted||Ae)&&n.progress()!==Ae&&n.progress(Ae||0,!0).render(n.time(),!0,!0),(h||ne!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||ne||n.vars.immediateRender!==!1)&&n.totalProgress(x&&B<-.001&&!ne?J.utils.normalize(B,se,0):ne,!0),P.progress=h||(ae-B)/fe===ne?0:ne),d&&f&&(U._pinOffset=Math.round(P.progress*ve)),Te&&Te.invalidate(),isNaN(we)||(we-=J.getProperty(le,w.p),Ee-=J.getProperty(ue,w.p),Xs(le,w,we),Xs(ce,w,we-(o||0)),Xs(ue,w,Ee),Xs(V,w,Ee-(o||0))),h&&!Es&&P.update(),c&&!Es&&!de&&(de=!0,c(P),de=!1)}}},P.getVelocity=function(){return(R()-oe)/(no()-ja)*1e3||0},P.endAnimation=function(){Do(P.callbackAnimation),n&&(Te?Te.progress(1):n.paused()?T||Do(n,P.direction<0,1):Do(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(B||P.refresh()||B)+n.labels[e]/n.duration()*fe||0},P.getTrailing=function(e){var t=us.indexOf(P),n=P.direction>0?us.slice(0,t).reverse():us.slice(t+1);return(Co(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=B:e.start>=se})},P.update=function(e,t,r){if(!x||r||e){var o=Es===!0?ke:P.scroll(),c=e?0:(o-B)/fe,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(oe=ae,ae=x?R():o,v&&(we=Ce,Ce=n&&!T?n.totalProgress():u)),m&&d&&!Na&&!to&&io&&(!u&&B<o+(o-oe)/(no()-ja)*m?u=1e-4:u===1&&se>o+(o-oe)/(no()-ja)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!Na&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(wo(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(Te&&!Na&&!to?(Te._dp._time-Te._start!==Te._time&&Te.render(Te._dp._time-Te._start),Te.resetTo?Te.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Te.vars.totalProgress=u,Te.invalidate().restart())):n&&n.totalProgress(u,!!(Na&&(te||e)))),d){if(e&&f&&(U.style[f+w.os2]=K),!k)W(po(G+ve*u));else if(O){if(N=!e&&u>p&&se+1>o&&o+1>=xo(E,w),y){if(!e&&(h||N)){var I=Jo(d,!0),ee=o-B;Js(d,Ea,I.top+(w===fa?ee:0)+Wo,I.left+(w===fa?0:ee)+Wo)}else Js(d,U)}Hs(h||N?me:he),be&&u<1&&h||W(G+(u===1&&!N?ve:0))}}v&&!re.tween&&!Na&&!to&&Oe.restart(!0),a&&(M||_&&u&&(u<1||!eo))&&ka(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!Na?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!eo)&&(s&&M&&Oo(P,s),A[b]&&Oo(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&Oo(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(To(S)?S:2500)&&(Do(P.callbackAnimation),Te?Te.progress(1):Do(n,D===`reverse`?1:!u,1))):T&&i&&!Na&&i(P)}if(xe){var L=x?o/x.duration()*(x._caScrollDist||0):o;ye(L+ +!!le._isFlipped),xe(L)}je&&je(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,ts(E,`resize`,gs),O||ts(E,`scroll`,ms),F&&ts(e,`refreshInit`,F),t!==!1&&(P.progress=ne=0,ae=oe=L=R()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&re?re.tween:Te},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:so(e,n&&!!P._startClamp),end:so(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(q&&e){var t=q.indexOf(w.d)+1;q[t]=parseFloat(q[t])+e+Wo,q[1]=parseFloat(q[1])+e+Wo,Hs(q)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||Te&&Te.pause(),ke=0,z&&(z.uncache=1),F&&ns(e,`refreshInit`,F),Oe&&(Oe.pause(),re.tween&&re.tween.kill()&&(re.tween=0)),!O)){for(var r=us.length;r--;)if(us[r].scroller===E&&us[r]!==P)return;ns(E,`resize`,gs),O||ns(E,`scroll`,ms)}},P.kill=function(e,r){P.disable(e,r),Te&&!r&&Te.kill(),o&&delete ds[o];var i=us.indexOf(P);i>=0&&us.splice(i,1),i===Ia&&Ps>0&&Ia--,i=0,us.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||Es||Qa||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),ce&&[ce,V,le,ue].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),Fs===P&&(Fs=0),d&&(z&&(z.uncache=1),i=0,us.forEach(function(e){return e.pin===d&&i++}),i||(z.spacer=0)),t.onKill&&t.onKill(P)},us.push(P),P.enable(!1,!1),Me&&Me(P),n&&n.add&&!fe){var Ie=P.update;P.update=function(){P.update=Ie,Qi.cache++,B||se||P.refresh()},J.delayedCall(.01,P.update),fe=.01,B=se=0}else P.refresh();d&&ks()}},e.register=function(t){return Sa||=(J=t||ho(),mo()&&window.document&&e.enable(),ao),Sa},e.defaults=function(e){if(e)for(var t in e)as[t]=e[t];return as},e.disable=function(e,t){ao=0,us.forEach(function(n){return n[t?`kill`:`disable`](e)}),ns(Ca,`wheel`,ms),ns(wa,`scroll`,ms),clearInterval(Ma),ns(wa,`touchcancel`,fo),ns(Ea,`touchstart`,fo),es(ns,wa,`pointerdown,touchstart,mousedown`,lo),es(ns,wa,`pointerup,touchend,mouseup`,uo),Oa.kill(),So(ns);for(var n=0;n<Qi.length;n+=3)rs(ns,Qi[n],Qi[n+1]),rs(ns,Qi[n],Qi[n+2])},e.enable=function(){if(Ca=window,wa=document,Ta=wa.documentElement,Ea=wa.body,J){if(ka=J.utils.toArray,Aa=J.utils.clamp,Ja=J.core.context||fo,Va=J.core.suppressOverwrites||fo,Ya=Ca.history.scrollRestoration||`auto`,Ns=Ca.pageYOffset||0,J.core.globals(`ScrollTrigger`,e),Ea){ao=1,Xa=document.createElement(`div`),Xa.style.height=`100vh`,Xa.style.position=`absolute`,As(),co(),xa.register(J),e.isTouch=xa.isTouch,qa=xa.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Wa=xa.isTouch===1,ts(Ca,`wheel`,ms),Da=[Ca,wa,Ta,Ea],J.matchMedia?(e.matchMedia=function(e){var t=J.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},J.addEventListener(`matchMediaInit`,function(){Cs(),ws()}),J.addEventListener(`matchMediaRevert`,function(){return Ss()}),J.addEventListener(`matchMedia`,function(){Ms(0,1),bs(`matchMedia`)}),J.matchMedia().add(`(orientation: portrait)`,function(){return hs(),hs})):console.warn(`Requires GSAP 3.11.0 or later`),hs(),ts(wa,`scroll`,ms);var t=Ea.hasAttribute(`style`),n=Ea.style,r=n.borderTopStyle,i=J.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=Jo(Ea),fa.m=Math.round(a.top+fa.sc())||0,da.m=Math.round(a.left+da.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(Ea.setAttribute(`style`,``),Ea.removeAttribute(`style`)),Ma=setInterval(ps,250),J.delayedCall(.5,function(){return to=0}),ts(wa,`touchcancel`,fo),ts(Ea,`touchstart`,fo),es(ts,wa,`pointerdown,touchstart,mousedown`,lo),es(ts,wa,`pointerup,touchend,mouseup`,uo),Fa=J.utils.checkPrefix(`transform`),Rs.push(Fa),Sa=no(),Oa=J.delayedCall(.2,Ms).pause(),za=[wa,`visibilitychange`,function(){var e=Ca.innerWidth,t=Ca.innerHeight;wa.hidden?(La=e,Ra=t):(La!==e||Ra!==t)&&gs()},wa,`DOMContentLoaded`,Ms,Ca,`load`,Ms,Ca,`resize`,gs],So(ts),us.forEach(function(e){return e.enable(0,1)}),o=0;o<Qi.length;o+=3)rs(ns,Qi[o],Qi[o+1]),rs(ns,Qi[o],Qi[o+2])}else wa&&wa.addEventListener(`DOMContentLoaded`,function t(){e.enable(),wa.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(eo=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(Ma)||(Ma=n)&&setInterval(ps,n),`ignoreMobileResize`in t&&(Wa=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(So(ns)||So(ts,t.autoRefreshEvents||`none`),Ha=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=pa(e),r=Qi.indexOf(n),i=go(n);~r&&Qi.splice(r,i?6:2),t&&(i?$i.unshift(Ca,t,Ea,t,Ta,t):$i.unshift(n,t))},e.clearMatchMedia=function(e){us.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(Co(e)?pa(e):e).getBoundingClientRect(),i=r[n?Po:Fo]*t||0;return n?r.right-i>0&&r.left+i<Ca.innerWidth:r.bottom-i>0&&r.top+i<Ca.innerHeight},e.positionInViewport=function(e,t,n){Co(e)&&(e=pa(e));var r=e.getBoundingClientRect(),i=r[n?Po:Fo],a=t==null?i/2:t in os?os[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/Ca.innerWidth:(r.top+a)/Ca.innerHeight},e.killAll=function(e){if(us.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=_s.killAll||[];_s={},t.forEach(function(e){return e()})}},e}();Qs.version=`3.15.1`,Qs.saveStyles=function(e){return e?ka(e).forEach(function(e){if(e&&e.style){var t=xs.indexOf(e);t>=0&&xs.splice(t,5),xs.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),J.core.getCache(e),Ja())}}):xs},Qs.revert=function(e,t){return ws(!e,t)},Qs.create=function(e,t){return new Qs(e,t)},Qs.refresh=function(e){return e?gs(!0):(Sa||Qs.register())&&Ms(!0)},Qs.update=function(e){return++Qi.cache&&Is(e===!0?2:0)},Qs.clearScrollMemory=Ts,Qs.maxScroll=function(e,t){return xo(e,t?da:fa)},Qs.getScrollFunc=function(e,t){return ha(pa(e),t?da:fa)},Qs.getById=function(e){return ds[e]},Qs.getAll=function(){return us.filter(function(e){return e.vars.id!==`ScrollSmoother`})},Qs.isScrolling=function(){return!!io},Qs.snapDirectional=Qo,Qs.addEventListener=function(e,t){var n=_s[e]||(_s[e]=[]);~n.indexOf(t)||n.push(t)},Qs.removeEventListener=function(e,t){var n=_s[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},Qs.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=J.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&wo(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return wo(a)&&(a=a(),ts(Qs,`refresh`,function(){return a=t.batchMax()})),ka(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(Qs.create(t))}),n};var $s=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},ec=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(xa.isTouch?` pinch-zoom`:``):`none`,t===Ta&&e(Ea,n)},tc={auto:1,scroll:1},nc=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||J.core.getCache(i),o=no(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==Ea&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(tc[(s=Go(i)).overflowY]||tc[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!go(i)&&(tc[(s=Go(i)).overflowY]||tc[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},rc=function(e,t,n,r){return xa.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=nc,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&ts(wa,xa.eventTypes[0],oc,!1,!0)},onDisable:function(){return ns(wa,xa.eventTypes[0],oc,!0)}})},ic=/(input|label|select|textarea)/i,ac,oc=function(e){var t=ic.test(e.target.tagName);(t||ac)&&(e._gsapAllow=!0,ac=t)},sc=function(e){Eo(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=pa(e.target)||Ta,l=J.core.globals().ScrollSmoother,u=l&&l.get(),d=qa&&(e.content&&pa(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=ha(c,fa),p=ha(c,da),m=1,h=(xa.isTouch&&Ca.visualViewport?Ca.visualViewport.scale*Ca.visualViewport.width:Ca.outerWidth)/Ca.innerWidth,g=0,_=wo(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=rc(c,e.type,!0,i),x=function(){return y=!1},S=fo,C=fo,w=function(){s=xo(c,fa),C=Aa(+!!qa,s),n&&(S=Aa(0,xo(c,da))),v=Ds},T=function(){d._gsap.y=po(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=po(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=po((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=Qi.cache,Is()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&J.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return qa&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=po((Ca.visualViewport&&Ca.visualViewport.scale||1)/h),D.pause(),e!==m&&ec(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=Ds},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{Qi.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=$s(p,i,o,xo(c,da)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=$s(f,i,o,xo(c,fa)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(qa&&D.vars.scrollY>=s||i>=s-1)&&J.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),no()-g>1e3&&(v=0,g=no())},e.onChange=function(e,t,r,i,a){if(Ds!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&Is()},e.onEnable=function(){ec(c,!n&&`x`),Qs.addEventListener(`refresh`,j),ts(Ca,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){ec(c,!0),ns(Ca,`resize`,j),Qs.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new xa(e),o.iOS=qa,qa&&!f()&&f(1),qa&&J.ticker.add(fo),A=o._dc,D=J.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:Ys(f,f(),function(){return D.pause()})},onUpdate:Is,onComplete:A.vars.onComplete}),o};Qs.sort=function(e){if(wo(e))return us.sort(e);var t=Ca.pageYOffset||0;return Qs.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+Ca.innerHeight}),us.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},Qs.observe=function(e){return new xa(e)},Qs.normalizeScroll=function(e){if(e===void 0)return Ua;if(e===!0&&Ua)return Ua.enable();if(e===!1)Ua&&Ua.kill(),Ua=e;else{var t=e instanceof xa?e:sc(e);return Ua&&Ua.target===t.target&&Ua.kill(),go(t.target)&&(Ua=t),t}},Qs.core={_getVelocityProp:ga,_inputObserver:rc,_scrollers:Qi,_proxies:$i,bridge:{ss:function(){io||bs(`scrollStart`),io=no()},ref:function(){return Na}}},ho()&&J.registerPlugin(Qs);var cc=1e3,lc=1001,uc=1002,dc=1003,fc=1004,pc=1005,mc=1006,hc=1007,gc=1008,_c=1009,vc=1010,yc=1011,bc=1012,xc=1013,Sc=1014,Cc=1015,wc=1016,Tc=1017,Ec=1018,Dc=1020,Oc=35902,kc=35899,Ac=1021,jc=1022,Mc=1023,Nc=1026,Pc=1027,Fc=1028,Ic=1029,Lc=1030,Rc=1031,zc=1033,Bc=33776,Vc=33777,Hc=33778,Uc=33779,Wc=35840,Gc=35841,Kc=35842,qc=35843,Jc=36196,Yc=37492,Xc=37496,Zc=37488,Qc=37489,$c=37490,el=37491,tl=37808,nl=37809,rl=37810,il=37811,al=37812,ol=37813,sl=37814,cl=37815,ll=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,hl=36492,gl=36494,_l=36495,vl=36283,yl=36284,bl=36285,xl=36286,Sl=2300,Cl=2301,wl=2302,Tl=2303,El=2400,Dl=2401,Ol=2402,kl=3200,Al=`srgb`,jl=`srgb-linear`,Ml=`linear`,Nl=`srgb`,Pl=7680,Fl=35044,Il=2e3;function Ll(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Rl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function zl(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Bl(){let e=zl(`canvas`);return e.style.display=`block`,e}var Vl={};function Hl(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ul(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Wl(...e){e=Ul(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Gl(...e){e=Ul(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Kl(...e){let t=e.join(` `);t in Vl||(Vl[t]=!0,Wl(...e))}function ql(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Jl={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Yl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Xl=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Zl=Math.PI/180,Ql=180/Math.PI;function $l(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Xl[e&255]+Xl[e>>8&255]+Xl[e>>16&255]+Xl[e>>24&255]+`-`+Xl[t&255]+Xl[t>>8&255]+`-`+Xl[t>>16&15|64]+Xl[t>>24&255]+`-`+Xl[n&63|128]+Xl[n>>8&255]+`-`+Xl[n>>16&255]+Xl[n>>24&255]+Xl[r&255]+Xl[r>>8&255]+Xl[r>>16&255]+Xl[r>>24&255]).toLowerCase()}function eu(e,t,n){return Math.max(t,Math.min(n,e))}function tu(e,t){return(e%t+t)%t}function nu(e,t,n){return(1-n)*e+n*t}function ru(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function iu(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function au(e,t){if(t.constructor===Float32Array)return e;let n=iu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ou(e,t){if(t.constructor===Float32Array)return e;let n=iu(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var su=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=eu(this.x,e.x,t.x),this.y=eu(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=eu(this.x,e,t),this.y=eu(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(eu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(eu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cu=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Wl(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(eu(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=eu(this.x,e.x,t.x),this.y=eu(this.y,e.y,t.y),this.z=eu(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=eu(this.x,e,t),this.y=eu(this.y,e,t),this.z=eu(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(eu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lu.copy(this).projectOnVector(e),this.sub(lu)}reflect(e){return this.sub(lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(eu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lu=new Y,uu=new cu,du=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Kl(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fu.makeScale(e,t)),this}rotate(e){return Kl(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fu.makeRotation(-e)),this}translate(e,t){return Kl(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fu=new du,pu=new du().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new du().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hu(){let e={enabled:!0,workingColorSpace:jl,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_u(e.r),e.g=_u(e.g),e.b=_u(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vu(e.r),e.g=vu(e.g),e.b=vu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ml:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[jl]:{primaries:t,whitePoint:r,transfer:Ml,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Al},outputColorSpaceConfig:{drawingBufferColorSpace:Al}},[Al]:{primaries:t,whitePoint:r,transfer:Nl,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Al}}}),e}var gu=hu();function _u(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yu,bu=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yu===void 0&&(yu=zl(`canvas`)),yu.width=e.width,yu.height=e.height;let t=yu.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yu}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=zl(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_u(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_u(t[e]/255)*255):t[e]=_u(t[e]);return{data:t,width:e.width,height:e.height}}return Wl(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xu=0,Su=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=$l(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Cu(r[t].image)):e.push(Cu(r[t]))}else e=Cu(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Cu(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Wl(`Texture: Unable to serialize Texture.`),{})}var wu=0,Tu=new Y,Eu=class e extends Yl{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=lc,i=lc,a=mc,o=gc,s=Mc,c=_c,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=$l(),this.name=``,this.source=new Su(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new su(0,0),this.repeat=new su(1,1),this.center=new su(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new du,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Wl(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Wl(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cc:e.x-=Math.floor(e.x);break;case lc:e.x=e.x<0?0:1;break;case uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cc:e.y-=Math.floor(e.y);break;case lc:e.y=e.y<0?0:1;break;case uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Eu.DEFAULT_IMAGE=null,Eu.DEFAULT_MAPPING=300,Eu.DEFAULT_ANISOTROPY=1;var Du=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=eu(this.x,e.x,t.x),this.y=eu(this.y,e.y,t.y),this.z=eu(this.z,e.z,t.z),this.w=eu(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=eu(this.x,e,t),this.y=eu(this.y,e,t),this.z=eu(this.z,e,t),this.w=eu(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(eu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ou=class extends Yl{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Du(0,0,e,t),this.scissorTest=!1,this.viewport=new Du(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Eu({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Su(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ku=class extends Ou{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Au=class extends Eu{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dc,this.minFilter=dc,this.wrapR=lc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ju=class extends Eu{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dc,this.minFilter=dc,this.wrapR=lc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Mu=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Nu.setFromMatrixColumn(e,0).length(),i=1/Nu.setFromMatrixColumn(e,1).length(),a=1/Nu.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fu,e,Iu)}lookAt(e,t,n){let r=this.elements;return zu.subVectors(e,t),zu.lengthSq()===0&&(zu.z=1),zu.normalize(),Lu.crossVectors(n,zu),Lu.lengthSq()===0&&(Math.abs(n.z)===1?zu.x+=1e-4:zu.z+=1e-4,zu.normalize(),Lu.crossVectors(n,zu)),Lu.normalize(),Ru.crossVectors(zu,Lu),r[0]=Lu.x,r[4]=Ru.x,r[8]=zu.x,r[1]=Lu.y,r[5]=Ru.y,r[9]=zu.y,r[2]=Lu.z,r[6]=Ru.z,r[10]=zu.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Nu.set(r[0],r[1],r[2]).length(),o=Nu.set(r[4],r[5],r[6]).length(),s=Nu.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Pu.copy(this);let c=1/a,l=1/o,u=1/s;return Pu.elements[0]*=c,Pu.elements[1]*=c,Pu.elements[2]*=c,Pu.elements[4]*=l,Pu.elements[5]*=l,Pu.elements[6]*=l,Pu.elements[8]*=u,Pu.elements[9]*=u,Pu.elements[10]*=u,t.setFromRotationMatrix(Pu),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Il,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Il,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Nu=new Y,Pu=new Mu,Fu=new Y(0,0,0),Iu=new Y(1,1,1),Lu=new Y,Ru=new Y,zu=new Y,Bu=new Mu,Vu=new cu,Hu=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(eu(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-eu(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(eu(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-eu(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(eu(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-eu(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Wl(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hu.DEFAULT_ORDER=`XYZ`;var Uu=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Wu=0,Gu=new Y,Ku=new cu,qu=new Mu,Ju=new Y,Yu=new Y,Xu=new Y,Zu=new cu,Qu=new Y(1,0,0),$u=new Y(0,1,0),ed=new Y(0,0,1),td={type:`added`},nd={type:`removed`},rd={type:`childadded`,child:null},id={type:`childremoved`,child:null},ad=class e extends Yl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=$l(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new Hu,r=new cu,i=new Y(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mu},normalMatrix:{value:new du}}),this.matrix=new Mu,this.matrixWorld=new Mu,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ku.setFromAxisAngle(e,t),this.quaternion.multiply(Ku),this}rotateOnWorldAxis(e,t){return Ku.setFromAxisAngle(e,t),this.quaternion.premultiply(Ku),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qu.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ju.copy(e):Ju.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Yu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qu.lookAt(Yu,Ju,this.up):qu.lookAt(Ju,Yu,this.up),this.quaternion.setFromRotationMatrix(qu),r&&(qu.extractRotation(r.matrixWorld),Ku.setFromRotationMatrix(qu),this.quaternion.premultiply(Ku.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Gl(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),rd.child=e,this.dispatchEvent(rd),rd.child=null):Gl(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nd),id.child=e,this.dispatchEvent(id),id.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qu.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qu.multiply(e.parent.matrixWorld)),e.applyMatrix4(qu),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),rd.child=e,this.dispatchEvent(rd),rd.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yu,e,Xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yu,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ad.DEFAULT_UP=new Y(0,1,0),ad.DEFAULT_MATRIX_AUTO_UPDATE=!0,ad.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var od=class extends ad{constructor(){super(),this.isGroup=!0,this.type=`Group`}},sd={type:`move`},cd=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new od,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new od,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new od,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new od;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ld={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ud={h:0,s:0,l:0},dd={h:0,s:0,l:0};function fd(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var pd=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Al){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gu.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gu.workingColorSpace){return this.r=e,this.g=t,this.b=n,gu.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gu.workingColorSpace){if(e=tu(e,1),t=eu(t,0,1),n=eu(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fd(i,r,e+1/3),this.g=fd(i,r,e),this.b=fd(i,r,e-1/3)}return gu.colorSpaceToWorking(this,r),this}setStyle(e,t=Al){function n(t){t!==void 0&&parseFloat(t)<1&&Wl(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Wl(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Wl(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Al){let n=ld[e.toLowerCase()];return n===void 0?Wl(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_u(e.r),this.g=_u(e.g),this.b=_u(e.b),this}copyLinearToSRGB(e){return this.r=vu(e.r),this.g=vu(e.g),this.b=vu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Al){return gu.workingToColorSpace(md.copy(this),e),Math.round(eu(md.r*255,0,255))*65536+Math.round(eu(md.g*255,0,255))*256+Math.round(eu(md.b*255,0,255))}getHexString(e=Al){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gu.workingColorSpace){gu.workingToColorSpace(md.copy(this),t);let n=md.r,r=md.g,i=md.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gu.workingColorSpace){return gu.workingToColorSpace(md.copy(this),t),e.r=md.r,e.g=md.g,e.b=md.b,e}getStyle(e=Al){gu.workingToColorSpace(md.copy(this),e);let t=md.r,n=md.g,r=md.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ud),this.setHSL(ud.h+e,ud.s+t,ud.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ud),e.getHSL(dd);let n=nu(ud.h,dd.h,t),r=nu(ud.s,dd.s,t),i=nu(ud.l,dd.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},md=new pd;pd.NAMES=ld;var hd=class extends ad{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hu,this.environmentIntensity=1,this.environmentRotation=new Hu,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gd=new Y,_d=new Y,vd=new Y,yd=new Y,bd=new Y,xd=new Y,Sd=new Y,Cd=new Y,wd=new Y,Td=new Y,Ed=new Du,Dd=new Du,Od=new Du,kd=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gd.subVectors(e,t),r.cross(gd);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gd.subVectors(r,t),_d.subVectors(n,t),vd.subVectors(e,t);let a=gd.dot(gd),o=gd.dot(_d),s=gd.dot(vd),c=_d.dot(_d),l=_d.dot(vd),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yd)!==null&&yd.x>=0&&yd.y>=0&&yd.x+yd.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yd)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yd.x),s.addScaledVector(a,yd.y),s.addScaledVector(o,yd.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ed.setScalar(0),Dd.setScalar(0),Od.setScalar(0),Ed.fromBufferAttribute(e,t),Dd.fromBufferAttribute(e,n),Od.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ed,i.x),a.addScaledVector(Dd,i.y),a.addScaledVector(Od,i.z),a}static isFrontFacing(e,t,n,r){return gd.subVectors(n,t),_d.subVectors(e,t),gd.cross(_d).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gd.subVectors(this.c,this.b),_d.subVectors(this.a,this.b),gd.cross(_d).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bd.subVectors(r,n),xd.subVectors(i,n),Cd.subVectors(e,n);let s=bd.dot(Cd),c=xd.dot(Cd);if(s<=0&&c<=0)return t.copy(n);wd.subVectors(e,r);let l=bd.dot(wd),u=xd.dot(wd);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bd,a);Td.subVectors(e,i);let f=bd.dot(Td),p=xd.dot(Td);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xd,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Sd.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Sd,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bd,a).addScaledVector(xd,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ad=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Md.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Md.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Md.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Md):Md.fromBufferAttribute(r,t),Md.applyMatrix4(e.matrixWorld),this.expandByPoint(Md);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Nd.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Nd.copy(e.boundingBox)),Nd.applyMatrix4(e.matrixWorld),this.union(Nd)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Md),Md.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bd),Vd.subVectors(this.max,Bd),Pd.subVectors(e.a,Bd),Fd.subVectors(e.b,Bd),Id.subVectors(e.c,Bd),Ld.subVectors(Fd,Pd),Rd.subVectors(Id,Fd),zd.subVectors(Pd,Id);let t=[0,-Ld.z,Ld.y,0,-Rd.z,Rd.y,0,-zd.z,zd.y,Ld.z,0,-Ld.x,Rd.z,0,-Rd.x,zd.z,0,-zd.x,-Ld.y,Ld.x,0,-Rd.y,Rd.x,0,-zd.y,zd.x,0];return!Wd(t,Pd,Fd,Id,Vd)||(t=[1,0,0,0,1,0,0,0,1],!Wd(t,Pd,Fd,Id,Vd))?!1:(Hd.crossVectors(Ld,Rd),t=[Hd.x,Hd.y,Hd.z],Wd(t,Pd,Fd,Id,Vd))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Md).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Md).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(jd[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jd[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jd[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jd[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jd[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jd[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jd[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jd[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jd)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jd=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Md=new Y,Nd=new Ad,Pd=new Y,Fd=new Y,Id=new Y,Ld=new Y,Rd=new Y,zd=new Y,Bd=new Y,Vd=new Y,Hd=new Y,Ud=new Y;function Wd(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ud.fromArray(e,a);let o=i.x*Math.abs(Ud.x)+i.y*Math.abs(Ud.y)+i.z*Math.abs(Ud.z),s=t.dot(Ud),c=n.dot(Ud),l=r.dot(Ud);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Gd=new Y,Kd=new su,qd=0,Jd=class extends Yl{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Fl,this.updateRanges=[],this.gpuType=Cc,this.version=0,this._normalizationScale=e===void 0?void 0:iu(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kd.fromBufferAttribute(this,t),Kd.applyMatrix3(e),this.setXY(t,Kd.x,Kd.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gd.fromBufferAttribute(this,t),Gd.applyMatrix3(e),this.setXYZ(t,Gd.x,Gd.y,Gd.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gd.fromBufferAttribute(this,t),Gd.applyMatrix4(e),this.setXYZ(t,Gd.x,Gd.y,Gd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gd.fromBufferAttribute(this,t),Gd.applyNormalMatrix(e),this.setXYZ(t,Gd.x,Gd.y,Gd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gd.fromBufferAttribute(this,t),Gd.transformDirection(e),this.setXYZ(t,Gd.x,Gd.y,Gd.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?au(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ou(e,this.array):Math.round(e*t)}},Yd=class extends Jd{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Xd=class extends Jd{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Zd=class extends Jd{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qd=new Ad,$d=new Y,ef=new Y,tf=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Qd.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$d.subVectors(e,this.center);let t=$d.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector($d,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($d.copy(e.center).add(ef)),this.expandByPoint($d.copy(e.center).sub(ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nf=0,rf=new Mu,af=new ad,of=new Y,sf=new Ad,cf=new Ad,lf=new Y,uf=class e extends Yl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=$l(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ll(e)?Xd:Yd)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new du().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rf.makeRotationFromQuaternion(e),this.applyMatrix4(rf),this}rotateX(e){return rf.makeRotationX(e),this.applyMatrix4(rf),this}rotateY(e){return rf.makeRotationY(e),this.applyMatrix4(rf),this}rotateZ(e){return rf.makeRotationZ(e),this.applyMatrix4(rf),this}translate(e,t,n){return rf.makeTranslation(e,t,n),this.applyMatrix4(rf),this}scale(e,t,n){return rf.makeScale(e,t,n),this.applyMatrix4(rf),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(of).negate(),this.translate(of.x,of.y,of.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Zd(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Wl(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ad);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Gl(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sf.setFromBufferAttribute(n),this.morphTargetsRelative?(lf.addVectors(this.boundingBox.min,sf.min),this.boundingBox.expandByPoint(lf),lf.addVectors(this.boundingBox.max,sf.max),this.boundingBox.expandByPoint(lf)):(this.boundingBox.expandByPoint(sf.min),this.boundingBox.expandByPoint(sf.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gl(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Gl(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(sf.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cf.setFromBufferAttribute(n),this.morphTargetsRelative?(lf.addVectors(sf.min,cf.min),sf.expandByPoint(lf),lf.addVectors(sf.max,cf.max),sf.expandByPoint(lf)):(sf.expandByPoint(cf.min),sf.expandByPoint(cf.max))}sf.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lf.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lf));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lf.fromBufferAttribute(a,t),o&&(of.fromBufferAttribute(e,t),lf.add(of)),r=Math.max(r,n.distanceToSquared(lf))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Gl(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gl(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Jd(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let l=new Y,u=new Y,d=new Y,f=new su,p=new su,m=new su,h=new Y,g=new Y;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Y,b=new Y,x=new Y,S=new Y;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Jd(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lf.fromBufferAttribute(e,t),lf.normalize(),e.setXYZ(t,lf.x,lf.y,lf.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Jd(a,r,i)}if(this.index===null)return Wl(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},df=new Y,ff=new Y,pf=new du,mf=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=df.subVectors(n,t).cross(ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(df),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pf.getNormalMatrix(e),r=this.coplanarPoint(df).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hf=0,gf=class extends Yl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=$l(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pd(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Wl(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Wl(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pd().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new mf().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new su().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new su().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_f=new Y,vf=new Y,yf=new Y,bf=new Y,xf=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_f)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_f.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_f.copy(this.origin).addScaledVector(this.direction,t),_f.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vf.copy(e).add(t).multiplyScalar(.5),yf.copy(t).sub(e).normalize(),bf.copy(this.origin).sub(vf);let i=e.distanceTo(t)*.5,a=-this.direction.dot(yf),o=bf.dot(this.direction),s=-bf.dot(yf),c=bf.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vf).addScaledVector(yf,d),f}intersectSphere(e,t){if(e.radius<0)return null;_f.subVectors(e.center,this.origin);let n=_f.dot(this.direction),r=_f.dot(_f)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_f)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,L=E-F*D,te=O-P*A,ne=k-F*A,R=j-P*N,re=M-F*N,z=R*ne-re*te,ie=ee*re-L*R,ae=te*L-ne*ee;if(r){if(z<0||ie<0||ae<0)return null}else if((z<0||ie<0||ae<0)&&(z>0||ie>0||ae>0))return null;let oe=z+ie+ae;if(oe===0)return null;let B=I*(z*D+ie*A+ae*N);return(oe>0?B<0:B>0)?null:this.at(B/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sf=class extends gf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new pd(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hu,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cf=new Mu,wf=new xf,Tf=new tf,Ef=new Y,Df=new Y,Of=new Y,kf=new Y,Af=new Y,jf=new Y,Mf=new Y,Nf=new Y,Pf=class extends ad{constructor(e=new uf,t=new Sf){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){jf.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Af.fromBufferAttribute(s,e),a?jf.addScaledVector(Af,r):jf.addScaledVector(Af.sub(t),r))}t.add(jf)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tf.copy(n.boundingSphere),Tf.applyMatrix4(i),wf.copy(e.ray).recast(e.near),Tf.containsPoint(wf.origin)===!1&&(wf.intersectSphere(Tf,Ef)===null||wf.origin.distanceToSquared(Ef)>(e.far-e.near)**2)||(Cf.copy(i).invert(),wf.copy(e.ray).applyMatrix4(Cf),(n.boundingBox===null||wf.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,wf)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=If(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=If(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=If(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=If(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ff(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Nf.copy(s),Nf.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Nf);return l<n.near||l>n.far?null:{distance:l,point:Nf.clone(),object:e}}function If(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Df),e.getVertexPosition(c,Of),e.getVertexPosition(l,kf);let u=Ff(e,t,n,r,Df,Of,kf,Mf);if(u){let e=new Y;kd.getBarycoord(Mf,Df,Of,kf,e),i&&(u.uv=kd.getInterpolatedAttribute(i,s,c,l,e,new su)),a&&(u.uv1=kd.getInterpolatedAttribute(a,s,c,l,e,new su)),o&&(u.normal=kd.getInterpolatedAttribute(o,s,c,l,e,new Y),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Y,materialIndex:0};kd.getNormal(Df,Of,kf,t.normal),u.face=t,u.barycoord=e}return u}var Lf=class extends Eu{constructor(e=null,t=1,n=1,r,i,a,o,s,c=dc,l=dc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rf=new tf,zf=new su(.5,.5),Bf=new Y,Vf=class{constructor(e=new mf,t=new mf,n=new mf,r=new mf,i=new mf,a=new mf){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Il,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rf)}intersectsSprite(e){return Rf.center.set(0,0,0),Rf.radius=.7071067811865476+zf.distanceTo(e.center),Rf.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Bf.x=r.normal.x>0?e.max.x:e.min.x,Bf.y=r.normal.y>0?e.max.y:e.min.y,Bf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hf=new Mu,Uf=class e{constructor(){this.coordinateSystem=Il,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Vf),n[e].setFromProjectionMatrix(Hf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Vf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Wf=class extends gf{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new pd(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gf=new Y,Kf=new Y,qf=new Mu,Jf=new xf,Yf=new tf,Xf=new Y,Zf=new Y,Qf=class extends ad{constructor(e=new uf,t=new Wf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Gf.fromBufferAttribute(t,e-1),Kf.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Gf.distanceTo(Kf);e.setAttribute(`lineDistance`,new Zd(n,1))}else Wl(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yf.copy(n.boundingSphere),Yf.applyMatrix4(r),Yf.radius+=i,e.ray.intersectsSphere(Yf)===!1)return;qf.copy(r).invert(),Jf.copy(e.ray).applyMatrix4(qf);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=$f(this,e,Jf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=$f(this,e,Jf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=$f(this,e,Jf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=$f(this,e,Jf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function $f(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Gf.fromBufferAttribute(s,i),Kf.fromBufferAttribute(s,a),n.distanceSqToSegment(Gf,Kf,Xf,Zf)>r)return;Xf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Xf);if(!(c<t.near||c>t.far))return{distance:c,point:Zf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ep=new Y,tp=new Y,np=class extends Qf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ep.fromBufferAttribute(t,e),tp.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ep.distanceTo(tp);e.setAttribute(`lineDistance`,new Zd(n,1))}else Wl(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},rp=class extends gf{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new pd(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ip=new Mu,ap=new xf,op=new tf,sp=new Y,cp=class extends ad{constructor(e=new uf,t=new rp){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),op.copy(n.boundingSphere),op.applyMatrix4(r),op.radius+=i,e.ray.intersectsSphere(op)===!1)return;ip.copy(r).invert(),ap.copy(e.ray).applyMatrix4(ip);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sp.fromBufferAttribute(l,n),lp(sp,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sp.fromBufferAttribute(l,a),lp(sp,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lp(e,t,n,r,i,a,o){let s=ap.distanceSqToPoint(e);if(s<n){let n=new Y;ap.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var up=class extends Eu{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dp=class extends Eu{constructor(e,t,n=Sc,r,i,a,o=dc,s=dc,c,l=Nc,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Su(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fp=class extends dp{constructor(e,t=Sc,n=301,r,i,a=dc,o=dc,s,c=Nc){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pp=class extends Eu{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mp=class e extends uf{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Zd(c,3)),this.setAttribute(`normal`,new Zd(l,3)),this.setAttribute(`uv`,new Zd(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hp=class e extends uf{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Zd(i,3)),this.setAttribute(`normal`,new Zd(i.slice(),3)),this.setAttribute(`uv`,new Zd(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new Y,r=new Y,i=new Y;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new Y;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new Y;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new Y,t=new Y,n=new Y,r=new Y,o=new su,s=new su,c=new su;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},gp=class e extends hp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_p=class e extends hp{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vp=class e extends uf{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Zd(p,3)),this.setAttribute(`normal`,new Zd(m,3)),this.setAttribute(`uv`,new Zd(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=class e extends uf{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new Y,p=new su;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Zd(s,3)),this.setAttribute(`normal`,new Zd(c,3)),this.setAttribute(`uv`,new Zd(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},bp=class e extends uf{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Y,d=new Y,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Zd(p,3)),this.setAttribute(`normal`,new Zd(m,3)),this.setAttribute(`uv`,new Zd(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},xp=class e extends hp{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}};function Sp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wp(i))i.isRenderTargetTexture?(Wl(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cp(e){let t={};for(let n=0;n<e.length;n++){let r=Sp(e[n]);for(let e in r)t[e]=r[e]}return t}function wp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Tp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ep(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gu.workingColorSpace}var Dp={clone:Sp,merge:Cp},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ap=class extends gf{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sp(e.uniforms),this.uniformsGroups=Tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new pd().setHex(r.value);break;case`v2`:this.uniforms[n].value=new su().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Du().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new du().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Mu().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jp=class extends Ap{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Mp=class extends gf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=kl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Np=class extends gf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Fp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ip=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Lp=class extends Ip{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:i=e,o=2*t-n;break;case Ol:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Dl:a=e,s=2*n-t;break;case Ol:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Rp=class extends Ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},zp=class extends Ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bp=class extends Ip{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Up(n,t,g,y,r);i[p]=Vp(x,o,_,b,m)}return i}};function Vp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Hp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Up(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Vp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Hp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Wp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Pp(t,this.TimeBufferType),this.values=Pp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pp(e.times,Array),values:Pp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Fp(e.settings)&&(n.settings={inTangents:Pp(e.settings.inTangents,Array),outTangents:Pp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sl:t=this.InterpolantFactoryMethodDiscrete;break;case Cl:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Wl(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sl;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Fp(this.settings)&&(Gp(this.settings.inTangents,e),Gp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Fp(this.settings)&&(Kp(this.settings.inTangents,e),Kp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Gl(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Gl(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Gl(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Gl(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Rl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Gl(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===wl,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Fp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Gp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Kp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Wp.prototype.ValueTypeName=``,Wp.prototype.TimeBufferType=Float32Array,Wp.prototype.ValueBufferType=Float32Array,Wp.prototype.DefaultInterpolation=Cl;var qp=class extends Wp{constructor(e,t,n){super(e,t,n)}};qp.prototype.ValueTypeName=`bool`,qp.prototype.ValueBufferType=Array,qp.prototype.DefaultInterpolation=Sl,qp.prototype.InterpolantFactoryMethodLinear=void 0,qp.prototype.InterpolantFactoryMethodSmooth=void 0;var Jp=class extends Wp{constructor(e,t,n,r){super(e,t,n,r)}};Jp.prototype.ValueTypeName=`color`;var Yp=class extends Wp{constructor(e,t,n,r){super(e,t,n,r)}};Yp.prototype.ValueTypeName=`number`;var Xp=class extends Ip{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cu.slerpFlat(i,0,a,c-o,a,c,s);return i}},Zp=class extends Wp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Xp(this.times,this.values,this.getValueSize(),e)}};Zp.prototype.ValueTypeName=`quaternion`,Zp.prototype.InterpolantFactoryMethodSmooth=void 0;var Qp=class extends Wp{constructor(e,t,n){super(e,t,n)}};Qp.prototype.ValueTypeName=`string`,Qp.prototype.ValueBufferType=Array,Qp.prototype.DefaultInterpolation=Sl,Qp.prototype.InterpolantFactoryMethodLinear=void 0,Qp.prototype.InterpolantFactoryMethodSmooth=void 0;var $p=class extends Wp{constructor(e,t,n,r){super(e,t,n,r)}};$p.prototype.ValueTypeName=`vector`;var em=new Y,tm=new cu,nm=new Y,rm=class extends ad{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Mu,this.projectionMatrix=new Mu,this.projectionMatrixInverse=new Mu,this.coordinateSystem=Il,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(em,tm,nm),nm.x===1&&nm.y===1&&nm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(em,tm,nm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(em,tm,nm),nm.x===1&&nm.y===1&&nm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(em,tm,nm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},im=new Y,am=new su,om=new su,sm=class extends rm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ql*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){im.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(im.x,im.y).multiplyScalar(-e/im.z),im.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(im.x,im.y).multiplyScalar(-e/im.z)}getViewSize(e,t){return this.getViewBounds(e,am,om),t.subVectors(om,am)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cm=class extends rm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lm=-90,um=1,dm=class extends ad{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sm(lm,um,e,t);r.layers=this.layers,this.add(r);let i=new sm(lm,um,e,t);i.layers=this.layers,this.add(i);let a=new sm(lm,um,e,t);a.layers=this.layers,this.add(a);let o=new sm(lm,um,e,t);o.layers=this.layers,this.add(o);let s=new sm(lm,um,e,t);s.layers=this.layers,this.add(s);let c=new sm(lm,um,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fm=class extends sm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pm=`\\[\\]\\.:\\/`,mm=RegExp(`[\\[\\]\\.:\\/]`,`g`),hm=`[^\\[\\]\\.:\\/]`,gm=`[^`+pm.replace(`\\.`,``)+`]`,_m=`((?:WC+[\\/:])*)`.replace(`WC`,hm),vm=`(WCOD+)?`.replace(`WCOD`,gm),ym=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,hm),bm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,hm),xm=RegExp(`^`+_m+vm+ym+bm+`$`),Sm=[`material`,`materials`,`bones`,`map`],Cm=class{constructor(e,t,n){let r=n||wm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(mm,``)}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wl(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Gl(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Gl(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Gl(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Gl(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Gl(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Gl(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Gl(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Gl(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Gl(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Gl(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wm.Composite=Cm,wm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wm.prototype.GetterByBindingType=[wm.prototype._getValue_direct,wm.prototype._getValue_array,wm.prototype._getValue_arrayElement,wm.prototype._getValue_toArray],wm.prototype.SetterByBindingTypeAndVersioning=[[wm.prototype._setValue_direct,wm.prototype._setValue_direct_setNeedsUpdate,wm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_array,wm.prototype._setValue_array_setNeedsUpdate,wm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_arrayElement,wm.prototype._setValue_arrayElement_setNeedsUpdate,wm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wm.prototype._setValue_fromArray,wm.prototype._setValue_fromArray_setNeedsUpdate,wm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Tm(e,t,n,r){let i=Em(r);switch(n){case Ac:return e*t;case Fc:case Ic:return e*t/i.components*i.byteLength;case Lc:case Rc:return e*t*2/i.components*i.byteLength;case jc:return e*t*3/i.components*i.byteLength;case Mc:case zc:return e*t*4/i.components*i.byteLength;case Bc:case Vc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Uc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Gc:case qc:return Math.max(e,16)*Math.max(t,8)/4;case Wc:case Kc:return Math.max(e,8)*Math.max(t,8)/2;case Jc:case Yc:case Zc:case Qc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Xc:case $c:case el:case tl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case al:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case hl:case gl:case _l:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vl:case yl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bl:case xl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Em(e){switch(e){case _c:case vc:return{byteLength:1,components:1};case bc:case yc:case wc:return{byteLength:2,components:1};case Tc:case Ec:return{byteLength:2,components:4};case Sc:case xc:case Cc:return{byteLength:4,components:1};case Oc:case kc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Wl(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Dm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Om(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var km={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new pd(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new du},alphaMap:{value:null},alphaMapTransform:{value:new du},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new du}},envmap:{envMap:{value:null},envMapRotation:{value:new du},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new du}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new du}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new du},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new du},normalScale:{value:new su(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new du},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new du}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new du}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new du}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pd(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pd(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new du},alphaTest:{value:0},uvTransform:{value:new du}},sprite:{diffuse:{value:new pd(0xffffff)},opacity:{value:1},center:{value:new su(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new du},alphaMap:{value:null},alphaMapTransform:{value:new du},alphaTest:{value:0}}},Am={basic:{uniforms:Cp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:km.meshbasic_vert,fragmentShader:km.meshbasic_frag},lambert:{uniforms:Cp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new pd(0)},envMapIntensity:{value:1}}]),vertexShader:km.meshlambert_vert,fragmentShader:km.meshlambert_frag},phong:{uniforms:Cp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new pd(0)},specular:{value:new pd(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:km.meshphong_vert,fragmentShader:km.meshphong_frag},standard:{uniforms:Cp([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new pd(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:km.meshphysical_vert,fragmentShader:km.meshphysical_frag},toon:{uniforms:Cp([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new pd(0)}}]),vertexShader:km.meshtoon_vert,fragmentShader:km.meshtoon_frag},matcap:{uniforms:Cp([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:km.meshmatcap_vert,fragmentShader:km.meshmatcap_frag},points:{uniforms:Cp([X.points,X.fog]),vertexShader:km.points_vert,fragmentShader:km.points_frag},dashed:{uniforms:Cp([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:km.linedashed_vert,fragmentShader:km.linedashed_frag},depth:{uniforms:Cp([X.common,X.displacementmap]),vertexShader:km.depth_vert,fragmentShader:km.depth_frag},normal:{uniforms:Cp([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:km.meshnormal_vert,fragmentShader:km.meshnormal_frag},sprite:{uniforms:Cp([X.sprite,X.fog]),vertexShader:km.sprite_vert,fragmentShader:km.sprite_frag},background:{uniforms:{uvTransform:{value:new du},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:km.background_vert,fragmentShader:km.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new du}},vertexShader:km.backgroundCube_vert,fragmentShader:km.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:km.cube_vert,fragmentShader:km.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:km.equirect_vert,fragmentShader:km.equirect_frag},distance:{uniforms:Cp([X.common,X.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:km.distance_vert,fragmentShader:km.distance_frag},shadow:{uniforms:Cp([X.lights,X.fog,{color:{value:new pd(0)},opacity:{value:1}}]),vertexShader:km.shadow_vert,fragmentShader:km.shadow_frag}};Am.physical={uniforms:Cp([Am.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new du},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new du},clearcoatNormalScale:{value:new su(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new du},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new du},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new du},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new du},sheen:{value:0},sheenColor:{value:new pd(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new du},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new du},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new du},transmissionSamplerSize:{value:new su},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new du},attenuationDistance:{value:0},attenuationColor:{value:new pd(0)},specularColor:{value:new pd(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new du},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new du},anisotropyVector:{value:new su},anisotropyMap:{value:null},anisotropyMapTransform:{value:new du}}]),vertexShader:km.meshphysical_vert,fragmentShader:km.meshphysical_frag};var jm={r:0,b:0,g:0},Mm=new Mu,Nm=new du;Nm.set(-1,0,0,0,1,0,0,0,1);function Pm(e,t,n,r,i,a){let o=new pd(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Pf(new mp(1,1,1),new Ap({name:`BackgroundCubeMaterial`,uniforms:Sp(Am.backgroundCube.uniforms),vertexShader:Am.backgroundCube.vertexShader,fragmentShader:Am.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nm),l.material.toneMapped=gu.getTransfer(i.colorSpace)!==Nl,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Pf(new vp(2,2),new Ap({name:`BackgroundMaterial`,uniforms:Sp(Am.background.uniforms),vertexShader:Am.background.vertexShader,fragmentShader:Am.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=gu.getTransfer(i.colorSpace)!==Nl,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(jm,Ep(e)),n.buffers.color.setClear(jm.r,jm.g,jm.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Fm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Im(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Lm(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Wl(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Wl(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Wl(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Rm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new mf,s=new du,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var zm=class extends ku{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new up(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new mp(5,5,5),i=new Ap({name:`CubemapFromEquirect`,uniforms:Sp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Pf(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=mc),new dm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Bm=256,Vm=3,Hm=20,Um=256,Wm=16,Gm=3,Km=new Y,qm=new pd,Jm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dm(1,10,null),this._boxMesh=new Pf(new mp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Km}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(qm));let h=new dm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bm,ru(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Bm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ym(e,!1,!1),n=Math.log2(e)-Vm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ym(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zm(),this._integrationMaterial=Qm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Wm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Gm)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Um*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$m());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ym(e,t,n){return new zm(e,{minFilter:gc,generateMipmaps:t,type:wc,colorSpace:jl,depthBuffer:n})}function Xm(e,t,n){return new Ap({name:e,uniforms:t,vertexShader:km.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Zm(){return Xm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Um}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qm(){return Xm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $m(){return Xm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function eh(){return Xm(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function th(){return Xm(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new zm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Jm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Jm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function rh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Kl(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ih(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Xd:Yd)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ah(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function oh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Gl(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function sh(e,t,n){let r=new WeakMap,i=new Du;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Au(h,p,m,u);g.type=Cc,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new su(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ch(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var lh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uh(e,t,n,r,i,a){let o=new ku(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new uf;u.setAttribute(`position`,new Zd([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Zd([0,2,0,0,2,0],2));let d=new jp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Pf(u,d),p=new cm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ku(t,n,{type:wc,depthBuffer:!1,stencilBuffer:!1}),c=new ku(t,n,{type:wc,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dp(t,n),a===!0&&(l.format=Pc,l.type=Dc)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},gu.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var dh=new Eu,fh=new dp(1,1),ph=new fp(1),mh=new Au,hh=new ju,gh=new up,_h=[],vh=[],yh=new Float32Array(16),bh=new Float32Array(9),xh=new Float32Array(4);function Sh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_h[i];if(a===void 0&&(a=new Float32Array(i),_h[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ch(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Th(e,t){let n=vh[t];n===void 0&&(n=new Int32Array(t),vh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Eh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2fv(this.addr,t),wh(n,t)}}function Oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ch(n,t))return;e.uniform3fv(this.addr,t),wh(n,t)}}function kh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4fv(this.addr,t),wh(n,t)}}function Ah(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;xh.set(r),e.uniformMatrix2fv(this.addr,!1,xh),wh(n,r)}}function jh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;bh.set(r),e.uniformMatrix3fv(this.addr,!1,bh),wh(n,r)}}function Mh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ch(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wh(n,t)}else{if(Ch(n,r))return;yh.set(r),e.uniformMatrix4fv(this.addr,!1,yh),wh(n,r)}}function Nh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2iv(this.addr,t),wh(n,t)}}function Fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ch(n,t))return;e.uniform3iv(this.addr,t),wh(n,t)}}function Ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4iv(this.addr,t),wh(n,t)}}function Lh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Rh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ch(n,t))return;e.uniform2uiv(this.addr,t),wh(n,t)}}function zh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ch(n,t))return;e.uniform3uiv(this.addr,t),wh(n,t)}}function Bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ch(n,t))return;e.uniform4uiv(this.addr,t),wh(n,t)}}function Vh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Hh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Vh(fh):dh,n.setTexture2D(t||a,i)}function Uh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hh,i)}function Wh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Vh(ph):gh,n.setTextureCube(t||a,i)}function Gh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mh,i)}function Kh(e){switch(e){case 5126:return Eh;case 35664:return Dh;case 35665:return Oh;case 35666:return kh;case 35674:return Ah;case 35675:return jh;case 35676:return Mh;case 5124:case 35670:return Nh;case 35667:case 35671:return Ph;case 35668:case 35672:return Fh;case 35669:case 35673:return Ih;case 5125:return Lh;case 36294:return Rh;case 36295:return zh;case 36296:return Bh;case 35678:case 36198:case 36298:case 36306:case 35682:return Hh;case 35679:case 36299:case 36307:return Uh;case 35680:case 36300:case 36308:case 36293:return Wh;case 36289:case 36303:case 36311:case 36292:return Gh}}function qh(e,t){e.uniform1fv(this.addr,t)}function Jh(e,t){let n=Sh(t,this.size,2);e.uniform2fv(this.addr,n)}function Yh(e,t){let n=Sh(t,this.size,3);e.uniform3fv(this.addr,n)}function Xh(e,t){let n=Sh(t,this.size,4);e.uniform4fv(this.addr,n)}function Zh(e,t){let n=Sh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Qh(e,t){let n=Sh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function $h(e,t){let n=Sh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function eg(e,t){e.uniform1iv(this.addr,t)}function tg(e,t){e.uniform2iv(this.addr,t)}function ng(e,t){e.uniform3iv(this.addr,t)}function rg(e,t){e.uniform4iv(this.addr,t)}function ig(e,t){e.uniform1uiv(this.addr,t)}function ag(e,t){e.uniform2uiv(this.addr,t)}function og(e,t){e.uniform3uiv(this.addr,t)}function sg(e,t){e.uniform4uiv(this.addr,t)}function cg(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Vh(fh):dh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function lg(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hh,a[e])}function ug(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Vh(ph):gh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dg(e,t,n){let r=this.cache,i=t.length,a=Th(n,i);Ch(r,a)||(e.uniform1iv(this.addr,a),wh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mh,a[e])}function fg(e){switch(e){case 5126:return qh;case 35664:return Jh;case 35665:return Yh;case 35666:return Xh;case 35674:return Zh;case 35675:return Qh;case 35676:return $h;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return rg;case 5125:return ig;case 36294:return ag;case 36295:return og;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}var pg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kh(t.type)}},mg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fg(t.type)}},hg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gg=/(\w+)(\])?(\[|\.)?/g;function _g(e,t){e.seq.push(t),e.map[t.id]=t}function vg(e,t,n){let r=e.name,i=r.length;for(gg.lastIndex=0;;){let a=gg.exec(r),o=gg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_g(n,l===void 0?new pg(s,e,t):new mg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hg(s),_g(n,e)),n=e}}}var yg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function bg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xg=37297,Sg=0;function Cg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var wg=new du;function Tg(e){gu._getMatrix(wg,gu.workingColorSpace,e);let t=`mat3( ${wg.elements.map(e=>e.toFixed(4))} )`;switch(gu.getTransfer(e)){case Ml:return[t,`LinearTransferOETF`];case Nl:return[t,`sRGBTransferOETF`];default:return Wl(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Eg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Cg(e.getShaderSource(t),r)}return i}function Dg(e,t){let n=Tg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Og={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function kg(e,t){let n=Og[t];return n===void 0?(Wl(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ag=new Y;function jg(){return gu.getLuminanceCoefficients(Ag),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ag.x.toFixed(4)}, ${Ag.y.toFixed(4)}, ${Ag.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Mg(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Fg).join(`
`)}function Ng(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Pg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Fg(e){return e!==``}function Ig(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function zg(e){return e.replace(Rg,Bg)}function Bg(e,t){let n=km[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return zg(n)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hg(e){return e.replace(Vg,Ug)}function Ug(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Wg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Gg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Kg(e){return Gg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var qg={302:`ENVMAP_MODE_REFRACTION`};function Jg(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:qg[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Yg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Xg(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Yg[e.combine]||`ENVMAP_BLENDING_NONE`}function Zg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Kg(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Jg(n),d=Xg(n),f=Mg(n),p=Ng(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fg).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fg).join(`
`),g.length>0&&(g+=`
`)):(h=[Wg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Fg).join(`
`),g=[Wg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:km.tonemapping_pars_fragment,n.toneMapping===0?``:kg(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,km.colorspace_pars_fragment,Dg(`linearToOutputTexel`,n.outputColorSpace),jg(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Fg).join(`
`)),o=zg(o),o=Ig(o,n),o=Lg(o,n),s=zg(s),s=Ig(s,n),s=Lg(s,n),o=Hg(o),s=Hg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=bg(i,i.VERTEX_SHADER,v),x=bg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Eg(i,b,`vertex`),n=Eg(i,x,`fragment`);Gl(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Wl(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new yg(i,m),w=Pg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,xg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Qg=0,$g=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e_(e),t.set(e,n)),n}},e_=class{constructor(e){this.id=Qg++,this.code=e,this.usedTimes=0}};function t_(e){return e===1030||e===37490||e===36285}function n_(e,t,n,r,i,a){let o=new Uu,s=new $g,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Wl(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Am[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,L=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,re=!!i.displacementMap,z=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,B=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,V=i.retroreflectivity>0,le=i.iridescence>0,ue=i.sheen>0,H=i.transmission>0,de=oe&&!!i.anisotropyMap,fe=B&&!!i.clearcoatMap,pe=B&&!!i.clearcoatNormalMap,me=B&&!!i.clearcoatRoughnessMap,he=se&&!!i.diffuseRoughnessMap,U=le&&!!i.iridescenceMap,ge=le&&!!i.iridescenceThicknessMap,_e=ue&&!!i.sheenColorMap,W=ue&&!!i.sheenRoughnessMap,G=!!i.specularMap,ve=!!i.specularColorMap,K=!!i.specularIntensityMap,q=H&&!!i.transmissionMap,ye=H&&!!i.thicknessMap,be=!!i.gradientMap,xe=!!i.alphaMap,Se=i.alphaTest>0,Ce=!!i.alphaHash,we=!!i.extensions,Te=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Te=e.toneMapping);let Ee=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,De={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gu.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ee.length-1:null,envMapSize:ee?Ee[0].width:null,aoMap:L,lightMap:te,bumpMap:ne,normalMap:R,displacementMap:re,emissiveMap:z,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&t_(i.normalMap.format),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:de,clearcoat:B,clearcoatMap:fe,clearcoatNormalMap:pe,clearcoatRoughnessMap:me,diffuseRoughness:se,diffuseRoughnessMap:he,dispersion:ce,retroreflection:V,iridescence:le,iridescenceMap:U,iridescenceThicknessMap:ge,sheen:ue,sheenColorMap:_e,sheenRoughnessMap:W,specularMap:G,specularColorMap:ve,specularIntensityMap:K,transmission:H,transmissionMap:q,thicknessMap:ye,gradientMap:be,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:Ce,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:de&&p(i.anisotropyMap.channel),clearcoatMapUv:fe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:U&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:W&&p(i.sheenRoughnessMap.channel),specularMapUv:G&&p(i.specularMap.channel),specularColorMapUv:ve&&p(i.specularColorMap.channel),specularIntensityMapUv:K&&p(i.specularIntensityMap.channel),transmissionMapUv:q&&p(i.transmissionMap.channel),thicknessMapUv:ye&&p(i.thicknessMap.channel),alphaMapUv:xe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(R||oe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||xe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Te,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&gu.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&gu.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:we&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(we&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Am[t];n=Dp.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Zg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function r_(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function i_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o_(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||i_),r.length>1&&r.sort(t||a_),i.length>1&&i.sort(t||a_)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function s_(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new o_,e.set(t,[i])):n>=r.length?(i=new o_,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function c_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new pd};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new pd,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new pd,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new pd,groundColor:new pd};break;case`RectAreaLight`:n={color:new pd,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function l_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new su};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new su,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var u_=0;function d_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function f_(e){let t=new c_,n=l_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Y);let i=new Y,a=new Mu,o=new Mu;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(d_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=u_++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function p_(e){let t=new f_(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function m_(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new p_(e),t.set(n,[a])):r>=i.length?(a=new p_(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,__=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],v_=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],y_=new Mu,b_=new Y,x_=new Y;function S_(e,t,n){let r=new Vf,i=new su,a=new su,o=new Du,s=new Mp,c=new Np,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ap({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new su},radius:{value:4}},vertexShader:h_,fragmentShader:g_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new uf;m.setAttribute(`position`,new Jd(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Pf(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(Wl(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Wl(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){Wl(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ku(i.x,i.y,{format:Lc,type:wc,minFilter:mc,magFilter:mc,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new dp(i.x,i.y,Cc),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Nc,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dc,d.map.depthTexture.magFilter=dc}else l.isPointLight?(d.map=new zm(i.x),d.map.depthTexture=new fp(i.x,Sc)):(d.map=new ku(i.x,i.y),d.map.depthTexture=new dp(i.x,i.y,Sc)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Nc,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=mc,d.map.depthTexture.magFilter=mc):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=dc,d.map.depthTexture.magFilter=dc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),b_.setFromMatrixPosition(l.matrixWorld),e.position.copy(b_),x_.copy(e.position),x_.add(__[t]),e.up.copy(v_[t]),e.lookAt(x_),e.updateMatrixWorld(),n.makeTranslation(-b_.x,-b_.y,-b_.z),y_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(y_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ku(i.x,i.y,{format:Lc,type:wc}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function C_(e,t){function n(){let t=!1,n=new Du,r=null,i=new Du(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Jl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new pd(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},L=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Du().fromArray(L),R=new Du().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ie(e.DEPTH_TEST),o.setFunc(3),H(!1),de(1),ie(e.CULL_FACE),le(0);function ie(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ae(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function oe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function B(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let V={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ae(e.BLEND),g=!1);else if(g===!1&&(ie(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Gl(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Gl(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Gl(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Gl(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(V[r],V[i],V[o],V[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ue(t,n){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let r=t.side===1;n&&(r=!r),H(r),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function H(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function de(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function fe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function pe(t,n,r){t?(ie(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ae(e.POLYGON_OFFSET_FILL)}function me(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function he(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function U(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)}function ge(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function _e(){try{e.compressedTexImage2D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function W(){try{e.compressedTexImage3D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function G(){try{e.texSubImage2D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function ve(){try{e.texSubImage3D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function K(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function q(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function ye(){try{e.texStorage2D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function be(){try{e.texStorage3D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function xe(){try{e.texImage2D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function Se(){try{e.texImage3D(...arguments)}catch(e){Gl(`WebGLState:`,e)}}function Ce(t){return d[t]===void 0?e.getParameter(t):d[t]}function we(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Te(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function Ee(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))}function De(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Oe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new pd(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ie,disable:ae,bindFramebuffer:oe,drawBuffers:B,useProgram:se,setBlending:le,setMaterial:ue,setFlipSided:H,setCullFace:de,setLineWidth:fe,setPolygonOffset:pe,setScissorTest:me,activeTexture:he,bindTexture:U,unbindTexture:ge,compressedTexImage2D:_e,compressedTexImage3D:W,texImage2D:xe,texImage3D:Se,pixelStorei:we,getParameter:Ce,updateUBOMapping:De,uniformBlockBinding:Oe,texStorage2D:ye,texStorage3D:be,texSubImage2D:G,texSubImage3D:ve,compressedTexSubImage2D:K,compressedTexSubImage3D:q,scissor:Te,viewport:Ee,reset:ke}}function w_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new su,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):zl(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Wl(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Wl(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Wl(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Wl(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ml:gu.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Wl(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&de(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Wl(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Wl(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let L={[cc]:e.REPEAT,[lc]:e.CLAMP_TO_EDGE,[uc]:e.MIRRORED_REPEAT},te={[dc]:e.NEAREST,[fc]:e.NEAREST_MIPMAP_NEAREST,[pc]:e.NEAREST_MIPMAP_LINEAR,[mc]:e.LINEAR,[hc]:e.LINEAR_MIPMAP_NEAREST,[gc]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Wl(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,L[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function z(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ie(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=z(n.start,r.width,4),c=z(t.start,r.width,4);n.start<=i+1&&a===c&&z(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=gu.getPrimaries(gu.workingColorSpace),r=o.colorSpace===``?null:gu.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=fe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);R(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Pc,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ie(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Tm(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Wl(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?Wl(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Tm(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=pe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=pe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=gu.getPrimaries(gu.workingColorSpace),r=o.colorSpace===``?null:gu.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);R(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Pc,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?Wl(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function B(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),H(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;H(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);H(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=ue(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)H(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)H(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function V(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[];function ue(e){return Math.min(i.maxSamples,e.samples)}function H(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gu.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Wl(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Gl(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&Wl(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&B(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&V(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&H(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)B(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),R(c,a),B(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),R(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)B(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else B(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&V(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(H(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&le.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=B,this.useMultisampledRTT=H,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function T_(e,t){function n(n,r=``){let i,a=gu.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,O_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ap({vertexShader:E_,fragmentShader:D_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pf(new vp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},k_=class extends Yl{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new O_,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new su,C=null,w=null,T=new sm;T.viewport=new Du;let E=new sm;E.viewport=new Du;let D=[T,E],O=new fm,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new cd,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new cd,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new cd,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Wl(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Wl(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Pc:Nc,a=_.stencil?Dc:Sc);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ku(d.textureWidth,d.textureHeight,{format:Mc,type:_c,depthTexture:new dp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ku(f.framebufferWidth,f.framebufferHeight,{format:Mc,type:_c,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ql*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function ee(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new sm,o.layers.enable(n),o.viewport=new Du,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new pp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let L=new Dm;L.setAnimationLoop(ee),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},A_=new Mu,j_=new du;j_.set(-1,0,0,0,1,0,0,0,1);function M_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ep(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(j_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function N_(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Wl(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Wl(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var P_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),F_=null;function I_(){return F_===null&&(F_=new Lf(P_,16,16,Lc,wc),F_.name=`DFG_LUT`,F_.minFilter=mc,F_.magFilter=mc,F_.wrapS=lc,F_.wrapT=lc,F_.generateMipmaps=!1,F_.needsUpdate=!0),F_}var L_=class{constructor(e={}){let{canvas:t=Bl(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_c}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([zc,Rc,Ic]),g=new Set([_c,Sc,bc,Dc,Tc,Ec]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Al;let j=0,M=0,N=null,P=-1,F=null,I=new Du,ee=new Du,L=null,te=new pd(0),ne=0,R=t.width,re=t.height,z=1,ie=null,ae=null,oe=new Du(0,0,R,re),B=new Du(0,0,R,re),se=!1,ce=new Vf,V=new Uf,le=!1,ue=!1,H=new Mu,de=new Y,fe=new Du,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function he(){return N===null?z:1}let U=n;function ge(e,n){return t.getContext(e,n)}let _e,W,G,ve,K,q,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Re,!1),t.addEventListener(`webglcontextrestored`,ze,!1),t.addEventListener(`webglcontextcreationerror`,Be,!1),U===null){let t=`webgl2`;if(U=ge(t,e),U===null)throw ge(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ie()}catch(e){throw t.removeEventListener(`webglcontextlost`,Re,!1),t.removeEventListener(`webglcontextrestored`,ze,!1),t.removeEventListener(`webglcontextcreationerror`,Be,!1),Gl(`WebGLRenderer: `+e.message),e}function Ie(){_e=new rh(U),_e.init(),Ne=new T_(U,_e),W=new Lm(U,_e,e,Ne),G=new C_(U,_e),W.reversedDepthBuffer&&d&&G.buffers.depth.setReversed(!0),O=U.createFramebuffer(),k=U.createFramebuffer(),A=U.createFramebuffer(),ve=new oh(U),K=new r_,q=new w_(U,_e,G,K,W,Ne,ve),ye=new nh(T),be=new Om(U),Pe=new Fm(U,be),xe=new ih(U,be,ve,Pe),Se=new ch(U,xe,be,Pe,ve),Ae=new sh(U,W,q),De=new Rm(K),Ce=new n_(T,ye,_e,W,Pe,De),we=new M_(T,K),Te=new s_,Ee=new m_(_e),ke=new Pm(T,ye,G,Se,p,s),Oe=new S_(T,Se,W),Fe=new N_(U,ve,W,G),je=new Im(U,_e,ve),Me=new ah(U,_e,ve),ve.programs=Ce.programs,T.capabilities=W,T.extensions=_e,T.properties=K,T.renderLists=Te,T.shadowMap=Oe,T.state=G,T.info=ve}m!==1009&&(w=new uh(m,t.width,t.height,o,r,i));let Le=new k_(T,U);this.xr=Le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let e=_e.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_e.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(e){e!==void 0&&(z=e,this.setSize(R,re,!1))},this.getSize=function(e){return e.set(R,re)},this.setSize=function(e,n,r=!0){Le.isPresenting?Wl(`WebGLRenderer: Can't change size while VR device is presenting.`):(R=e,re=n,t.width=Math.floor(e*z),t.height=Math.floor(n*z),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(R*z,re*z).floor()},this.setDrawingBufferSize=function(e,n,r){R=e,re=n,z=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Gl(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Wl(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),G.viewport(I.copy(oe).multiplyScalar(he()).round())},this.getScissor=function(e){return e.copy(B)},this.setScissor=function(e,t,n,r){e.isVector4?B.set(e.x,e.y,e.z,e.w):B.set(e,t,n,r),G.scissor(ee.copy(B).multiplyScalar(he()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){G.setScissorTest(se=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ke.getClearColor(),r=ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,U.clearBufferuiv(U.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,U.clearBufferiv(U.COLOR,0,v))}else r|=U.COLOR_BUFFER_BIT}t&&(r|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&U.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Re,!1),t.removeEventListener(`webglcontextrestored`,ze,!1),t.removeEventListener(`webglcontextcreationerror`,Be,!1),ke.dispose(),Te.dispose(),Ee.dispose(),q.dispose(),K.dispose(),ye.dispose(),Se.dispose(),xe.dispose(),Pe.dispose(),Fe.dispose(),Ce.dispose(),Le.dispose(),Le.removeEventListener(`sessionstart`,qe),Le.removeEventListener(`sessionend`,Je),Ye.stop()};function Re(e){e.preventDefault(),Hl(`WebGLRenderer: Context Lost.`),E=!0}function ze(){Hl(`WebGLRenderer: Context Restored.`),E=!1;let e=ve.autoReset,t=Oe.enabled,n=Oe.autoUpdate,r=Oe.needsUpdate,i=Oe.type;Ie(),ve.autoReset=e,Oe.enabled=t,Oe.autoUpdate=n,Oe.needsUpdate=r,Oe.type=i}function Be(e){Gl(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ve(e){let t=e.target;t.removeEventListener(`dispose`,Ve),He(t)}function He(e){Ue(e),K.remove(e)}function Ue(e){let t=K.get(e).programs;t!==void 0&&(t.forEach(function(e){Ce.releaseProgram(e)}),e.isShaderMaterial&&Ce.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ot(e,t,n,r,i);G.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=xe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Pe.setup(i,r,s,n,c);let h,g=je;if(c!==null&&(h=be.get(c),g=Me,g.setIndex(h)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*he()),g.setMode(U.LINES)):g.setMode(U.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*he()),i.isLineSegments?g.setMode(U.LINES):i.isLineLoop?g.setMode(U.LINE_LOOP):g.setMode(U.LINE_STRIP)}else i.isPoints?g.setMode(U.POINTS):i.isSprite&&g.setMode(U.TRIANGLES);if(i.isBatchedMesh){if(_e.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?be.get(c).bytesPerElement:1,o=K.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(U,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function We(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),le===!0&&De.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nt(e,t,r),e.side=0,e.needsUpdate=!0,nt(e,t,r),e.side=2):nt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ee.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ue=this.localClippingEnabled,le=De.init(this.clippingPlanes,ue),le===!0&&De.setGlobalState(this.clippingPlanes,t),D!==null&&Oe.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];We(o,n,t,e),r.add(o)}else We(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=K.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_e.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ge=null;function Ke(e){Ge&&Ge(e)}function qe(){Ye.stop()}function Je(){Ye.start()}let Ye=new Dm;Ye.setAnimationLoop(Ke),typeof self<`u`&&Ye.setContext(self),this.setAnimationLoop=function(e){Ge=e,Le.setAnimationLoop(e),e===null?Ye.stop():Ye.start()},Le.addEventListener(`sessionstart`,qe),Le.addEventListener(`sessionend`,Je),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Gl(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Le.enabled===!0&&Le.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(t),t=Le.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ee.get(e,C.length),x.init(t),x.state.textureUnits=q.getTextureUnits(),C.push(x),H.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?V.setFromArrayCamera(t):ce.setFromProjectionMatrix(H,Il,t.reversedDepth),ue=this.localClippingEnabled,le=De.init(this.clippingPlanes,ue),b=Te.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Xe(e,t,-1/0,T.sortObjects)}Xe(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ie,ae),me=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,me&&ke.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),le===!0&&De.beginShadows();let i=x.state.shadowsArray;if(Oe.render(i,e,t),le===!0&&De.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Qe(n,r,e,i[t]);me&&ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ze(b,e,n,n.viewport)}}else r.length>0&&Qe(n,r,e,t),me&&ke.render(e),Ze(b,e,t)}N!==null&&M===0&&(q.updateMultisampleRenderTarget(N),q.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Pe.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],q.setTextureUnits(x.state.textureUnits),le===!0&&De.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Xe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?V:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&fe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(H);let i=Se.update(e),a=e.material;a.visible&&b.push(e,i,a,n,fe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?V:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Se.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),fe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),fe.copy(e.boundingSphere.center)),fe.applyMatrix4(e.matrixWorld).applyMatrix4(H)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,fe.z,s,t)}}else a.visible&&b.push(e,i,a,n,fe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Xe(i[e],t,n,r)}function Ze(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),le===!0&&De.setGlobalState(T.clippingPlanes,n),r&&G.viewport(I.copy(r)),i.length>0&&$e(i,t,n),a.length>0&&$e(a,t,n),o.length>0&&$e(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Qe(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=_e.has(`EXT_color_buffer_half_float`)||_e.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ku(1,1,{generateMipmaps:!0,type:e?wc:_c,minFilter:gc,samples:Math.max(4,W.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gu.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),ne=T.getClearAlpha(),ne<1&&T.setClearColor(0xffffff,.5),T.clear(),me&&ke.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),le===!0&&De.setGlobalState(T.clippingPlanes,r),$e(e,n,r),q.updateMultisampleRenderTarget(a),q.updateRenderTargetMipmap(a),_e.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(q.updateMultisampleRenderTarget(a),q.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,ne),d!==void 0&&(r.viewport=d),T.toneMapping=u}function $e(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&et(o,t,n,s,l,c)}}function et(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nt(e,t,n){t.isScene!==!0&&(t=pe);let r=K.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ce.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ce.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ye.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ve),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return at(e,s),d}else s.uniforms=Ce.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ce.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=De.uniform),at(e,s),r.needsLights=ct(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rt(e,t,n,r,i){let a=K.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function it(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=yg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function at(e,t){let n=K.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ot(e,t,n,r,i){t.isScene!==!0&&(t=pe),q.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:gu.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ye.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=K.get(r),b=x.state.lights;if(le===!0&&(ue===!0||e!==F)){let t=e===F&&r.id===P;De.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==De.numPlanes||v.numIntersection!==De.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?rt(r,t,i,s,h):nt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(G.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(U,`projectionMatrix`,e.projectionMatrix),A.setValue(U,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(U,de.setFromMatrixPosition(e.matrixWorld)),W.logarithmicDepthBuffer&&A.setValue(U,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(U,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(U,`sunShadowMap`,b.state.sunShadowMap,q),b.state.directionalShadowMap.length>0&&A.setValue(U,`directionalShadowMap`,b.state.directionalShadowMap,q),b.state.spotShadowMap.length>0&&A.setValue(U,`spotShadowMap`,b.state.spotShadowMap,q),b.state.pointShadowMap.length>0&&A.setValue(U,`pointShadowMap`,b.state.pointShadowMap,q)),i.isSkinnedMesh){A.setOptional(U,i,`bindMatrix`),A.setOptional(U,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(U,`boneTexture`,e.boneTexture,q))}i.isBatchedMesh&&(A.setOptional(U,i,`batchingTexture`),A.setValue(U,`batchingTexture`,i._matricesTexture,q),A.setOptional(U,i,`batchingIdTexture`),A.setValue(U,`batchingIdTexture`,i._indirectTexture,q),A.setOptional(U,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(U,`batchingColorTexture`,i._colorsTexture,q));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ae.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(U,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=I_()),O){if(A.setValue(U,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&st(j,k),a&&r.fog===!0&&we.refreshFogUniforms(j,a),we.refreshMaterialUniforms(j,r,z,re,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}yg.upload(U,it(v),j,q)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(yg.upload(U,it(v),j,q),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(U,`center`,i.center),A.setValue(U,`modelViewMatrix`,i.modelViewMatrix),A.setValue(U,`normalMatrix`,i.normalMatrix),A.setValue(U,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Fe.update(n,w),Fe.bind(n,w)}}return w}function st(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ct(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=K.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),K.get(e.texture).__webglTexture=t,K.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=K.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=K.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(U.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),L=e.scissorTest,G.viewport(I),G.scissor(ee),G.setScissorTest(L),P=-1;return}if(o.__webglFramebuffer===void 0)q.setupRenderTarget(e);else if(o.__hasExternalTextures)q.rebindTextures(e,K.get(e.texture).__webglTexture,K.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&K.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);q.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=K.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&q.useMultisampledRTT(e)===!1?K.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),L=e.scissorTest}else I.copy(oe).multiplyScalar(z).floor(),ee.copy(B).multiplyScalar(z).floor(),L=se;if(n!==0&&(r=O),G.bindFramebuffer(U.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(I),G.scissor(ee),G.setScissorTest(L),i){let r=K.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=K.get(e.textures[t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=K.get(e.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,t.__webglTexture,n)}P=-1};function lt(e){let t=K.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=W.textureFormatReadable(e.format),t.__typeReadable=W.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Gl(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){G.bindFramebuffer(U.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let u=lt(o);if(u.__formatReadable===!1){Gl(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Gl(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&U.readPixels(t,n,r,i,Ne.convert(c),Ne.convert(l),a)}finally{let e=N===null?null:K.get(N).__webglFramebuffer;G.bindFramebuffer(U.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=K.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){G.bindFramebuffer(U.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+s);let d=lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.bufferData(U.PIXEL_PACK_BUFFER,a.byteLength,U.STREAM_READ),U.readPixels(t,n,r,i,Ne.convert(l),Ne.convert(u),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let p=N===null?null:K.get(N).__webglFramebuffer;G.bindFramebuffer(U.FRAMEBUFFER,p);let m=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ql(U,m,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,f),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,a),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(f),U.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;q.setTexture2D(e,0),U.copyTexSubImage2D(U.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ne.convert(t.format),_=Ne.convert(t.type),v;t.isData3DTexture?(q.setTexture3D(t,0),v=U.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(q.setTexture2DArray(t,0),v=U.TEXTURE_2D_ARRAY):(q.setTexture2D(t,0),v=U.TEXTURE_2D),G.activeTexture(U.TEXTURE0),G.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(U.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(U.UNPACK_ROW_LENGTH),b=G.getParameter(U.UNPACK_IMAGE_HEIGHT),x=G.getParameter(U.UNPACK_SKIP_PIXELS),S=G.getParameter(U.UNPACK_SKIP_ROWS),C=G.getParameter(U.UNPACK_SKIP_IMAGES);G.pixelStorei(U.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(U.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(U.UNPACK_SKIP_PIXELS,l),G.pixelStorei(U.UNPACK_SKIP_ROWS,u),G.pixelStorei(U.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=K.get(e),r=K.get(t),h=K.get(n.__renderTarget),g=K.get(r.__renderTarget);G.bindFramebuffer(U.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(U.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,K.get(e).__webglTexture,i,d+n),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,K.get(t).__webglTexture,a,m+n)),U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.DEPTH_BUFFER_BIT,U.NEAREST);G.bindFramebuffer(U.READ_FRAMEBUFFER,null),G.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||K.has(e)){let n=K.get(e),r=K.get(t);G.bindFramebuffer(U.READ_FRAMEBUFFER,k),G.bindFramebuffer(U.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,n.__webglTexture,i),T?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,r.__webglTexture,a),i===0?T?U.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):U.copyTexSubImage2D(v,a,f,p,l,u,o,s):U.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,U.COLOR_BUFFER_BIT,U.NEAREST);G.bindFramebuffer(U.READ_FRAMEBUFFER,null),G.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?U.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):U.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):U.texSubImage2D(U.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(U.UNPACK_ROW_LENGTH,y),G.pixelStorei(U.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(U.UNPACK_SKIP_PIXELS,x),G.pixelStorei(U.UNPACK_SKIP_ROWS,S),G.pixelStorei(U.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&U.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){K.get(e).__webglFramebuffer===void 0&&q.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?q.setTextureCube(e,0):e.isData3DTexture?q.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?q.setTexture2DArray(e,0):q.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,G.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Il}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gu._getDrawingBufferColorSpace(e),t.unpackColorSpace=gu._getUnpackColorSpace()}},R_=class{constructor(){this.canvas=document.querySelector(`.three-canvas`),this.canvas&&this.init()}init(){this.scene=new hd,this.camera=new sm(60,window.innerWidth/window.innerHeight,.1,1e3),this.camera.position.z=50,this.renderer=new L_({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:`high-performance`}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.buildParticles(),this.buildMesh(),this.bindEvents(),this.animate()}buildParticles(){let e=3e3,t=new uf,n=new Float32Array(e*3),r=new Float32Array(e),i=new Float32Array(e),a=new Float32Array(e*3);for(let t=0;t<e;t++){let e=15+Math.random()*35,o=Math.random()*Math.PI*2,s=Math.acos(2*Math.random()-1);n[t*3]=e*Math.sin(s)*Math.cos(o),n[t*3+1]=e*Math.sin(s)*Math.sin(o),n[t*3+2]=e*Math.cos(s)-20,r[t]=.5+Math.random()*2,i[t]=.1+Math.random()*.4;let c=Math.random();c<.33?(a[t*3]=.38,a[t*3+1]=.88,a[t*3+2]=1):c<.66?(a[t*3]=.59,a[t*3+1]=.48,a[t*3+2]=1):(a[t*3]=.29,a[t*3+1]=.95,a[t*3+2]=.8)}t.setAttribute(`position`,new Jd(n,3)),t.setAttribute(`aSize`,new Jd(r,1)),t.setAttribute(`aAlpha`,new Jd(i,1)),t.setAttribute(`aColor`,new Jd(a,3));let o=new Ap({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uTime;
        uniform float uProgress;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec3 pos = position;
          // Respiración sutil
          float breathe = sin(uTime * 0.3 + position.x * 0.1) * 0.5;
          pos.xyz += normalize(pos) * breathe * 0.3;
          // Reacción al progreso del cohete
          pos.y += uProgress * 8.0 * (1.0 - abs(pos.y) / 30.0);
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,uniforms:{uTime:{value:0},uProgress:{value:0}}});this.particles=new cp(t,o),this.scene.add(this.particles),this.particleUniforms=o.uniforms}buildMesh(){let e=new yp(25,28,64),t=new Sf({color:4911103,transparent:!0,opacity:.03,side:2,blending:2});this.ring=new Pf(e,t),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=-15,this.scene.add(this.ring);let n=new bp(8,64,64),r=new Ap({transparent:!0,side:1,blending:2,uniforms:{uTime:{value:0},uProgress:{value:0}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vNormal = normal;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uProgress;
        varying vec2 vUv;
        varying vec3 vNormal;
        float noise(vec2 p) {
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }
        void main() {
          float n = noise(vUv * 10.0 + uTime * 0.1);
          float fresnel = pow(1.0 - abs(vNormal.z), 2.5);
          vec3 col = mix(vec3(0.1, 0.3, 0.6), vec3(0.6, 0.3, 1.0), n);
          float alpha = fresnel * 0.15 * (1.0 + uProgress * 0.5);
          gl_FragColor = vec4(col, alpha);
        }
      `});this.sphere=new Pf(n,r),this.sphere.position.y=-10,this.scene.add(this.sphere),this.sphereUniforms=r.uniforms}bindEvents(){window.addEventListener(`resize`,()=>this.onResize()),window.addEventListener(`sim-progress`,e=>this.onProgress(e.detail))}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))}onProgress(e){Ni.to(this.particleUniforms.uProgress,{value:e.progress,duration:.3}),Ni.to(this.sphereUniforms.uProgress,{value:e.progress,duration:.3}),this.ring.material.opacity=.03+e.progress*.05}animate(){this.particleUniforms.uTime.value+=.016,this.sphereUniforms.uTime.value+=.016,this.particles.rotation.y+=1e-4,this.particles.rotation.x+=5e-5,this.ring.rotation.z+=2e-4,this.sphere.rotation.y-=15e-5,this.renderer.render(this.scene,this.camera),requestAnimationFrame(()=>this.animate())}},z_=class{constructor(e,t){this.card=e,this.type=t,this.mouse={x:0,y:0},this.target={x:0,y:0},this.init()}init(){this.canvas=document.createElement(`canvas`),this.canvas.className=`card-3d-canvas`,this.canvas.style.cssText=`
      position:absolute;top:0;left:0;width:100%;height:100%;
      pointer-events:none;z-index:0;border-radius:inherit;
    `,this.card.style.position=`relative`,this.card.style.overflow=`hidden`,this.card.insertBefore(this.canvas,this.card.firstChild),this.scene=new hd;let e=this.card.getBoundingClientRect();e.width===0||e.height===0?requestAnimationFrame(()=>this.init()):(this.camera=new sm(50,e.width/e.height,.1,100),this.camera.position.z=30,this.renderer=new L_({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:`high-performance`}),this.renderer.setSize(e.width,e.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.build(),this.card.addEventListener(`mousemove`,e=>this.onMouseMove(e)),this.card.addEventListener(`mouseleave`,()=>this.onMouseLeave()),window.addEventListener(`resize`,()=>this.onResize()),this.animate())}build(){switch(this.type){case`how`:this.buildGeometric();break;case`result`:this.buildDataParticles();break;case`member`:this.buildAvatarSphere()}}buildGeometric(){let e=new od;[{geo:new _p(4,0),color:6349055},{geo:new gp(3.5,0),color:9927423},{geo:new xp(3,0),color:4911820}].forEach((t,n)=>{let r=new Sf({color:t.color,wireframe:!0,transparent:!0,opacity:.15+n*.05,blending:2}),i=new Pf(t.geo,r);i.position.set((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6),i.userData={rotSpeed:{x:(Math.random()-.5)*.005,y:(Math.random()-.5)*.005,z:(Math.random()-.5)*.003},basePos:i.position.clone()},e.add(i)});let t=new uf,n=[];e.children.forEach((t,r)=>{e.children.forEach((e,i)=>{r<i&&(n.push(t.position.x,t.position.y,t.position.z),n.push(e.position.x,e.position.y,e.position.z))})}),t.setAttribute(`position`,new Zd(n,3));let r=new Wf({color:6349055,transparent:!0,opacity:.08,blending:2});this.lines=new np(t,r),e.add(this.lines),this.geometricGroup=e,this.scene.add(e)}buildDataParticles(){let e=new uf,t=new Float32Array(450),n=new Float32Array(150),r=new Float32Array(150),i=new Float32Array(450),a=new Float32Array(450);for(let e=0;e<150;e++){let o=8+Math.random()*6,s=Math.random()*Math.PI*2,c=Math.acos(2*Math.random()-1);t[e*3]=o*Math.sin(c)*Math.cos(s),t[e*3+1]=o*Math.sin(c)*Math.sin(s),t[e*3+2]=o*Math.cos(c);let l=e/150*Math.PI*4;a[e*3]=(l-2*Math.PI)*2,a[e*3+1]=Math.sin(l)*4,a[e*3+2]=Math.cos(l*.5)*3,n[e]=.3+Math.random()*.8,r[e]=.2+Math.random()*.4;let u=Math.random();u<.4?(i[e*3]=.38,i[e*3+1]=.88,i[e*3+2]=1):u<.7?(i[e*3]=.59,i[e*3+1]=.48,i[e*3+2]=1):(i[e*3]=.29,i[e*3+1]=.95,i[e*3+2]=.8)}e.setAttribute(`position`,new Jd(t,3)),e.setAttribute(`aSize`,new Jd(n,1)),e.setAttribute(`aAlpha`,new Jd(r,1)),e.setAttribute(`aColor`,new Jd(i,3)),e.setAttribute(`aTarget`,new Jd(a,3));let o=new Ap({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        attribute vec3 aTarget;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uTime;
        uniform float uMorph;
        uniform vec2 uMouse;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec3 pos = mix(position, aTarget, uMorph);
          // Mouse influence
          pos.x += uMouse.x * 3.0 * (1.0 - uMorph);
          pos.y -= uMouse.y * 3.0 * (1.0 - uMorph);
          // Float animation
          pos.y += sin(uTime * 0.5 + position.x * 0.3) * 0.5;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * (200.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,uniforms:{uTime:{value:0},uMorph:{value:0},uMouse:{value:new su(0,0)}}});this.dataParticles=new cp(e,o),this.dataUniforms=o.uniforms,this.scene.add(this.dataParticles),Ni.to(this.dataUniforms.uMorph,{value:1,duration:3,ease:`power2.inOut`,yoyo:!0,repeat:-1})}buildAvatarSphere(){let e=new uf,t=new Float32Array(600),n=new Float32Array(200),r=new Float32Array(200),i=new Float32Array(600),a=new Float32Array(600);for(let e=0;e<200;e++){let o=6+Math.random()*4,s=Math.random()*Math.PI*2,c=Math.acos(2*Math.random()-1);t[e*3]=o*Math.sin(c)*Math.cos(s),t[e*3+1]=o*Math.sin(c)*Math.sin(s),t[e*3+2]=o*Math.cos(c),a[e*3]=Math.random()*Math.PI*2,a[e*3+1]=Math.random()*Math.PI*2,a[e*3+2]=Math.random()*Math.PI*2,n[e]=.4+Math.random()*.6,r[e]=.3+Math.random()*.3,Array.from(this.card.parentElement.children).indexOf(this.card)%2==0?(i[e*3]=.38,i[e*3+1]=.72,i[e*3+2]=1):(i[e*3]=.83,i[e*3+1]=.48,i[e*3+2]=1)}e.setAttribute(`position`,new Jd(t,3)),e.setAttribute(`aSize`,new Jd(n,1)),e.setAttribute(`aAlpha`,new Jd(r,1)),e.setAttribute(`aColor`,new Jd(i,3)),e.setAttribute(`aOffset`,new Jd(a,3));let o=new Ap({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        attribute vec3 aOffset;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uTime;
        uniform vec2 uMouse;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec3 pos = position;
          // Respiración esférica
          float breathe = sin(uTime * 0.4 + aOffset.x) * 0.15;
          pos = normalize(pos) * (length(pos) + breathe);
          // Mouse parallax
          pos.x += uMouse.x * 2.0;
          pos.y -= uMouse.y * 2.0;
          // Rotación sutil
          float ry = uTime * 0.05 + aOffset.y * 0.1;
          float rz = uTime * 0.03 + aOffset.z * 0.1;
          pos = mat3(
            cos(ry), 0, sin(ry),
            0, 1, 0,
            -sin(ry), 0, cos(ry)
          ) * pos;
          pos = mat3(
            cos(rz), -sin(rz), 0,
            sin(rz), cos(rz), 0,
            0, 0, 1
          ) * pos;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * (200.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          // Edge glow
          alpha *= 1.0 + (1.0 - dist) * 0.5;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,uniforms:{uTime:{value:0},uMouse:{value:new su(0,0)}}});this.avatarParticles=new cp(e,o),this.avatarUniforms=o.uniforms,this.scene.add(this.avatarParticles)}onMouseMove(e){let t=this.card.getBoundingClientRect();this.target.x=((e.clientX-t.left)/t.width-.5)*2,this.target.y=((e.clientY-t.top)/t.height-.5)*2}onMouseLeave(){this.target.x=0,this.target.y=0}onResize(){let e=this.card.getBoundingClientRect();this.camera.aspect=e.width/e.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(e.width,e.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))}animate(){this.mouse.x+=(this.target.x-this.mouse.x)*.1,this.mouse.y+=(this.target.y-this.mouse.y)*.1;let e=performance.now()*.001;this.geometricGroup&&(this.geometricGroup.children.forEach(e=>{e.userData.rotSpeed&&(e.rotation.x+=e.userData.rotSpeed.x,e.rotation.y+=e.userData.rotSpeed.y,e.rotation.z+=e.userData.rotSpeed.z,e.rotation.x+=this.mouse.y*.002,e.rotation.y+=this.mouse.x*.002)}),this.lines&&(this.lines.rotation.y+=2e-4,this.lines.rotation.x+=this.mouse.y*5e-4)),this.dataUniforms&&(this.dataUniforms.uTime.value=e,this.dataUniforms.uMouse.value.set(this.mouse.x,this.mouse.y)),this.avatarUniforms&&(this.avatarUniforms.uTime.value=e,this.avatarUniforms.uMouse.value.set(this.mouse.x,this.mouse.y)),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(()=>this.animate())}destroy(){cancelAnimationFrame(this.rafId),this.renderer.dispose(),this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material.dispose())})}};function B_(e){e()||(document.querySelectorAll(`.how-card`).forEach(e=>{new z_(e,`how`)}),document.querySelectorAll(`.result-card`).forEach(e=>{new z_(e,`result`)}),document.querySelectorAll(`.member-card`).forEach(e=>{new z_(e,`member`)}))}var V_=class{constructor(){this.badge=document.querySelector(`.valuation-badge`),this.canvas=this.badge?.querySelector(`.valuation-canvas`),this.badge&&this.canvas&&(this.mouse={x:0,y:0},this.target={x:0,y:0},this.isHovering=!1,this.init())}init(){this.scene=new hd;let e=this.badge.getBoundingClientRect();e.width===0||e.height===0?requestAnimationFrame(()=>this.init()):(this.camera=new sm(50,e.width/e.height,.1,100),this.camera.position.z=25,this.renderer=new L_({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:`high-performance`}),this.renderer.setSize(e.width,e.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.buildGoldParticles(),this.badge.addEventListener(`mouseenter`,()=>{this.isHovering=!0}),this.badge.addEventListener(`mousemove`,e=>this.onMouseMove(e)),this.badge.addEventListener(`mouseleave`,()=>this.onMouseLeave()),window.addEventListener(`resize`,()=>this.onResize()),this.animate())}buildGoldParticles(){let e=new uf,t=new Float32Array(2400),n=new Float32Array(800),r=new Float32Array(800),i=new Float32Array(2400),a=new Float32Array(2400),o=new Float32Array(2400),s=this.generateTextPoints(`300`,800);for(let e=0;e<800;e++){let c=s[e%s.length];o[e*3]=c.x,o[e*3+1]=c.y,o[e*3+2]=c.z;let l=15+Math.random()*10,u=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1);t[e*3]=l*Math.sin(d)*Math.cos(u),t[e*3+1]=l*Math.sin(d)*Math.sin(u),t[e*3+2]=l*Math.cos(d),a[e*3]=Math.random()*Math.PI*2,a[e*3+1]=Math.random()*Math.PI*2,a[e*3+2]=Math.random()*Math.PI*2,n[e]=.4+Math.random()*.6,r[e]=.3+Math.random()*.5;let f=Math.random();f<.4?(i[e*3]=1,i[e*3+1]=.84,i[e*3+2]=0):f<.7?(i[e*3]=1,i[e*3+1]=.95,i[e*3+2]=.4):(i[e*3]=1,i[e*3+1]=.65,i[e*3+2]=.15)}e.setAttribute(`position`,new Jd(t,3)),e.setAttribute(`aBasePosition`,new Jd(o,3)),e.setAttribute(`aSize`,new Jd(n,1)),e.setAttribute(`aAlpha`,new Jd(r,1)),e.setAttribute(`aColor`,new Jd(i,3)),e.setAttribute(`aOffset`,new Jd(a,3));let c=new Ap({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        attribute vec3 aBasePosition;
        attribute vec3 aOffset;
        varying float vAlpha;
        varying vec3 vColor;
        uniform float uTime;
        uniform float uHover;
        uniform vec2 uMouse;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec3 pos = position;

          // Morph hacia la forma del texto
          pos = mix(pos, aBasePosition, uHover);

          // Respiración y flotación
          float breathe = sin(uTime * 0.6 + aOffset.x) * 0.15;
          pos = normalize(pos) * (length(pos) + breathe);
          pos.y += sin(uTime * 0.8 + aOffset.y) * 0.3;
          pos.x += cos(uTime * 0.5 + aOffset.z) * 0.2;

          // Mouse parallax 3D
          pos.x += uMouse.x * 4.0 * (1.0 - uHover * 0.5);
          pos.y -= uMouse.y * 4.0 * (1.0 - uHover * 0.5);
          pos.z += (uMouse.x * uMouse.x + uMouse.y * uMouse.y) * 2.0;

          // Rotación global sutil
          float ry = uTime * 0.03 + sin(uTime * 0.1) * 0.1;
          pos = mat3(
            cos(ry), 0, sin(ry),
            0, 1, 0,
            -sin(ry), 0, cos(ry)
          ) * pos;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aSize * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
          // Glow radial
          alpha *= 1.0 + (1.0 - dist) * 0.8;
          // Color con brillo en el centro
          vec3 color = vColor * (1.0 + (1.0 - dist) * 0.5);
          gl_FragColor = vec4(color, alpha);
        }
      `,uniforms:{uTime:{value:0},uHover:{value:0},uMouse:{value:new su(0,0)}}});this.particles=new cp(e,c),this.uniforms=c.uniforms,this.scene.add(this.particles);let l=new yp(18,20,64),u=new Sf({color:0xffd700,transparent:!0,opacity:.05,side:2,blending:2});this.ring=new Pf(l,u),this.ring.rotation.x=-Math.PI/2,this.scene.add(this.ring)}generateTextPoints(e,t){let n=[],r=e.split(``),i=-(r.length*6)/2+3;for(let e=0;e<t;e++){let a=Math.floor(e/t*r.length),o=r[Math.min(a,r.length-1)],s=i+a*6,c,l,u,d=2.5;switch(o){case`3`:let n=e/t*Math.PI*4;c=s+Math.sin(n)*d*.6,l=Math.cos(n)*d*(n<Math.PI*2?1:.5),u=(Math.random()-.5)*2;break;case`0`:let r=e/t*Math.PI*2;c=s+Math.cos(r)*d,l=Math.sin(r)*d,u=(Math.random()-.5)*2;break;default:c=s+(Math.random()-.5)*d*2,l=(Math.random()-.5)*d*2,u=(Math.random()-.5)*2}n.push({x:c,y:l,z:u})}return n}onMouseMove(e){let t=this.badge.getBoundingClientRect();this.target.x=((e.clientX-t.left)/t.width-.5)*2,this.target.y=((e.clientY-t.top)/t.height-.5)*2}onMouseLeave(){this.target.x=0,this.target.y=0,this.isHovering=!1}onResize(){let e=this.badge.getBoundingClientRect();this.camera.aspect=e.width/e.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(e.width,e.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))}animate(){this.mouse.x+=(this.target.x-this.mouse.x)*.1,this.mouse.y+=(this.target.y-this.mouse.y)*.1;let e=+!!this.isHovering;this.uniforms.uHover.value+=(e-this.uniforms.uHover.value)*.08;let t=performance.now()*.001;this.uniforms.uTime.value=t,this.uniforms.uMouse.value.set(this.mouse.x,this.mouse.y),this.ring.rotation.z+=5e-4,this.ring.rotation.y+=2e-4,this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(()=>this.animate())}destroy(){cancelAnimationFrame(this.rafId),this.renderer.dispose(),this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material.dispose())})}},H_=`tsParticles - Error`,U_=/^\[tsParticles Error (TSP-\d+)\]\s*/,W_=0,G_=1,K_=e=>(...t)=>{e(...t)},q_={debug:K_(console.debug),error:(e,...t)=>{if(typeof e==`string`){let n=U_.exec(e);if(n?.[G_]){console.error(`tsParticles - ${n[G_]} - ${e.slice(n[W_].length)}`,...t);return}}console.error(`${H_} - ${e}`,...t)},info:K_(console.info),log:K_(console.log),trace:K_(console.trace),verbose:K_(console.log),warning:K_(console.warn)};function J_(){return q_}var Y_;(function(e){e.bottom=`bottom`,e.bottomLeft=`bottom-left`,e.bottomRight=`bottom-right`,e.left=`left`,e.none=`none`,e.right=`right`,e.top=`top`,e.topLeft=`top-left`,e.topRight=`top-right`,e.outside=`outside`,e.inside=`inside`})(Y_||={});var X_=`source-over`,Z_=`visibilitychange`,Q_=.5,$_=1e3,e1={x:0,y:0,z:0},t1=`random`,n1=Math.PI*2,r1=.25;function i1(e){return`z`in e?e.z:e1.z}var a1=class e{x;y;z;constructor(e=e1.x,t=e1.y,n=e1.z){this.x=e,this.y=t,this.z=n}static get origin(){return e.create(e1.x,e1.y,e1.z)}get angle(){return Math.atan2(this.y,this.x)}set angle(e){this.#e(e,this.length)}get length(){return Math.sqrt(this.getLengthSq())}set length(e){this.#e(this.angle,e)}static clone(t){return e.create(t.x,t.y,i1(t))}static create(t,n,r){return typeof t==`number`?new e(t,n??e1.y,r??e1.z):new e(t.x,t.y,i1(t))}add(t){return e.create(this.x+t.x,this.y+t.y,this.z+i1(t))}addTo(e){this.x+=e.x,this.y+=e.y,this.z+=i1(e)}copy(){return e.clone(this)}div(t){return e.create(this.x/t,this.y/t,this.z/t)}getLengthSq(){return this.x*this.x+this.y*this.y}mult(t){return e.create(this.x*t,this.y*t,this.z*t)}multTo(e){this.x*=e,this.y*=e,this.z*=e}normalize(){let e=this.length;e!==0&&this.multTo(1/e)}rotate(t){return e.create(this.x*Math.cos(t)-this.y*Math.sin(t),this.x*Math.sin(t)+this.y*Math.cos(t),e1.z)}setTo(e){this.x=e.x,this.y=e.y,this.z=i1(e)}sub(t){return e.create(this.x-t.x,this.y-t.y,this.z-i1(t))}subFrom(e){this.x-=e.x,this.y-=e.y,this.z-=i1(e)}#e(e,t){this.x=Math.cos(e)*t,this.y=Math.sin(e)*t}},o1=class e extends a1{constructor(e=e1.x,t=e1.y){super(e,t,e1.z)}static get origin(){return e.create(e1.x,e1.y)}static clone(t){return e.create(t.x,t.y)}static create(t,n){return typeof t==`number`?new e(t,n??e1.y):new e(t.x,t.y)}};function s1(e){return typeof e==`boolean`}function c1(e){return typeof e==`string`}function l1(e){return typeof e==`number`}function u1(e,t){return Object.values(e).some(e=>e===t)}function d1(e,t,n){return u1(e,t)?t:n}function f1(e){return typeof e==`object`&&!!e}function p1(e){return Array.isArray(e)}function Z(e){return e==null}var m1=Math.PI/180,h1=Math.random;function g1(){return v1(h1(),0,1-2**-52)}function _1(e,t){return g1()*(t-e)+e}function v1(e,t,n){return Math.min(Math.max(e,t),n)}function y1(e,t,n,r){return Math.floor((e*n+t*r)/(n+r))}function b1(e){let t=S1(e),n=x1(e);return t===n&&(n=0),_1(n,t)}function Q(e){return l1(e)?e:b1(e)}function x1(e){return l1(e)?e:e.min}function S1(e){return l1(e)?e:e.max}function C1(e,t){if(e===t||t===void 0&&l1(e))return e;let n=x1(e),r=S1(e);return t===void 0?C1(n,r):{min:Math.min(n,t),max:Math.max(r,t)}}function w1(e,t){return Math.sqrt(e*e+t*t)}function T1(e,t){let n=e.x-t.x,r=e.y-t.y;return n*n+r*r}function E1(e,t){return Math.sqrt(T1(e,t))}function D1(e,t,n){return T1(e,t)<=n*n}function O1(e){return e*m1}function k1(e,t,n,r){return o1.create(e.x*(n-r)/(n+r)+t.x*2*r/(n+r),e.y)}function A1(e){return{x:(e.position?.x??g1()*100)*e.size.width/100,y:(e.position?.y??g1()*100)*e.size.height/100}}function j1(e){let t={x:e.position?.x===void 0?void 0:Q(e.position.x),y:e.position?.y===void 0?void 0:Q(e.position.y)};return A1({size:e.size,position:t})}function M1(e){return e?e.endsWith(`%`)?Number.parseFloat(e)/100:Number.parseFloat(e):1}var N1={engineVersionMismatch:`TSP-1001`,particlePositionNotFound:`TSP-1002`,pluginRegisterAfterLoad:`TSP-1003`,offscreenCanvasUnsupported:`TSP-1101`,offscreenCanvasTransferFailed:`TSP-1102`,hdrEnableInvalid:`TSP-1201`,hdrModeInvalid:`TSP-1202`,hdrPeakNitsInvalid:`TSP-1203`},P1={[N1.engineVersionMismatch]:`The tsParticles version is different from the loaded plugins version. Engine version: {0}. Plugin version: {1}`,[N1.particlePositionNotFound]:`a valid position cannot be found for particle`,[N1.pluginRegisterAfterLoad]:`Registration APIs must be called before engine initialization; plugins must be added from a registered loader`,[N1.offscreenCanvasUnsupported]:`OffscreenCanvas is required but not supported by this browser`,[N1.offscreenCanvasTransferFailed]:`OffscreenCanvas transfer failed`,[N1.hdrEnableInvalid]:`Invalid HDR "enable" value: expected a boolean, got "{0}"`,[N1.hdrModeInvalid]:`Invalid HDR "mode" value: expected one of {0}, got "{1}"`,[N1.hdrPeakNitsInvalid]:`Invalid HDR "peakNits" value: expected a positive number, got "{0}"`},F1,I1=()=>(F1??=new Map(Object.entries(P1)),F1),L1=e=>String(e),R1=(e,t)=>e.replace(/\{(\d+)\}/g,(e,n)=>{let r=t[Number(n)];return r===void 0?e:L1(r)});function z1(e,...t){return typeof process<`u`?`[tsParticles Error ${e}] https://particles.js.org/errors/#${e}`:R1(I1().get(e)??`Unknown error code ${e}`,t)}var B1;(function(e){e.bottom=`bottom`,e.left=`left`,e.right=`right`,e.top=`top`})(B1||={});var V1;(function(e){e.precise=`precise`,e.percent=`percent`})(V1||={});function H1(e){return e===`__proto__`||e===`constructor`||e===`prototype`}function U1(){return globalThis.document}function W1(e,t){return e===t||p1(t)&&t.includes(e)}function G1(e,t,n=!0){return e[t!==void 0&&n?t%e.length:Math.floor(g1()*e.length)]}function K1(e,t,n,r,i){return q1(J1(e,r??0),t,n,i)}function q1(e,t,n,r){let i=!0;return r&&r!==B1.bottom||(i=e.top<t.height+n.x),i&&(!r||r===B1.left)&&(i=e.right>n.x),i&&(!r||r===B1.right)&&(i=e.left<t.width+n.y),i&&(!r||r===B1.top)&&(i=e.bottom>n.y),i}function J1(e,t){return{bottom:e.y+t,left:e.x-t,right:e.x+t,top:e.y-t}}function Y1(e,...t){for(let n of t){if(Z(n))continue;if(!f1(n)){e=n;continue}Array.isArray(n)?Array.isArray(e)||(e=[]):(!f1(e)||Array.isArray(e))&&(e=Object.create(null));let t=Object.keys(n);if(t.some(e=>{let t=n[e];return f1(t)||Array.isArray(t)}))for(let r of t){if(H1(r))continue;let t=n,i=e,a=t[r];i[r]=Array.isArray(a)?a.map(e=>Y1(void 0,e)):Y1(i[r],a)}else{let r=n,i=e;for(let e of t){if(H1(e))continue;let t=r[e];t!==void 0&&(i[e]=t)}}}return e}function X1(e){return{position:e.getPosition(),radius:e.getRadius(),mass:e.getMass(),velocity:e.velocity,factor:o1.create(Q(e.options.bounce.horizontal.value),Q(e.options.bounce.vertical.value))}}function Z1(e,t){let{x:n,y:r}=e.velocity.sub(t.velocity),[i,a]=[e.position,t.position],o=a.x-i.x,s=a.y-i.y;if(n*o+r*s<0)return;let c=-Math.atan2(s,o),l=e.mass,u=t.mass,d=e.velocity.rotate(c),f=t.velocity.rotate(c),p=k1(d,f,l,u),m=k1(f,d,l,u),h=p.rotate(-c),g=m.rotate(-c);e.velocity.x=h.x*e.factor.x,e.velocity.y=h.y*e.factor.y,t.velocity.x=g.x*t.factor.x,t.velocity.y=g.y*t.factor.y}function Q1(e,t){return p1(e)?e.map((e,n)=>t(e,n)):t(e,0)}function $1(e,t,n){return p1(e)?G1(e,t,n):e}function e0(e,t,n,r,i){if(r){let r={passive:!0};s1(i)?r.capture=i:i!==void 0&&(r=i),e.addEventListener(t,n,r)}else{let r=i;e.removeEventListener(t,n,r)}}async function t0(e,t){return await Promise.all([...t.values()].map(t=>t(e)))}async function n0(e,t){let n=await Promise.all([...t.entries()].map(([t,n])=>n(e).then(e=>[t,e])));return new Map(n)}var r0=`modulepreload`,i0=function(e){return`/`+e},a0={},o0={},s0=function(e){return e.pathname.endsWith(`.css`)},c0=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},l0=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=i0(t,n);let r=s(t),i=s0(r);return c0(a0,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?o0[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:r0,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete o0[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(o0[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},u0;(function(e){e.circle=`circle`,e.rectangle=`rectangle`})(u0||={});var d0=class{position;type;constructor(e,t,n){this.position={x:e,y:t},this.type=n}_resetPosition(e,t){this.position.x=e,this.position.y=t}},f0=class e extends d0{radius;constructor(e,t,n){super(e,t,u0.circle),this.radius=n}contains(e){return D1(e,this.position,this.radius)}intersects(t){let n=this.position,r=t.position,i=this.radius,a=r.x-n.x,o=r.y-n.y;if(t instanceof e||t.type===u0.circle){let e=i+t.radius;return e>0&&a*a+o*o<e*e}if(t instanceof p0||t.type===u0.rectangle){let{width:e,height:n}=t.size,r=Math.abs(a),s=Math.abs(o),c=r-e,l=s-n;return c*c+l*l<=i*i||r<=i+e&&s<=i+n||r<=e||s<=n}return!1}reset(e,t,n){return this._resetPosition(e,t),this.radius=n,this}},p0=class e extends d0{size;constructor(e,t,n,r){super(e,t,u0.rectangle),this.size={height:r,width:n}}contains(e){let t=this.size.width,n=this.size.height,r=this.position;return e.x>=r.x&&e.x<=r.x+t&&e.y>=r.y&&e.y<=r.y+n}intersects(t){if(t instanceof f0)return t.intersects(this);if(!(t instanceof e))return!1;let n=this.size.width,r=this.size.height,i=this.position,a=t.position,o=t.size,s=o.width,c=o.height;return a.x<i.x+n&&a.x+s>i.x&&a.y<i.y+r&&a.y+c>i.y}reset(e,t,n,r){return this._resetPosition(e,t),this.size.width=n,this.size.height=r,this}},m0;(function(e){e.clockwise=`clockwise`,e.counterClockwise=`counter-clockwise`,e.random=`random`})(m0||={});var h0;(function(e){e.auto=`auto`,e.increase=`increase`,e.decrease=`decrease`,e.random=`random`})(h0||={});var g0;(function(e){e.standard=`standard`,e.natural=`natural`,e.vivid=`vivid`,e.cinematic=`cinematic`,e.dynamic=`dynamic`})(g0||={});var _0;(function(e){e.delete=`delete`,e.wait=`wait`})(_0||={});var v0;(function(e){e.bounce=`bounce`,e.none=`none`,e.out=`out`,e.destroy=`destroy`,e.split=`split`})(v0||={});var y0;(function(e){e.darken=`darken`,e.enlighten=`enlighten`})(y0||={});var b0;(function(e){e.none=`none`,e.max=`max`,e.min=`min`})(b0||={});var x0;(function(e){e.normal=`normal`,e.inside=`inside`,e.outside=`outside`})(x0||={});var S0;(function(e){e.max=`max`,e.min=`min`,e.random=`random`})(S0||={});var C0;(function(e){e.increasing=`increasing`,e.decreasing=`decreasing`})(C0||={});function $(e,t,n){n!==void 0&&(e[t]=n)}function w0(e,t,n){n!==void 0&&(e[t]=C1(n))}function T0(e,t,n){n!==void 0&&e[t].load(n)}function E0(e,t,n,r){if(n!==void 0){let i=e;i[t]??=r(),i[t].load(n)}}function D0(e,t,n,...r){let i=e;i[t]??=new n;let a=i[t];for(let e of r)a.load(e?.[t])}var O0=class{load(e){Z(e)||this.doLoad(e)}};function k0(e,...t){for(let n of t)e.load(n)}var A0=class extends O0{count=0;decay=0;delay=0;enable=!1;speed=1;sync=!1;doLoad(e){w0(this,`count`,e.count),$(this,`enable`,e.enable),w0(this,`speed`,e.speed),w0(this,`decay`,e.decay),w0(this,`delay`,e.delay),$(this,`sync`,e.sync)}},j0=class extends A0{mode=h0.auto;startValue=S0.random;doLoad(e){super.doLoad(e),$(this,`mode`,e.mode),$(this,`startValue`,e.startValue)}},M0=class extends A0{max;min;offset=0;sync=!0;constructor(e,t){super(),this.min=e,this.max=t}doLoad(e){super.doLoad(e),$(this,`max`,e.max),$(this,`min`,e.min),w0(this,`offset`,e.offset)}},N0=class extends O0{h=new M0(0,360);l=new M0(0,100);s=new M0(0,100);doLoad(e){this.h.load(e.h),this.s.load(e.s),this.l.load(e.l)}},P0=class e extends O0{value=``;static create(t,n){let r=new e;return r.load(t),n!==void 0&&(c1(n)||p1(n)?r.load({value:n}):r.load(n)),r}doLoad(e){Z(e.value)||(this.value=e.value)}},F0=class e extends P0{animation=new N0;static create(t,n){let r=new e;return r.load(t),n!==void 0&&(c1(n)||p1(n)?r.load({value:n}):r.load(n)),r}doLoad(e){super.doLoad(e);let t=e.animation;t!==void 0&&(t.enable===void 0?this.animation.load(e.animation):this.animation.h.load(t))}},I0=class extends O0{close=!0;options={};type=[];doLoad(e){let t=e.options;if(t!==void 0)for(let e in t){let n=t[e];n&&(this.options[e]=Y1(this.options[e]??{},n))}$(this,`close`,e.close),$(this,`type`,e.type)}},L0=class extends O0{color;enable=!0;opacity=1;doLoad(e){e.color!==void 0&&(this.color=F0.create(this.color,e.color)),$(this,`enable`,e.enable),w0(this,`opacity`,e.opacity)}},R0=class extends O0{offset=0;value=90;doLoad(e){w0(this,`offset`,e.offset),w0(this,`value`,e.value)}},z0=class extends O0{mode=V1.percent;radius=0;x=50;y=50;doLoad(e){$(this,`x`,e.x),$(this,`y`,e.y),$(this,`mode`,e.mode),$(this,`radius`,e.radius)}},B0=class extends O0{acceleration=9.81;enable=!1;inverse=!1;maxSpeed=50;doLoad(e){w0(this,`acceleration`,e.acceleration),$(this,`enable`,e.enable),$(this,`inverse`,e.inverse),w0(this,`maxSpeed`,e.maxSpeed)}},V0=class extends O0{value=0;doLoad(e){Z(e.value)||(this.value=C1(e.value))}},H0=class extends V0{animation=new A0;doLoad(e){super.doLoad(e),T0(this,`animation`,e.animation)}},U0=class extends H0{animation=new j0},W0=class extends O0{clamp=!0;delay=new V0;enable=!1;generator;options={};doLoad(e){$(this,`clamp`,e.clamp),this.delay.load(e.delay),$(this,`enable`,e.enable),this.generator=e.generator,e.options&&(this.options=Y1(this.options,e.options))}},G0=class extends O0{bottom;default=v0.out;left;right;top;doLoad(e){e.default!==void 0&&(this.default=e.default),this.bottom=e.bottom??e.default,this.left=e.left??e.default,this.right=e.right??e.default,this.top=e.top??e.default}},K0=class extends O0{acceleration=0;enable=!1;position;doLoad(e){w0(this,`acceleration`,e.acceleration),$(this,`enable`,e.enable),e.position&&(this.position=Y1({},e.position))}},q0=class extends O0{angle=new R0;center=new z0;decay=0;direction=Y_.none;distance={};drift=0;enable=!1;gravity=new B0;outModes=new G0;path=new W0;random=!1;size=!1;speed=2;spin=new K0;straight=!1;vibrate=!1;warp=!1;doLoad(e){this.angle.load(l1(e.angle)?{value:e.angle}:e.angle),this.center.load(e.center),w0(this,`decay`,e.decay),$(this,`direction`,e.direction),e.distance!==void 0&&(this.distance=l1(e.distance)?{horizontal:e.distance,vertical:e.distance}:{...e.distance}),w0(this,`drift`,e.drift),$(this,`enable`,e.enable),this.gravity.load(e.gravity);let t=e.outModes;t!==void 0&&(f1(t)?this.outModes.load(t):this.outModes.load({default:t})),this.path.load(e.path),$(this,`random`,e.random),$(this,`size`,e.size),w0(this,`speed`,e.speed),this.spin.load(e.spin),$(this,`straight`,e.straight),$(this,`vibrate`,e.vibrate),$(this,`warp`,e.warp)}},J0=class extends O0{color;opacity;width=0;doLoad(e){e.color!==void 0&&(this.color=F0.create(this.color,e.color)),w0(this,`width`,e.width),w0(this,`opacity`,e.opacity)}},Y0=class extends O0{color;fill;stroke;doLoad(e){e.color!==void 0&&(this.color=F0.create(this.color,e.color)),E0(this,`fill`,e.fill,()=>new L0),E0(this,`stroke`,e.stroke,()=>new J0)}},X0=class extends V0{value=1},Z0=class extends O0{horizontal=new X0;vertical=new X0;doLoad(e){this.horizontal.load(e.horizontal),this.vertical.load(e.vertical)}},Q0=class extends O0{enable=!1;height=1080;width=1920;doLoad(e){$(this,`enable`,e.enable),$(this,`width`,e.width),$(this,`height`,e.height)}},$0=class extends O0{mode=_0.delete;value=0;doLoad(e){$(this,`mode`,e.mode),$(this,`value`,e.value)}},ev=class extends O0{density=new Q0;limit=new $0;value=0;doLoad(e){this.density.load(e.density),this.limit.load(e.limit),$(this,`value`,e.value)}},tv=class extends O0{close=!0;options={};type=`circle`;doLoad(e){let t=e.options;if(t!==void 0)for(let e in t){let n=t[e];n&&(this.options[e]=Y1(this.options[e]??{},n))}$(this,`close`,e.close),$(this,`type`,e.type)}},nv=class extends V0{opacityRate=1;sizeRate=1;velocityRate=1;doLoad(e){super.doLoad(e),$(this,`opacityRate`,e.opacityRate),$(this,`sizeRate`,e.sizeRate),$(this,`velocityRate`,e.velocityRate)}},rv=class extends O0{bounce=new Z0;effect=new I0;groups={};move=new q0;number=new ev;paint;palette;reduceDuplicates=!1;shape=new tv;zIndex=new nv;#e;#t;constructor(e,t){super(),this.#t=e,this.#e=t,this.paint=new Y0,this.paint.color=new F0,this.paint.color.value=`#fff`,this.paint.fill=new L0,this.paint.fill.enable=!0}doLoad(e){if(e.palette&&(this.palette=e.palette,this.#n(this.palette)),e.groups!==void 0)for(let t of Object.keys(e.groups)){if(!(t in e.groups))continue;let n=e.groups[t];n!==void 0&&(this.groups[t]=Y1(this.groups[t]??{},n))}e.reduceDuplicates!==void 0&&(this.reduceDuplicates=e.reduceDuplicates),this.bounce.load(e.bounce),this.effect.load(e.effect),this.move.load(e.move),this.number.load(e.number);let t=e.paint;if(t&&(p1(t)?this.paint=Q1(t,e=>{let t=new Y0;return t.load(e),t}):(p1(this.paint)&&(this.paint=new Y0),this.paint.load(t))),this.shape.load(e.shape),this.zIndex.load(e.zIndex),this.#e){for(let t of this.#t.plugins)t.loadParticlesOptions&&t.loadParticlesOptions(this.#e,this,e);let t=this.#e.particleUpdaters;for(let n of t)n.loadOptions&&n.loadOptions(this,e)}}#n(e){let t=this.#t.getPalette(e);if(!t)return;let n=t.colors,r={},i=(p1(n)?n:[n]).flatMap(e=>{let t=e.fill,n=e.stroke,r=t?{color:{value:t.value},enable:t.enable,opacity:t.opacity}:void 0;return n?[{fill:r,stroke:{color:{value:n.value},opacity:n.opacity,width:n.width||0}}]:[{fill:r}]}),a=i.length>1?i:i[0]??r;this.load({paint:a,blend:{enable:!0,mode:t.blendMode}})}};function iv(e,t,...n){let r=new rv(e,t);return k0(r,...n),r}var av=new Map,ov=2e3,sv=2,cv=2,lv=4,uv=4,dv=203,fv=2.51,pv=.03,mv=2.43,hv=.59,gv=.14,_v=1.15,vv=1.05,yv=1.05,bv=.95,xv=1.1,Sv=.2126,Cv=.7152,wv=.0722,Tv=2,Ev=3,Dv=.04045,Ov=12.92,kv=.055,Av=1.055,jv=2.4,Mv=.0031308,Nv=12.92;function Pv(e,t){let n=av.get(e);return n||(n=t(),av.size>ov&&av.clear(),av.set(e,n)),n}function Fv(e){return v1(e*(fv*e+pv)/(e*(mv*e+hv)+gv),0,1)}function Iv(e){return e<=Dv?e/Ov:((e+kv)/Av)**+jv}function Lv(e){return e<=Mv?e*Nv:Av*e**(1/jv)-kv}function Rv(e,t,n,r,i){switch(r){case g0.vivid:{let r=(e+t+n)/Ev;return{b:v1(v1(r+(n-r)*_v,0,i)*vv,0,i),g:v1(v1(r+(t-r)*_v,0,i)*vv,0,i),r:v1(v1(r+(e-r)*_v,0,i)*vv,0,i)}}case g0.cinematic:{let r=e*yv,a=n*bv,o=(r+t+a)/Ev;return{b:v1(o+(a-o)*xv,0,i),g:v1(o+(t-o)*xv,0,i),r:v1(o+(r-o)*xv,0,i)}}case g0.dynamic:{let r=Sv*e+Cv*t+wv*n,a=Math.min(1,r*Tv),o=1-a,s=(e+t+n)/Ev,c=v1(s+(e-s)*_v,0,i)*vv,l=v1(s+(t-s)*_v,0,i)*vv,u=v1(s+(n-s)*_v,0,i)*vv;return{b:v1(n*o+u*a,0,i),g:v1(t*o+l*a,0,i),r:v1(e*o+c*a,0,i)}}case g0.standard:case g0.natural:default:return{b:n,g:t,r:e}}}function zv(e,t){if(t){for(let n of e.colorManagers.values())if(n.accepts(t))return n.parseString(t)}}function Bv(e,t,n,r=!0){if(!t)return;let i=c1(t)?{value:t}:t;if(c1(i.value))return Vv(e,i.value,n,r);if(p1(i.value)){let t=G1(i.value,n,r);return t?Bv(e,{value:t}):void 0}for(let t of e.colorManagers.values()){let e=t.handleRangeColor(i);if(e)return e}}function Vv(e,t,n,r=!0){if(!t)return;let i=c1(t)?{value:t}:t;if(c1(i.value))return i.value===`random`?Yv():Wv(e,i.value);if(p1(i.value)){let t=G1(i.value,n,r);return t?Vv(e,{value:t}):void 0}for(let t of e.colorManagers.values()){let e=t.handleColor(i);if(e)return e}}function Hv(e,t,n,r=!0){let i=Bv(e,t,n,r);return i?Uv(i):void 0}function Uv(e){let t=e.r/255,n=e.g/255,r=e.b/255,i=Math.max(t,n,r),a=Math.min(t,n,r),o={h:0,l:(i+a)*Q_,s:0};return i!==a&&(o.s=o.l<.5?(i-a)/(i+a):(i-a)/(2-i-a),o.h=t===i?(n-r)/(i-a):n===i?2+(r-t)/(i-a):4+(t-n)/(i-a)),o.l*=100,o.s*=100,o.h*=60,o.h<0&&(o.h+=360),o.h>=360&&(o.h-=360),o}function Wv(e,t){return zv(e,t)}function Gv(e,t,n){return n<0&&n++,n>1&&n--,n*6<1?e+(t-e)*6*n:n*2<1?t:n*3<2?e+(t-e)*(.6666666666666666-n)*6:e}function Kv(e){let t=(e.h%360+360)%360,n=Math.max(0,Math.min(100,e.s)),r=Math.max(0,Math.min(100,e.l)),i=t/360,a=n/100,o=r/100;if(n===0){let e=Math.round(o*255);return{r:e,g:e,b:e}}let s=o<.5?o*(1+a):o+a-o*a,c=2*o-s,l=1/3,u=Math.min(255,255*Gv(c,s,i+l)),d=Math.min(255,255*Gv(c,s,i)),f=Math.min(255,255*Gv(c,s,i-l));return{r:Math.round(u),g:Math.round(d),b:Math.round(f)}}function qv(e){let t=(e.h%360+360)%360,n=Math.max(0,Math.min(100,e.s)),r=Math.max(0,Math.min(100,e.l)),i=t/360,a=n/100,o=r/100;if(n===0){let e=o*255;return{r:e,g:e,b:e}}let s=o<.5?o*(1+a):o+a-o*a,c=2*o-s,l=1/3;return{r:Math.min(255,255*Gv(c,s,i+l)),g:Math.min(255,255*Gv(c,s,i)),b:Math.min(255,255*Gv(c,s,i-l))}}function Jv(e){let t=Kv(e);return{a:e.a,b:t.b,g:t.g,r:t.r}}function Yv(e,t){let n=e??0;if(t)return{r:_1(n,255),g:_1(n,255),b:_1(n,255)};let r=()=>Math.floor(_1(n,256));return{b:r(),g:r(),r:r()}}function Xv(e,t,n,r,i){let a=t?lv:sv,o=n??1;return Pv(t?`rgb-${e.r.toFixed(a)}-${e.g.toFixed(a)}-${e.b.toFixed(a)}-hdr-${o.toString()}-${(r??400).toString()}-${i??g0.standard}`:`rgb-${e.r.toFixed(a)}-${e.g.toFixed(a)}-${e.b.toFixed(a)}-sdr-${o.toString()}`,()=>t?Zv(e,n,r,i):ey(e,n))}function Zv(e,t,n=400,r=g0.standard){let i=Qv(e,n/dv,.18,r);return`color(display-p3 ${i.r.toString()} ${i.g.toString()} ${i.b.toString()} / ${(t??1).toString()})`}function Qv(e,t,n,r){let i=e.r/255,a=e.g/255,o=e.b/255;if(r!==g0.natural&&r!==g0.vivid&&r!==g0.cinematic&&r!==g0.dynamic)return{b:o,g:a,r:i};let s=Math.max(1,t),c=Sv*i+Cv*a+wv*o,l=$v(c,t,n),u=c>0?l/c:1;return Rv(v1(i*u,0,s),v1(a*u,0,s),v1(o*u,0,s),r,s)}function $v(e,t,n){return Fv(e<=n?e:e+(e-n)*(t-1))}function ey(e,t){return`rgba(${e.r.toString()}, ${e.g.toString()}, ${e.b.toString()}, ${(t??1).toString()})`}function ty(e,t,n,r,i){let a=t?uv:cv,o=n??1;return Pv(t?`hsl-${e.h.toFixed(a)}-${e.s.toFixed(a)}-${e.l.toFixed(a)}-hdr-${o.toString()}-${(r??400).toString()}-${i??g0.standard}`:`hsl-${e.h.toFixed(a)}-${e.s.toFixed(a)}-${e.l.toFixed(a)}-sdr-${o.toString()}`,()=>t?Xv(qv(e),!0,n,r,i):`hsla(${e.h.toString()}, ${e.s.toString()}%, ${e.l.toString()}%, ${o.toString()})`)}function ny(e,t,n,r,i){let a=e,o=t;if(`r`in a||(a=i?qv(e):Kv(e)),`r`in o||(o=i?qv(t):Kv(t)),i){let e={b:Iv(a.b/255),g:Iv(a.g/255),r:Iv(a.r/255)},t={b:Iv(o.b/255),g:Iv(o.g/255),r:Iv(o.r/255)},i=n+r;return{b:Lv((e.b*n+t.b*r)/i)*255,g:Lv((e.g*n+t.g*r)/i)*255,r:Lv((e.r*n+t.r*r)/i)*255}}return{b:y1(a.b,o.b,n,r),g:y1(a.g,o.g,n,r),r:y1(a.r,o.r,n,r)}}function ry(e,t,n,r){if(n===`random`)return Yv();if(n===`mid`){let n=e.getFillColor()??e.getStrokeColor(),i=t?.getFillColor()??t?.getStrokeColor();if(n&&i&&t)return ny(n,i,e.getRadius(),t.getRadius(),r);{let e=n??i;if(e)return Kv(e)}}else return n}function iy(e,t,n,r){let i=c1(t)?t:t.value;return i===`random`?r?Bv(e,{value:i}):n?t1:`mid`:i===`mid`?`mid`:Bv(e,{value:i})}function ay(e,t,n){let r={h:{enable:!1,value:e.h,min:0,max:360},s:{enable:!1,value:e.s,min:0,max:100},l:{enable:!1,value:e.l,min:0,max:100}};return t&&(oy(r.h,t.h,n),oy(r.s,t.s,n),oy(r.l,t.l,n)),r}function oy(e,t,n){e.enable=t.enable,e.min=t.min,e.max=t.max,e.enable?(e.velocity=Q(t.speed)/100*n,e.decay=1-Q(t.decay),e.status=C0.increasing,e.loops=0,e.maxLoops=Q(t.count),e.time=0,e.delayTime=Q(t.delay)*$_,t.sync||(e.velocity*=g1(),e.value*=g1()),e.initialValue=e.value,e.offset=C1(t.offset)):e.velocity=0}function sy(e,t,n,r){if(!e.enable||(e.maxLoops??0)>0&&(e.loops??0)>(e.maxLoops??0)||(e.time??=0,(e.delayTime??0)>0&&e.time<(e.delayTime??0)&&(e.time+=n.value),(e.delayTime??0)>0&&e.time<(e.delayTime??0)))return;let i=e.offset?b1(e.offset):0,a=(e.velocity??0)*n.factor+i*3.6,o=e.decay??1,s=e.max,c=e.min;!t||e.status===C0.increasing?(e.value+=a,e.value>s&&(e.loops??=0,e.loops++,t?e.status=C0.decreasing:e.value-=s)):(e.value-=a,e.value<c&&(e.loops??=0,e.loops++,e.status=C0.increasing)),e.velocity&&o!==1&&(e.velocity*=o),e.value=v1(e.value,c,s)}function cy(e,t,n){if(!e)return;let{h:r,s:i,l:a}=e;sy(r,!1,t,n),sy(i,!0,t,n),sy(a,!0,t,n)}var ly={interactivityPluginNotLoaded:`TSP-3201`,interactivityClickHandlerNotSet:`TSP-3202`},uy=class{enable=!1;mode=[];load(e){Z(e)||($(this,`enable`,e.enable),$(this,`mode`,e.mode))}},dy;(function(e){e.circle=`circle`,e.rectangle=`rectangle`})(dy||={});var fy=class{enable=!1;mode=[];selectors=[];type=dy.circle;load(e){Z(e)||($(this,`selectors`,e.selectors),$(this,`enable`,e.enable),$(this,`mode`,e.mode),$(this,`type`,e.type))}},py=class{enable=!1;mode=[];load(e){Z(e)||($(this,`enable`,e.enable),$(this,`mode`,e.mode))}},my=class{onClick=new uy;onDiv=new fy;onHover=new py;load(e){if(Z(e))return;this.onClick.load(e.onClick);let t=e.onDiv;t!==void 0&&(this.onDiv=Q1(t,e=>{let t=new fy;return t.load(e),t})),this.onHover.load(e.onHover)}},hy;(function(e){e.canvas=`canvas`,e.parent=`parent`,e.window=`window`})(hy||={});var gy=class{#e;constructor(e){this.#e=e}load(e){if(Z(e)||!this.#e)return;let t=this.#e.interactionManager?.interactors??[];for(let n of t)n.loadModeOptions&&n.loadModeOptions(this,e)}},_y=class{detectsOn=hy.window;events=new my;modes;constructor(e){this.modes=new gy(e)}load(e){if(Z(e))return;let t=e.detectsOn;t!==void 0&&(this.detectsOn=t),this.events.load(e.events),this.modes.load(e.modes)}},vy=class{id=`interactivity`;#e;constructor(e){this.#e=e}async getPlugin(e){let{InteractivityPluginInstance:t}=await l0(async()=>{let{InteractivityPluginInstance:e}=await import(`./InteractivityPluginInstance-BzrGnNYx.js`);return{InteractivityPluginInstance:e}},[]);return new t(this.#e,e)}loadOptions(e,t,n){if(!this.needsPlugin())return;let r=t.interactivity;r?.load||(t.interactivity=r=new _y(e)),r.load(n?.interactivity);let i=e.interactionManager?.interactors;if(i)for(let e of i)e.loadOptions&&e.loadOptions(t,n)}loadParticlesOptions(e,t,n){n?.interactivity&&(t.interactivity=Y1({},n.interactivity));let r=e.interactionManager?.interactors;if(r)for(let e of r)e.loadParticlesOptions?.(t,n)}needsPlugin(){return!0}},yy;(function(e){e.external=`external`,e.particles=`particles`})(yy||={});var by=class{type=yy.external;container;constructor(e){this.container=e}},xy=class{type=yy.particles;container;constructor(e){this.container=e}},Sy=`click`,Cy=`pointerdown`,wy=`pointerup`,Ty=`pointerleave`,Ey=`pointermove`,Dy=`touchstart`,Oy=`touchend`,ky=`touchmove`,Ay=`touchcancel`;function jy(e,t){return p1(e)?e.find((e,n)=>t(e,n)):t(e,0)?e:void 0}function My(e,t){let n=Q1(t,t=>e.matches(t));return p1(n)?n.some(e=>e):n}function Ny(e,t){return!!jy(t,t=>t.enable&&W1(e,t.mode))}function Py(e,t,n){Q1(t,t=>{let r=t.mode;t.enable&&W1(e,r)&&Fy(t,n)})}function Fy(e,t){Q1(e.selectors,n=>{t(n,e)})}function Iy(e,t){if(t&&e)return jy(e,e=>My(t,e.selectors))}async function Ly(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{let t=e,n=t.pluginManager;n.addPlugin(new vy(n)),n.initializers.interactors??=new Map,n.addInteractor=(e,t)=>{n.initialized||(n.initializers.interactors??=new Map,n.initializers.interactors.set(e,t))},n.setOnClickHandler=e=>{let{items:n}=t;if(!n.length)throw Error(z1(ly.interactivityClickHandlerNotSet));n.forEach(t=>{t.addClickHandler?.(e)})}})}function Ry(e){if(!e.pluginManager.addInteractor)throw Error(z1(ly.interactivityPluginNotLoaded))}var zy=class{count;delay;duration;wait=!1;load(e){Z(e)||($(this,`count`,e.count),w0(this,`delay`,e.delay),w0(this,`duration`,e.duration),$(this,`wait`,e.wait))}},By=class{mass=0;radius=0;load(e){Z(e)||($(this,`mass`,e.mass),$(this,`radius`,e.radius))}},Vy=class extends V0{density=5;limit=new By;value=50;load(e){Z(e)||(super.load(e),$(this,`density`,e.density),l1(e.limit)?this.limit.radius=e.limit:this.limit.load(e.limit))}},Hy=4,Uy=0,Wy=1e3,Gy=class{enable=!1;quantity=Hy;load(e){if(Z(e))return;$(this,`enable`,e.enable);let t=e.quantity;l1(t)&&Number.isFinite(t)&&(this.quantity=Math.min(Math.max(Math.trunc(t),Uy),Wy))}},Ky=class{color;destroy;draggable;life;name;opacity;orbits;position;size;split;constructor(){this.color=new P0,this.color.value=`#000000`,this.draggable=!1,this.opacity=1,this.destroy=!0,this.orbits=!1,this.life=new zy,this.size=new Vy,this.split=new Gy}load(e){Z(e)||(e.color!==void 0&&(this.color=P0.create(this.color,e.color)),$(this,`draggable`,e.draggable),e.life!==void 0&&this.life.load(e.life),this.name=e.name,$(this,`opacity`,e.opacity),e.position!==void 0&&(this.position={},e.position.x!==void 0&&(this.position.x=C1(e.position.x)),e.position.y!==void 0&&(this.position.y=C1(e.position.y))),e.size!==void 0&&this.size.load(e.size),e.split!==void 0&&this.split.load(e.split),$(this,`destroy`,e.destroy),$(this,`orbits`,e.orbits))}},qy=`absorbers`,Jy=`absorber-split`,Yy=class extends by{handleClickMode;maxDistance;#e=!1;#t;#n;constructor(e,t){super(e),this.maxDistance=0,this.#n=t,this.#n.initContainer(e),this.handleClickMode=(e,n)=>{let r=this.container,i=r.actualOptions.interactivity.modes.absorbers,{clickPosition:a}=n.mouse;if(e===Jy){if(!a)return;let e,n=1/0;for(let i of t.getArray(r)){let t=T1(i.position,a);i.size>0&&t<i.size*i.size&&t<n&&(e=i,n=t)}e?.options.split.enable&&this.#n.splitAbsorber(r,e);return}if(e!==qy||!i||a&&t.getArray(r).some(e=>e.size>0&&T1(e.position,a)<e.size*e.size))return;let o=G1(i)??new Ky;this.#n.addAbsorber(r,o,a)}}clear(){}init(){}interact(e,t){let n=this.#n.getArray(this.container),r=e.mouse;for(let e of n)e.options.draggable&&(r.clicking&&r.downPosition?this.#e||e.size>=0&&T1(e.position,r.downPosition)<=e.size*e.size&&(this.#e=!0,this.#t=e):(this.#e=!1,this.#t=void 0),this.#e&&this.#t===e&&r.position&&(e.position.x=r.position.x,e.position.y=r.position.y))}isEnabled(e,t){let n=this.container,r=n.actualOptions,i=e.mouse,a=(t?.interactivity??r.interactivity).events;return!i.clicking&&this.#e&&(this.#e=!1,this.#t=void 0),!t&&i.clicking&&this.#n.getArray(n).some(e=>e.options.draggable)?!0:!i.clickPosition||!a.onClick.enable?!1:W1(qy,a.onClick.mode)||W1(Jy,a.onClick.mode)}loadModeOptions(e,...t){e.absorbers??=[];for(let n of t)if(n){if(p1(n.absorbers))for(let t of n.absorbers){let n=new Ky;n.load(t),e.absorbers.push(n)}else{let t=new Ky;t.load(n.absorbers),e.absorbers.push(t)}}}reset(){}},Xy=new WeakMap;function Zy(e){let t=e.pluginManager,n=Xy.get(t);return n||(n=l0(async()=>{let{AbsorbersInstancesManager:e}=await import(`./AbsorbersInstancesManager-DDNfWK-s.js`);return{AbsorbersInstancesManager:e}},[]).then(({AbsorbersInstancesManager:e})=>new e(t)).catch(e=>{throw Xy.delete(t),e}),Xy.set(t,n)),n}async function Qy(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=e.pluginManager,n=await Zy(e);Ry(e),t.addInteractor?.(`externalAbsorbers`,e=>Promise.resolve(new Yy(e,n)))})}var $y=class{id=`absorbers`;#e;constructor(e){this.#e=e}async getPlugin(e){let{AbsorbersPluginInstance:t}=await l0(async()=>{let{AbsorbersPluginInstance:e}=await import(`./AbsorbersPluginInstance-B-UPptJv.js`);return{AbsorbersPluginInstance:e}},[]);return new t(e,this.#e)}loadOptions(e,t,n){(this.needsPlugin(t)||this.needsPlugin(n))&&n?.absorbers&&(t.absorbers=Q1(n.absorbers,e=>{let t=new Ky;return t.load(e),t}))}needsPlugin(e){if(!e)return!1;let t=e.absorbers;return p1(t)?!!t.length:!!t}};async function e2(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=e.pluginManager,n=await Zy(e);t.addPlugin(new $y(n))})}async function t2(e){await e2(e),await Qy(e)}var n2=class{bottom;left;right;top;load(e){Z(e)||(w0(this,`bottom`,e.bottom),w0(this,`left`,e.left),w0(this,`right`,e.right),w0(this,`top`,e.top))}},r2;(function(e){e.explode=`explode`,e.none=`none`,e.split=`split`})(r2||={});var i2=class{maxSizeFactor=3;speed=2;load(e){Z(e)||($(this,`maxSizeFactor`,e.maxSizeFactor),$(this,`speed`,e.speed))}},a2=class extends V0{value=3},o2=class extends V0{value={min:4,max:9}},s2=class{count=1;factor=new a2;fillColor;fillColorOffset;particles;rate=new o2;sizeOffset=!0;strokeColor;strokeColorOffset;load(e){Z(e)||(e.fillColor!==void 0&&(this.fillColor=P0.create(this.fillColor,e.fillColor)),e.strokeColor!==void 0&&(this.strokeColor=P0.create(this.strokeColor,e.strokeColor)),$(this,`count`,e.count),this.factor.load(e.factor),this.rate.load(e.rate),this.particles=Q1(e.particles,e=>Y1({},e)),$(this,`sizeOffset`,e.sizeOffset),e.fillColorOffset&&(this.fillColorOffset=this.fillColorOffset??{},e.fillColorOffset.h!==void 0&&(this.fillColorOffset.h=e.fillColorOffset.h),e.fillColorOffset.s!==void 0&&(this.fillColorOffset.s=e.fillColorOffset.s),e.fillColorOffset.l!==void 0&&(this.fillColorOffset.l=e.fillColorOffset.l)),e.strokeColorOffset&&(this.strokeColorOffset=this.strokeColorOffset??{},e.strokeColorOffset.h!==void 0&&(this.strokeColorOffset.h=e.strokeColorOffset.h),e.strokeColorOffset.s!==void 0&&(this.strokeColorOffset.s=e.strokeColorOffset.s),e.strokeColorOffset.l!==void 0&&(this.strokeColorOffset.l=e.strokeColorOffset.l)))}},c2=class{bounds=new n2;explode=new i2;mode=r2.none;split=new s2;load(e){Z(e)||(e.mode&&(this.mode=e.mode),e.bounds&&this.bounds.load(e.bounds),this.explode.load(e.explode),this.split.load(e.split))}},l2=0,u2=.5,d2=0,f2=1,p2=500,m2=0,h2=0,g2=360,_2=0,v2=100,y2=0,b2=100;function x2(e){return F0.create(void 0,{value:{hsl:e}})}function S2(e,t){let n=Q(t.h??l2),r=Q(t.s??l2),i=Q(t.l??l2),a=(e.h+n)%g2,o=Math.max(_2,Math.min(v2,e.s+r)),s=Math.max(y2,Math.min(b2,e.l+i));return F0.create(void 0,{value:{hsl:{h:a<h2?a+g2:a,s:o,l:s}}})}function C2(e,t,n,r){return e&&r?S2(r,e):t?F0.create(void 0,t):n?F0.create(void 0,n):r?x2(r):void 0}function w2(e,t,n,r){let i=n.options.destroy;if(!i)return;let a=i.split,o=iv(e,t,n.options),s=$1(a.fillColor),c=$1(a.strokeColor),l=n.getFillColor(),u=n.getStrokeColor();o.move.load({center:{x:n.position.x,y:n.position.y,mode:V1.precise}});let d=1/Q(a.factor.value),f=o.size;f&&(l1(f.value)?f.value*=d:(f.value.min*=d,f.value.max*=d)),o.load(r);let p=$1(o.paint),m=p?.fill,h=p?.stroke,g=C2(a.fillColorOffset,s,m?.color,l),_=C2(a.strokeColorOffset,c,h?.color,u);g&&m&&(m.color=g),_&&h&&(h.color=_);let v=a.sizeOffset?C1(-n.size.value,n.size.value):l2,y={x:n.position.x+b1(v),y:n.position.y+b1(v)};return t.particles.addParticle(y,o,n.group,e=>e.size.value<u2?!1:(e.velocity.length=b1(C1(n.velocity.length,e.velocity.length)),e.splitCount=(n.splitCount??d2)+f2,e.unbreakable=!0,e.unbreakableUntil=performance.now()+p2,!0))}function T2(e,t,n){let r=n.options.destroy;if(!r)return;let i=r.split;if(i.count>=m2){if(n.splitCount===void 0||n.splitCount>i.count)return;n.splitCount++}let a=Q(i.rate.value),o=$1(i.particles);for(let r=0;r<a;r++)w2(e,t,n,o)}var E2=1,D2=60,O2=.01,k2=1,A2=class{#e;#t;constructor(e,t){this.#e=t,this.#t=e}init(e){let t=this.#e,n=e.options.destroy;if(!n)return;e.exploding=void 0,e.splitCount=0;let r=n.bounds;e.destroyBounds??={};let{bottom:i,left:a,right:o,top:s}=r,{destroyBounds:c}=e,l=t.canvas.size;i&&(c.bottom=Q(i)*l.height/100),a&&(c.left=Q(a)*l.width/100),o&&(c.right=Q(o)*l.width/100),s&&(c.top=Q(s)*l.height/100)}isEnabled(e){let t=e;return!t.destroyed||!!t.exploding}loadOptions(e,...t){D0(e,`destroy`,c2,...t)}particleDestroyed(e,t){if(t)return;let n=e.options.destroy;switch(n?.mode){case r2.split:T2(this.#t,this.#e,e);break;case r2.explode:{if(e.exploding){e.destroyed=!1;break}let{explode:t}=n,r=e.size.value,i=r*t.maxSizeFactor,a=e.getOpacity();e.exploding={initialFillOpacity:a.fillOpacity,initialSize:r,initialStrokeOpacity:a.strokeOpacity,maxSize:i,progress:0,speed:Math.max(t.speed,O2)},e.fillOpacity=a.fillOpacity,e.strokeOpacity=a.strokeOpacity,e.destroyed=!1;break}}}update(e,t){if(e.exploding){let n=e.exploding,r=t.factor||E2;n.progress=Math.min(k2,n.progress+n.speed*r/D2);let i=n.progress;e.size.value=n.initialSize+(n.maxSize-n.initialSize)*i,e.fillOpacity=n.initialFillOpacity*(k2-i),e.strokeOpacity=n.initialStrokeOpacity*(k2-i),i>=k2&&(e.exploding=void 0,e.destroy(!0));return}e.unbreakableUntil!==void 0&&performance.now()>=e.unbreakableUntil&&(e.unbreakable=!1,e.unbreakableUntil=void 0);let n=e.getPosition(),r=e.destroyBounds;r&&(r.bottom!==void 0&&n.y>=r.bottom||r.left!==void 0&&n.x<=r.left||r.right!==void 0&&n.x>=r.right||r.top!==void 0&&n.y<=r.top)&&e.destroy()}};async function j2(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`destroy`,t=>Promise.resolve(new A2(e.pluginManager,t)))})}var M2=class{count;delay;duration;wait=!1;load(e){Z(e)||($(this,`count`,e.count),w0(this,`delay`,e.delay),w0(this,`duration`,e.duration),$(this,`wait`,e.wait))}},N2=class{delay=.1;quantity=1;load(e){Z(e)||(w0(this,`quantity`,e.quantity),w0(this,`delay`,e.delay))}},P2=class{color=!1;opacity=!1;load(e){Z(e)||($(this,`color`,e.color),$(this,`opacity`,e.opacity))}},F2=class{options={};replace=new P2;type=`square`;load(e){Z(e)||(e.options!==void 0&&(this.options=Y1({},e.options??{})),this.replace.load(e.replace),$(this,`type`,e.type))}},I2=class{height=0;mode=V1.percent;width=0;load(e){Z(e)||($(this,`mode`,e.mode),$(this,`height`,e.height),$(this,`width`,e.width))}},L2=class{fill;stroke;load(e){Z(e)||(e.fill&&(this.fill??=new L0,this.fill.load(e.fill)),e.stroke&&(this.stroke??=new J0,this.stroke.load(e.stroke)))}},R2=class{autoPlay=!0;direction;domId;draggable=!1;draw=!1;fill=!0;life=new M2;name;particles;position;rate=new N2;shape=new F2;size;spawn=new L2;spawnFillColor;spawnStrokeColor;startCount=0;load(e){Z(e)||($(this,`autoPlay`,e.autoPlay),e.size!==void 0&&(this.size??=new I2,this.size.load(e.size)),$(this,`direction`,e.direction),$(this,`domId`,e.domId),$(this,`draggable`,e.draggable),$(this,`draw`,e.draw),$(this,`fill`,e.fill),this.life.load(e.life),$(this,`name`,e.name),this.particles=Q1(e.particles,e=>Y1({},e)),this.rate.load(e.rate),this.shape.load(e.shape),this.spawn.load(e.spawn),e.position!==void 0&&(this.position={},e.position.x!==void 0&&(this.position.x=C1(e.position.x)),e.position.y!==void 0&&(this.position.y=C1(e.position.y))),e.spawnFillColor!==void 0&&(this.spawnFillColor??=new F0,this.spawnFillColor.load(e.spawnFillColor)),e.spawnStrokeColor!==void 0&&(this.spawnStrokeColor??=new F0,this.spawnStrokeColor.load(e.spawnStrokeColor)),$(this,`startCount`,e.startCount))}},z2;(function(e){e.emitter=`emitter`})(z2||={});var B2=t({EmittersPluginInstance:()=>V2}),V2=class{#e;#t;constructor(e,t){this.#t=e,this.#e=t,this.#t.initContainer(t)}draw(e,t){for(let t of this.#t.getArray(this.#e))t.draw(e)}async init(){let e=this.#e.actualOptions.emitters;if(p1(e))for(let t of e)await this.#t.addEmitter(this.#e,t);else await this.#t.addEmitter(this.#e,e)}pause(){for(let e of this.#t.getArray(this.#e))e.pause()}play(){for(let e of this.#t.getArray(this.#e))e.play()}resize(){for(let e of this.#t.getArray(this.#e))e.resize()}stop(){this.#t.clear(this.#e)}update(e){this.#t.getArray(this.#e).forEach(t=>{t.update(e)})}},H2={count:1,enable:!0},U2=z2.emitter,W2=class extends by{handleClickMode;maxDistance;#e=!1;#t;#n;constructor(e,t){super(t),this.#n=e,this.maxDistance=0,this.handleClickMode=(e,t)=>{let n=this.container.actualOptions.interactivity.modes.emitters;if(!n||e!==U2)return;let r;if(p1(n.value)){let e=n.value.length;if(e>0&&n.random.enable){r=[];let t=new Set;for(let i=0;i<n.random.count;i++){let a=Math.floor(g1()*n.value.length);if(t.has(a)&&t.size<e){i--;continue}t.add(a);let o=G1(n.value,a);o&&r.push(o)}}else r=n.value}else r=n.value;let i=r,a=t.mouse.clickPosition;Q1(i,async e=>{await this.#n.addEmitter(this.container,e,a)})}}clear(){}init(){}interact(e,t){let n=this.container,r=this.#n.getArray(n),i=!n.plugins.some(e=>e instanceof V2);e.mouse.clicking||(this.#e=!1,this.#t=void 0);for(let n of r){if(n.options.draggable&&!n.options.domId){let t=e.mouse;t.clicking&&t.downPosition&&(this.#e||Math.abs(t.downPosition.x-n.position.x)<=n.size.width*.5&&Math.abs(t.downPosition.y-n.position.y)<=n.size.height*.5&&(this.#e=!0,this.#t=n)),this.#e&&this.#t===n&&t.position&&n.setPosition(t.position)}i&&n.update(t)}}isEnabled(e,t){let n=this.container,r=n.actualOptions,i=e.mouse,a=(t?.interactivity??r.interactivity).events;return!i.clicking&&this.#e&&(this.#e=!1,this.#t=void 0),this.#e||i.clicking&&this.#n.getArray(n).some(e=>e.options.draggable&&!e.options.domId)?!0:!i.clickPosition||!a.onClick.enable?!1:W1(U2,a.onClick.mode)}loadModeOptions(e,...t){e.emitters={random:H2,value:[]};for(let n of t)if(n?.emitters){if(p1(n.emitters))for(let t of n.emitters){let n=new R2;n.load(t),e.emitters.value.push(n)}else if(`value`in n.emitters){let t=n.emitters;if(e.emitters.random.enable=t.random?.enable??e.emitters.random.enable,e.emitters.random.count=t.random?.count??e.emitters.random.count,p1(t.value))for(let n of t.value){let t=new R2;t.load(n),e.emitters.value.push(t)}else{let n=new R2;n.load(t.value),e.emitters.value.push(n)}}else{let t=new R2;t.load(n.emitters),e.emitters.value.push(t)}}}removeEmitter(e){let t=this.#n.getArray(this.container).indexOf(e);t>=0&&this.#n.getArray(this.container).splice(t,1)}reset(){}};async function G2(e){let{ShapeManager:t}=await l0(async()=>{let{ShapeManager:e}=await import(`./ShapeManager-De7IhfJM.js`);return{ShapeManager:e}},[]),n=e.pluginManager;n.emitterShapeManager??=new t,n.addEmitterShapeGenerator??=(e,t)=>{n.emitterShapeManager?.addShapeGenerator(e,t)}}var K2=new WeakMap;function q2(e){let t=e.pluginManager,n=K2.get(t);return n||(n=l0(async()=>{let{EmittersInstancesManager:e}=await import(`./EmittersInstancesManager-f7HFxR2m.js`);return{EmittersInstancesManager:e}},[]).then(({EmittersInstancesManager:e})=>new e(t)).catch(e=>{throw K2.delete(t),e}),K2.set(t,n)),n}var J2=class{fill;options;position;size;constructor(e,t,n,r){this.position=e,this.size=t,this.fill=n,this.options=r}draw(e){}resize(e,t){this.position=e,this.size=t}};async function Y2(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=await q2(e);Ry(e),await G2(e),e.pluginManager.addInteractor?.(`externalEmitters`,e=>Promise.resolve(new W2(t,e)))})}var X2=class{id=`emitters`;#e;constructor(e){this.#e=e}async getPlugin(e){let{EmittersPluginInstance:t}=await l0(async()=>{let{EmittersPluginInstance:e}=await Promise.resolve().then(()=>B2);return{EmittersPluginInstance:e}},void 0);return new t(this.#e,e)}loadOptions(e,t,n){(this.needsPlugin(t)||this.needsPlugin(n))&&n?.emitters&&(t.emitters=Q1(n.emitters,e=>{let t=new R2;return t.load(e),t}))}needsPlugin(e){if(!e)return!1;let t=e.emitters;return p1(t)&&!!t.length||t!==void 0}},Z2={emittersPluginNotLoaded:`TSP-3101`};async function Q2(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=await q2(e);await G2(e),e.pluginManager.addPlugin(new X2(t))})}function $2(e){if(!e.pluginManager.addEmitterShapeGenerator)throw Error(z1(Z2.emittersPluginNotLoaded))}async function e4(e){await Q2(e),await Y2(e)}var t4=class extends J2{constructor(e,t,n,r){super(e,t,n,r)}draw(e){let t=this.position,n=this.size,r=n1;e.ellipse(t.x,t.y,n.width*Q_,n.height*Q_,0,0,r)}async init(){}randomPosition(){let e=this.size,t=this.fill,n=this.position,r=(e,t)=>{let n=g1()*r1,r=Math.atan(t/e*Math.tan(n1*n)),i=g1();return i<.25?r:i<.5?Math.PI-r:i<.75?Math.PI+r:-r},i=(e,t,n)=>e*t/Math.sqrt((t*Math.cos(n))**2+(e*Math.sin(n))**2),[a,o]=[e.width*Q_,e.height*Q_],s=r(a,o),c=i(a,o,s),l=t?c*Math.sqrt(g1()):c;return{position:{x:n.x+l*Math.cos(s),y:n.y+l*Math.sin(s)}}}},n4=class{generate(e,t,n,r,i){return new t4(t,n,r,i)}};async function r4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{$2(e),e.pluginManager.addEmitterShapeGenerator?.(`circle`,new n4)})}var i4=4,a4;(function(e){e[e.TopLeft=0]=`TopLeft`,e[e.TopRight=1]=`TopRight`,e[e.BottomRight=2]=`BottomRight`,e[e.BottomLeft=3]=`BottomLeft`})(a4||={});function o4(e,t){return e+t*(g1()-Q_)}function s4(e){return d1(a4,Math.floor(g1()*e),a4.BottomLeft)}var c4=class extends J2{constructor(e,t,n,r){super(e,t,n,r)}draw(e){let t=this.position,n=this.size,r=n.width*Q_,i=n.height*Q_;e.rect(t.x-r,t.y-i,n.width,n.height)}async init(){}randomPosition(){let e=this.fill,t=this.position,n=this.size;if(e)return{position:{x:o4(t.x,n.width),y:o4(t.y,n.height)}};{let e=n.width*Q_,r=n.height*Q_,i=s4(i4),a=(g1()-Q_)*2;switch(i){case a4.TopLeft:return{position:{x:t.x+a*e,y:t.y-r}};case a4.TopRight:return{position:{x:t.x-e,y:t.y+a*r}};case a4.BottomRight:return{position:{x:t.x+a*e,y:t.y+r}};case a4.BottomLeft:default:return{position:{x:t.x+e,y:t.y+a*r}}}}}},l4=class{generate(e,t,n,r,i){return new c4(t,n,r,i)}};async function u4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{$2(e),e.pluginManager.addEmitterShapeGenerator?.(`square`,new l4)})}var d4=.03,f4=!1,p4=class{momentumFactor=d4;preserveMomentum=f4;load(e){Z(e)||($(this,`momentumFactor`,e.momentumFactor),$(this,`preserveMomentum`,e.preserveMomentum))}},m4=50,h4=.03,g4=`drag`,_4=0,v4=1,y4=5,b4=2,x4=$_/60,S4=0,C4=class extends by{maxDistance=0;#e;#t;#n;#r;#i;#a=[];#o=!1;#s;constructor(e){super(e)}clear(e,t){}init(){}interact(e,t){let n=e.mouse,r=n.position;if(r&&(this.#i=r),this.#e){let e=performance.now();n.clicking?this.#t=void 0:this.#t??=e;let t=this.#n===void 0&&this.#t!==void 0&&e-this.#t>=m4;if(!n.inside||this.#l(n)||t){this.#u(),this.#o=!1;return}let i=r??this.#i;if(!i)return;this.#a.push({x:i.x,y:i.y,t:e}),this.#a.length>y4&&this.#a.shift();let a=i.x+(this.#r?.x??S4),o=i.y+(this.#r?.y??S4);this.#e.position.x=a-this.#e.offset.x,this.#e.position.y=o-this.#e.offset.y,this.#e.velocity.x=S4,this.#e.velocity.y=S4,this.#e.initialPosition.x=this.#e.position.x,this.#e.initialPosition.y=this.#e.position.y,this.#e.misplaced=!1;return}if(!n.clicking){this.#u(),this.#o=!1;return}if(this.#o)return;this.#o=!0;let i=n.downPosition??r??this.#i,a=this.#c(e,i);if(!a||!r){a||(this.#o=!1);return}let o=a.getPosition();this.#e=a,this.#n=n.clickTime,this.#r={x:o.x-r.x,y:o.y-r.y},this.#s={x:a.velocity.x,y:a.velocity.y},this.#t=void 0,this.#a=[{x:r.x,y:r.y,t:performance.now()}],a.velocity.x=S4,a.velocity.y=S4,a.position.x=o.x-a.offset.x,a.position.y=o.y-a.offset.y,a.initialPosition.x=a.position.x,a.initialPosition.y=a.position.y,a.misplaced=!1}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return this.#e||this.#o?!0:!!i?.onClick.enable&&r.clicking&&!!r.position&&W1(g4,i.onClick.mode)}loadModeOptions(e,...t){D0(e,`drag`,p4,...t)}reset(e,t){}#c(e,t){if(!t)return;let n=this.container.particles.filter(t=>this.isEnabled(e,t)),r,i=1/0;for(let e of n){let n=T1(e.getPosition(),t),a=e.getRadius();!Number.isFinite(n)||!Number.isFinite(a)||a<0||n>a*a||n>=i||(r=e,i=n)}return r}#l(e){return this.#n!==void 0&&e.clickTime!==void 0&&e.clickTime!==this.#n}#u(){if(this.#e){let e=this.container.actualOptions.interactivity?.modes.drag;if((e?.preserveMomentum??!1)&&this.#a.length>=b4){let t=this.#a[_4],n=this.#a[this.#a.length-v4];if(t&&n){let r=n.t-t.t;if(r>S4){let i=e?.momentumFactor??h4;this.#e.velocity.x=(n.x-t.x)/r*x4*i,this.#e.velocity.y=(n.y-t.y)/r*x4*i}else this.#s&&(this.#e.velocity.x=this.#s.x,this.#e.velocity.y=this.#s.y)}else this.#s&&(this.#e.velocity.x=this.#s.x,this.#e.velocity.y=this.#s.y)}else this.#s&&(this.#e.velocity.x=this.#s.x,this.#e.velocity.y=this.#s.y)}this.#e=void 0,this.#n=void 0,this.#t=void 0,this.#r=void 0,this.#i=void 0,this.#a=[],this.#s=void 0}};async function w4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalDrag`,e=>Promise.resolve(new C4(e)))})}var T4=class{x=0;y=0;load(e){e&&($(this,`x`,e.x),$(this,`y`,e.y))}},E4=class{value;weights=new T4;load(e){e&&(e.weights&&(this.weights??=new T4,this.weights.load(e.weights)),Z(e.value)||(this.value=C1(e.value)))}},D4=class{h=new E4;l=new E4;s=new E4;load(e){e&&(e.h&&(this.h??=new E4,this.h.load(e.h)),e.s&&(this.s??=new E4,this.s.load(e.s)),e.l&&(this.l??=new E4,this.l.load(e.l)))}},O4=class{colorCoords=new D4;delay=1;particles;pauseOnStop=!1;quantity=1;load(e){Z(e)||($(this,`delay`,e.delay),$(this,`quantity`,e.quantity),$(this,`pauseOnStop`,e.pauseOnStop),e.particles!==void 0&&(this.particles=Y1({},e.particles)),e.colorCoords&&(this.colorCoords??=new D4,this.colorCoords.load(e.colorCoords)))}},k4=`trail`,A4=0,j4=0,M4=class extends by{maxDistance=0;#e;#t;#n;constructor(e,t){super(t),this.#n=e,this.#e=0}clear(){}init(){}interact(e,t){let n=this.container;if(!n.retina.reduceFactor)return;let r=n.actualOptions.interactivity?.modes.trail;if(!r)return;let i=r.delay*$_/this.container.retina.reduceFactor;if(this.#e<i&&(this.#e+=t.value),this.#e<i)return;let a=e.mouse.position,o=!(r.pauseOnStop&&(a===this.#t||a?.x===this.#t?.x&&a?.y===this.#t?.y));if(this.#t=a?{...a}:void 0,o&&a){let e=r.particles,t=r.colorCoords;if(t){let{width:i,height:o}=n.canvas.size,s={x:a.x/i,y:a.y/o},c=e=>!!(e?.weights?.x??e?.weights?.y),l=(e,t,n)=>{if(!c(e))return;let r=e?.weights,i=s.x*(r?.x??j4)+s.y*(r?.y??j4),a=e?.value??t,o=x1(a??A4),l=S1(a??n),u=o+i*(l-o);return Math.min(l,Math.max(o,u))},u=(r.particles?.paint?$1(r.particles.paint):void 0)?.fill,d=u?Hv(this.#n,F0.create(void 0,u.color)):void 0,f=l(t.h,d?.h,360),p=l(t.s,d?.s,100),m=l(t.l,d?.l,100);(f!==void 0||p!==void 0||m!==void 0)&&(e=Y1({},r.particles,{paint:{fill:{color:{value:{h:f??d?.h,s:p??d?.s,l:m??d?.l}}}}}))}n.particles.push(r.quantity,a,e)}this.#e-=i}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;return!!i&&(r.clicking&&r.inside&&!!r.position&&W1(k4,i.onClick.mode)||r.inside&&!!r.position&&W1(k4,i.onHover.mode))}loadModeOptions(e,...t){D0(e,`trail`,O4,...t)}reset(){}};async function N4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalTrail`,t=>Promise.resolve(new M4(e.pluginManager,t)))})}var P4;(function(e){e.both=`both`,e.horizontal=`horizontal`,e.vertical=`vertical`})(P4||={});var F4=360;function I4(e,t){let n=t.options.roll;if(!n?.enable)t.roll={enable:!1,horizontal:!1,vertical:!1,angle:0,speed:0};else if(t.roll={enable:n.enable,horizontal:n.mode===P4.horizontal||n.mode===P4.both,vertical:n.mode===P4.vertical||n.mode===P4.both,angle:g1()*n1,speed:Q(n.speed)/F4},n.backColor)t.backColor=Hv(e,n.backColor);else if(n.darken.enable&&n.enlighten.enable){let e=g1()>=.5?y0.darken:y0.enlighten;t.roll.alter={type:e,value:Q(e===y0.darken?n.darken.value:n.enlighten.value)}}else n.darken.enable?t.roll.alter={type:y0.darken,value:Q(n.darken.value)}:n.enlighten.enable&&(t.roll.alter={type:y0.enlighten,value:Q(n.enlighten.value)})}function L4(e,t){let n=e.options.roll,r=e.roll;if(!r||!n?.enable)return;let i=r.speed*t.factor,a=n1;r.angle+=i,r.angle>a&&(r.angle-=a)}var R4=class{enable=!1;value=0;load(e){Z(e)||($(this,`enable`,e.enable),w0(this,`value`,e.value))}},z4=class{backColor;darken=new R4;enable=!1;enlighten=new R4;mode=P4.vertical;speed=25;load(e){Z(e)||(e.backColor!==void 0&&(this.backColor=P0.create(this.backColor,e.backColor)),this.darken.load(e.darken),$(this,`enable`,e.enable),this.enlighten.load(e.enlighten),$(this,`mode`,e.mode),w0(this,`speed`,e.speed))}},B4=class{#e;constructor(e){this.#e=e}getTransformValues(e){let t=e.roll?.enable&&e.roll,n=t&&t.horizontal,r=t&&t.vertical;return{a:n?Math.cos(t.angle):void 0,d:r?Math.sin(t.angle):void 0}}init(e){I4(this.#e,e)}isEnabled(e){let t=e.options.roll;return!e.destroyed&&!e.spawning&&!!t?.enable}loadOptions(e,...t){D0(e,`roll`,z4,...t)}update(e,t){this.isEnabled(e)&&L4(e,t)}};async function V4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`roll`,()=>Promise.resolve(new B4(e.pluginManager)))})}var H4=class{enable=!1;mode=`destination-out`;load(e){Z(e)||($(this,`mode`,e.mode),$(this,`enable`,e.enable))}};function U4(e){if(!e||typeof e!=`object`||!(`blend`in e))return!1;let t=e.blend;return!!t&&typeof t==`object`&&`enable`in t&&!!t.enable}var W4=class{id=`blend`;async getPlugin(e){let{BlendPluginInstance:t}=await l0(async()=>{let{BlendPluginInstance:e}=await import(`./BlendPluginInstance-cgy_WWkw.js`);return{BlendPluginInstance:e}},[]);return new t(e)}loadOptions(e,t,n){if(!this.needsPlugin(t)&&!this.needsPlugin(n))return;let r=t.blend;r?.load||(t.blend=r=new H4),r.load(n?.blend)}loadParticlesOptions(e,t,n){t.blend??=new H4,t.blend.load(n?.blend)}needsPlugin(e){if(e?.blend?.enable||e?.particles?.blend?.enable||Object.values(e?.particles?.groups??{}).some(U4))return!0;let t=e?.emitters,n=[];return Array.isArray(t)?n=t:t&&(n=[t]),n.some(e=>{if(!e||typeof e!=`object`||!(`particles`in e))return!1;let t=e.particles;return Array.isArray(t)?t.some(U4):U4(t)})}};async function G4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addPlugin(new W4)})}var K4=0;function q4(e){let{context:t,particle:n,radius:r}=e;n.circleRange??={min:K4,max:n1};let i=n.circleRange;t.arc(e1.x,e1.y,r,i.min,i.max,!1)}var J4=12,Y4=360,X4=0,Z4=class{draw(e){q4(e)}getSidesCount(){return J4}particleInit(e,t){let n=t.shapeData?.angle??{max:Y4,min:X4};t.circleRange=f1(n)?{min:O1(n.min),max:O1(n.max)}:{min:X4,max:O1(n)}}};async function Q4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`circle`],()=>Promise.resolve(new Z4))})}var $4;(function(e){e[e.r=1]=`r`,e[e.g=2]=`g`,e[e.b=3]=`b`,e[e.a=4]=`a`})($4||={});var e3=/^#?([a-f\d])([a-f\d])([a-f\d])([a-f\d])?$/i,t3=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})?$/i,n3=16,r3=255,i3=class{accepts(e){return e.startsWith(`#`)}handleColor(e){return this.#e(e.value)}handleRangeColor(e){return this.#e(e.value)}parseString(e){return this.#e(e)}#e(e){if(typeof e!=`string`||!this.accepts(e))return;let t=e.replace(e3,(e,t,n,r,i)=>t+t+n+n+r+r+(i===void 0?``:i+i)),n=t3.exec(t);return n?{a:n[$4.a]?Number.parseInt(n[$4.a],n3)/r3:1,b:Number.parseInt(n[$4.b]??`0`,n3),g:Number.parseInt(n[$4.g]??`0`,n3),r:Number.parseInt(n[$4.r]??`0`,n3)}:void 0}};async function a3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addColorManager(`hex`,new i3)})}var o3;(function(e){e[e.h=1]=`h`,e[e.s=2]=`s`,e[e.l=3]=`l`,e[e.a=5]=`a`})(o3||={});var s3=/hsla?\(\s*(\d+)\s*[\s,]\s*(\d+)%\s*[\s,]\s*(\d+)%\s*([\s,]\s*(0|1|0?\.\d+|(\d{1,3})%)\s*)?\)/i,c3=class{accepts(e){return e.startsWith(`hsl`)}handleColor(e){let t=e.value.hsl??e.value;if(`h`in t&&`s`in t&&`l`in t)return Kv(t)}handleRangeColor(e){let t=e.value.hsl??e.value;if(`h`in t&&`s`in t&&`l`in t)return Kv({h:Q(t.h),l:Q(t.l),s:Q(t.s)})}parseString(e){if(!this.accepts(e))return;let t=s3.exec(e);return t?Jv({a:t.length>4?M1(t[o3.a]):1,h:Number.parseInt(t[o3.h]??`0`,10),l:Number.parseInt(t[o3.l]??`0`,10),s:Number.parseInt(t[o3.s]??`0`,10)}):void 0}};async function l3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addColorManager(`hsl`,new c3)})}var u3=class{id=`move`;#e;constructor(e){this.#e=e}async getPlugin(e){let{MovePluginInstance:t}=await l0(async()=>{let{MovePluginInstance:e}=await import(`./MovePluginInstance-B1vEXC0m.js`);return{MovePluginInstance:e}},[]);return new t(this.#e,e)}loadOptions(){}needsPlugin(){return!0}};async function d3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{let t=e.pluginManager;t.initializers.pathGenerators??=new Map,t.addPathGenerator=(e,n)=>{t.initialized||(t.initializers.pathGenerators??=new Map,t.initializers.pathGenerators.set(e,n))},e.pluginManager.addPlugin(new u3(e.pluginManager))})}function f3(e,t,n,r,i){switch(t){case b0.max:n>=i&&e.destroy();break;case b0.min:n<=r&&e.destroy()}}function p3(e,t){let n=e.value,r=e.animation,i={delayTime:Q(r.delay)*$_,enable:r.enable,value:Q(e.value)*t,max:S1(n)*t,min:x1(n)*t,loops:0,maxLoops:Q(r.count),time:0};if(r.enable){switch(i.decay=1-Q(r.decay),r.mode){case h0.increase:i.status=C0.increasing;break;case h0.decrease:i.status=C0.decreasing;break;case h0.random:i.status=g1()>=.5?C0.increasing:C0.decreasing}let e=r.mode===h0.auto;switch(r.startValue){case S0.min:i.value=i.min,e&&(i.status=C0.increasing);break;case S0.max:i.value=i.max,e&&(i.status=C0.decreasing);break;case S0.random:default:i.value=b1(i),e&&(i.status=g1()>=.5?C0.increasing:C0.decreasing)}}return i.initialValue=i.value,i}function m3(e,t,n,r,i){if(e.destroyed||!t.enable||(t.maxLoops??0)>0&&(t.loops??0)>(t.maxLoops??0))return;let a=(t.velocity??0)*i.factor,o=t.min,s=t.max,c=t.decay??1;t.time??=0;let l=t.delayTime??0;if(!(l>0&&t.time<l&&(t.time+=i.value,t.time<l))){switch(t.status){case C0.increasing:t.value+=a;break;case C0.decreasing:t.value-=a}switch(t.velocity&&c!==1&&(t.velocity*=c),t.status){case C0.increasing:t.value>=s&&(n?t.status=C0.decreasing:t.value-=s,t.loops??=0,t.loops++);break;case C0.decreasing:t.value<=o&&(n?t.status=C0.increasing:t.value+=s,t.loops??=0,t.loops++)}f3(e,r,t.value,o,s),e.destroyed||(t.value=v1(t.value,o,s))}}var h3=class extends j0{destroy=b0.none;load(e){super.load(e),Z(e)||$(this,`destroy`,e.destroy)}},g3=class extends U0{animation=new h3;value=1;load(e){if(Z(e))return;super.load(e);let t=e.animation;t!==void 0&&this.animation.load(t)}},_3=class{#e;constructor(e){this.#e=e}init(e){let t=e.options.opacity;if(!t)return;e.opacity=p3(t,1);let n=t.animation;n.enable&&(e.opacity.velocity=Q(n.speed)/100*this.#e.retina.reduceFactor,n.sync||(e.opacity.velocity*=g1()))}isEnabled(e){return!e.destroyed&&!e.spawning&&!!e.opacity&&e.opacity.enable&&((e.opacity.maxLoops??0)<=0||(e.opacity.maxLoops??0)>0&&(e.opacity.loops??0)<(e.opacity.maxLoops??0))}loadOptions(e,...t){D0(e,`opacity`,g3,...t)}reset(e){e.opacity&&(e.opacity.time=0,e.opacity.loops=0)}update(e,t){this.isEnabled(e)&&e.opacity&&e.options.opacity&&m3(e,e.opacity,!0,e.options.opacity.animation.destroy,t)}};async function v3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`opacity`,e=>Promise.resolve(new _3(e)))})}var y3=0,b3={[B1.left]:{axis:`x`,canvas:`width`,bounce:`horizontal`,negativeEdge:`right`,positiveEdge:`left`,negative:!0},[B1.right]:{axis:`x`,canvas:`width`,bounce:`horizontal`,negativeEdge:`right`,positiveEdge:`left`,negative:!1},[B1.top]:{axis:`y`,canvas:`height`,bounce:`vertical`,negativeEdge:`bottom`,positiveEdge:`top`,negative:!0},[B1.bottom]:{axis:`y`,canvas:`height`,bounce:`vertical`,negativeEdge:`bottom`,positiveEdge:`top`,negative:!1}};function x3(e){if(e.outMode!==v0.bounce&&e.outMode!==v0.split||!(e.direction in b3))return;let t=b3[e.direction],n=e.bounds,r=e.canvasSize[t.canvas],i=e.particle.position,a=e.particle.velocity[t.axis];if(t.negative&&n[t.negativeEdge]<y3?i[t.axis]=e.size+e.offset[t.axis]:!t.negative&&n[t.positiveEdge]>r&&(i[t.axis]=r-e.size-e.offset[t.axis]),e.outOfCanvas&&(t.negative&&a<0||!t.negative&&a>0))e.particle.velocity[t.axis]*=-Q(e.particle.options.bounce[t.bounce].value);else return;let o=e.offset[t.axis]+e.size;i[t.axis]=t.negative?o:r-o,e.outMode===v0.split&&e.particle.destroy()}var S3=class{modes;#e;#t;constructor(e){this.#e=e,this.modes=[v0.bounce,v0.split],this.#t=e.plugins.filter(e=>!!e.particleBounce)}update(e,t,n,r){if(!this.modes.includes(r))return;for(let r of this.#t)if(r.particleBounce?.(e,n,t))return;let i=e.getPosition(),a=e.offset,o=e.getRadius();x3({particle:e,outMode:r,direction:t,bounds:J1(i,o),canvasSize:this.#e.canvas.size,offset:a,outOfCanvas:!e.isInsideCanvasForOutMode(r,t),size:o})}},C3=class{modes;constructor(e){this.modes=[v0.destroy]}update(e,t,n,r){if(this.modes.includes(r)){switch(e.outType){case x0.normal:case x0.outside:if(e.isInsideCanvasForOutMode(r,t))return;break;case x0.inside:{let t=e.position.x-e.moveCenter.x,n=e.position.y-e.moveCenter.y,{x:r,y:i}=e.velocity;if(r<0&&t>e.moveCenter.radius||i<0&&n>e.moveCenter.radius||r>=0&&t<-e.moveCenter.radius||i>=0&&n<-e.moveCenter.radius)return;break}}e.destroy(!0)}}},w3=class{modes;#e;constructor(e){this.#e=e,this.modes=[v0.none]}update(e,t,n,r){if(!this.modes.includes(r)||((e.options.move.distance.horizontal&&(t===B1.left||t===B1.right))??(e.options.move.distance.vertical&&(t===B1.top||t===B1.bottom))))return;let i=e.options.move.gravity,a=this.#e,o=a.canvas.size,s=e.getRadius();if(i.enable){let n=e.position;(!i.inverse&&n.y>o.height+s&&t===B1.bottom||i.inverse&&n.y<-s&&t===B1.top)&&e.destroy()}else{if(e.velocity.y>0&&e.position.y<=o.height+s||e.velocity.y<0&&e.position.y>=-s||e.velocity.x>0&&e.position.x<=o.width+s||e.velocity.x<0&&e.position.x>=-s)return;K1(e.position,a.canvas.size,e1,s,t)||e.destroy()}}},T3=o1.origin,E3=class{modes;#e;constructor(e){this.#e=e,this.modes=[v0.out]}update(e,t,n,r){if(!this.modes.includes(r))return;let i=this.#e;if(e.outType===x0.inside)this.#t(e,i);else{if(e.isInsideCanvasForOutMode(r,t))return;e.outType===x0.outside?this.#r(e):this.#n(e,i,t)}}#t(e,t){let{x:n,y:r}=e.velocity;T3.setTo(e1),T3.length=e.moveCenter.radius,T3.angle=e.velocity.angle+Math.PI,T3.addTo(e.moveCenter);let i=e.position.x-T3.x,a=e.position.y-T3.y;if(n<=0&&i>=0||r<=0&&a>=0||n>=0&&i<=0||r>=0&&a<=0)return;e.position.x=Math.floor(b1({min:0,max:t.canvas.size.width})),e.position.y=Math.floor(b1({min:0,max:t.canvas.size.height}));let o=e.position.x-e.moveCenter.x,s=e.position.y-e.moveCenter.y;e.direction=Math.atan2(-s,-o),e.velocity.angle=e.direction,e.justWarped=!0}#n(e,t,n){let r=e.options.move.warp,i=t.canvas.size,a=e.getRadius(),o={bottom:i.height+a+e.offset.y,left:-a-e.offset.x,right:i.width+a+e.offset.x,top:-a-e.offset.y},s=J1(e.position,a);n===B1.right&&s.left>i.width+e.offset.x?(e.position.x=o.left,e.initialPosition.x=e.position.x,r||(e.position.y=g1()*i.height,e.initialPosition.y=e.position.y),e.justWarped=!0):n===B1.left&&s.right<-e.offset.x&&(e.position.x=o.right,e.initialPosition.x=e.position.x,r||(e.position.y=g1()*i.height,e.initialPosition.y=e.position.y),e.justWarped=!0),n===B1.bottom&&s.top>i.height+e.offset.y?(r||(e.position.x=g1()*i.width,e.initialPosition.x=e.position.x),e.position.y=o.top,e.initialPosition.y=e.position.y,e.justWarped=!0):n===B1.top&&s.bottom<-e.offset.y&&(r||(e.position.x=g1()*i.width,e.initialPosition.x=e.position.x),e.position.y=o.bottom,e.initialPosition.y=e.position.y,e.justWarped=!0)}#r(e){e.position.x=Math.floor(b1({min:-e.moveCenter.radius,max:e.moveCenter.radius}))+e.moveCenter.x,e.position.y=Math.floor(b1({min:-e.moveCenter.radius,max:e.moveCenter.radius}))+e.moveCenter.y;let t=e.position.x-e.moveCenter.x,n=e.position.y-e.moveCenter.y;e.moveCenter.radius&&(e.direction=Math.atan2(n,t),e.velocity.angle=e.direction),e.justWarped=!0}},D3=(e,t)=>e.default===t||e.bottom===t||e.left===t||e.right===t||e.top===t,O3=class{updaters;#e;constructor(e){this.#e=e,this.updaters=new Map}init(e){this.#t(e,v0.bounce,e=>new S3(e)),this.#t(e,v0.out,e=>new E3(e)),this.#t(e,v0.destroy,e=>new C3(e)),this.#t(e,v0.none,e=>new w3(e))}isEnabled(e){return!e.destroyed&&!e.spawning}update(e,t){let n=e.options.move.outModes;e.justWarped=!1,this.#n(e,t,n.bottom??n.default,B1.bottom),this.#n(e,t,n.left??n.default,B1.left),this.#n(e,t,n.right??n.default,B1.right),this.#n(e,t,n.top??n.default,B1.top)}#t(e,t,n){let r=e.options.move.outModes;!this.updaters.has(t)&&D3(r,t)&&this.updaters.set(t,n(this.#e))}#n(e,t,n,r){for(let i of this.updaters.values())i.update(e,r,t,n)}};async function k3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`outModes`,e=>Promise.resolve(new O3(e)))})}var A3=1,j3=class{#e;#t;constructor(e,t){this.#e=t,this.#t=e}init(e){let t=this.#e,n=e.options,r=$1(n.paint,e.id,n.reduceDuplicates);this.#n(r,e,t),this.#r(r,e,t)}isEnabled(e){let{fillAnimation:t,fillColor:n,strokeAnimation:r,strokeColor:i}=e,a=!!t&&(n?.h.value!==void 0&&n.h.enable||n?.s.value!==void 0&&n.s.enable||n?.l.value!==void 0&&n.l.enable),o=!!r&&(i?.h.value!==void 0&&i.h.enable||i?.s.value!==void 0&&i.s.enable||i?.l.value!==void 0&&i.l.enable);return!e.destroyed&&!e.spawning&&(a||o)}update(e,t){this.isEnabled(e)&&(cy(e.fillColor,t,this.#e.hdr),cy(e.strokeColor,t,this.#e.hdr))}#n(e,t,n){let r=e?.fill,i=e?.color??void 0;if(!r){t.fillEnabled=!1,t.fillAnimation=void 0,t.fillColor=void 0,t.fillOpacity=A3;return}let a=F0.create(i===void 0?void 0:F0.create(void 0,i),r.color);t.fillEnabled=r.enable,t.fillOpacity=Q(r.opacity),t.fillAnimation=a.animation;let o=Hv(this.#t,a);o&&(t.fillColor=ay(o,t.fillAnimation,n.retina.reduceFactor))}#r(e,t,n){let r=e?.stroke,i=e?.color??void 0;if(!r){t.strokeAnimation=void 0,t.strokeColor=void 0,t.strokeOpacity=A3,t.strokeWidth=0;return}let a=F0.create(i===void 0?void 0:F0.create(void 0,i),r.color);t.strokeWidth=Q(r.width)*n.retina.pixelRatio,t.strokeOpacity=Q(r.opacity??A3),t.strokeAnimation=a.animation;let o=Hv(this.#t,a)??t.getFillColor();o&&(t.strokeColor=ay(o,t.strokeAnimation,n.retina.reduceFactor))}};async function M3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`paint`,t=>Promise.resolve(new j3(e.pluginManager,t)))})}var N3;(function(e){e[e.r=1]=`r`,e[e.g=2]=`g`,e[e.b=3]=`b`,e[e.a=5]=`a`})(N3||={});var P3=/rgba?\(\s*(\d{1,3})\s*[\s,]\s*(\d{1,3})\s*[\s,]\s*(\d{1,3})\s*([\s,]\s*(0|1|0?\.\d+|(\d{1,3})%)\s*)?\)/i,F3=class{accepts(e){return e.startsWith(`rgb`)}handleColor(e){let t=e.value.rgb??e.value;if(`r`in t&&`g`in t&&`b`in t)return t}handleRangeColor(e){let t=e.value.rgb??e.value;if(`r`in t&&`g`in t&&`b`in t)return{r:Q(t.r),g:Q(t.g),b:Q(t.b)}}parseString(e){if(!this.accepts(e))return;let t=P3.exec(e);return t?{a:t.length>4?M1(t[N3.a]):1,b:parseInt(t[N3.b]??`0`,10),g:parseInt(t[N3.g]??`0`,10),r:parseInt(t[N3.r]??`0`,10)}:void 0}};async function I3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addColorManager(`rgb`,new F3)})}var L3=class extends j0{destroy=b0.none;load(e){super.load(e),Z(e)||$(this,`destroy`,e.destroy)}},R3=class extends U0{animation=new L3;value=3;load(e){if(super.load(e),Z(e))return;let t=e.animation;t!==void 0&&this.animation.load(t)}},z3=0,B3=class{#e;constructor(e){this.#e=e}init(e){let t=this.#e,n=e.options.size;if(!n)return;let r=n.animation;r.enable&&(e.size.velocity=e.retina.sizeAnimationSpeed/100*t.retina.reduceFactor,r.sync||(e.size.velocity*=g1()))}isEnabled(e){return!e.destroyed&&!e.spawning&&e.size.enable&&((e.size.maxLoops??z3)<=z3||(e.size.maxLoops??z3)>z3&&(e.size.loops??z3)<(e.size.maxLoops??z3))}loadOptions(e,...t){D0(e,`size`,R3,...t)}preInit(e){let t=this.#e.retina.pixelRatio,n=e.options.size;n&&(e.size=p3(n,t),e.retina.sizeAnimationSpeed=Q(n.animation.speed)*t)}reset(e){e.size.time=0,e.size.loops=0}update(e,t){this.isEnabled(e)&&e.options.size&&m3(e,e.size,!0,e.options.size.animation.destroy,t)}};async function V3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`size`,e=>Promise.resolve(new B3(e)))})}async function H3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{await Promise.all([G4(e),a3(e),l3(e),I3(e),d3(e),Q4(e),M3(e),v3(e),k3(e),V3(e)])})}var U3=new Map;U3.set(`ease-in-quad`,e=>e**2),U3.set(`ease-out-quad`,e=>1-(1-e)**2),U3.set(`ease-in-out-quad`,e=>e<.5?2*e**2:1-(-2*e+2)**2/2);async function W3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{for(let[t,n]of U3)e.pluginManager.addEasing(t,n)})}var G3=[`emoji`];function K3(e,t){let{context:n,opacity:r}=e,i=n.globalAlpha,a=t.width,o=a*Q_;n.globalAlpha=r,n.drawImage(t,-o,-o,a,a),n.globalAlpha=i}function q3(e,t,n){e.beginPath(),e.moveTo(t.x,t.y),e.lineTo(n.x,n.y),e.closePath()}async function J3(e,t){try{await U1().fonts.load(`${t??`400`} 36px '${e??`Verdana`}'`)}catch{}}var Y3=`"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,X3=0,Z3=0,Q3=class{#e=new Map;destroy(){for(let[e,t]of this.#e)t instanceof ImageBitmap&&t.close(),this.#e.delete(e)}draw(e){let t=e.particle.emojiDataKey;if(!t)return;let n=this.#e.get(t);n&&K3(e,n)}async init(e){let t=e.actualOptions.particles.shape;if(!G3.some(e=>W1(e,t.type)))return;let n=[J3(Y3)];Q1(G3.map(e=>t.options[e])[Z3],e=>{e.font&&n.push(J3(e.font))}),await Promise.all(n)}particleDestroy(e){e.emojiDataKey=void 0}particleInit(e,t){let n=t.shapeData;if(!n.value)return;let r=$1(n.value,t.randomIndexData);if(!r)return;let i=typeof r==`string`?{font:n.font??Y3,padding:n.padding??X3,value:r}:{font:Y3,padding:X3,...n,...r},a=i.font,o=i.value,s=`${o}_${a}`;if(this.#e.has(s)){t.emojiDataKey=s;return}let c=i.padding*2,l=S1(t.size.value),u=l+c,d=u*2,f=new OffscreenCanvas(d,d),p=f.getContext(`2d`,e.canvas.render.settings);if(!p)return;p.font=`400 ${(l*2).toString()}px ${a}`,p.textBaseline=`middle`,p.textAlign=`center`,p.fillText(o,u,u);let m=f instanceof HTMLCanvasElement?f:f.transferToImageBitmap();this.#e.set(s,m),t.emojiDataKey=s}};async function $3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape(G3,()=>Promise.resolve(new Q3))})}var e6=1,t6=o1.origin;function n6(e,t,n,r,i,a,o){let s=t.actualOptions.interactivity?.modes.attract;if(!s)return;let c=t.particles.grid.query(i,a);for(let t of c){let i=t.position.x-n.x,a=t.position.y-n.y,c=w1(i,a),l=s.speed*s.factor,u=v1(e.getEasing(s.easing)(1-c/r)*l,e6,s.maxSpeed);t6.x=c?i/c*u:l,t6.y=c?a/c*u:l,o?.(t),t.position.subFrom(t6)}}function r6(e,t,n,r,i){t.attract??={particles:[]};let{attract:a}=t;if(a.finish||(a.count??=0,a.count++,a.count===t.particles.count&&(a.finish=!0)),a.clicking){let a=n.mouse.clickPosition,o=t.retina.attractModeDistance;if(!o||o<0||!a)return;n6(e,t,a,o,new f0(a.x,a.y,o),e=>r(e),i)}else a.clicking===!1&&(a.particles=[])}function i6(e,t,n,r,i){let a=n.mouse.position,o=t.retina.attractModeDistance;!o||o<0||!a||n6(e,t,a,o,new f0(a.x,a.y,o),e=>r(e),i)}var a6=class{distance=200;duration=.4;easing=`ease-out-quad`;factor=1;maxSpeed=50;restore;speed=1;constructor(){this.restore={enable:!1,delay:0,speed:.08,follow:!0}}load(e){Z(e)||($(this,`distance`,e.distance),$(this,`duration`,e.duration),e.easing!==void 0&&(this.easing=e.easing),$(this,`factor`,e.factor),e.maxSpeed!==void 0&&(this.maxSpeed=e.maxSpeed),$(this,`speed`,e.speed),e.restore!==void 0&&(this.restore.enable=e.restore.enable??this.restore.enable,this.restore.delay=e.restore.delay??this.restore.delay,this.restore.speed=e.restore.speed??this.restore.speed,this.restore.follow=e.restore.follow??this.restore.follow))}},o6=`attract`,s6=0,c6=.001,l6=1,u6=.5,d6=class extends by{handleClickMode;#e;#t;#n;#r;constructor(e,t){super(t),this.#n=e,this.#t=0,this.#e=new Set,this.#r=new Map,t.attract??={particles:[]},this.handleClickMode=(e,n)=>{let r=this.container.actualOptions.interactivity?.modes.attract;if(r&&e===o6){t.attract??={particles:[]},t.attract.clicking=!0,t.attract.count=0;for(let e of t.attract.particles)this.isEnabled(n,e)&&e.velocity.setTo(e.initialVelocity);t.attract.particles=[],t.attract.finish=!1,setTimeout(()=>{t.destroyed||(t.attract??={particles:[]},t.attract.clicking=!1)},r.duration*$_)}}}get maxDistance(){return this.#t}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.attract;t&&(this.#t=t.distance,e.retina.attractModeDistance=t.distance*e.retina.pixelRatio)}interact(e){this.#e.clear();let t=this.container.actualOptions,n=e.status===Ey,r=t.interactivity?.events;if(!r)return;let{enable:i,mode:a}=r.onHover,{enable:o,mode:s}=r.onClick;n&&i&&W1(o6,a)?i6(this.#n,this.container,e,t=>this.isEnabled(e,t),e=>{this.#a(e)}):o&&W1(o6,s)&&r6(this.#n,this.container,e,t=>this.isEnabled(e,t),e=>{this.#a(e)}),this.#i()}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if((!r.position||!i?.onHover.enable)&&(!r.clickPosition||!i?.onClick.enable))return!1;let a=i.onHover.mode,o=i.onClick.mode;return W1(o6,a)||W1(o6,o)}loadModeOptions(e,...t){D0(e,`attract`,a6,...t)}reset(){}#i(){let e=this.container.actualOptions.interactivity?.modes.attract?.restore;if(!e?.enable||!this.#r.size)return;let t=Date.now(),n=e.delay*$_,r=Math.max(c6,Math.min(l6,e.speed));for(let[i,a]of this.#r){if(this.#e.has(i))continue;if(i.destroyed){this.#r.delete(i);continue}let o=a.target;if(t-a.lastInteractionTime<n)continue;let s=o.x-i.position.x,c=o.y-i.position.y,l=o.z-i.position.z;if(e.follow&&i.options.move.enable){let{x:e,y:t,z:n}=i.velocity,r=e*e+t*t+n*n;if(r>s6){let i=(s*e+c*t+l*n)/r;s-=e*i,c-=t*i,l-=n*i}}i.position.x+=s*r,i.position.y+=c*r,i.position.z+=l*r,Math.abs(s)<=u6&&Math.abs(c)<=u6&&(i.position.x=o.x,i.position.y=o.y,i.position.z=o.z,this.#r.delete(i))}}#a(e){if(this.#e.add(e),!this.container.actualOptions.interactivity?.modes.attract?.restore?.enable)return;let t=Date.now(),n=this.#r.get(e);n||(n={target:e.position.copy(),lastInteractionTime:t},this.#r.set(e,n)),n.lastInteractionTime=t}};async function f6(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalAttract`,t=>Promise.resolve(new d6(e.pluginManager,t)))})}var p6=Math.PI*Q_,m6=10;function h6(e,t,n,r,i){let a=e.particles.grid.query(r,i);for(let e of a)r instanceof f0?Z1(X1(e),{position:t,radius:n,mass:n**2*p6,velocity:o1.origin,factor:o1.origin}):r instanceof p0&&b6(e,J1(t,n))}function g6(e,t,n,r){let i=U1().querySelectorAll(t);i.length&&i.forEach(t=>{let i=t,a=e.retina.pixelRatio,o={x:(i.offsetLeft+i.offsetWidth*Q_)*a,y:(i.offsetTop+i.offsetHeight*Q_)*a},s=i.offsetWidth*Q_*a,c=m6*a;r(o,s,n.type===dy.circle?new f0(o.x,o.y,s+c):new p0(i.offsetLeft*a-c,i.offsetTop*a-c,i.offsetWidth*a+c*2,i.offsetHeight*a+c*2))})}function _6(e,t,n,r){Py(n,t,(t,n)=>{g6(e,t,n,(t,n,i)=>{h6(e,t,n,i,r)})})}function v6(e,t,n){let r=m6*e.retina.pixelRatio,i=t.mouse.position,a=e.retina.bounceModeDistance;!a||a<0||!i||h6(e,i,a,new f0(i.x,i.y,a+r),n)}function y6(e){let t={bounced:!1},{pSide:n,pOtherSide:r,rectSide:i,rectOtherSide:a,velocity:o,factor:s}=e;return r.min<a.min||r.min>a.max||r.max<a.min||r.max>a.max||(n.max>=i.min&&n.max<=(i.max+i.min)*.5&&o>0||n.min<=i.max&&n.min>(i.max+i.min)*.5&&o<0)&&(t.velocity=o*-s,t.bounced=!0),t}function b6(e,t){let n=J1(e.getPosition(),e.getRadius()),r=e.options.bounce,i=y6({pSide:{min:n.left,max:n.right},pOtherSide:{min:n.top,max:n.bottom},rectSide:{min:t.left,max:t.right},rectOtherSide:{min:t.top,max:t.bottom},velocity:e.velocity.x,factor:Q(r.horizontal.value)});i.bounced&&(i.velocity!==void 0&&(e.velocity.x=i.velocity),i.position!==void 0&&(e.position.x=i.position));let a=y6({pSide:{min:n.top,max:n.bottom},pOtherSide:{min:n.left,max:n.right},rectSide:{min:t.top,max:t.bottom},rectOtherSide:{min:t.left,max:t.right},velocity:e.velocity.y,factor:Q(r.vertical.value)});a.bounced&&(a.velocity!==void 0&&(e.velocity.y=a.velocity),a.position!==void 0&&(e.position.y=a.position))}var x6=class{distance=200;load(e){Z(e)||$(this,`distance`,e.distance)}},S6=`bounce`,C6=class extends by{#e;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.bounce;t&&(this.#e=t.distance,e.retina.bounceModeDistance=t.distance*e.retina.pixelRatio)}interact(e){let t=this.container.actualOptions.interactivity?.events,n=e.status===Ey;if(!t)return;let r=t.onHover.enable,i=t.onHover.mode,a=t.onDiv;n&&r&&W1(S6,i)?v6(this.container,e,t=>this.isEnabled(e,t)):_6(this.container,a,S6,t=>this.isEnabled(e,t))}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if(!i)return!1;let a=i.onDiv;return!!r.position&&i.onHover.enable&&W1(S6,i.onHover.mode)||Ny(S6,a)}loadModeOptions(e,...t){D0(e,`bounce`,x6,...t)}reset(){}};async function w6(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalBounce`,e=>Promise.resolve(new C6(e)))})}var T6=class{color;distance=200;duration=.4;mix=!1;opacity;size;load(e){if(!Z(e)){if($(this,`distance`,e.distance),$(this,`duration`,e.duration),$(this,`mix`,e.mix),w0(this,`opacity`,e.opacity),e.color!==void 0){let t=p1(this.color)?void 0:this.color;this.color=Q1(e.color,e=>P0.create(t,e))}$(this,`size`,e.size)}}},E6=class extends T6{selectors=[];load(e){super.load(e),Z(e)||$(this,`selectors`,e.selectors)}},D6=class extends T6{divs;load(e){super.load(e),Z(e)||(this.divs=Q1(e.divs,e=>{let t=new E6;return t.load(e),t}))}},O6=class{div;enabled=!1;fillColor;finalColor;id=`bubble`;inRange=!1;opacity;priority=100;radius;strokeColor},k6;(function(e){e.color=`color`,e.opacity=`opacity`,e.size=`size`})(k6||={});function A6(e,t,n,r){if(t>=n)return v1(e+(t-n)*r,e,t);if(t<n)return v1(e-(n-t)*r,t,e)}var j6=`bubble`,M6=0,N6=0,P6=1,F6=1,I6=0,L6=0,R6=class extends by{handleClickMode;#e;#t=new WeakMap;#n;constructor(e,t){super(t),this.#n=e,this.#e=0,t.bubble??={},this.handleClickMode=e=>{e===j6&&(t.bubble??={},t.bubble.clicking=!0)}}get maxDistance(){return this.#e}clear(e,t,n){(!this.#t.get(e)?.inRange||n)&&(e.removeModifier(j6),this.#t.delete(e))}getOrCreateModifier(e){let t=this.#t.get(e);return t||(t=new O6,this.#t.set(e,t)),e.getModifier(t.id)!==t&&e.addModifier(t),t}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.bubble;t&&(this.#e=t.distance,e.retina.bubbleModeDistance=t.distance*e.retina.pixelRatio,t.size!==void 0&&(e.retina.bubbleModeSize=t.size*e.retina.pixelRatio))}interact(e,t){let n=this.container.actualOptions.interactivity?.events;if(!n)return;let r=n.onHover,i=n.onClick,a=r.enable,o=r.mode,s=i.enable,c=i.mode,l=n.onDiv;a&&W1(j6,o)?this.#i(e):s&&W1(j6,c)?this.#r(e):Py(j6,l,(n,r)=>{this.#l(e,t,n,r)})}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if(!i)return!1;let{onClick:a,onDiv:o,onHover:s}=i,c=Ny(j6,o);return c||s.enable&&r.position||a.enable&&r.clickPosition?W1(j6,s.mode)||W1(j6,a.mode)||c:!1}loadModeOptions(e,...t){D0(e,`bubble`,D6,...t)}reset(e,t){let n=this.#t.get(t);n&&(n.enabled=!1,n.inRange=!1)}#r(e){let t=this.container,n=t.actualOptions,r=e.mouse.clickPosition,i=n.interactivity?.modes.bubble;if(!i||!r)return;t.bubble??={};let a=t.retina.bubbleModeDistance;if(!a||a<M6)return;let o=a*a,s=t.particles.grid.queryCircle(r,a,t=>this.isEnabled(e,t)),{bubble:c}=t;for(let n of s){if(!c.clicking)continue;let a=this.getOrCreateModifier(n);a.enabled=!c.durationEnd,a.inRange=!c.durationEnd;let s=T1(n.getPosition(),r),l=(performance.now()-(e.mouse.clickTime??N6))/$_;l>i.duration&&(c.durationEnd=!0),l>i.duration*2&&(c.clicking=!1,c.durationEnd=!1);let u={bubbleObj:{optValue:t.retina.bubbleModeSize,value:a.radius},particlesObj:{optValue:n.size.max,value:n.size.value},type:k6.size};this.#c(n,s,l,u);let d={bubbleObj:{optValue:i.opacity,value:a.opacity},particlesObj:{optValue:n.opacity?.max??P6,value:n.opacity?.value??P6},type:k6.opacity};this.#c(n,s,l,d),!c.durationEnd&&s<=o?this.#a(n,Math.sqrt(s)):(a.fillColor=void 0,a.strokeColor=void 0)}}#i(e){let t=this.container,n=e.mouse.position,r=t.retina.bubbleModeDistance;if(!r||r<M6||!n)return;let i=t.particles.grid.queryCircle(n,r,t=>this.isEnabled(e,t));for(let t of i){let i=this.getOrCreateModifier(t);i.enabled=!0,i.inRange=!0;let a=E1(t.getPosition(),n),o=F6-a/r;a<=r?o>=L6&&e.status===`pointermove`&&(this.#s(t,o),this.#o(t,o),this.#a(t,o)):this.reset(e,t),e.status===`pointerleave`&&this.reset(e,t)}}#a(e,t,n){let r=this.container.actualOptions,i=n??r.interactivity?.modes.bubble,a=this.getOrCreateModifier(e);if(i){if(!a.finalColor){let e=i.color;if(!e)return;let t=$1(e);a.finalColor=Hv(this.#n,t)}if(a.finalColor){if(i.mix){a.fillColor=void 0,a.strokeColor=void 0;let n=e.getFillColor();if(n){let e=Uv(ny(n,a.finalColor,F6-t,t,this.container.hdr));a.fillColor=e,a.strokeColor=e}else a.fillColor=a.finalColor,a.strokeColor=a.finalColor}else a.fillColor=a.finalColor,a.strokeColor=a.finalColor}}}#o(e,t,n){let r=this.container.actualOptions,i=n?.opacity??r.interactivity?.modes.bubble?.opacity;if(!i)return;let a=A6(e.opacity?.value??P6,i,e.opacity?.max??P6,t);if(a!==void 0){let t=this.getOrCreateModifier(e);t.opacity=a}}#s(e,t,n){let r=this.container,i=n?.size?n.size*r.retina.pixelRatio:r.retina.bubbleModeSize;if(i===void 0)return;let a=A6(e.size.value,i,e.size.max,t);if(a!==void 0){let t=this.getOrCreateModifier(e);t.radius=a}}#c(e,t,n,r){let i=this.container,a=r.bubbleObj.optValue,o=i.actualOptions.interactivity?.modes.bubble;if(!o||a===void 0)return;let s=o.duration,c=i.retina.bubbleModeDistance,l=r.particlesObj.optValue,u=r.bubbleObj.value,d=r.particlesObj.value??I6,f=r.type;if(!c||c<M6||a===l)return;i.bubble??={};let p=this.getOrCreateModifier(e);if(i.bubble.durationEnd)u&&(f===k6.size&&(p.radius=void 0),f===k6.opacity&&(p.opacity=void 0));else if(t<=c*c){if((u??d)!==a){let e=d-n*(d-a)/s;f===k6.size&&(p.radius=e),f===k6.opacity&&(p.opacity=e)}}else f===k6.size&&(p.radius=void 0),f===k6.opacity&&(p.opacity=void 0)}#l(e,t,n,r){let i=this.container,a=U1().querySelectorAll(n),o=i.actualOptions.interactivity?.modes.bubble;o&&a.length&&a.forEach(n=>{let a=n,s=i.retina.pixelRatio,c={x:(a.offsetLeft+a.offsetWidth*Q_)*s,y:(a.offsetTop+a.offsetHeight*Q_)*s},l=a.offsetWidth*Q_*s,u=r.type===dy.circle?new f0(c.x,c.y,l):new p0(a.offsetLeft*s,a.offsetTop*s,a.offsetWidth*s,a.offsetHeight*s),d=i.particles.grid.query(u,t=>this.isEnabled(e,t));for(let e of d){if(!u.contains(e.getPosition()))continue;let n=this.getOrCreateModifier(e);n.enabled=!0,n.inRange=!0;let r=Iy(o.divs,a);n.div&&n.div===a||(this.clear(e,t,!0),n=this.getOrCreateModifier(e),n.enabled=!0,n.inRange=!0,n.div=a),this.#s(e,1,r),this.#o(e,1,r),this.#a(e,1,r)}})}};async function z6(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalBubble`,t=>Promise.resolve(new R6(e.pluginManager,t)))})}var B6=class{opacity=.5;load(e){Z(e)||w0(this,`opacity`,e.opacity)}},V6=class{distance=80;links=new B6;radius=60;load(e){Z(e)||($(this,`distance`,e.distance),this.links.load(e.links),$(this,`radius`,e.radius))}},H6=0,U6=1,W6=0;function G6(e,t,n,r,i){let a=Math.floor(r.getRadius()/n.getRadius()),o=n.getFillColor(),s=r.getFillColor();if(!o||!s)return;let c=n.getPosition(),l=r.getPosition(),u=ny(o,s,n.getRadius(),r.getRadius(),e.hdr),d=t.createLinearGradient(c.x,c.y,l.x,l.y);return d.addColorStop(H6,ty(o,e.hdr,i,e.peakNits,e.hdrMode)),d.addColorStop(v1(a,H6,U6),Xv(u,e.hdr,i,e.peakNits,e.hdrMode)),d.addColorStop(U6,ty(s,e.hdr,i,e.peakNits,e.hdrMode)),d}function K6(e,t,n,r,i){q3(e,r,i),e.lineWidth=t,e.strokeStyle=n,e.stroke()}function q6(e,t,n,r){let i=e.actualOptions.interactivity?.modes.connect;if(i)return G6(e,t,n,r,i.links.opacity)}function J6(e,t,n){e.canvas.render.draw(r=>{let i=q6(e,r,t,n);if(!i)return;let a=t.getPosition(),o=n.getPosition();K6(r,t.retina.linksWidth??W6,i,a,o)})}var Y6=`connect`,X6=0,Z6=class extends by{#e;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.connect;t&&(this.#e=t.distance,e.retina.connectModeDistance=t.distance*e.retina.pixelRatio,e.retina.connectModeRadius=t.radius*e.retina.pixelRatio)}interact(e){let t=this.container;if(t.actualOptions.interactivity?.events.onHover.enable&&e.status===`pointermove`){let n=e.mouse.position,{connectModeDistance:r,connectModeRadius:i}=t.retina;if(!r||r<X6||!i||i<X6||!n)return;let a=Math.abs(i),o=t.particles.grid.queryCircle(n,a,t=>this.isEnabled(e,t));o.forEach((e,n)=>{let i=e.getPosition();for(let a of o.slice(n+1)){let n=a.getPosition(),o=Math.abs(r),s=Math.abs(i.x-n.x),c=Math.abs(i.y-n.y);s<o&&c<o&&J6(t,e,a)}})}}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return i?.onHover.enable&&r.position?W1(Y6,i.onHover.mode):!1}loadModeOptions(e,...t){D0(e,`connect`,V6,...t)}reset(){}};async function Q6(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalConnect`,e=>Promise.resolve(new Z6(e)))})}var $6=10;function eb(e,t){let n=e.particles.grid.query(t);for(let e of n)e.destroy()}function tb(e,t,n){let r=U1().querySelectorAll(t);r.length&&r.forEach(t=>{let r=t,i=e.retina.pixelRatio,a={x:(r.offsetLeft+r.offsetWidth*Q_)*i,y:(r.offsetTop+r.offsetHeight*Q_)*i},o=r.offsetWidth*Q_*i,s=$6*i;eb(e,n.type===dy.circle?new f0(a.x,a.y,o+s):new p0(r.offsetLeft*i-s,r.offsetTop*i-s,r.offsetWidth*i+s*2,r.offsetHeight*i+s*2))})}function nb(e,t,n){Py(n,t,(t,n)=>{tb(e,t,n)})}function rb(e,t){let n=$6*e.retina.pixelRatio,r=t.mouse.position,i=e.retina.destroyModeDistance;!i||i<0||!r||eb(e,new f0(r.x,r.y,i+n))}var ib=class{distance=200;load(e){Z(e)||$(this,`distance`,e.distance)}},ab=`destroy`,ob=class extends by{#e;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.destroy;t&&(this.#e=t.distance,e.retina.destroyModeDistance=t.distance*e.retina.pixelRatio)}interact(e){let t=this.container.actualOptions.interactivity?.events,n=e.status===Ey;if(!t)return;let r=t.onHover.enable,i=t.onHover.mode,a=t.onDiv;n&&r&&W1(ab,i)?rb(this.container,e):nb(this.container,a,ab)}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if(!i)return!1;let a=i.onDiv;return!!r.position&&i.onHover.enable&&W1(ab,i.onHover.mode)||Ny(ab,a)}loadModeOptions(e,...t){D0(e,`destroy`,ib,...t)}reset(){}};async function sb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalDestroy`,async e=>Promise.resolve(new ob(e)))})}var cb=class{blink=!1;color;consent=!1;opacity=1;load(e){Z(e)||($(this,`blink`,e.blink),e.color!==void 0&&(this.color=P0.create(this.color,e.color)),$(this,`consent`,e.consent),w0(this,`opacity`,e.opacity))}},lb=class{distance=100;links=new cb;load(e){Z(e)||($(this,`distance`,e.distance),this.links.load(e.links))}},ub=0;function db(e,t,n,r,i,a,o=!1,s,c){q3(e,n,r),e.strokeStyle=Xv(i,o,a,s,c),e.lineWidth=t,e.stroke()}function fb(e,t,n,r,i){e.canvas.render.draw(a=>{let o=t.getPosition();db(a,t.retina.linksWidth??ub,o,i,n,r,e.hdr,e.peakNits,e.hdrMode)})}var pb=`grab`,mb=0,hb=0,gb=class extends by{#e;#t;constructor(e,t){super(t),this.#t=e,this.#e=0}get maxDistance(){return this.#e}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.grab;t&&(this.#e=t.distance,e.retina.grabModeDistance=t.distance*e.retina.pixelRatio)}interact(e){let t=this.container,n=t.actualOptions.interactivity;if(!n?.modes.grab||!n.events.onHover.enable||e.status!==`pointermove`)return;let r=e.mouse.position;if(!r)return;let i=t.retina.grabModeDistance;if(!i||i<mb)return;let a=t.particles.grid.queryCircle(r,i,t=>this.isEnabled(e,t));for(let e of a){let a=E1(e.getPosition(),r);if(a>i)continue;let o=n.modes.grab.links,s=o.opacity,c=s-a*s/i;if(c<=hb)continue;let l=o.color??e.options.links?.color;if(!t.particles.grabLineColor&&l){let e=n.modes.grab.links;t.particles.grabLineColor=iy(this.#t,l,e.blink,e.consent)}let u=ry(e,void 0,t.particles.grabLineColor,t.hdr);u&&fb(t,e,u,c,r)}}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return!!i?.onHover.enable&&!!r.position&&W1(pb,i.onHover.mode)}loadModeOptions(e,...t){D0(e,`grab`,lb,...t)}reset(){}};async function _b(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalGrab`,t=>Promise.resolve(new gb(e.pluginManager,t)))})}var vb=class{force=2;smooth=10;load(e){Z(e)||($(this,`force`,e.force),$(this,`smooth`,e.smooth))}},yb=`parallax`,bb=class extends by{maxDistance=0;constructor(e){super(e)}clear(){}init(){}interact(e){for(let t of this.container.particles.filter(t=>this.isEnabled(e,t)))this.#e(e,t)}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return!!i?.onHover.enable&&!!r.position&&W1(yb,i.onHover.mode)}loadModeOptions(e,...t){D0(e,`parallax`,vb,...t)}reset(){}#e(e,t){if(!this.isEnabled(e,t))return;let n=this.container,r=n.actualOptions.interactivity?.modes.parallax;if(!r)return;let i=r.force,a=e.mouse.position;if(!a)return;let o=n.canvas.size,s={x:o.width*Q_,y:o.height*Q_},c=r.smooth,l=t.getRadius()/i,u={x:(a.x-s.x)*l,y:(a.y-s.y)*l},{offset:d}=t;d.x+=(u.x-d.x)/c,d.y+=(u.y-d.y)/c}};async function xb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalParallax`,e=>Promise.resolve(new bb(e)))})}var Sb=`pause`,Cb=class extends by{handleClickMode;maxDistance=0;constructor(e){super(e),this.handleClickMode=e=>{if(e!==Sb)return;let t=this.container;t.animationStatus?t.pause():t.play()}}clear(){}init(){}interact(){}isEnabled(e,t){let n=this.container.actualOptions,r=(t?.interactivity??n.interactivity)?.events;return!!r&&W1(Sb,r.onClick.mode)}reset(){}};async function wb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalPause`,e=>Promise.resolve(new Cb(e)))})}var Tb=class{default=!0;groups=[];particles;quantity=4;load(e){Z(e)||($(this,`default`,e.default),e.groups!==void 0&&(this.groups=e.groups.map(e=>e)),this.groups.length||(this.default=!0),w0(this,`quantity`,e.quantity),this.particles=Q1(e.particles,e=>Y1({},e)))}},Eb=`push`,Db=0,Ob=class extends by{handleClickMode;maxDistance=0;constructor(e){super(e),this.handleClickMode=(e,t)=>{if(e!==Eb)return;let n=this.container,r=n.actualOptions.interactivity?.modes.push;if(!r)return;let i=Q(r.quantity);if(i<=Db)return;let a=G1([void 0,...r.groups]),o=Y1(a===void 0?void 0:n.actualOptions.particles.groups[a],$1(r.particles));n.particles.push(i,t.mouse.position,o,a)}}clear(){}init(){}interact(){}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;return!!i&&r.clicking&&r.inside&&!!r.position&&W1(Eb,i.onClick.mode)}loadModeOptions(e,...t){D0(e,`push`,Tb,...t)}reset(){}};async function kb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalPush`,e=>Promise.resolve(new Ob(e)))})}var Ab=class{quantity=2;load(e){Z(e)||w0(this,`quantity`,e.quantity)}},jb=`remove`,Mb=class extends by{handleClickMode;maxDistance=0;constructor(e){super(e),this.handleClickMode=e=>{let t=this.container,n=t.actualOptions;if(!n.interactivity?.modes.remove||e!==jb)return;let r=Q(n.interactivity.modes.remove.quantity);for(let e=0;e<r;e++)t.particles.get(e)?.destroy()}}clear(){}init(){}interact(){}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;return!!i&&r.clicking&&r.inside&&!!r.position&&W1(jb,i.onClick.mode)}loadModeOptions(e,...t){D0(e,`remove`,Ab,...t)}reset(){}};async function Nb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalRemove`,e=>Promise.resolve(new Mb(e)))})}var Pb=class{distance=200;duration=.4;easing=`ease-out-quad`;factor=100;maxSpeed=50;restore;speed=1;constructor(){this.restore={enable:!1,delay:0,speed:.08,follow:!0}}load(e){Z(e)||($(this,`distance`,e.distance),$(this,`duration`,e.duration),$(this,`easing`,e.easing),$(this,`factor`,e.factor),$(this,`speed`,e.speed),$(this,`maxSpeed`,e.maxSpeed),e.restore!==void 0&&(this.restore.enable=e.restore.enable??this.restore.enable,this.restore.delay=e.restore.delay??this.restore.delay,this.restore.speed=e.restore.speed??this.restore.speed,this.restore.follow=e.restore.follow??this.restore.follow))}},Fb=class extends Pb{selectors=[];load(e){super.load(e),Z(e)||$(this,`selectors`,e.selectors)}},Ib=class extends Pb{divs;load(e){super.load(e),Z(e)||(this.divs=Q1(e.divs,e=>{let t=new Fb;return t.load(e),t}))}},Lb=`repulse`,Rb=0,zb=6,Bb=3,Vb=0,Hb=1,Ub=.001,Wb=1,Gb=.5,Kb=class extends by{handleClickMode;#e;#t;#n;#r;#i;#a;constructor(e,t){super(t),this.#i=e,this.#n=0,this.#r=o1.origin,this.#t=new Set,this.#e=o1.origin,this.#a=new Map,t.repulse??={particles:[]},this.handleClickMode=(e,n)=>{let r=this.container.actualOptions.interactivity?.modes.repulse;if(!r||e!==Lb)return;t.repulse??={particles:[]};let i=t.repulse;i.clicking=!0,i.count=0;for(let e of t.repulse.particles)this.isEnabled(n,e)&&e.velocity.setTo(e.initialVelocity);i.particles=[],i.finish=!1,setTimeout(()=>{t.destroyed||(i.clicking=!1)},r.duration*$_)}}get maxDistance(){return this.#n}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.repulse;t&&(this.#n=t.distance,e.retina.repulseModeDistance=t.distance*e.retina.pixelRatio)}interact(e){this.#t.clear();let t=this.container.actualOptions,n=e.status===Ey,r=t.interactivity?.events;if(!r)return;let i=r.onHover,a=i.enable,o=i.mode,s=r.onClick,c=s.enable,l=s.mode,u=r.onDiv;n&&a&&W1(Lb,o)?this.#s(e):c&&W1(Lb,l)?this.#o(e):Py(Lb,u,(t,n)=>{this.#u(e,t,n)}),this.#l()}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if(!i)return!1;let a=i.onDiv,o=i.onHover,s=i.onClick,c=Ny(Lb,a);if(!(c||o.enable&&r.position||s.enable&&r.clickPosition))return!1;let l=o.mode,u=s.mode;return W1(Lb,l)||W1(Lb,u)||c}loadModeOptions(e,...t){D0(e,`repulse`,Ib,...t)}reset(){}#o(e){let t=this.container,n=t.actualOptions.interactivity?.modes.repulse;if(!n)return;let r=t.repulse??{particles:[]};if(r.finish||(r.count??=0,r.count++,r.count===t.particles.count&&(r.finish=!0)),r.clicking){let i=t.retina.repulseModeDistance;if(!i||i<Rb)return;let a=(i/zb)**+Bb,o=e.mouse.clickPosition;if(o===void 0)return;let s=t.particles.grid.queryCircle(o,a,t=>this.isEnabled(e,t)),c=a*n.speed;for(let e of s){let t=e.position.x-o.x,n=e.position.y-o.y,i=t*t+n*n;if(i<=a){this.#d(e),r.particles.push(e);let a=i>Rb?1/Math.sqrt(i):Vb,o=i>Rb?c/i:Vb;this.#e.x=t*a*o,this.#e.y=n*a*o,e.velocity.setTo(this.#e)}}}else if(r.clicking===!1){for(let e of r.particles)e.velocity.setTo(e.initialVelocity);r.particles=[]}}#s(e){let t=this.container,n=e.mouse.position,r=t.retina.repulseModeDistance;!r||r<0||!n||this.#c(e,n,r,new f0(n.x,n.y,r))}#c(e,t,n,r,i){let a=this.container,o=a.particles.grid.query(r,t=>this.isEnabled(e,t)),s=a.actualOptions.interactivity?.modes.repulse;if(!s)return;let{easing:c,speed:l,factor:u,maxSpeed:d}=s,f=this.#i.getEasing(c),p=(i?.speed??l)*u;for(let e of o){let r=e.position.x-t.x,i=e.position.y-t.y,a=w1(r,i),o=v1(f(Hb-a/n)*p,Vb,d);this.#r.x=a?r/a*o:p,this.#r.y=a?i/a*o:p,this.#d(e),e.position.addTo(this.#r)}}#l(){let e=this.container.actualOptions.interactivity?.modes.repulse?.restore;if(!e?.enable||!this.#a.size)return;let t=Date.now(),n=e.delay*$_,r=Math.max(Ub,Math.min(Wb,e.speed));for(let[i,a]of this.#a){if(this.#t.has(i))continue;if(i.destroyed){this.#a.delete(i);continue}let o=a.target;if(t-a.lastInteractionTime<n)continue;e.follow&&i.options.move.enable&&(o.x+=i.velocity.x,o.y+=i.velocity.y,o.z+=i.velocity.z);let s=o.x-i.position.x,c=o.y-i.position.y,l=o.z-i.position.z;i.position.x+=s*r,i.position.y+=c*r,i.position.z+=l*r,Math.abs(s)<=Gb&&Math.abs(c)<=Gb&&(i.position.x=o.x,i.position.y=o.y,i.position.z=o.z,this.#a.delete(i))}}#u(e,t,n){let r=this.container,i=r.actualOptions.interactivity?.modes.repulse;if(!i)return;let a=U1().querySelectorAll(t);a.length&&a.forEach(t=>{let a=t,o=r.retina.pixelRatio,s={x:(a.offsetLeft+a.offsetWidth*Q_)*o,y:(a.offsetTop+a.offsetHeight*Q_)*o},c=a.offsetWidth*Q_*o,l=n.type===dy.circle?new f0(s.x,s.y,c):new p0(a.offsetLeft*o,a.offsetTop*o,a.offsetWidth*o,a.offsetHeight*o),u=Iy(i.divs,a);this.#c(e,s,c,l,u)})}#d(e){this.#t.add(e);let t=this.container.actualOptions.interactivity?.modes.repulse?.restore;if(!t?.enable)return;let n=Date.now(),r=this.#a.get(e);r||(r={target:e.position.copy(),lastInteractionTime:n},this.#a.set(e,r)),r.lastInteractionTime=n,t.follow&&e.options.move.enable&&(r.target.x+=e.velocity.x,r.target.y+=e.velocity.y,r.target.z+=e.velocity.z)}};async function qb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e);let t=e.pluginManager;t.addInteractor?.(`externalRepulse`,e=>Promise.resolve(new Kb(t,e)))})}var Jb=class{factor=3;radius=200;load(e){Z(e)||($(this,`factor`,e.factor),$(this,`radius`,e.radius))}},Yb=class{enabled=!1;id=`slow`;priority=100;speedFactor=1},Xb=`slow`,Zb=class extends by{#e;#t=new WeakMap;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(e,t,n){(!this.#t.get(e)?.enabled||n)&&(e.removeModifier(Xb),this.#t.delete(e))}getOrCreateModifier(e){let t=this.#t.get(e);return t||(t=new Yb,this.#t.set(e,t)),e.getModifier(t.id)!==t&&e.addModifier(t),t}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.slow;t&&(this.#e=t.radius,e.retina.slowModeRadius=t.radius*e.retina.pixelRatio)}interact(){}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return!!i?.onHover.enable&&!!r.position&&W1(Xb,i.onHover.mode)}loadModeOptions(e,...t){D0(e,`slow`,Jb,...t)}reset(e,t){let n=this.#t.get(t);n&&(n.enabled=!1);let r=this.container,i=r.actualOptions,a=e.mouse.position,o=r.retina.slowModeRadius,s=i.interactivity?.modes.slow;if(!s||!o||o<0||!a)return;let c=E1(a,t.getPosition()),l=c/o,u=s.factor;if(c>o)return;let d=this.getOrCreateModifier(t);d.enabled=!0,d.speedFactor=l/u}};async function Qb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`externalSlow`,e=>Promise.resolve(new Zb(e)))})}var $b=[`image`,`images`],e8=0,t8=1,n8=/(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d.]+%?\))|currentcolor/gi;function r8(e,t,n,r=!1,i,a){let{svgData:o}=e;if(!o)return``;let s=ty(t,r,n,i,a);if(o.includes(`fill`))return o.replaceAll(n8,()=>s);let c=o.indexOf(`>`);return`${o.substring(e8,c)} fill="${s}"${o.substring(c)}`}async function i8(e){return new Promise(t=>{e.loading=!0;let n=new Image;e.element=n,n.addEventListener(`load`,()=>{e.loading=!1,t()}),n.addEventListener(`error`,()=>{e.element=void 0,e.error=!0,e.loading=!1,J_().error(`Error loading image: ${e.source}`),t()}),n.src=e.source})}async function a8(e){if(e.type!==`svg`){await i8(e);return}e.loading=!0;let t=await fetch(e.source);t.ok?e.svgData=await t.text():(J_().error(`Image not found`),e.error=!0),e.loading=!1}function o8(e,t,n,r,i=!1,a,o){let s=r8(e,n,r.opacity?.value??t8,i,a,o),c={color:n,data:{...e,svgData:s},loaded:!1,ratio:t.width/t.height,replaceColor:t.replaceColor,source:t.src};return new Promise(t=>{let n=new Blob([s],{type:`image/svg+xml`}),r=URL.createObjectURL(n),i=new Image;i.addEventListener(`load`,()=>{c.loaded=!0,c.element=i,t(c),URL.revokeObjectURL(r)});let a=async()=>{URL.revokeObjectURL(r);let n={...e,error:!1,loading:!0};await i8(n),c.loaded=!0,c.element=n.element,t(c)};i.addEventListener(`error`,()=>void a()),i.src=r})}var s8={imageCollectionNotFound:`TSP-2001`,imageSourceNotFound:`TSP-2002`,imageNotFound:`TSP-2003`,imageShapeNotInitialized:`TSP-2004`},c8=12,l8=class{#e;#t;constructor(e,t){this.#t=e,this.#e=t}draw(e){let{context:t,radius:n,particle:r,opacity:i}=e,a=r.image,o=a?.element;if(a){if(t.globalAlpha=i,o){let e=a.ratio,r={x:-n,y:-n},i=n*2;t.drawImage(o,r.x,r.y,i,i/e)}t.globalAlpha=1}}getSidesCount(){return c8}async init(e){let t=e.actualOptions;if(!t.preload||!this.#t.loadImage)return;let n=[];for(let r of t.preload)n.push(this.#t.loadImage(e,r));await Promise.all(n)}loadShape(e){let t=this.#e;if(!e.shape||!$b.includes(e.shape))return;let n=e.shapeData;n&&((this.#t.getImages?.(t))?.find(e=>e.name===n.name||e.source===n.src)||this.#n(t,n).then(()=>{this.loadShape(e)}))}particleInit(e,t){if(t.shape!==`image`&&t.shape!==`images`)return;let n=this.#t.getImages?.(e),r=t.shapeData;if(!r)return;let i=t.getFillColor(),a=n?.find(e=>e.name===r.name||e.source===r.src);if(!a)return;let o=r.replaceColor;a.loading?setTimeout(()=>{this.particleInit(e,t)}):(async()=>{let n;n=a.svgData&&i?await o8(a,r,i,t,e.hdr,e.peakNits,e.hdrMode):{color:i,data:a,element:a.element,loaded:!0,ratio:r.width&&r.height?r.width/r.height:a.ratio??1,replaceColor:o,source:r.src},n.ratio||(n.ratio=1);let s=r.close??t.shapeClose,c={image:n,close:s};t.image=c.image,t.shapeClose=c.close})()}#n=async(e,t)=>{if(!this.#t.loadImage)throw Error(z1(s8.imageShapeNotInitialized));await this.#t.loadImage(e,{name:t.name,replaceColor:t.replaceColor,src:t.src})}},u8=class{height;name;replaceColor;src=``;width;load(e){Z(e)||($(this,`height`,e.height),$(this,`name`,e.name),$(this,`replaceColor`,e.replaceColor),$(this,`src`,e.src),$(this,`width`,e.width))}},d8=class{id=`image-preloader`;#e;constructor(e){this.#e=e}async getPlugin(e){let{ImagePreloaderInstance:t}=await l0(async()=>{let{ImagePreloaderInstance:e}=await import(`./ImagePreloaderInstance-DWJFmF-D.js`);return{ImagePreloaderInstance:e}},[]);return new t(this.#e,e)}loadOptions(e,t,n){if(!n?.preload)return;t.preload??=[];let r=t.preload;for(let e of n.preload){let t=r.find(t=>t.name===e.name||t.src===e.src);if(t)t.load(e);else{let t=new u8;t.load(e),r.push(t)}}}needsPlugin(){return!0}},f8=3;function p8(e){e.getImages??=t=>{e.images??=new Map;let n=e.images.get(t);return n||(n=[],e.images.set(t,n)),n},e.loadImage??=async(t,n)=>{if(!e.getImages)throw Error(z1(s8.imageCollectionNotFound));if(!n.name&&!n.src)throw Error(z1(s8.imageSourceNotFound));e.images??=new Map;let r=e.getImages(t);if(!r.some(e=>e.name===n.name||e.source===n.src))try{let i={name:n.name??n.src,source:n.src,type:n.src.substring(n.src.length-f8),error:!1,loading:!0,replaceColor:n.replaceColor,ratio:n.width&&n.height?n.width/n.height:void 0};r.push(i),e.images.set(t,r);let a;a=n.replaceColor?a8:i8,await a(i)}catch{throw Error(z1(s8.imageNotFound,n.name??n.src))}}}async function m8(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{p8(e),e.pluginManager.addPlugin(new d8(e)),e.pluginManager.addShape($b,t=>Promise.resolve(new l8(e,t)))})}var h8=class extends V0{sync=!1;load(e){Z(e)||(super.load(e),$(this,`sync`,e.sync))}},g8=class extends V0{sync=!1;load(e){Z(e)||(super.load(e),$(this,`sync`,e.sync))}},_8=class{count=0;delay=new h8;duration=new g8;load(e){Z(e)||($(this,`count`,e.count),this.delay.load(e.delay),this.duration.load(e.duration))}},v8=0,y8=-1,b8=0,x8=0;function S8(e,t,n){if(!e.life)return;let r=e.life,i=!1;if(e.spawning){if(r.delayTime+=t.value,r.delayTime>=e.life.delay)i=!0,e.spawning=!1,r.delayTime=v8,r.time=v8;else return}if(r.duration===y8||(i?r.time=v8:r.time+=t.value,r.time<r.duration))return;if(r.time=v8,e.life.count>b8&&e.life.count--,e.life.count===b8){e.destroy();return}let a=C1(x8,n.width),o=C1(x8,n.height);e.position.x=b1(a),e.position.y=b1(o),e.spawning=!0,r.delayTime=v8,r.time=v8,e.reset();let s=e.options.life;s&&(r.delay=Q(s.delay.value)*$_,r.duration=Q(s.duration.value)*$_)}var C8=0,w8=1,T8=-1,E8=class{#e;constructor(e){this.#e=e}init(e){let t=this.#e,n=e.options.life;if(!n)return;let r=n.delay.sync?w8:g1(),i=n.duration.sync?w8:g1();e.life={delay:t.retina.reduceFactor?Q(n.delay.value)*r/t.retina.reduceFactor*$_:C8,delayTime:C8,duration:t.retina.reduceFactor?Q(n.duration.value)*i/t.retina.reduceFactor*$_:C8,time:C8,count:n.count},e.life.duration<=C8&&(e.life.duration=T8),e.life.count<=C8&&(e.life.count=T8),e.spawning=e.life.delay>C8}isEnabled(e){return!e.destroyed}loadOptions(e,...t){D0(e,`life`,_8,...t)}update(e,t){this.isEnabled(e)&&e.life&&S8(e,t,this.#e.canvas.size)}};async function D8(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`life`,e=>Promise.resolve(new E8(e)))})}function O8(e){let{context:t,particle:n,radius:r}=e,i=n.shapeData;t.moveTo(-r,0),t.lineTo(r,0),t.lineCap=i?.cap??`butt`}var k8=1,A8=class{draw(e){O8(e)}getSidesCount(){return k8}};async function j8(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`line`],()=>Promise.resolve(new A8))})}var M8=class{distance=200;enable=!1;rotate;constructor(){this.rotate={x:3e3,y:3e3}}load(e){if(!Z(e)&&(w0(this,`distance`,e.distance),$(this,`enable`,e.enable),e.rotate)){let t=e.rotate.x;t!==void 0&&(this.rotate.x=t);let n=e.rotate.y;n!==void 0&&(this.rotate.y=n)}}},N8=1e3,P8=1,F8=class extends xy{#e;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(){}init(){}interact(e){if(!e.options.attract?.enable)return;let t=this.container;if(Z(e.attractDistance)){let n=Q(e.options.attract.distance);n>this.#e&&(this.#e=n),e.attractDistance=n*t.retina.pixelRatio}let n=e.attractDistance,r=e.getPosition(),i=t.particles.grid.queryCircle(r,n);for(let t of i){if(e===t||!t.options.attract?.enable||t.destroyed||t.spawning)continue;let n=t.getPosition(),i=r.x-n.x,a=r.y-n.y,o=e.options.attract.rotate,s=i/(o.x*N8),c=a/(o.y*N8),l=t.size.value/e.size.value,u=P8/l;e.velocity.x-=s*l,e.velocity.y-=c*l,t.velocity.x+=s*u,t.velocity.y+=c*u}}isEnabled(e){return e.options.attract?.enable??!1}loadParticlesOptions(e,...t){D0(e,`attract`,M8,...t)}reset(){}};async function I8(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addInteractor?.(`particlesAttract`,e=>Promise.resolve(new F8(e)))})}var L8;(function(e){e.absorb=`absorb`,e.bounce=`bounce`,e.destroy=`destroy`,e.fluid=`fluid`})(L8||={});var R8=class{speed=2;load(e){Z(e)||$(this,`speed`,e.speed)}},z8=class{maxForce=2.5;maxNeighbors=64;nearStiffness=.5;radius=30;restDensity=3;stiffness=.5;load(e){Z(e)||(w0(this,`maxForce`,e.maxForce),$(this,`maxNeighbors`,e.maxNeighbors),w0(this,`nearStiffness`,e.nearStiffness),w0(this,`radius`,e.radius),w0(this,`restDensity`,e.restDensity),w0(this,`stiffness`,e.stiffness))}},B8=class{enable=!0;retries=0;load(e){Z(e)||($(this,`enable`,e.enable),$(this,`retries`,e.retries))}},V8=class{absorb=new R8;bounce=new Z0;enable=!1;fluid=new z8;maxSpeed=50;mode=L8.bounce;overlap=new B8;load(e){Z(e)||(this.absorb.load(e.absorb),this.bounce.load(e.bounce),$(this,`enable`,e.enable),this.fluid.load(e.fluid),w0(this,`maxSpeed`,e.maxSpeed),$(this,`mode`,e.mode),this.overlap.load(e.overlap))}},H8=.15,U8=.1,W8=5,G8=Q_,K8=1e-4,q8=3,J8=3;function Y8(e,t,n,r){e.x<t?e.x+=(t-e.x)*G8:e.x>n&&(e.x-=(e.x-n)*G8),e.y<t?e.y+=(t-e.y)*G8:e.y>r&&(e.y-=(e.y-r)*G8)}function X8(e,t,n,r){e.x<t?e.x=t:e.x>n&&(e.x=n),e.y<t?e.y=t:e.y>r&&(e.y=r)}var Z8=class{#e=o1.origin;#t;#n=0;#r=[];#i;#a=0;constructor(){this.#t=e=>{let t=this.#i,n=e;if(!t||this.#r.length>=this.#n||n===t||n.destroyed||n.spawning||!n.options.collisions?.enable||n.options.collisions.mode!==L8.fluid)return!1;let r=t.getRadius();return Math.abs(Math.round(this.#a)-Math.round(n.getPosition().z))<=r+n.getRadius()}}separateOverlaps(e,t,n,r,i){let a=this.#r,o=e.position;o.setTo(t);for(let t=0;t<J8;t++)for(let t of a)this.#c(e,t);n!==void 0&&r!==void 0&&i!==void 0&&X8(o,n,r,i)}solve(e,t){let n=t.options.collisions;if(!n)return;let r=n.fluid,i=e.retina.pixelRatio,a=Q(r.radius)*i,o=a*Math.abs(a),s=Q(r.stiffness),c=Q(r.nearStiffness),l=Q(r.restDensity),u=Q(r.maxForce),d=r.maxNeighbors,f=t.getRadius(),p=t.position,m=e.canvas.size,h=m.width>0&&m.height>0,g=h?f*H8:0,_=m.width-g,v=m.height-g,y=this.#r;this.#i=t,this.#n=d,this.#a=t.getPosition().z,this.#l(e,t,a,d);for(let e=0;e<q8;e++){let e=t.getPosition(),n=0,r=0;for(let t of y){let i=1-E1(e,t.getPosition())/a,o=i*i;n+=o,r+=o*i}let i=(n-l)*s*Q_,d=r*c*Q_;h&&Y8(p,g,_,v);for(let n of y){let r=n.getPosition(),s=r.x-e.x,c=r.y-e.y,l=s*s+c*c;if(l>o)continue;let m=Math.sqrt(l),h=1-m/a,g=v1(i+d*h,-u,u),_=f+n.getRadius(),v=Math.max(h*g*Q_,_-m);if(m>K8){let e=1/m;this.#e.x=s*e*v,this.#e.y=c*e*v}else this.#e.x=(t.id+n.id)%2==0?1:-1,this.#e.y=0,this.#e.multTo(v);p.x-=this.#e.x,p.y-=this.#e.y}}this.#l(e,t,a,d),h&&X8(p,g,_,v),this.separateOverlaps(t,p,h?g:void 0,_,v),this.#s(t),h&&this.#o(t,g,_,v)}#o(e,t,n,r){let i=e.position,a=e.velocity;(i.x<=t||i.x>=n)&&(a.x=0),(i.y<=t||i.y>=r)&&(a.y=0)}#s(e){let t=this.#r,n=e.position,r=e.velocity,i=0;for(let a of t){let t=a.getPosition(),o=n.x-t.x,s=n.y-t.y,c=o*o+s*s,l=e.getRadius()+a.getRadius();if(!(c>=l*l||c<=K8)&&!(++i<W8)){r.x*=U8,r.y*=U8;return}}}#c(e,t){let n=e.position,r=t.position,i=n.x-r.x,a=n.y-r.y,o=i*i+a*a,s=e.getRadius()+t.getRadius();if(!(o>=s*s)){if(o>K8){let e=Math.sqrt(o),t=1/e,r=s-e;n.x+=i*t*r,n.y+=a*t*r}else{let r=(e.id+t.id)%2==0?1:-1;n.x+=r*s}}}#l(e,t,n,r){this.#r.length=0,n<=0||r<=0||e.particles.grid.queryCircle(t.getPosition(),n,this.#t,this.#r)}},Q8=0;function $8(e,t,n,r,i,a){if(!e.options.collisions||!n.options.collisions)return;let o=v1(e.options.collisions.absorb.speed*i.factor,Q8,r);e.size.value=Math.sqrt(t*t+o*o),n.size.value-=o,n.size.value<=a&&(n.size.value=0,n.destroy())}function ex(e,t,n,r){let i=e.getRadius(),a=t.getRadius();!i&&a?e.destroy():i&&!a?t.destroy():i&&a&&(i>=a?$8(e,i,t,a,n,r):$8(t,a,e,i,n,r))}var tx=1e-6,nx=1e-4,rx=1,ix=e=>{if(!e.options.collisions)return;e.collisionMaxSpeed??=Q(e.options.collisions.maxSpeed);let t=e.collisionMaxSpeed;e.velocity.getLengthSq()>t*Math.abs(t)&&(e.velocity.length=t)};function ax(e,t){let n=e.getMass(),r=t.getMass(),i=n*e.velocity.getLengthSq()+r*t.velocity.getLengthSq();Z1(X1(e),X1(t));let a=e.velocity.getLengthSq(),o=t.velocity.getLengthSq(),s=n*a+r*o;if(s>i*tx){let n=Math.sqrt(i/s);Math.abs(n-rx)>nx&&(e.velocity.length=Math.sqrt(a)*n,t.velocity.length=Math.sqrt(o)*n)}ix(e),ix(t)}function ox(e,t){!e.unbreakable&&!t.unbreakable&&ax(e,t);let n=e.getRadius(),r=t.getRadius();!n&&r?e.destroy():n&&!r?t.destroy():n&&r&&(e.getRadius()>=t.getRadius()?t:e).destroy()}function sx(e,t,n,r){if(e.options.collisions&&t.options.collisions)switch(e.options.collisions.mode){case L8.absorb:ex(e,t,n,r);break;case L8.bounce:ax(e,t);break;case L8.destroy:ox(e,t);break;case L8.fluid:}}var cx=class extends xy{#e;#t;constructor(e){super(e),this.#e=new Z8,this.#t=0}get maxDistance(){return this.#t}clear(){}init(){}interact(e,t,n){if(e.destroyed||e.spawning)return;let r=e.options.collisions;if(!r?.enable)return;if(r.mode===L8.fluid){let t=Q(r.fluid.radius);t>this.#t&&(this.#t=t),this.#e.solve(this.container,e);return}let i=this.container,a=e.getPosition(),o=e.getRadius(),s=i.particles.grid.queryCircle(a,o*2);for(let t of s){if(e===t||!t.options.collisions?.enable||r.mode!==t.options.collisions.mode||t.destroyed||t.spawning)continue;let s=t.getPosition(),c=t.getRadius();if(o<c||o===c&&e.id>t.id)continue;let l=o+c;l<0||Math.abs(Math.round(a.z)-Math.round(s.z))>l||T1(a,s)>l*l||sx(e,t,n,i.retina.pixelRatio)}}isEnabled(e){return!!e.options.collisions?.enable}loadParticlesOptions(e,...t){D0(e,`collisions`,V8,...t)}reset(e,t){}},lx=class{id=`overlap`;async getPlugin(e){let{OverlapPluginInstance:t}=await l0(async()=>{let{OverlapPluginInstance:e}=await import(`./OverlapPluginInstance-5K2Zk71g.js`);return{OverlapPluginInstance:e}},[]);return new t(e)}loadOptions(){}needsPlugin(){return!0}};async function ux(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{Ry(e),e.pluginManager.addPlugin(new lx),e.pluginManager.addInteractor?.(`particlesCollisions`,e=>Promise.resolve(new cx(e)))})}var dx=class extends f0{#e;constructor(e,t,n,r){super(e,t,n),this.#e=r}contains(e){let t=this.position,n=e.x-t.x,r=e.y-t.y,i=n*n,a=r*r,o=this.radius*this.radius;if(i+a<=o)return!0;let{width:s,height:c}=this.#e,l=e.x-s-t.x,u=e.x+s-t.x,d=e.y-c-t.y,f=e.y+c-t.y;return Math.min(i,l*l,u*u)+Math.min(a,d*d,f*f)<=o}intersects(e){if(super.intersects(e))return!0;let{width:t,height:n}=this.#e,r=e.position,i=[{x:-t,y:0},{x:t,y:0},{x:0,y:-n},{x:0,y:n},{x:-t,y:-n},{x:t,y:n},{x:-t,y:n},{x:t,y:-n}];for(let t of i){let n={x:r.x+t.x,y:r.y+t.y},i;if(e instanceof f0)i=new f0(n.x,n.y,e.radius);else{let t=e;i=new p0(n.x,n.y,t.size.width,t.size.height)}if(super.intersects(i))return!0}return!1}query(e){let{x:t,y:n}=this.position,{width:r,height:i}=this.#e,a=this.radius,o=t-a<=e1.x,s=t+a>=r,c=n-a<=e1.y,l=n+a>=i;if(!o&&!s&&!c&&!l)return e.query(this);let u=[e1.x],d=[e1.y];o&&u.push(r),s&&u.push(-r),c&&d.push(i),l&&d.push(-i);let f=new Set;for(let r of u)for(let i of d)for(let o of e.queryCircle({x:t+r,y:n+i},a))f.add(o);return[...f]}},fx=class{blur=5;color=new P0;enable=!1;constructor(){this.color.value=`#000`}load(e){Z(e)||($(this,`blur`,e.blur),this.color=P0.create(this.color,e.color),$(this,`enable`,e.enable))}},px=class{color;enable=!1;frequency=1;opacity;load(e){Z(e)||(e.color!==void 0&&(this.color=P0.create(this.color,e.color)),$(this,`enable`,e.enable),$(this,`frequency`,e.frequency),$(this,`opacity`,e.opacity))}},mx=class{blink=!1;color=new P0;consent=!1;distance=100;enable=!1;frequency=1;id;opacity=1;shadow=new fx;triangles=new px;warp=!1;width=1;constructor(){this.color.value=`#fff`}load(e){Z(e)||($(this,`id`,e.id),$(this,`blink`,e.blink),this.color=P0.create(this.color,e.color),$(this,`consent`,e.consent),$(this,`distance`,e.distance),$(this,`enable`,e.enable),$(this,`frequency`,e.frequency),$(this,`opacity`,e.opacity),this.shadow.load(e.shadow),this.triangles.load(e.triangles),$(this,`width`,e.width),$(this,`warp`,e.warp))}},hx=1,gx=0;function _x(e,t,n){let r=Math.abs(e),i=Math.abs(t),a=Math.min(r,n.width-r),o=Math.min(i,n.height-i);return a*a+o*o}var vx=class extends xy{#e;#t;constructor(e,t){super(t),this.#t=e,this.#e=0}get maxDistance(){return this.#e}clear(){}init(){this.container.particles.linksColor=void 0,this.container.particles.linksColors=new Map}interact(e){if(!e.options.links)return;e.links=[],e.linksDistance&&e.linksDistance>this.#e&&(this.#e=e.linksDistance);let t=e.getPosition(),n=this.container,r=n.canvas.size;if(t.x<e1.x||t.y<e1.y||t.x>r.width||t.y>r.height)return;let i=e.options.links,a=i.opacity,o=e.retina.linksDistance??gx,s=o*Math.abs(o),c=i.warp,l=c?new dx(t.x,t.y,o,r).query(n.particles.grid):n.particles.grid.queryCircle(t,o);for(let n of l){let l=n.options.links;if(e===n||!l?.enable||i.id!==l.id||n.spawning||n.destroyed||!n.links||e.links.some(e=>e.destination===n)||n.links.some(t=>t.destination===e))continue;let u=n.getPosition();if(u.x<e1.x||u.y<e1.y||u.x>r.width||u.y>r.height)continue;let d=t.x-u.x,f=t.y-u.y,p=d*d+f*f,m=c&&l.warp?_x(d,f,r):p,h=Math.min(p,m);if(h>s)continue;let g=(hx-Math.sqrt(h)/o)*a;this.#r(e),e.links.push({destination:n,opacity:g,color:this.#n(e,n),isWarped:m<p})}}isEnabled(e){return!!e.options.links?.enable}loadParticlesOptions(e,...t){D0(e,`links`,mx,...t)}reset(){}#n(e,t){let n=this.container,r=e.options.links;return r?ry(e,t,r.id===void 0?n.particles.linksColor:n.particles.linksColors.get(r.id),n.hdr):void 0}#r(e){if(!e.options.links)return;let t=this.container,n=e.options.links,r=n.id===void 0?t.particles.linksColor:t.particles.linksColors.get(n.id);r||(r=iy(this.#t,n.color,n.blink,n.consent),n.id===void 0?t.particles.linksColor=r:t.particles.linksColors.set(n.id,r))}},yx=class{id=`links`;#e;constructor(e){this.#e=e}async getPlugin(e){let{LinkInstance:t}=await l0(async()=>{let{LinkInstance:e}=await import(`./LinkInstance-BVgOrISG.js`);return{LinkInstance:e}},[]);return new t(this.#e,e)}loadOptions(){}needsPlugin(){return!0}};async function bx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{let t=e.pluginManager;Ry(e),t.addPlugin(new yx(t)),t.addInteractor?.(`particlesLinks`,e=>Promise.resolve(new vx(t,e)))})}var xx=new Map,Sx=0;function Cx(e){let t=xx.get(e);if(t)return t;let n=n1/e,r=!!(e%2),i=(-Math.PI+(r?Sx:n))*Q_,a=[];for(let t=0;t<e;t++){let e=i+t*n;a[t]={x:Math.cos(e),y:Math.sin(e)}}return xx.set(e,a),a}function wx(e,t){let{context:n,radius:r}=e,i=Cx(t.count.numerator/t.count.denominator);n.beginPath();for(let e=0;e<i.length;e++){let t=i[e];if(!t)continue;let a=t.x*r,o=t.y*r;e?n.lineTo(a,o):n.moveTo(a,o)}n.closePath()}var Tx=5,Ex=class{draw(e){let{particle:t,radius:n}=e;wx(e,this.getSidesData(t,n))}getSidesCount(e){let t=e.shapeData;return Math.round(Q(t?.sides??Tx))}},Dx=2.66,Ox=3,kx=class extends Ex{getSidesData(e,t){let{sides:n}=e;return{count:{denominator:1,numerator:n},length:t*Dx/(n/Ox)}}},Ax=3,jx=2.66,Mx=3,Nx=class extends Ex{getSidesCount(){return Ax}getSidesData(e,t){return{count:{denominator:1,numerator:Ax},length:t*jx/(Ax/Mx)}}};async function Px(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`polygon`],()=>Promise.resolve(new kx))})}async function Fx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`triangle`],()=>Promise.resolve(new Nx))})}async function Ix(e){e.checkVersion(`4.6.0`),await Promise.all([Px(e),Fx(e)])}var Lx=class{decay=0;enable=!1;speed=0;sync=!1;load(e){Z(e)||($(this,`enable`,e.enable),w0(this,`speed`,e.speed),w0(this,`decay`,e.decay),$(this,`sync`,e.sync))}},Rx=class extends V0{animation=new Lx;direction=m0.clockwise;path=!1;load(e){Z(e)||(super.load(e),$(this,`direction`,e.direction),this.animation.load(e.animation),$(this,`path`,e.path))}},zx=360,Bx=class{#e;constructor(e){this.#e=e}init(e){let t=e.options.rotate;if(!t)return;e.rotate={enable:t.animation.enable,value:O1(Q(t.value)),min:0,max:n1},e.pathRotation=t.path;let n=t.direction;switch(n===m0.random&&(n=Math.floor(g1()*2)>0?m0.counterClockwise:m0.clockwise),n){case m0.counterClockwise:case`counterClockwise`:e.rotate.status=C0.decreasing;break;case m0.clockwise:e.rotate.status=C0.increasing}let r=t.animation;r.enable&&(e.rotate.decay=1-Q(r.decay),e.rotate.velocity=Q(r.speed)/zx*this.#e.retina.reduceFactor,r.sync||(e.rotate.velocity*=g1())),e.rotation=e.rotate.value}isEnabled(e){let t=e.options.rotate;return t?!e.destroyed&&!e.spawning&&(!!t.value||t.animation.enable||t.path):!1}loadOptions(e,...t){D0(e,`rotate`,Rx,...t)}update(e,t){this.isEnabled(e)&&(e.isRotating=!!e.rotate,e.rotate&&(m3(e,e.rotate,!1,b0.none,t),e.rotation=e.rotate.value))}};async function Vx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`rotate`,e=>Promise.resolve(new Bx(e)))})}function Hx(e){let{context:t,radius:n}=e,r=n*Math.SQRT1_2,i=r*2;t.rect(-r,-r,i,i)}var Ux=4,Wx=class{draw(e){Hx(e)}getSidesCount(){return Ux}};async function Gx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`edge`,`square`],()=>Promise.resolve(new Wx))})}var Kx=2,qx={x:0,y:0};function Jx(e){let{context:t,particle:n,radius:r}=e,i=n.sides,a=n.starInset??Kx;t.moveTo(qx.x,qx.y-r);for(let e=0;e<i;e++)t.rotate(Math.PI/i),t.lineTo(qx.x,qx.y-r*a),t.rotate(Math.PI/i),t.lineTo(qx.x,qx.y-r)}var Yx=2,Xx=5,Zx=class{draw(e){Jx(e)}getSidesCount(e){let t=e.shapeData;return Math.round(Q(t?.sides??Xx))}particleInit(e,t){t.starInset=Q(t.shapeData?.inset??Yx)}};async function Qx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`star`],()=>Promise.resolve(new Zx))})}async function $x(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{await Promise.all([H3(e),(async e=>{await Ly(e),await Promise.all([xb(e),f6(e),w6(e),z6(e),Q6(e),sb(e),_b(e),wb(e),kb(e),Nb(e),qb(e),Qb(e),I8(e),ux(e),bx(e)])})(e),W3(e),$3(e),m8(e),j8(e),Ix(e),Gx(e),Qx(e),D8(e),M3(e),Vx(e)])})}var e5=[`text`,`character`,`char`,`multiline-text`],t5=0,n5=0;function r5(e){let{context:t,particle:n,fill:r,stroke:i,radius:a,opacity:o}=e,s=n.shapeData;if(!s)return;let c=s.value;if(n.textLines??=$1(c,n.randomIndexData)?.split(`
`)??[],n.maxTextLength??=n.textLines.length?Math.max(...n.textLines.map(e=>e.length)):n.textLines[t5]?.length??n5,!n.textLines.length||!n.maxTextLength)return;let l=n.textLines,u=s.style??``,d=s.weight??`400`,f=s.font??`Verdana`,p=Math.round(a)*2/(l.length*n.maxTextLength);t.font=`${u} ${d} ${p.toString()}px "${f}"`;let m=t.globalAlpha;t.globalAlpha=o;for(let e=0;e<l.length;e++){let n=l[e];n&&i5(t,n,p,e,r,i)}t.globalAlpha=m}function i5(e,t,n,r,i,a){let o={x:-(t.length*n*Q_),y:n*Q_+r*n};i&&e.fillText(t,o.x,o.y),a&&e.strokeText(t,o.x,o.y)}var a5=0,o5=0,s5=class{draw(e){r5(e)}async init(e){let t=e.actualOptions;if(e5.find(e=>W1(e,t.particles.shape.type))){let e=e5.map(e=>t.particles.shape.options[e]).find(e=>!!e),n=[];Q1(e,e=>{n.push(J3(e.font,e.weight))}),await Promise.all(n)}}particleInit(e,t){if(!t.shape||!e5.includes(t.shape))return;let n=t.shapeData;if(n===void 0)return;let r=n.value;r&&(t.textLines=$1(r,t.randomIndexData)?.split(`
`)??[],t.maxTextLength=t.textLines.length?Math.max(...t.textLines.map(e=>e.length)):t.textLines[a5]?.length??o5)}};async function c5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape(e5,()=>Promise.resolve(new s5))})}var l5;(function(e){e.clockwise=`clockwise`,e.counterClockwise=`counter-clockwise`,e.random=`random`})(l5||={});var u5=class{decay=0;enable=!1;speed=0;sync=!1;load(e){Z(e)||($(this,`enable`,e.enable),w0(this,`speed`,e.speed),w0(this,`decay`,e.decay),$(this,`sync`,e.sync))}},d5=class extends V0{animation=new u5;direction=l5.clockwise;enable=!1;load(e){super.load(e),Z(e)||(this.animation.load(e.animation),$(this,`direction`,e.direction),$(this,`enable`,e.enable))}},f5=360,p5=class{#e;constructor(e){this.#e=e}getTransformValues(e){let t=e.tilt?.enable&&e.tilt;return{b:t?Math.cos(t.value)*t.cosDirection:void 0,c:t?Math.sin(t.value)*t.sinDirection:void 0}}init(e){let t=e.options.tilt;if(!t)return;e.tilt={enable:t.enable,value:O1(Q(t.value)),sinDirection:g1()>=.5?1:-1,cosDirection:g1()>=.5?1:-1,min:0,max:n1};let n=t.direction;switch(n===l5.random&&(n=Math.floor(g1()*2)>0?l5.counterClockwise:l5.clockwise),n){case l5.counterClockwise:case`counterClockwise`:e.tilt.status=C0.decreasing;break;case l5.clockwise:e.tilt.status=C0.increasing}let r=e.options.tilt?.animation;r?.enable&&(e.tilt.decay=1-Q(r.decay),e.tilt.velocity=Q(r.speed)/f5*this.#e.retina.reduceFactor,r.sync||(e.tilt.velocity*=g1()))}isEnabled(e){let t=e.options.tilt?.animation;return!e.destroyed&&!e.spawning&&!!t?.enable}loadOptions(e,...t){D0(e,`tilt`,d5,...t)}update(e,t){this.isEnabled(e)&&e.tilt&&m3(e,e.tilt,!1,b0.none,t)}};async function m5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`tilt`,e=>Promise.resolve(new p5(e)))})}var h5=class{color;enable=!1;frequency=.05;opacity=1;load(e){Z(e)||(e.color!==void 0&&(this.color=P0.create(this.color,e.color)),$(this,`enable`,e.enable),$(this,`frequency`,e.frequency),w0(this,`opacity`,e.opacity))}},g5=class{enable=!1;fillColor;frequency=.05;opacity=1;strokeColor;load(e){Z(e)||(e.fillColor!==void 0&&(this.fillColor=P0.create(this.fillColor,e.fillColor)),e.strokeColor!==void 0&&(this.strokeColor=P0.create(this.strokeColor,e.strokeColor)),$(this,`enable`,e.enable),$(this,`frequency`,e.frequency),w0(this,`opacity`,e.opacity))}},_5=class{links=new h5;particles=new g5;load(e){Z(e)||(this.links.load(e.links),this.particles.load(e.particles))}},v5=class{#e;#t;constructor(e,t){this.#t=e,this.#e=t}getColorStyles(e,t,n,r){let i=e.options,a=this.#e,o=i.twinkle;if(!o)return{};let s=o.particles,c=s.enable&&g1()<s.frequency,l=e.options.zIndex,u=(1-e.zIndexFactor)**l.opacityRate,d=c?Q(s.opacity)*u:r,f=Hv(this.#t,s.fillColor),p=Hv(this.#t,s.strokeColor),m=()=>{if(f)return ty(f,a.hdr,d,a.peakNits,a.hdrMode)},h=()=>{if(p)return ty(p,a.hdr,d,a.peakNits,a.hdrMode)},g=m(),_=h(),v={},y=c&&(!!g||!!_);return v.fill=y?g:void 0,v.stroke=y?_:void 0,v}init(){}isEnabled(e){let t=e.options.twinkle;return t?t.particles.enable:!1}loadOptions(e,...t){D0(e,`twinkle`,_5,...t)}update(){}};async function y5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`twinkle`,t=>Promise.resolve(new v5(e.pluginManager,t)))})}var b5=class{angle=50;move=10;load(e){Z(e)||(w0(this,`angle`,e.angle),w0(this,`move`,e.move))}},x5=class{distance=5;enable=!1;speed=new b5;load(e){if(!Z(e)&&(w0(this,`distance`,e.distance),$(this,`enable`,e.enable),e.speed!==void 0)){if(l1(e.speed))this.speed.load({angle:e.speed});else{let t=e.speed;`min`in t?this.speed.load({angle:t}):this.speed.load(e.speed)}}}},S5=0,C5=60;function w5(e,t,n){let{wobble:r}=t.options,{wobble:i}=t;if(!r?.enable||!i)return;let a=e.retina.reduceFactor,o=i.angleSpeed*n.factor*a,s=i.moveSpeed*n.factor*a*(t.retina.wobbleDistance??S5)/($_/C5),c=n1,{position:l}=t;i.angle+=o,i.angle>c&&(i.angle-=c),l.x+=s*Math.cos(i.angle),l.y+=s*Math.abs(Math.sin(i.angle))}var T5=360,E5=10,D5=0,O5=class{#e;constructor(e){this.#e=e}init(e){let t=e.options.wobble;e.wobble=t?.enable?{angle:g1()*n1,angleSpeed:Q(t.speed.angle)/T5,moveSpeed:Q(t.speed.move)/E5}:{angle:0,angleSpeed:0,moveSpeed:0},e.retina.wobbleDistance=Q(t?.distance??D5)*this.#e.retina.pixelRatio}isEnabled(e){return!e.destroyed&&!e.spawning&&!!e.options.wobble?.enable}loadOptions(e,...t){D0(e,`wobble`,x5,...t)}update(e,t){this.isEnabled(e)&&w5(this.#e,e,t)}};async function k5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`wobble`,e=>Promise.resolve(new O5(e)))})}async function A5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=async e=>{await e4(e),await Promise.all([r4(e),u4(e)])};await Promise.all([(async e=>{await $x(e),await Promise.all([w4(e),N4(e),t2(e),t(e)])})(e),j2(e),V4(e),m5(e),y5(e),k5(e),c5(e)])})}var j5=null;function M5(){return j5||(j5=globalThis.tsParticles||globalThis.__tsParticlesInternals?.engine?.tsParticles,j5)}async function N5(){let e=M5();await A5(e),document.getElementById(`tsparticles`)&&e.init({id:`tsparticles`,background:{color:`transparent`},fullScreen:{enable:!1},particles:{number:{value:80,density:{enable:!0,area:800}},color:{value:[`#60e0ff`,`#977aff`,`#4af2cc`,`#ff6b9d`]},shape:{type:`circle`},opacity:{value:{min:.1,max:.5},animation:{enable:!0,speed:.3,sync:!1}},size:{value:{min:1,max:4},animation:{enable:!0,speed:2,sync:!1}},links:{enable:!0,distance:120,color:`#60e0ff`,opacity:.15,width:1},move:{enable:!0,speed:.5,direction:`none`,random:!0,straight:!1,outModes:{default:`bounce`}}},interactivity:{events:{onHover:{enable:!0,mode:`grab`},onClick:{enable:!0,mode:`push`}},modes:{grab:{distance:180,links:{opacity:.4}},push:{quantity:4}}},detectRetina:!0})}function P5(){let e=M5().dom()[0];if(e)for(let t=0;t<30;t++)e.addParticle({position:{x:50,y:50},velocity:{x:(Math.random()-.5)*10,y:(Math.random()-.5)*10},size:{value:6},life:{duration:1.5},color:{value:[`#ff6b9d`,`#ffd700`,`#60e0ff`]}})}Ni.registerPlugin(Qs);function F5(){Ni.defaults({ease:`power3.out`}),Ni.config({nullTargetWarn:!1}),Ni.timeline({defaults:{duration:1.2,ease:`expo.out`}}).from(`.hero-copy > .tag`,{y:30,opacity:0},.1).from(`.hero-copy > h1`,{y:40,opacity:0},.15).from(`.hero-copy > p`,{y:30,opacity:0},.2).from(`.hero-actions .btn`,{y:30,opacity:0,stagger:.08},.25).from(`.hero-meta > *`,{y:20,opacity:0,stagger:.06},.3).from(`.hero-feature-row span`,{y:20,opacity:0,stagger:.04},.35).from(`.hero-rocket`,{scale:.8,opacity:0,rotation:-5},.2).from(`.starfield`,{opacity:0},0,`<`),Ni.utils.toArray(`section.content-section`).forEach((e,t)=>{let n=e.querySelector(`.section-heading`),r=e.querySelectorAll(`:scope > *:not(.section-heading)`);n&&Ni.from(n.querySelectorAll(`.eyebrow, h2, .section-sub`),{scrollTrigger:{trigger:e,start:`top 80%`},y:30,opacity:0,stagger:.08,duration:.9,ease:`power3.out`}),Ni.from(r,{scrollTrigger:{trigger:e,start:`top 75%`},y:40,opacity:0,stagger:.1,duration:1,ease:`power3.out`})}),Ni.from(`.sim-view`,{scrollTrigger:{trigger:`.sim-layout`,start:`top 85%`},y:60,opacity:0,duration:1.2,ease:`expo.out`}),Ni.to(`.hero-rocket`,{y:`±=20`,x:`±=10`,rotation:`±=3`,duration:4,ease:`sine.inOut`,repeat:-1,yoyo:!0}),Ni.from(`.ticker-item`,{scrollTrigger:{trigger:`.ticker`,start:`top 90%`},x:-50,opacity:0,stagger:.05,duration:.8,ease:`power3.out`})}var I5=new class{constructor(){this.ctx=null,this.enabled=!0,this.volume=.65,this.sounds={},this.init()}init(){document.addEventListener(`click`,()=>this.ensureContext(),{once:!0}),document.addEventListener(`keydown`,()=>this.ensureContext(),{once:!0})}ensureContext(){this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext),this.createSounds())}createSounds(){this.ctx&&(this.sounds.launch=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain(),n=this.ctx.createBiquadFilter();e.type=`sawtooth`,e.frequency.setValueAtTime(80,this.ctx.currentTime),e.frequency.exponentialRampToValueAtTime(220,this.ctx.currentTime+.15),e.frequency.exponentialRampToValueAtTime(60,this.ctx.currentTime+.8),n.type=`lowpass`,n.frequency.setValueAtTime(800,this.ctx.currentTime),n.frequency.exponentialRampToValueAtTime(200,this.ctx.currentTime+.8),t.gain.setValueAtTime(0,this.ctx.currentTime),t.gain.linearRampToValueAtTime(.3*this.volume,this.ctx.currentTime+.02),t.gain.exponentialRampToValueAtTime(.01,this.ctx.currentTime+1.2),e.connect(n).connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+1.3)},this.sounds.fly=()=>{let e=this.ctx.createBufferSource(),t=this.ctx.createBuffer(1,this.ctx.sampleRate*.5,this.ctx.sampleRate),n=t.getChannelData(0);for(let e=0;e<t.length;e++)n[e]=(Math.random()*2-1)*Math.exp(-e/(this.ctx.sampleRate*.1));e.buffer=t;let r=this.ctx.createGain(),i=this.ctx.createBiquadFilter();i.type=`bandpass`,i.frequency.setValueAtTime(1200,this.ctx.currentTime),i.Q.value=2,r.gain.setValueAtTime(.15*this.volume,this.ctx.currentTime),r.gain.exponentialRampToValueAtTime(.01,this.ctx.currentTime+.5),e.connect(i).connect(r).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.6)},this.sounds.impact=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain(),n=this.ctx.createBiquadFilter();e.type=`sine`,e.frequency.setValueAtTime(180,this.ctx.currentTime),e.frequency.exponentialRampToValueAtTime(40,this.ctx.currentTime+.3),n.type=`lowpass`,n.frequency.setValueAtTime(300,this.ctx.currentTime),t.gain.setValueAtTime(.4*this.volume,this.ctx.currentTime),t.gain.exponentialRampToValueAtTime(.01,this.ctx.currentTime+.4),e.connect(n).connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.5)},this.sounds.click=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain();e.type=`square`,e.frequency.setValueAtTime(1200,this.ctx.currentTime),e.frequency.exponentialRampToValueAtTime(800,this.ctx.currentTime+.05),t.gain.setValueAtTime(.08*this.volume,this.ctx.currentTime),t.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.08),e.connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.1)},this.sounds.hover=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain();e.type=`sine`,e.frequency.setValueAtTime(800,this.ctx.currentTime),e.frequency.exponentialRampToValueAtTime(1e3,this.ctx.currentTime+.05),t.gain.setValueAtTime(.04*this.volume,this.ctx.currentTime),t.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.06),e.connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.08)},this.sounds.slide=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain();e.type=`triangle`,e.frequency.setValueAtTime(600,this.ctx.currentTime),t.gain.setValueAtTime(.03*this.volume,this.ctx.currentTime),t.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.04),e.connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.05)},this.sounds.success=()=>{[523.25,659.25,783.99,1046.5].forEach((e,t)=>{let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`sine`,n.frequency.value=e,r.gain.setValueAtTime(0,this.ctx.currentTime+t*.08),r.gain.linearRampToValueAtTime(.12*this.volume,this.ctx.currentTime+t*.08+.02),r.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+t*.08+.3),n.connect(r).connect(this.ctx.destination),n.start(this.ctx.currentTime+t*.08),n.stop(this.ctx.currentTime+t*.08+.4)})})}play(e){if(this.enabled&&this.ctx&&this.sounds[e]){this.ctx.state===`suspended`&&this.ctx.resume();try{this.sounds[e]()}catch(e){console.warn(`Audio playback failed:`,e)}}}setEnabled(e){this.enabled=e;let t=document.getElementById(`soundToggle`),n=document.getElementById(`soundIcon`),r=document.getElementById(`soundLabel`);t&&t.setAttribute(`aria-pressed`,e),n&&(n.textContent=e?`🔊`:`🔇`),r&&(r.textContent=e?`Sonido activado`:`Sonido desactivado`)}setVolume(e){this.volume=Math.max(0,Math.min(1,e/100))}};function L5(){let e=document.getElementById(`soundToggle`),t=document.getElementById(`soundVolume`);e&&e.addEventListener(`click`,()=>{I5.setEnabled(!I5.enabled)}),t&&(t.addEventListener(`input`,()=>{I5.setVolume(t.value)}),I5.setVolume(t.value))}function R5(){let e=document.querySelector(`.graph-wrap`),t=setInterval(()=>{let n=document.getElementById(`launchBtn`),r=document.getElementById(`trajectoryCanvas`);if(n&&r){clearInterval(t),n.addEventListener(`click`,()=>{n.textContent.includes(`Lanzar`)||n.textContent.includes(`Continuar`)?(window.dispatchEvent(new CustomEvent(`sim-launch`)),P5(),e?.classList.add(`is-active`),I5.play(`launch`),Ni.to(`.hero-art`,{x:`±=8`,y:`±=4`,duration:.15,repeat:3,yoyo:!0,ease:`rough({strength: 1, points: 10, taper: "out", randomize: true})`}),setTimeout(()=>I5.play(`fly`),300)):e?.classList.remove(`is-active`)});let r=window.resetAnimation;r&&(window.resetAnimation=function(...t){r.apply(this,t),e?.classList.remove(`is-active`),I5.play(`impact`)});let i=0,a=window.render;a&&(window.render=function(...e){a.apply(this,e);let t=e=>parseFloat((e||`0`).replace(`,`,`.`)),n=t(document.getElementById(`liveTime`)?.textContent)/t(document.getElementById(`timeResult`)?.textContent);!isNaN(n)&&n>0&&(window.dispatchEvent(new CustomEvent(`sim-progress`,{detail:{progress:n}})),i<1&&n>=1&&I5.play(`success`),i=n)})}},100)}function z5(){document.querySelectorAll(`.btn`).forEach(e=>{e.addEventListener(`mousedown`,()=>Ni.to(e,{scale:.96,duration:.1})),e.addEventListener(`mouseup`,()=>{Ni.to(e,{scale:1,duration:.2,ease:`back.out(3)`}),I5.play(`click`)}),e.addEventListener(`mouseleave`,()=>Ni.to(e,{scale:1,duration:.2})),e.addEventListener(`mouseenter`,()=>I5.play(`hover`))});let e=null;document.querySelectorAll(`.how-card, .result-card, .member-card`).forEach(t=>{t.addEventListener(`mousemove`,e=>{let n=t.getBoundingClientRect(),r=(e.clientX-n.left)/n.width-.5,i=(e.clientY-n.top)/n.height-.5;Ni.to(t,{rotationY:r*8,rotationX:-i*8,transformPerspective:1e3,duration:.3,ease:`power2.out`})}),t.addEventListener(`mouseenter`,()=>{e||=(I5.play(`hover`),setTimeout(()=>e=null,300))}),t.addEventListener(`mouseleave`,()=>Ni.to(t,{rotationY:0,rotationX:0,duration:.5,ease:`elastic.out(1, 0.5)`}))}),document.querySelectorAll(`input[type="range"]`).forEach(e=>{e.addEventListener(`input`,()=>{e.querySelector(`::-webkit-slider-thumb`),Ni.to(e,{boxShadow:`0 0 20px #60e0ff66`,duration:.1}),clearTimeout(e._glowTimeout),e._glowTimeout=setTimeout(()=>Ni.to(e,{boxShadow:`none`,duration:.5}),300),e._slideSoundTimeout||=(I5.play(`slide`),setTimeout(()=>e._slideSoundTimeout=null,100))})}),document.querySelectorAll(`.nav-links a`).forEach(e=>{e.style.position=`relative`,e.style.overflow=`hidden`;let t=document.createElement(`span`);t.style.cssText=`
      position:absolute; bottom:0; left:0; width:100%; height:2px;
      background:linear-gradient(90deg,#60e0ff,#977aff);
      transform:scaleX(0); transform-origin:right;
      transition:transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `,e.appendChild(t),e.addEventListener(`mouseenter`,()=>{t.style.transformOrigin=`left`,t.style.transform=`scaleX(1)`,I5.play(`hover`)}),e.addEventListener(`mouseleave`,()=>{t.style.transformOrigin=`right`,t.style.transform=`scaleX(0)`})})}function B5(){if(window.matchMedia(`(pointer: coarse)`).matches)return;let e=document.createElement(`div`);e.className=`brutal-cursor`,e.style.cssText=`
    position:fixed; top:0; left:0; width:32px; height:32px;
    border:2px solid #60e0ff; border-radius:50%;
    pointer-events:none; z-index:9999;
    transform:translate(-50%,-50%);
    transition:width 0.2s,height 0.2s,border-color 0.2s,background 0.2s;
    mix-blend-mode:difference;
  `,document.body.appendChild(e);let t=document.createElement(`div`);t.style.cssText=`
    width:8px; height:8px; border-radius:50%;
    background:#60e0ff; margin:10px;
    transition:transform 0.15s;
  `,e.appendChild(t);let n=0,r=0,i=0,a=0;document.addEventListener(`mousemove`,e=>{n=e.clientX,r=e.clientY});function o(){i+=(n-i)*.2,a+=(r-a)*.2,e.style.left=i+`px`,e.style.top=a+`px`,requestAnimationFrame(o)}o(),document.querySelectorAll(`a, button, .btn, input[type="range"], .preset, .sim-view, .how-card, .result-card, .member-card`).forEach(n=>{n.addEventListener(`mouseenter`,()=>{e.style.width=`56px`,e.style.height=`56px`,e.style.borderColor=`#977aff`,e.style.background=`rgba(151, 122, 255, 0.1)`,t.style.transform=`scale(1.5)`}),n.addEventListener(`mouseleave`,()=>{e.style.width=`32px`,e.style.height=`32px`,e.style.borderColor=`#60e0ff`,e.style.background=`transparent`,t.style.transform=`scale(1)`})})}function V5(e){let t=document.querySelector(`.hero`),n=document.querySelector(`.hero-rocket`),r=document.querySelector(`.starfield`);t&&n&&e.on(`scroll`,({scroll:e})=>{let i=t.getBoundingClientRect();if(i.bottom<0)return;let a=1-i.top/(i.height+window.innerHeight),o=Math.max(0,Math.min(1,a));Ni.set(n,{y:`+=${o*40}`,rotation:o*5,scale:1-o*.15}),r&&Ni.set(r,{y:o*100});let s=t.querySelector(`.hero-copy`);s&&Ni.set(s,{opacity:1-o*.6,y:o*30})})}function H5(e){let t=document.createElement(`div`);t.style.cssText=`
    position:fixed;top:0;left:0;height:3px;z-index:9999;
    background:linear-gradient(90deg,#60e0ff,#977aff,#4af2cc);
    transform-origin:left;transform:scaleX(0);
    box-shadow:0 0 20px #60e0ff,0 0 40px #977aff;
    pointer-events:none;
  `,document.body.appendChild(t),e.on(`scroll`,({scroll:e,limit:n})=>{let r=n>0?e/n:0;t.style.transform=`scaleX(${r})`})}function U5(){window.matchMedia(`(pointer: coarse)`).matches||document.querySelectorAll(`.btn, .preset, .graph-fit-btn`).forEach(e=>{let t=null;e.addEventListener(`mousemove`,n=>{t||=e.getBoundingClientRect();let r=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2;Ni.to(e,{x:r*.3,y:i*.3,duration:.3,ease:`power2.out`})}),e.addEventListener(`mouseleave`,()=>{t=null,Ni.to(e,{x:0,y:0,duration:.5,ease:`elastic.out(1, 0.5)`})})})}function W5(){let e=document.getElementById(`themeToggle`);if(!e)return;let t=localStorage.getItem(`theme`),n=window.matchMedia(`(prefers-color-scheme: dark)`).matches,r=t||(n?`dark`:`light`);document.documentElement.setAttribute(`data-theme`,r),e.setAttribute(`aria-pressed`,r===`dark`),e.addEventListener(`click`,()=>{let t=document.documentElement.getAttribute(`data-theme`)===`dark`?`light`:`dark`;document.documentElement.setAttribute(`data-theme`,t),localStorage.setItem(`theme`,t),e.setAttribute(`aria-pressed`,t===`dark`),window.dispatchEvent(new CustomEvent(`theme-change`,{detail:{theme:t}}))}),window.matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,t=>{if(!localStorage.getItem(`theme`)){let n=t.matches?`dark`:`light`;document.documentElement.setAttribute(`data-theme`,n),e.setAttribute(`aria-pressed`,n===`dark`)}})}function G5(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}Ni.registerPlugin(Qs);var K5=new v({duration:1.4,easing:e=>1-(1-e)**4,smooth:!0,smoothTouch:!1,lerp:.08});function q5(e){K5.raf(e),requestAnimationFrame(q5)}requestAnimationFrame(q5),K5.on(`scroll`,Qs.update),Ni.ticker.add(e=>K5.raf(e*1e3)),Ni.ticker.lagSmoothing(0),(async function(){W5(),G5()?document.documentElement.classList.add(`reduce-motion`):(new R_,B_(G5),new V_,await N5(),F5(),z5(),B5(),V5(K5),H5(K5),U5(),L5(),R5(),console.log(`%c🚀 BRUTAL CORE ACTIVO`,`font-size:16px;color:#60e0ff;font-weight:bold`),console.log(`%cThree.js + tsParticles + Lenis + GSAP + Web Audio`,`color:#977aff`))})(),window.__BRUTAL_CORE__={audioEngine:I5,lenis:K5,gsap:Ni,ScrollTrigger:Qs};export{$1 as A,g1 as B,m0 as C,n0 as D,Q1 as E,A1 as F,o1 as G,b1 as H,j1 as I,Q_ as J,X_ as K,v1 as L,U1 as M,V1 as N,t0 as O,z1 as P,E1 as R,F0 as S,Y1 as T,p1 as U,Q as V,l1 as W,e1 as X,$_ as Y,Z_ as Z,ty as _,Cy as a,Bv as b,wy as c,ky as d,Dy as f,ry as g,hy as h,Sy as i,e0 as j,K1 as k,Ay as l,_y as m,I2 as n,Ty as o,yy as p,n1 as q,Ky as r,Ey as s,R2 as t,Oy as u,Xv as v,l0 as w,Y0 as x,Hv as y,T1 as z};