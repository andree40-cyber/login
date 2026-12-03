var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),(()=>{let e=e=>document.getElementById(e),t=e(`pageLoader`),n=performance.now();function r(){if(!t)return;let e=Math.max(0,600-(performance.now()-n));window.setTimeout(()=>{t.classList.add(`is-hidden`),t.setAttribute(`aria-hidden`,`true`),window.setTimeout(()=>t.remove(),400)},e)}document.readyState===`complete`?r():window.addEventListener(`load`,r,{once:!0}),window.setTimeout(r,5e3);let i=e(`velocity`),a=e(`angle`),o=e(`gravity`),s=e(`targetHeight`),c=e(`targetTime`),l=e(`fitGraphBtn`),u=e(`trajectoryCanvas`),d=u.getContext(`2d`),f=e(`launchBtn`),p=e(`launchText`),m=e(`resetBtn`),h=e(`simStatus`),g=e(`playbackSpeed`),_=(e,t=2)=>Number(e).toLocaleString(`es-PE`,{minimumFractionDigits:t,maximumFractionDigits:t}),v,y=0,b=!1,x=0,S=0,C=1700,w=!1,T=!1,E=0,D=0,O=(()=>{let e=Math.PI/4,t=9.81;return{g:t,vx:50*Math.cos(e),vy:50*Math.sin(e),T:100*Math.sin(e)/t}})(),k=new Image;k.addEventListener(`load`,()=>be()),k.src=document.querySelector(`.hero-rocket`).src;let A=600,j=370,M=e(`soundToggle`),N=e(`soundVolume`),P=e(`soundIcon`),F=e(`soundLabel`),I=e(`audioHint`),ee=window.AudioContext||window.webkitAudioContext,te=e(`simControls`),ne=e(`controlsIndicator`),re=!0,L=null,ie=null,R=null,ae=null,oe=null,se=Array.from(te.querySelectorAll(`input, select, button`)).filter(e=>e!==f&&e!==m);ee||(M.disabled=!0,M.setAttribute(`aria-label`,`El navegador no admite audio`),I.textContent=`El navegador no admite Web Audio; la simulación funciona igualmente sin sonido.`);function z(){M.setAttribute(`aria-pressed`,String(re)),F.textContent=re?`Sonido activado`:`Sonido silenciado`,P.textContent=re?`🔊`:`🔇`,N.disabled=!re,H(N)}function ce(e){se.forEach(t=>{t.disabled=t===M?e||!ee:t===N?e||!re:e}),te.classList.toggle(`is-flight-locked`,e),ne.textContent=e?`BLOQUEADO`:`ACTIVO`}function le(){if(!ee)return null;try{if(!L){L=new ee,ie=L.createGain(),ie.gain.value=.36*Number(N.value)/100,ie.connect(L.destination),oe=L.createBuffer(1,Math.ceil(L.sampleRate*2),L.sampleRate);let e=oe.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}return L.state===`suspended`&&L.resume().catch(()=>{}),L}catch{return I.textContent=`No fue posible iniciar el audio en este navegador.`,null}}function B(e,t,n,r,i,a,o){let s=L,c=s.createOscillator(),l=s.createGain();c.type=t,c.frequency.setValueAtTime(Math.max(20,n),i),c.frequency.exponentialRampToValueAtTime(Math.max(20,r),i+a),l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(o,i+.045),l.gain.exponentialRampToValueAtTime(1e-4,i+a),c.connect(l),l.connect(e),c.start(i),c.stop(i+a+.025)}function ue(e,t,n,r,i,a,o){let s=L,c=s.createBufferSource(),l=s.createBiquadFilter(),u=s.createGain();c.buffer=oe,l.type=t,l.Q.value=.7,l.frequency.setValueAtTime(Math.max(30,n),i),l.frequency.exponentialRampToValueAtTime(Math.max(30,r),i+a),u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(o,i+Math.min(.08,a*.17)),u.gain.exponentialRampToValueAtTime(1e-4,i+a),c.connect(l),l.connect(u),u.connect(e),c.start(i),c.stop(i+a+.02)}function de(e){let t=L.currentTime+.012;ue(e,`lowpass`,220,1900,t,1.7,.78),B(e,`sawtooth`,65,160,t,1.35,.23),B(e,`sine`,95,48,t,.62,.36)}function V(e){let t=L,n=t.currentTime,r=t.createBufferSource(),i=t.createBiquadFilter(),a=t.createGain();r.buffer=oe,r.loop=!0,i.type=`bandpass`,i.frequency.value=900,i.Q.value=.54,a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.22,n+.55),r.connect(i),i.connect(a),a.connect(e);let o=t.createOscillator(),s=t.createGain();o.type=`triangle`,o.frequency.value=380,s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(.016,n+.55),o.connect(s),s.connect(e),r.start(n),o.start(n),ae={source:r,gain:a,filter:i,whine:o,whineGain:s}}function fe(){if(!ae||!L)return;let e=L.currentTime,t=ae;for(let n of[t.gain,t.whineGain]){let t=Math.max(1e-4,n.gain.value);n.gain.cancelScheduledValues(e),n.gain.setValueAtTime(t,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.16)}try{t.source.stop(e+.19),t.whine.stop(e+.19)}catch{}ae=null}function pe(){if(L&&(fe(),R)){let e=L.currentTime,t=R.gain;t.cancelScheduledValues(e),t.setValueAtTime(Math.max(1e-4,t.value),e),t.exponentialRampToValueAtTime(1e-4,e+.13),R=null}}function me(e){if(!re)return;let t=le();t&&(pe(),R=t.createGain(),R.gain.value=1,R.connect(ie),e&&de(R),V(R),I.textContent=e?`🚀 ¡Despegue! Sonido del motor encendido.`:`💨 Sonido del viento durante el vuelo.`)}function he(){if(!ae||!L||!re)return;let e=L.currentTime,t=Number(g.value),n=.12+.11*Math.sin(Math.PI*y);ae.gain.gain.setTargetAtTime(n,e,.12),ae.filter.frequency.setTargetAtTime(650+350*y+t*90,e,.16),ae.whine.frequency.setTargetAtTime(320+t*75+y*210,e,.19),y>.2&&y<.95&&(I.textContent=`💨 En el aire: se escucha el viento mientras el cohete avanza.`)}function ge(){if(!re||!R||!L)return;fe();let e=L.currentTime+.012;ue(R,`lowpass`,4500,160,e,1.5,1.02),ue(R,`highpass`,2600,600,e,.26,.48),B(R,`sine`,125,33,e,.84,.7),B(R,`triangle`,280,57,e,.48,.19),I.textContent=`💥 ¡Impacto! El proyectil ha llegado al suelo.`}M.addEventListener(`click`,()=>{re=!re,re?(I.textContent=`🔊 Sonido activado: despegue, vuelo e impacto.`,b&&me(!1)):(pe(),I.textContent=`🔇 Efectos silenciados. La simulación sigue funcionando.`),z()}),N.addEventListener(`input`,()=>{H(N),ie&&L&&ie.gain.setTargetAtTime(.36*Number(N.value)/100,L.currentTime,.035)}),z();function H(e){let t=Number(e.min),n=Number(e.max),r=Number(e.value);e.style.setProperty(`--fill`,`${(r-t)/(n-t)*100}%`)}function _e(){let e=Number(i.value),t=Number(a.value)*Math.PI/180,n=Number(o.value),r=e*Math.cos(t),s=e*Math.sin(t),c=2*s/n;return{v:e,theta:t,g:n,vx:r,vy:s,T:c,R:r*c,H:s*s/(2*n)}}function ve(){v=_e(),e(`velocityValue`).textContent=`${_(v.v,1)} m/s`,e(`angleValue`).textContent=`${a.value}°`,e(`gravityValue`).textContent=`${_(o.value)} m/s²`,e(`rangeResult`).textContent=_(v.R),e(`heightResult`).textContent=_(v.H),e(`timeResult`).textContent=_(v.T);let t=Math.sin(v.theta),n=Number(i.min),r=Number(i.max),l=(n*t)**2/(2*v.g),u=(r*t)**2/(2*v.g),d=2*n*t/v.g,f=2*r*t/v.g;s.min=String(l),s.max=String(u),c.min=String(d),c.max=String(f),s.value=String(v.H),c.value=String(v.T),e(`targetHeightValue`).textContent=`${_(v.H)} m`,e(`targetTimeValue`).textContent=`${_(v.T)} s`,e(`heightMinLabel`).textContent=`${_(l,l<10?2:0)} m`,e(`heightMaxLabel`).textContent=`${_(u,u<10?2:0)} m`,e(`timeMinLabel`).textContent=`${_(d)} s`,e(`timeMaxLabel`).textContent=`${_(f)} s`,[i,a,o,s,c].forEach(H),document.querySelectorAll(`[data-gravity]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(Math.abs(Number(e.dataset.gravity)-v.g)<.02))})}function U(){E=Math.max(50,v.R*1.22),D=Math.max(15,v.H*1.37)}function W(){!E||!D?U():(E=Math.max(E,v.R*1.12),D=Math.max(D,v.H*1.19))}function ye(e){return{x:v.vx*e,y:Math.max(0,v.vy*e-.5*v.g*e*e)}}function G(){let e=u.getBoundingClientRect(),t=Math.max(200,e.width),n=Math.max(190,e.height),r=Math.min(window.devicePixelRatio||1,2);A=t,j=n,u.width=Math.round(t*r),u.height=Math.round(n*r),d.setTransform(r,0,0,r,0,0),be()}function K(e,t,n,r){if(d.save(),d.translate(e,t),d.rotate(n+Math.PI/4),k.complete&&k.naturalWidth){let e=A<450?58:80,t=e*k.naturalHeight/k.naturalWidth;d.shadowColor=`#fc658b`,d.shadowBlur=10,d.drawImage(k,-e*.52,-t*.5,e,t)}else d.fillStyle=`#ff637d`,d.beginPath(),d.arc(0,0,5,0,Math.PI*2),d.fill();d.restore()}function be(){if(!d||!v)return;d.clearRect(0,0,A,j);let t={left:A<450?37:54,right:26,top:57,bottom:51},n=A-t.left-t.right,r=j-t.top-t.bottom,i=j-t.bottom,a=Math.max(1,E),o=Math.max(1,D),s=!b&&y===0&&T?.48:y,c=e=>t.left+e/a*n,l=e=>i-e/o*r;d.font=`10px system-ui, sans-serif`,d.textAlign=`right`,d.textBaseline=`middle`;for(let e=0;e<=4;e++){let n=t.top+e/4*r;d.strokeStyle=`#7b99ce17`,d.lineWidth=1,d.setLineDash([3,7]),d.beginPath(),d.moveTo(t.left,n),d.lineTo(A-t.right,n),d.stroke(),d.fillStyle=`#6f87ae`,d.fillText(_(o*(1-e/4),0),t.left-8,n)}d.textAlign=`center`,d.textBaseline=`top`;for(let e=0;e<=5;e++){let r=t.left+e/5*n;d.strokeStyle=`#7b99ce13`,d.beginPath(),d.moveTo(r,t.top),d.lineTo(r,i),d.stroke(),d.fillStyle=`#6f87ae`,d.fillText(_(a*e/5,0),r,i+14)}d.setLineDash([]),d.save(),d.beginPath(),d.setLineDash([2,8]),d.strokeStyle=`#8baac65a`,d.lineWidth=1.4;for(let e=0;e<=130;e++){let t=O.T*e/130,n=O.vx*t,r=Math.max(0,O.vy*t-.5*O.g*t*t);e?d.lineTo(c(n),l(r)):d.moveTo(c(n),l(r))}d.stroke(),d.restore(),d.strokeStyle=`#476c97`,d.lineWidth=1.2,d.beginPath(),d.moveTo(t.left,i),d.lineTo(A-t.right,i),d.stroke();let u=ye(v.T/2),f=c(u.x),p=l(u.y),m=c(v.R);d.setLineDash([4,5]),d.strokeStyle=`#967ddd75`,d.beginPath(),d.moveTo(f,p),d.lineTo(f,i),d.stroke(),d.setLineDash([]),d.fillStyle=`#c09dff`,d.beginPath(),d.arc(f,p,4.5,0,Math.PI*2),d.fill(),d.font=`bold 10px system-ui, sans-serif`,d.fillStyle=`#c2afff`,d.textAlign=`center`,d.fillText(`ALTURA MÁX.`,f,Math.max(t.top-10,p-20)),d.strokeStyle=`#4376d5a0`,d.lineWidth=2,d.setLineDash([4,5]),d.beginPath();for(let e=0;e<=190;e++){let t=ye(v.T*e/190);e?d.lineTo(c(t.x),l(t.y)):d.moveTo(c(t.x),l(t.y))}d.stroke(),d.setLineDash([]);let h=d.createLinearGradient(t.left,i,m,p);h.addColorStop(0,`#5fbdff`),h.addColorStop(.55,`#85deff`),h.addColorStop(1,`#ad97ff`),d.beginPath();for(let e=0;e<=Math.max(1,Math.round(190*s));e++){let t=ye(v.T*Math.min(e/190,s));e?d.lineTo(c(t.x),l(t.y)):d.moveTo(c(t.x),l(t.y))}if(s>0){let e=ye(v.T*s);d.lineTo(c(e.x),l(e.y))}if(d.strokeStyle=h,d.lineWidth=3.4,d.shadowColor=`#4bc7ff`,d.shadowBlur=9,d.stroke(),d.shadowBlur=0,d.fillStyle=`#71d6ff`,d.beginPath(),d.arc(t.left,i,4.5,0,Math.PI*2),d.fill(),d.font=`bold 10px system-ui, sans-serif`,d.textAlign=`left`,d.fillStyle=`#7edaff`,d.fillText(`INICIO`,t.left,i-20),d.fillStyle=`#64e2b8`,d.beginPath(),d.arc(m,i,5,0,Math.PI*2),d.fill(),d.textAlign=`right`,d.fillStyle=`#79e6c3`,d.fillText(`IMPACTO`,Math.min(A-8,m),i-20),s<1){if(w){let e=v.T*s,t=ye(e),i=v.vx*n/a,u=-(v.vy-v.g*e)*r/o;K(c(t.x),l(t.y),Math.atan2(u,i),s)}}else d.strokeStyle=`#76ecc3`,d.lineWidth=2,d.beginPath(),d.arc(m,i,10,0,Math.PI*2),d.stroke();let g=ye(v.T*s);e(`liveTime`).textContent=`${_(v.T*s)} s`,e(`liveHeight`).textContent=`${_(g.y)} m`,e(`liveTimeLabel`).textContent=T&&!b&&y===0?`Tiempo estimado`:`Tiempo transcurrido`,e(`liveHeightLabel`).textContent=T&&!b&&y===0?`Altura prevista`:`Altura actual`}function xe(){b?(p.textContent=`Pausar simulación`,h.textContent=`EN VUELO`):y>=1?(p.textContent=`Lanzar proyectil`,h.textContent=`VUELO COMPLETADO`):y>0?(p.textContent=`Continuar simulación`,h.textContent=`EN PAUSA`):T?(p.textContent=`Lanzar proyectil`,h.textContent=`AJUSTANDO EN VIVO`):(p.textContent=`Lanzar proyectil`,h.textContent=`LISTO PARA LANZAR`),ce(b),h.style.color=b?`#79dbff`:`#78e1cb`}function Se(){b=!1,cancelAnimationFrame(x),x=0,S=0,xe()}function Ce(){pe(),Se(),y=0,T=!1,w=!1,be(),xe(),I.textContent=re?`🔊 Audio listo: despegue, viento e impacto.`:`🔇 Efectos silenciados.`}function we(e){if(!b)return;let t=S?Math.min(e-S,80):0;S=e,y=Math.min(1,y+t/C*Number(g.value)),be(),he(),y>=1?(ge(),Se()):x=requestAnimationFrame(we)}function Te(){ve(),W(),b||(w=!1),y>=1&&(y=0),!b&&y===0&&(T=!0),be(),xe(),b&&he()}[i,a,o].forEach(e=>e.addEventListener(`input`,Te)),s.addEventListener(`input`,()=>{let e=Number(a.value)*Math.PI/180,t=Number(o.value),n=Math.sqrt(2*t*Number(s.value))/Math.sin(e);i.value=String(Math.min(Number(i.max),Math.max(Number(i.min),n))),Te()}),c.addEventListener(`input`,()=>{let e=Number(a.value)*Math.PI/180,t=Number(o.value)*Number(c.value)/(2*Math.sin(e));i.value=String(Math.min(Number(i.max),Math.max(Number(i.min),t))),Te()}),document.querySelectorAll(`[data-gravity]`).forEach(e=>e.addEventListener(`click`,()=>{o.value=e.dataset.gravity,Te()})),l.addEventListener(`click`,()=>{U(),be()}),f.addEventListener(`click`,()=>{if(b){pe(),Se(),I.textContent=`⏸ Simulación y sonido en pausa.`;return}let e=y<=0||y>=1;y>=1&&(y=0),e&&(C=Math.min(14e3,Math.max(1700,v.T*860))),w=!0,T=!1,me(e),b=!0,S=0,xe(),be(),x=requestAnimationFrame(we)}),m.addEventListener(`click`,Ce),ve(),U(),xe(),`ResizeObserver`in window?new ResizeObserver(G).observe(e(`graphWrap`)):window.addEventListener(`resize`,G),requestAnimationFrame(G);let Ee=e(`menuToggle`),De=e(`navLinks`);if(Ee.addEventListener(`click`,()=>{let e=De.classList.toggle(`open`);Ee.setAttribute(`aria-expanded`,String(e)),Ee.setAttribute(`aria-label`,e?`Cerrar menú`:`Abrir menú`)}),De.querySelectorAll(`a`).forEach(e=>e.addEventListener(`click`,()=>{De.classList.remove(`open`),Ee.setAttribute(`aria-expanded`,`false`)})),`IntersectionObserver`in window){let e=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&(t.target.classList.add(`visible`),e.unobserve(t.target))}),{threshold:.08});document.querySelectorAll(`.reveal`).forEach(t=>e.observe(t))}else document.querySelectorAll(`.reveal`).forEach(e=>e.classList.add(`visible`));if(`IntersectionObserver`in window){let e=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&document.querySelectorAll(`.nav-links a`).forEach(t=>t.classList.toggle(`active`,t.getAttribute(`href`)===`#`+e.target.id))}),{rootMargin:`-28% 0px -64% 0px`});document.querySelectorAll(`main section[id]`).forEach(t=>e.observe(t))}})();var n=`1.3.30`;function r(e,t,n){return Math.max(e,Math.min(t,n))}function i(e,t,n){return(1-n)*e+n*t}function a(e,t,n,r){return i(e,t,1-Math.exp(-n*r))}function o(e,t){return(e%t+t)%t}var s=.05,c=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=r(0,this.currentTime/this.duration,1);t=n>=1;let i=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=a(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<s&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function l(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var u=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=l(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},d=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},f=100/6,p={passive:!1};function m(e,t){return e===1?f:e===2?t:1}var h=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new d;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,p),this.element.addEventListener(`touchstart`,this.onTouchStart,p),this.element.addEventListener(`touchmove`,this.onTouchMove,p),this.element.addEventListener(`touchend`,this.onTouchEnd,p)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,p),this.element.removeEventListener(`touchstart`,this.onTouchStart,p),this.element.removeEventListener(`touchmove`,this.onTouchMove,p),this.element.removeEventListener(`touchend`,this.onTouchEnd,p)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:n,deltaMode:r}=e,i=m(r,this.window.width),a=m(r,this.window.height);t*=i,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:t,deltaY:n,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},g=e=>Math.min(1,1.001-2**(-10*e)),_=new WeakMap,v=class e{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new c;emitter=new d;dimensions;virtualScroll;static get(e){return _.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:r=e,smoothWheel:i=!0,syncTouch:a=!1,syncTouchLerp:o=.075,touchInertiaExponent:s=1.7,duration:c,easing:l,lerp:d=.1,infinite:f=!1,orientation:p=`vertical`,gestureOrientation:m=p===`horizontal`?`both`:`vertical`,touchMultiplier:v=1,wheelMultiplier:y=1,autoResize:b=!0,prevent:x,virtualScroll:S,overscroll:C=!0,autoRaf:w=!1,anchors:T=!1,autoToggle:E=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:O=!1,naiveDimensions:k=O,stopInertiaOnNavigate:A=!1,respectReducedMotion:j=!0}={}){window.lenisVersion=n,window.lenis||(window.lenis={}),window.lenis.version=n,p===`horizontal`&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),e&&e!==document.documentElement||(e=window),typeof c==`number`&&typeof l!=`function`?l=g:typeof l==`function`&&typeof c!=`number`&&(c=1),this.options={wrapper:e,content:t,eventsTarget:r,smoothWheel:i,syncTouch:a,syncTouchLerp:o,touchInertiaExponent:s,duration:c,easing:l,lerp:d,infinite:f,gestureOrientation:m,orientation:p,touchMultiplier:v,wheelMultiplier:y,autoResize:b,prevent:x,virtualScroll:S,overscroll:C,autoRaf:w,anchors:T,autoToggle:E,allowNestedScroll:D,naiveDimensions:k,stopInertiaOnNavigate:A,respectReducedMotion:j},this.dimensions=new u(e,t,{autoResize:b}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new h(r,{touchMultiplier:v,wheelMultiplier:y}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),_.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),_.get(this.rootElement)===this&&_.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,n=decodeURIComponent(e.hash);this.scrollTo(n,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.internalReset()};onPointerDown=e=>{e.button===1&&this.internalReset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=e=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let i=r.type.includes(`touch`),a=r.type.includes(`wheel`);if(i&&this.isIos&&(r.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=r.type===`touchstart`||r.type===`touchmove`;let o=t===0&&n===0;if(this.options.syncTouch&&i&&r.type===`touchstart`&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}let s=this.options.gestureOrientation===`vertical`&&n===0||this.options.gestureOrientation===`horizontal`&&t===0,c=this.options.allowNestedScroll===`smooth`;if(o||s&&!c)return;let l=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`;if(this._adopter&&l!==(this.isHorizontal?`horizontal`:`vertical`))return;let u=r.composedPath();u=u.slice(0,u.indexOf(this.rootElement));let d=this.options.prevent,f=e=>typeof d==`function`&&d?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||l===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||l===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||i&&e.hasAttribute?.(`data-lenis-prevent-touch`)||a&&e.hasAttribute?.(`data-lenis-prevent-wheel`),p=u.find(e=>e instanceof HTMLElement&&(f(e)||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:n})));if(p){c&&(a&&this.options.smoothWheel||i&&this.options.syncTouch)&&!u.slice(u.indexOf(p)).some(e=>e instanceof HTMLElement&&f(e))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(s)return;let m=this.options.syncTouch&&i||this.options.smoothWheel&&a,h=!m&&r.type===`touchmove`&&!r.cancelable;if(this.isStopped||this.isLocked&&!h){r.cancelable&&r.preventDefault();return}if(!m){this.isScrolling=`native`,this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation===`both`?g=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation===`horizontal`&&(g=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let _=i&&this.options.syncTouch,v=i&&r.type===`touchend`;v&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,..._?{lerp:v?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();this.options.autoRaf&&this._rafId===null&&(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:a=!0,lerp:o=a?this.options.lerp:void 0,duration:s=a?this.options.duration:void 0,easing:c=a?this.options.easing:void 0,onStart:l,onComplete:u,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(a?n=!0:(o=1,s=void 0,c=void 0)),(this.isStopped||this._isLocked)&&!d)return;let p=e,m=t;if(typeof p==`string`&&[`top`,`left`,`start`,`#`].includes(p))p=0;else if(typeof p==`string`&&[`bottom`,`right`,`end`].includes(p))p=this.limit;else{let e=null;if(typeof p==`string`?(e=p.startsWith(`#`)?document.getElementById(p.slice(1)):document.querySelector(p),e||(p===`#top`?p=0:console.warn(`Lenis: Target not found`,p))):p instanceof Element&&(e=p),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);p=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof p==`number`){if(p+=m,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let e=p-this.animatedScroll;e>this.limit/2?p-=this.limit:e<-this.limit/2&&(p+=this.limit)}}else p=r(0,p,this.limit);p===this.targetScroll?(l?.(this),u?.(this)):(this.userData=f??{},n?(this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(a||(this.targetScroll=p),typeof s==`number`&&typeof c!=`function`?c=g:typeof c==`function`&&typeof s!=`number`&&(s=1),this.animate.fromTo(this.animatedScroll,p,{duration:s,easing:c,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling=`smooth`,l?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),a&&(this.targetScroll=e),t||this.emit(),t&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(_.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(t,n){let r=getComputedStyle(t),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&t.scrollWidth>t.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new e({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),n.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?o(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};function y(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function b(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var x={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},S={duration:.5,overwrite:!1,delay:0},C,w,T,E=1e8,D=1/E,O=Math.PI*2,k=O/4,A=0,j=Math.sqrt,M=Math.cos,N=Math.sin,P=function(e){return typeof e==`string`},F=function(e){return typeof e==`function`},I=function(e){return typeof e==`number`},ee=function(e){return e===void 0},te=function(e){return typeof e==`object`},ne=function(e){return e!==!1},re=function(){return typeof window<`u`},L=function(e){return F(e)||P(e)},ie=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},R=Array.isArray,ae=/random\([^)]+\)/g,oe=/,\s*/g,se=/(?:-?\.?\d|\.)+/gi,z=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ce=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,le=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,B=/[+-]=-?[.\d]+/,ue=/[^,'"\[\]\s]+/gi,de=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,V,fe,pe,me,he={},ge={},H,_e=function(e){return(ge=Ge(e,he))&&dr},ve=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},U=function(e,t){return!t&&console.warn(e)},W=function(e,t){return e&&(he[e]=t)&&ge&&(ge[e]=t)||he},ye=function(){return 0},G={suppressEvents:!0,isStart:!0,kill:!1},K={suppressEvents:!0,kill:!1},be={suppressEvents:!0},xe={},Se=[],Ce={},we,Te={},Ee={},De=30,Oe=[],ke=``,Ae=function(e){var t=e[0],n,r;if(te(t)||F(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Oe.length;r--&&!Oe[r].targetTest(t););n=Oe[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new xn(e[r],n)))||e.splice(r,1);return e},je=function(e){return e._gsap||Ae(Ot(e))[0]._gsap},Me=function(e,t,n){return(n=e[t])&&F(n)?e[t]():ee(n)&&e.getAttribute&&e.getAttribute(t)||n},Ne=function(e,t){return(e=e.split(`,`)).forEach(t)||e},Pe=function(e){return Math.round(e*1e5)/1e5||0},Fe=function(e){return Math.round(e*1e7)/1e7||0},Ie=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Le=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Re=function(){var e=Se.length,t=Se.slice(0),n,r;for(Ce={},Se.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},ze=function(e){return!!(e._initted||e._startAt||e.add)},Be=function(e,t,n,r){Se.length&&!w&&Re(),e.render(t,n,r||!!(w&&t<0&&ze(e))),Se.length&&!w&&Re()},Ve=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(ue).length<2?t:P(e)?e.trim():e},He=function(e){return e},Ue=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},We=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},Ge=function(e,t){for(var n in t)e[n]=t[n];return e},Ke=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=te(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},qe=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Je=function(e){var t=e.parent||V,n=e.keyframes?We(R(e.keyframes)):Ue;if(ne(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Ye=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Xe=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Ze=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},Qe=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},$e=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},et=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},tt=function(e,t,n,r){return e._startAt&&(w?e._startAt.revert(K):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},nt=function e(t){return!t||t._ts&&e(t.parent)},rt=function(e){return e._repeat?it(e._tTime,e=e.duration()+e._rDelay)*e:0},it=function(e,t){var n=Math.floor(e=Fe(e/t));return e&&n===e?n-1:n},at=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ot=function(e){return e._end=Fe(e._start+(e._tDur/Math.abs(e._ts||e._rts||D)||0))},st=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Fe(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ot(e),n._dirty||$e(n,e)),e},ct=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=at(e.rawTime(),t),(!t._dur||St(0,t.totalDuration(),n)-t._tTime>D)&&t.render(n,!0)),$e(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-D}},lt=function(e,t,n,r){return t.parent&&Qe(t),t._start=Fe((I(n)?n:!n&&pt(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==V?yt(e,n,t):e._time)+t._delay),t._end=Fe(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Xe(e,t,`_first`,`_last`,e._sort?`_start`:0),pt(t)||(e._recent=t),r||ct(e,t),e._ts<0&&st(e,e._tTime),e},ut=function(e,t){return(he.ScrollTrigger||ve(`scrollTrigger`,t))&&he.ScrollTrigger.create(t,e)},dt=function(e,t,n,r,i){if(An(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!w&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&we!==sn.frame)return Se.push(e),e._lazy=[i,r],1},ft=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},pt=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},mt=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&ft(e)&&(e._initted||!pt(e))||(e._ts<0||e._dp._ts<0)&&!pt(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=St(0,e._tDur,t),l=it(s,o),e._yoyo&&l&1&&(a=1-a),l!==it(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||w||r||e._zTime===D||!t&&e._zTime){if(!e._initted&&dt(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?D:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&tt(e,t,n,!0),e._onUpdate&&!n&&Gt(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&Gt(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Qe(e,1),!n&&!w&&(Gt(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},ht=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},gt=function(e,t,n,r){var i=e._repeat,a=Fe(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Fe(a*(i+1)+e._rDelay*i):a,o>0&&!r&&st(e,e._tTime=e._tDur*o),e.parent&&ot(e),n||$e(e.parent,e),e},_t=function(e){return e instanceof Cn?$e(e):gt(e,e._dur)},vt={_start:0,endTime:ye,totalDuration:ye},yt=function e(t,n,r){var i=t.labels,a=t._recent||vt,o=t.duration()>=E?a.endTime(!1):t._dur,s,c,l;return P(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(R(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},bt=function(e,t,n){var r=I(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=ne(s.vars.inherit)&&s.parent;a.immediateRender=ne(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Ln(t[0],a,t[i+1])},xt=function(e,t){return e||e===0?t(e):t},St=function(e,t,n){return n<e?e:n>t?t:n},Ct=function(e,t){return!P(e)||!(t=de.exec(e))?``:t[1]},wt=function(e,t,n){return xt(n,function(n){return St(e,t,n)})},Tt=[].slice,Et=function(e,t){return e&&te(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&te(e[0]))&&!e.nodeType&&e!==fe},Dt=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return P(e)&&!t||Et(e,1)?(r=n).push.apply(r,Ot(e)):n.push(e)})||n},Ot=function(e,t,n){return T&&!t&&T.selector?T.selector(e):P(e)&&!n&&(pe||!cn())?Tt.call((t||me).querySelectorAll(e),0):R(e)?Dt(e,n):Et(e)?Tt.call(e,0):e?[e]:[]},kt=function(e){return e=Ot(e)[0]||U(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return Ot(t,n.querySelectorAll?n:n===e?U(`Invalid scope`)||me.createElement(`div`):e)}},At=function(e){return e.sort(function(){return .5-Math.random()})},jt=function(e){if(F(e))return e;var t=te(e)?e:{each:e},n=gn(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return P(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,E])[1],!S){for(b=-E;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===E?0:s?f*u/S-.5:r/S|0,b=0,x=E,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):j(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&At(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=Ct(t.amount||t.each)||0,n=n&&f<0?hn(n):n}return f=(p[e]-p.min)/p.max||0,Fe(p.b+(n?n(f):f)*p.v)+p.u}},Mt=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Fe(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(I(n)?0:Ct(n))}},Nt=function(e,t){var n=R(e),r,i;return!n&&te(e)&&(r=n=e.radius||E,e.values?(e=Ot(e.values),(i=!I(e[0]))&&(r*=r)):e=Mt(e.increment)),xt(t,n?F(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=E,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||I(t)?s:s+Ct(t)}:Mt(e))},Pt=function(e,t,n,r){return xt(R(e)?!t:n===!0?!!(n=0):!r,function(){return R(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Ft=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},It=function(e,t){return function(n){return e(parseFloat(n))+(t||Ct(n))}},Lt=function(e,t,n){return Ht(e,t,0,1,n)},Rt=function(e,t,n){return xt(n,function(n){return e[~~t(n)]})},zt=function e(t,n,r){var i=n-t;return R(t)?Rt(t,e(0,t.length),n):xt(r,function(e){return(i+(e-t)%i)%i+t})},Bt=function e(t,n,r){var i=n-t,a=i*2;return R(t)?Rt(t,e(0,t.length-1),n):xt(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Vt=function(e){return e.replace(ae,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(oe);return Pt(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Ht=function(e,t,n,r,i){var a=t-e,o=r-n;return xt(i,function(t){return n+((t-e)/a*o||0)})},Ut=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=P(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(R(t)&&!R(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=Ge(R(t)?[]:{},t));if(!u){for(c in n)Tn.call(s,t,c,`get`,n[c]);a=function(e){return Kn(e,s)||(o?t.p:t)}}}return xt(r,a)},Wt=function(e,t,n){var r=e.labels,i=E,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},Gt=function(e,t,n){var r=e.vars,i=r[t],a=T,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&Se.length&&Re(),o&&(T=o),l=s?i.apply(c,s):i.call(c),T=a,l},Kt=function(e){return Qe(e),e.scrollTrigger&&e.scrollTrigger.kill(!!w),e.progress()<1&&Gt(e,`onInterrupt`),e},qt,Jt=[],Yt=function(e){if(e){if(e=!e.name&&e.default||e,re()||e.headless){var t=e.name,n=F(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:ye,render:Kn,add:Tn,kill:Jn,modifier:qn,rawVars:0},a={targetTest:0,get:0,getSetter:Hn,aliases:{},register:0};if(cn(),e!==r){if(Te[t])return;Ue(r,Ue(qe(e,i),a)),Ge(r.prototype,Ge(i,qe(e,a))),Te[r.prop=t]=r,e.targetTest&&(Oe.push(r),xe[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}W(t,r),e.register&&e.register(dr,r,Zn)}else Jt.push(e)}},Xt=255,Zt={aqua:[0,Xt,Xt],lime:[0,Xt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Xt],navy:[0,0,128],white:[Xt,Xt,Xt],olive:[128,128,0],yellow:[Xt,Xt,0],orange:[Xt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Xt,0,0],pink:[Xt,192,203],cyan:[0,Xt,Xt],transparent:[Xt,Xt,Xt,0]},Qt=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Xt+.5|0},$t=function(e,t,n){var r=e?I(e)?[e>>16,e>>8&Xt,e&Xt]:0:Zt.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),Zt[e])r=Zt[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Xt,r&Xt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Xt,e&Xt]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(se),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=Qt(s+1/3,i,a),r[1]=Qt(s,i,a),r[2]=Qt(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(z),n&&r.length<4&&(r[3]=1),r}else r=e.match(se)||Zt.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/Xt,a=r[1]/Xt,o=r[2]/Xt,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},en=function(e){var t=[],n=[],r=-1;return e.split(nn).forEach(function(e){var i=e.match(ce)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},tn=function(e,t,n){var r=``,i=(e+r).match(nn),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=$t(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=en(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(nn,`1`).split(ce),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(nn),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},nn=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in Zt)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),rn=/hsl[a]?\(/,an=function(e){var t=e.join(` `),n;if(nn.lastIndex=0,nn.test(t))return n=rn.test(t),e[1]=tn(e[1],n),e[0]=tn(e[0],n,en(e[1])),!0},on,sn=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){H&&(!pe&&re()&&(fe=pe=window,me=fe.document||{},he.gsap=dr,(fe.gsapVersions||(fe.gsapVersions=[])).push(dr.version),_e(ge||fe.GreenSockGlobals||!fe.gsap&&fe||{}),Jt.forEach(Yt)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},on=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),on=0,l=ye},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),cn(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),cn=function(){return!on&&sn.wake()},ln={},un=/^[\d.\-M][\d.\-,\s]/,dn=/["']/g,fn=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(dn,``).trim():+c,r=s.substr(o+1).trim();return t},pn=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},mn=function(e){var t=(e+``).split(`(`),n=ln[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[fn(t[1])]:pn(e).split(`,`).map(Ve)):ln._CE&&un.test(e)?ln._CE(``,e):n},hn=function(e){return function(t){return 1-e(1-t)}},gn=function(e,t){return e&&(F(e)?e:ln[e]||mn(e))||t},_n=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return Ne(e,function(e){for(var t in ln[e]=he[e]=i,ln[a=e.toLowerCase()]=n,i)ln[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=ln[e+`.`+t]=i[t]}),i},vn=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},yn=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/O*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*N((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:vn(s);return a=O/a,c.config=function(n,r){return e(t,n,r)},c},bn=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:vn(r);return i.config=function(n){return e(t,n)},i};Ne(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;_n(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),ln.Linear.easeNone=ln.none=ln.Linear.easeIn,_n(`Elastic`,yn(`in`),yn(`out`),yn()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};_n(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),_n(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),_n(`Circ`,function(e){return-(j(1-e*e)-1)}),_n(`Sine`,function(e){return e===1?1:-M(e*k)+1}),_n(`Back`,bn(`in`),bn(`out`),bn()),ln.SteppedEase=ln.steps=he.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-D;return function(e){return((r*St(0,a,e)|0)+i)*n}}},S.ease=ln[`quad.out`],Ne(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return ke+=e+`,`+e+`Params,`});var xn=function(e,t){this.id=A++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Me,this.set=t?t.getSetter:Hn},Sn=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,gt(this,+e.duration,1,1),this.data=e.data,T&&(this._ctx=T,T.data.push(this)),on||sn.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,gt(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(cn(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(st(this,e),!n._dp||n.parent||ct(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&lt(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===D||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Be(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+rt(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+rt(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?it(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-D?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?at(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-D?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(St(-Math.abs(this._delay),i,n),t!==!1),ot(this),et(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{cn(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==D,r;if(n)for(this._tTime-=D,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+D){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=Fe(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&lt(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(ne(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?at(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=be);var t=w;return w=e,ze(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),w=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,_t(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,_t(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(yt(this,e),ne(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,ne(t)),this._dur||(this._zTime=-D),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-D:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-D,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-D)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=F(e)?e:He,a=function(){var e=t.then;t.then=null,n&&n(),F(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){Kt(this)},e}();Ue(Sn.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-D,_prom:0,_ps:!1,_rts:1});var Cn=function(e){b(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=ne(t.sortChildren),V&&lt(t.parent||V,y(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&ut(y(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return bt(0,arguments,this),this},n.from=function(e,t,n){return bt(1,arguments,this),this},n.fromTo=function(e,t,n,r){return bt(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,Je(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Ln(e,t,yt(this,n),1),this},n.call=function(e,t,n){return lt(this,Ln.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Ln(e,n,yt(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,Je(n).immediateRender=ne(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,Je(r).immediateRender=ne(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Fe(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==V&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Fe(o%f),o===i?(d=this._repeat,c=a):(_=Fe(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=it(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Fe(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&Gt(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=ht(this,Fe(r),Fe(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(Gt(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-D);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||w&&ze(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-D:D);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-D)._zTime=c>=r?1:-1,this._ts))return this._start=g,ot(this),this.render(e,t,n);this._onUpdate&&!t&&Gt(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&Qe(this,1),t||e<0&&!r||!o&&!r&&i||(Gt(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(I(t)||(t=yt(this,t,e)),!(e instanceof Sn)){if(R(e))return e.forEach(function(e){return n.add(e,t)}),this;if(P(e))return this.addLabel(e,t);if(F(e))e=Ln.delayedCall(0,e);else return this}return this===e?this:lt(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-E);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Ln?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return P(e)?this.removeLabel(e):F(e)?this.killTweensOf(e):(e.parent===this&&Ze(this,e),e===this._recent&&(this._recent=this._last),$e(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Fe(sn.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=yt(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Ln.delayedCall(0,t||ye,n);return r.data=`isPause`,this._hasPause=1,lt(this,r,yt(this,e))},n.removePause=function(e){var t=this._first;for(e=yt(this,e);t;)t._start===e&&t.data===`isPause`&&Qe(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)On!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=Ot(e),i=this._first,a=I(t),o;i;)i instanceof Ln?Le(i._targets,r)&&(a?(!On||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=yt(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Ln.to(n,Ue({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||D,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&gt(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Ue({startAt:{time:yt(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),Wt(this,yt(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),Wt(this,yt(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+D)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Fe(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return $e(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),$e(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=E,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,lt(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Fe(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;gt(n,n===V&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(V._ts&&(Be(V,at(e,V)),we=sn.frame),sn.frame>=De){De+=x.autoSleep||120;var t=V._first;if((!t||!t._ts)&&x.autoSleep&&sn._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||sn.sleep()}}},t}(Sn);Ue(Cn.prototype,{_lock:0,_hasPause:0,_forcing:0});var wn=function(e,t,n,r,i,a,o){var s=new Zn(this._pt,e,t,0,1,Gn,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Vt(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(le)||[];u=le.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Ie(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=le.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(B.test(r)||g)&&(s.e=0),this._pt=s,s},Tn=function(e,t,n,r,i,a,o,s,c,l){F(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?F(u)?c?e[t.indexOf(`set`)||!F(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=F(u)?c?Bn:zn:Rn,p;if(P(r)&&(~r.indexOf(`random(`)&&(r=Vt(r)),r.charAt(1)===`=`&&(p=Ie(d,r)+(Ct(d)||0),(p||p===0)&&(r=p))),!l||d!==r||kn)return!isNaN(d*r)&&r!==``?(p=new Zn(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Wn:Un,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&ve(t,r),wn.call(this,e,t,d,r,f,s||x.stringFilter,c))},En=function(e,t,n,r,i){if(F(e)&&(e=Pn(e,i,t,n,r)),!te(e)||e.style&&e.nodeType||R(e)||ie(e))return P(e)?Pn(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=Pn(e[o],i,t,n,r);return a},Dn=function(e,t,n,r,i,a){var o,s,c,l;if(Te[e]&&(o=new Te[e]).init(i,o.rawVars?t[e]:En(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new Zn(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==qt))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},On,kn,An=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!C,b=t.timeline,x=i.easeReverse||d,T,O,k,A,j,M,N,P,F,I,ee,te,re;if(!b||f&&a||(a=`none`),t._ease=gn(a,S.ease),t._rEase=x&&(gn(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(P=g[0]?je(g[0]).harness:0,te=P&&i[P.prop],T=qe(i,xe),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?K:G),h._lazy=0),o){if(Qe(t._startAt=Ln.set(g,Ue({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&ne(c),startAt:null,delay:0,onUpdate:l&&function(){return Gt(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(w||!s&&!p)&&t._startAt.revert(K),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),k=Ue({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&ne(c),immediateRender:s,stagger:0,parent:_},T),te&&(k[P.prop]=te),Qe(t._startAt=Ln.set(g,k)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(w?t._startAt.revert(K):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,D,D);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&ne(c)||c&&!m,O=0;O<g.length;O++){if(j=g[O],N=j._gsap||Ae(g)[O]._gsap,t._ptLookup[O]=I={},Ce[N.id]&&Se.length&&Re(),ee=v===g?O:v.indexOf(j),P&&(F=new P).init(j,te||T,t,ee,v)!==!1&&(t._pt=A=new Zn(t._pt,j,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(e){I[e]=A}),F.priority&&(M=1)),!P||te)for(k in T)Te[k]&&(F=Dn(k,T,t,ee,j,v))?F.priority&&(M=1):I[k]=A=Tn.call(t,j,k,`get`,T[k],ee,v,0,i.stringFilter);t._op&&t._op[O]&&t.kill(j,t._op[O]),y&&t._pt&&(On=t,V.killTweensOf(j,I,t.globalTime(n)),re=!t.parent,On=0),t._pt&&c&&(Ce[N.id]=1)}M&&Xn(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!re,f&&n<=0&&b.render(E,!0,!0)},jn=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return kn=1,e.vars[t]=`+=0`,An(e,o),kn=0,s?U(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=Pe(n)+Ct(u.e)),u.b&&(u.b=l.s+Ct(u.b))},Mn=function(e,t){var n=e[0]?je(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=Ge({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},Nn=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(R(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},Pn=function(e,t,n,r,i){return F(e)?e.call(t,n,r,i):P(e)&&~e.indexOf(`random(`)?Vt(e):e},Fn=ke+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,In={};Ne(Fn+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return In[e]=1}),Fn=Fn.split(`,`);var Ln=function(e){b(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:Je(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||V,g=(R(t)||ie(t)?I(t[0]):`length`in n)?[t]:Ot(t),_,v,b,S,w,T,E,O;if(a._targets=g.length?Ae(g):U(`GSAP target `+t+` not found. https://gsap.com`,!x.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||L(s)||L(c)){n=a.vars;var k=n.easeReverse||n.yoyoEase;if(_=a.timeline=new Cn({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=y(a),_._start=0,u||L(s)||L(c)){if(S=g.length,E=u&&jt(u),te(u))for(w in u)~Fn.indexOf(w)&&(O||={},O[w]=u[w]);for(v=0;v<S;v++)b=qe(n,In),b.stagger=0,k&&(b.easeReverse=k),O&&Ge(b,O),T=g[v],b.duration=+Pn(s,y(a),v,T,g),b.delay=(+Pn(c,y(a),v,T,g)||0)-a._delay,!u&&S===1&&b.delay&&(a._delay=c=b.delay,a._start+=c,b.delay=0),_.to(T,b,E?E(v,T,g):0),_._ease=ln.none;_.duration()?s=c=0:a.timeline=0}else if(f){Je(Ue(_.vars.defaults,{ease:`none`})),_._ease=gn(f.ease||n.ease||`none`);var A=0,j,M,N;if(R(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(w in b={},f)w===`ease`||w===`easeEach`||Nn(w,f[w],b,f.easeEach);for(w in b)for(j=b[w].sort(function(e,t){return e.t-t.t}),A=0,v=0;v<j.length;v++)M=j[v],N={ease:M.e,duration:(M.t-(v?j[v-1].t:0))/100*s},N[w]=M.v,_.to(g,N,A),A+=N.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!C&&(On=y(a),V.killTweensOf(g),On=0),lt(h,y(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Fe(h._time)&&ne(l)&&nt(y(a))&&h.data!==`nested`)&&(a._tTime=-D,a.render(Math.max(0,-c)||0)),m&&ut(y(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-D&&!o?i:e<D?0:e,c,l,u,d,f,p,m,h;if(!a)mt(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Fe(s%d),s===i?(u=this._repeat,c=a):(f=Fe(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=it(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Fe(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(dt(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(Gt(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&tt(this,e,t,n),Gt(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&Gt(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&tt(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&Qe(this,1),!t&&(!o||r)&&(s||r||p)&&(Gt(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){on||sn.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||An(this,a),o=this._ease(a/this._dur),jn(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(st(this,0),this.parent||Xe(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?Kt(this):this.scrollTrigger&&this.scrollTrigger.kill(!!w),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,On&&On.vars.overwrite!==!0)._first||Kt(this),this.parent&&n!==this.timeline.totalDuration()&&gt(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?Ot(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&Ye(r,i))return t===`all`&&(this._pt=0),Kt(this);for(s=this._op=this._op||[],t!==`all`&&(P(t)&&(d={},Ne(t,function(e){return d[e]=1}),t=d),t=Mn(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||Ze(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&Kt(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return bt(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return bt(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return V.killTweensOf(e,t,n)},t}(Sn);Ue(Ln.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),Ne(`staggerTo,staggerFrom,staggerFromTo`,function(e){Ln[e]=function(){var t=new Cn,n=Tt.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Rn=function(e,t,n){return e[t]=n},zn=function(e,t,n){return e[t](n)},Bn=function(e,t,n,r){return e[t](r.fp,n)},Vn=function(e,t,n){return e.setAttribute(t,n)},Hn=function(e,t){return F(e[t])?zn:ee(e[t])&&e.setAttribute?Vn:Rn},Un=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Wn=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Gn=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Kn=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},qn=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},Jn=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Ze(this,t,`_pt`):t.dep||(n=1),t=r;return!n},Yn=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Xn=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},Zn=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Un,this.d=o||this,this.set=s||Rn,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=Yn,this.m=e,this.mt=n,this.tween=t},e}();Ne(ke+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return xe[e]=1}),he.TweenMax=he.TweenLite=Ln,he.TimelineLite=he.TimelineMax=Cn,V=new Cn({sortChildren:!1,defaults:S,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),x.stringFilter=an;var Qn=[],$n={},er=[],tr=0,nr=0,rr=function(e){return($n[e]||er).map(function(e){return e()})},ir=function(){var e=Date.now(),t=[];e-tr>2&&(rr(`matchMediaInit`),Qn.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=fe.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),rr(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),tr=e,rr(`matchMedia`))},ar=function(){function e(e,t){this.selector=t&&kt(t),this.data=[],this._r=[],this.isReverted=!1,this.id=nr++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){F(e)&&(n=t,t=e,e=F);var r=this,i=function(){var e=T,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=kt(n)),T=r,a=t.apply(r,arguments),F(a)&&r._r.push(a),T=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===F?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=T;T=null,e(this),T=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Ln&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof Cn?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Ln)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=Qn.length;r--;)Qn[r].id===this.id&&Qn.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(ir):e.removeEventListener(`change`,ir)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),or=function(){function e(e){this.contexts=[],this.scope=e,T&&T.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){te(e)||(e={matches:e});var r=new ar(0,n||this.scope),i=r.conditions={},a,o,s;for(o in T&&!r.selector&&(r.selector=T.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=fe.matchMedia(e[o]),a&&(Qn.indexOf(r)<0&&Qn.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(ir):a.addEventListener(`change`,ir),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),sr={registerPlugin:function(){[...arguments].forEach(function(e){return Yt(e)})},timeline:function(e){return new Cn(e)},getTweensOf:function(e,t){return V.getTweensOf(e,t)},getProperty:function(e,t,n,r){P(e)&&(e=Ot(e)[0]);var i=je(e||{}).get,a=n?He:Ve;return n===`native`&&(n=``),e&&(t?a((Te[t]&&Te[t].get||i)(e,t,n,r)):function(t,n,r){return a((Te[t]&&Te[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=Ot(e),e.length>1){var r=e.map(function(e){return dr.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=Te[t],o=je(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;qt._pt=0,r.init(e,n?t+n:t,qt,0,[e]),r.render(1,r),qt._pt&&Kn(1,qt)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=dr.to(e,Ue((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return V.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=gn(e.ease,S.ease)),Ke(S,e||{})},config:function(e){return Ke(x,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!Te[e]&&!he[e]&&U(t+` effect requires `+e+` plugin.`)}),Ee[t]=function(e,t,r){return n(Ot(e),Ue(t||{},i),r)},a&&(Cn.prototype[t]=function(e,n,r){return this.add(Ee[t](e,te(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){ln[e]=gn(t)},parseEase:function(e,t){return arguments.length?gn(e,t):ln},getById:function(e){return V.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Cn(e),r,i;for(n.smoothChildTiming=ne(e.smoothChildTiming),V.remove(n),n._dp=0,n._time=n._tTime=V._time,r=V._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Ln&&r.vars.onComplete===r._targets[0]))&&lt(n,r,r._start-r._delay),r=i;return lt(V,n,0),n},context:function(e,t){return e?new ar(e,t):T},matchMedia:function(e){return new or(e)},matchMediaRefresh:function(){return Qn.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ir()},addEventListener:function(e,t){var n=$n[e]||($n[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=$n[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:zt,wrapYoyo:Bt,distribute:jt,random:Pt,snap:Nt,normalize:Lt,getUnit:Ct,clamp:wt,splitColor:$t,toArray:Ot,selector:kt,mapRange:Ht,pipe:Ft,unitize:It,interpolate:Ut,shuffle:At},install:_e,effects:Ee,ticker:sn,updateRoot:Cn.updateRoot,plugins:Te,globalTimeline:V,core:{PropTween:Zn,globals:W,Tween:Ln,Timeline:Cn,Animation:Sn,getCache:je,_removeLinkedListItem:Ze,reverting:function(){return w},context:function(e){return e&&T&&(T.data.push(e),e._ctx=T),T},suppressOverwrites:function(e){return C=e}}};Ne(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return sr[e]=Ln[e]}),sn.add(Cn.updateRoot),qt=sr.to({},{duration:0});var cr=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},lr=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=cr(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},ur=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(P(n)&&(r={},Ne(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}lr(e,n)}}}},dr=sr.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)w?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ur(`roundProps`,Mt),ur(`modifiers`),ur(`snap`,Nt))||sr;Ln.version=Cn.version=dr.version=`3.15.1`,H=1,re()&&cn(),ln.Power0,ln.Power1,ln.Power2,ln.Power3,ln.Power4,ln.Linear,ln.Quad,ln.Cubic,ln.Quart,ln.Quint,ln.Strong,ln.Elastic,ln.Back,ln.SteppedEase,ln.Bounce,ln.Sine,ln.Expo,ln.Circ;var fr,pr,mr,hr,gr,_r,vr,yr=function(){return typeof window<`u`},br={},xr=180/Math.PI,Sr=Math.PI/180,Cr=Math.atan2,wr=1e8,Tr=/([A-Z])/g,Er=/(left|right|width|margin|padding|x)/i,Dr=/[\s,\(]\S/,Or={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},kr=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Ar=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},jr=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Mr=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Nr=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Pr=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Fr=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Ir=function(e,t,n){return e.style[t]=n},Lr=function(e,t,n){return e.style.setProperty(t,n)},Rr=function(e,t,n){return e._gsap[t]=n},zr=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Br=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},Vr=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Hr=`transform`,Ur=Hr+`Origin`,Wr=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in br&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=Or[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=li(i,e)}):this.tfm[t]=o.x?o[t]:li(i,t),t===Ur&&(this.tfm.zOrigin=o.zOrigin);else return Or.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Hr)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Ur,n,``)),t=Hr}(a||n)&&this.props.push(t,n,a[t])},Gr=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},Kr=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(Tr,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=vr(),i&&i.isStart||n[Hr]||(Gr(n),r.zOrigin&&n[Ur]&&(n[Ur]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},qr=function(e,t){var n={target:e,props:[],revert:Kr,save:Wr};return e._gsap||dr.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},Jr,Yr=function(e,t){var n=pr.createElementNS?pr.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):pr.createElement(e);return n&&n.style?n:pr.createElement(e)},Xr=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(Tr,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,Qr(n)||n,1)||``},Zr=`O,Moz,ms,Ms,Webkit`.split(`,`),Qr=function(e,t,n){var r=(t||gr).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(Zr[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?Zr[i]:``)+e},$r=function(){yr()&&window.document&&(fr=window,pr=fr.document,mr=pr.documentElement,gr=Yr(`div`)||{style:{}},Yr(`div`),Hr=Qr(Hr),Ur=Hr+`Origin`,gr.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,Jr=!!Qr(`perspective`),vr=dr.core.reverting,hr=1)},ei=function(e){var t=e.ownerSVGElement,n=Yr(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),mr.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),mr.removeChild(n),i},ti=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ni=function(e){var t,n;try{t=e.getBBox()}catch{t=ei(e),n=1}return t&&(t.width||t.height)||n||(t=ei(e)),t&&!t.width&&!t.x&&!t.y?{x:+ti(e,[`x`,`cx`,`x1`])||0,y:+ti(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},ri=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!ni(e))},ii=function(e,t){if(t){var n=e.style,r;t in br&&t!==Ur&&(t=Hr),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(Tr,`-$1`).toLowerCase())):n.removeAttribute(t)}},ai=function(e,t,n,r,i,a){var o=new Zn(e._pt,t,n,0,1,a?Fr:Pr);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},oi={deg:1,rad:1,turn:1},si={grid:1,flex:1},ci=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=gr.style,c=Er.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||oi[i]||oi[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&ri(t),(p||o===`%`)&&(br[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],Pe(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==pr&&h.appendChild||(h=pr.body),g=h._gsap,g&&p&&g.width&&c&&g.time===sn.time&&!g.uncache)return Pe(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:ii(t,n)}else(p||o===`%`)&&!si[Xr(h,`display`)]&&(s.position=Xr(t,`position`)),h===t&&(s.position=`static`),h.appendChild(gr),m=gr[u],h.removeChild(gr),s.position=`absolute`;return c&&p&&(g=je(h),g.time=sn.time,g.width=h[u]),Pe(f?m*a/d:m&&a?d/m*a:0)},li=function(e,t,n,r){var i;return hr||$r(),t in Or&&t!==`transform`&&(t=Or[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),br[t]&&t!==`transform`?(i=xi(e,r),i=t===`transformOrigin`?i.svg?i.origin:Si(Xr(e,Ur))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=mi[t]&&mi[t](e,t,n)||Xr(e,t)||Me(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?ci(e,t,i,n)+n:i},ui=function(e,t,n,r){if(!n||n===`none`){var i=Qr(t,e,1),a=i&&Xr(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=Xr(e,`borderTopColor`))}var o=new Zn(this._pt,e.style,t,0,1,Gn),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=Xr(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=Xr(e,t)||r,m?e.style[t]=m:ii(e,t)),l=[n,r],an(l),n=l[0],r=l[1],d=n.match(ce)||[],b=r.match(ce)||[],b.length){for(;u=ce.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Ie(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=ce.lastIndex-v.length,v||(v=v||x.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=ci(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?Fr:Pr;return B.test(r)&&(o.e=0),this._pt=o,o},di={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},fi=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=di[n]||n,t[1]=di[r]||r,t.join(` `)},pi=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],br[o]&&(s=1,o=o===`transformOrigin`?Ur:Hr),ii(n,o);s&&(ii(n,Hr),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,xi(n,1),a.uncache=1,Gr(r)))}},mi={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new Zn(e._pt,t,n,0,0,pi);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},hi=[1,0,0,1,0,0],gi={},_i=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},vi=function(e){var t=Xr(e,Hr);return _i(t)?hi:t.substr(7).match(z).map(Pe)},yi=function(e,t){var n=e._gsap||je(e),r=e.style,i=vi(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?hi:i):(i===hi&&!e.offsetParent&&e!==mr&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,mr.appendChild(e)),i=vi(e),s?r.display=s:ii(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):mr.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},bi=function(e,t,n,r,i,a){var o=e._gsap,s=i||yi(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==hi&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=ni(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Ur]=`0px 0px`,a&&(ai(a,o,`xOrigin`,c,y),ai(a,o,`yOrigin`,l,b),ai(a,o,`xOffset`,u,o.xOffset),ai(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},xi=function(e,t){var n=e._gsap||new xn(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=Xr(e,Ur)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,ee,te,ne,re,L;return n.svg=!!(e.getCTM&&ri(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Hr]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Hr]===`none`?``:s[Hr])),r.scale=r.rotate=r.translate=`none`),C=yi(e,n.svg),n.svg&&(n.uncache?(P=e.getBBox(),c=n.xOrigin-P.x+`px `+(n.yOrigin-P.y)+`px`,N=``):N=!t&&e.getAttribute(`data-svg-origin`),bi(e,N||c,!!N||n.originIsAbsolute,n.smooth!==!1,C)),b=n.xOrigin||0,S=n.yOrigin||0,C!==hi&&(D=C[0],O=C[1],k=C[2],A=C[3],l=j=C[4],u=M=C[5],C.length===6?(f=Math.sqrt(D*D+O*O),p=Math.sqrt(A*A+k*k),m=D||O?Cr(O,D)*xr:0,_=k||A?Cr(k,A)*xr+m:0,_&&(p*=Math.abs(Math.cos(_*Sr))),n.svg&&(l-=b-(b*D+S*k),u-=S-(b*O+S*A))):(L=C[6],ne=C[7],I=C[8],ee=C[9],te=C[10],re=C[11],l=C[12],u=C[13],d=C[14],w=Cr(L,te),h=w*xr,w&&(T=Math.cos(-w),E=Math.sin(-w),N=j*T+I*E,P=M*T+ee*E,F=L*T+te*E,I=j*-E+I*T,ee=M*-E+ee*T,te=L*-E+te*T,re=ne*-E+re*T,j=N,M=P,L=F),w=Cr(-k,te),g=w*xr,w&&(T=Math.cos(-w),E=Math.sin(-w),N=D*T-I*E,P=O*T-ee*E,F=k*T-te*E,re=A*E+re*T,D=N,O=P,k=F),w=Cr(O,D),m=w*xr,w&&(T=Math.cos(w),E=Math.sin(w),N=D*T+O*E,P=j*T+M*E,O=O*T-D*E,M=M*T-j*E,D=N,j=P),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=Pe(Math.sqrt(D*D+O*O+k*k)),p=Pe(Math.sqrt(M*M+L*L)),w=Cr(j,M),_=Math.abs(w)>2e-4?w*xr:0,y=re?1/(re<0?-re:re):0),n.svg&&(N=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!_i(Xr(e,Hr)),N&&e.setAttribute(`transform`,N))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Pe(f),n.scaleY=Pe(p),n.rotation=Pe(m)+o,n.rotationX=Pe(h)+o,n.rotationY=Pe(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Ur]=Si(c)),n.xOffset=n.yOffset=0,n.force3D=x.force3D,n.renderTransform=n.svg?ki:Jr?Oi:wi,n.uncache=0,n},Si=function(e){return(e=e.split(` `))[0]+` `+e[1]},Ci=function(e,t,n){var r=Ct(t);return Pe(parseFloat(t)+parseFloat(ci(e,`x`,n+`px`,r)))+r},wi=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,Oi(e,t)},Ti=`0deg`,Ei=`0px`,Di=`) `,Oi=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==Ti||l!==Ti)){var x=parseFloat(l)*Sr,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Sr,w=Math.cos(x),a=Ci(_,a,S*w*-v),o=Ci(_,o,-Math.sin(x)*-v),s=Ci(_,s,C*w*-v+v)}h!==Ei&&(y+=`perspective(`+h+Di),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==Ei||o!==Ei||s!==Ei)&&(y+=s!==Ei||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+Di),c!==Ti&&(y+=`rotate(`+c+Di),l!==Ti&&(y+=`rotateY(`+l+Di),u!==Ti&&(y+=`rotateX(`+u+Di),(d!==Ti||f!==Ti)&&(y+=`skew(`+d+`, `+f+Di),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+Di),_.style[Hr]=y||`translate(0, 0)`},ki=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Sr,c*=Sr,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Sr,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=Pe(b),x=Pe(x),S=Pe(S),C=Pe(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=ci(f,`x`,a,`px`),y=ci(f,`y`,o,`px`)),(p||m||h||g)&&(v=Pe(v+p-(p*b+m*S)+h),y=Pe(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=Pe(v+r/100*w.width),y=Pe(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Hr]=w)},Ai=function(e,t,n,r,i){var a=360,o=P(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?xr:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*wr)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*wr)%a-~~(s/a)*a)),e._pt=u=new Zn(e._pt,t,n,r,s,Ar),u.e=c,u.u=`deg`,e._props.push(n),u},ji=function(e,t){for(var n in t)e[n]=t[n];return e},Mi=function(e,t,n){var r=ji({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Hr]=t,o=xi(n,1),ii(n,Hr),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Hr],a[Hr]=t,o=xi(n,1),a[Hr]=c),br)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=Ct(c),p=Ct(l),u=f===p?parseFloat(c):ci(n,s,c,p),d=parseFloat(l),e._pt=new Zn(e._pt,o,s,u,d-u,kr),e._pt.u=p||0,e._props.push(s));ji(o,r)};Ne(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});mi[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return li(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var Ni={name:`css`,register:$r,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,S,C,w,T;for(m in hr||$r(),this.styles=this.styles||qr(e),w=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(Te[m]&&Dn(m,t,n,r,e,i)))){if(f=typeof l,p=mi[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Vt(l)),p)p(this,e,m,l,n)&&(C=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,nn.lastIndex=0,nn.test(c)||(h=Ct(c),g=Ct(l),g?h!==g&&(c=ci(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),w.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],P(c)&&~c.indexOf(`random(`)&&(c=Vt(c)),Ct(c+``)||c===`auto`||(c+=x.units[m]||Ct(li(e,m))||``),(c+``).charAt(1)===`=`&&(c=li(e,m))):c=li(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in Or&&(m===`autoAlpha`&&(d===1&&li(e,`visibility`)===`hidden`&&u&&(d=0),w.push(`visibility`,0,o.visibility),ai(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=Or[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in br,v){if(this.styles.save(m),T=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=Xr(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var E=e.style.perspective;e.style.perspective=l,l=Xr(e,`perspective`),E?e.style.perspective=E:ii(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||xi(e,t.parseTransform),S=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Zn(this._pt,o,Hr,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new Zn(this._pt,b,`scaleY`,b.scaleY,(_?Ie(b.scaleY,_+u):u)-b.scaleY||0,kr),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){w.push(Ur,0,o[Ur]),l=fi(l),b.svg?bi(e,l,0,S,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&ai(this,b,`zOrigin`,b.zOrigin,g),ai(this,o,m,Si(c),Si(l)));continue}else if(m===`svgOrigin`){bi(e,l,1,S,0,this);continue}else if(m in gi){Ai(this,b,m,d,_?Ie(d,_+l):l);continue}else if(m===`smoothOrigin`){ai(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){Mi(this,l,e);continue}}else m in o||(m=Qr(m)||m);if(v||(u||u===0)&&(d||d===0)&&!Dr.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=Ct(l)||(m in x.units?x.units[m]:h),h!==g&&(d=ci(e,m,c,g)),this._pt=new Zn(this._pt,v?b:o,m,d,(_?Ie(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?Nr:kr),this._pt.u=g||0,v&&T!==l?(this._pt.b=c,this._pt.e=T,this._pt.r=Mr):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=jr);else if(m in o)ui.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){ve(m,l);continue}v||(m in o?w.push(m,0,o[m]):typeof e[m]==`function`?w.push(m,2,e[m]()):w.push(m,1,c||e[m])),a.push(m)}}C&&Xn(this)},render:function(e,t){if(t.tween._time||!vr())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:li,aliases:Or,getSetter:function(e,t,n){var r=Or[t];return r&&r.indexOf(`,`)<0&&(t=r),t in br&&t!==Ur&&(e._gsap.x||li(e,`x`))?n&&_r===n?t===`scale`?zr:Rr:(_r=n||{})&&(t===`scale`?Br:Vr):e.style&&!ee(e.style[t])?Ir:~t.indexOf(`-`)?Lr:Hn(e,t)},core:{_removeProperty:ii,_getMatrix:yi}};dr.utils.checkPrefix=Qr,dr.core.getStyleSaver=qr,(function(e,t,n,r){var i=Ne(e+`,`+t+`,`+n,function(e){br[e]=1});Ne(t,function(e){x.units[e]=`deg`,gi[e]=1}),Or[i[13]]=e+`,`+t,Ne(r,function(e){var t=e.split(`:`);Or[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),Ne(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){x.units[e]=`px`}),dr.registerPlugin(Ni);var Pi=dr.registerPlugin(Ni)||dr;Pi.core.Tween;function Fi(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function Ii(e,t,n){return t&&Fi(e.prototype,t),n&&Fi(e,n),e}var Li,Ri,zi,Bi,Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi,Xi=function(){return Li||typeof window<`u`&&(Li=window.gsap)&&Li.registerPlugin&&Li},Zi=1,Qi=[],$i=[],ea=[],ta=Date.now,na=function(e,t){return t},ra=function(){var e=Gi.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,$i),r.push.apply(r,ea),$i=n,ea=r,na=function(e,n){return t[e](n)}},ia=function(e,t){return~ea.indexOf(e)&&ea[ea.indexOf(e)+1][t]},aa=function(e){return!!~Ki.indexOf(e)},oa=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},sa=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},ca=`scrollLeft`,la=`scrollTop`,ua=function(){return qi&&qi.isPressed||$i.cache++},da=function(e,t){var n=function n(r){if(r||r===0){Zi&&zi.history.scrollRestoration!==`manual`&&(zi.history.scrollRestoration=`manual`);var i=qi&&qi.isPressed;r=n.v=Math.round(r)||(qi&&qi.iOS?1:0),e(r),n.cacheID=$i.cache,i&&na(`ss`,r)}else(t||$i.cache!==n.cacheID||na(`ref`))&&(n.cacheID=$i.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},fa={s:ca,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:da(function(e){return arguments.length?zi.scrollTo(e,pa.sc()):zi.pageXOffset||Bi[ca]||Vi[ca]||Hi[ca]||0})},pa={s:la,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:fa,sc:da(function(e){return arguments.length?zi.scrollTo(fa.sc(),e):zi.pageYOffset||Bi[la]||Vi[la]||Hi[la]||0})},ma=function(e,t){return(t&&t._ctx&&t._ctx.selector||Li.utils.toArray)(e)[0]||(typeof e==`string`&&Li.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},ha=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},ga=function(e,t){var n=t.s,r=t.sc;aa(e)&&(e=Bi.scrollingElement||Vi);var i=$i.indexOf(e),a=r===pa.sc?1:2;!~i&&(i=$i.push(e)-1),$i[i+a]||oa(e,`scroll`,ua);var o=$i[i+a],s=o||($i[i+a]=da(ia(e,n),!0)||(aa(e)?r:da(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=Li.getProperty(e,`scrollBehavior`)===`smooth`),s},_a=function(e,t,n){var r=e,i=e,a=ta(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=ta();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=ta();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},va=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},ya=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},ba=function(){Gi=Li.core.globals().ScrollTrigger,Gi&&Gi.core&&ra()},xa=function(e){return Li=e||Xi(),!Ri&&Li&&typeof document<`u`&&document.body&&(zi=window,Bi=document,Vi=Bi.documentElement,Hi=Bi.body,Ki=[zi,Bi,Vi,Hi],Li.utils.clamp,Yi=Li.core.context||function(){},Wi=`onpointerenter`in Hi?`pointer`:`mouse`,Ui=Sa.isTouch=zi.matchMedia&&zi.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in zi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ji=Sa.eventTypes=(`ontouchstart`in Vi?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in Vi?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return Zi=0},500),Ri=1),Gi||ba(),Ri};fa.op=pa,$i.cache=0;var Sa=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){Ri||xa(Li)||console.warn(`Please gsap.registerPlugin(Observer)`),Gi||ba();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,N=e.onGestureEnd,P=e.onWheel,F=e.onEnable,I=e.onDisable,ee=e.onClick,te=e.scrollSpeed,ne=e.capture,re=e.allowClicks,L=e.lockAxis,ie=e.onLockAxis;this.target=i=ma(i)||Vi,this.vars=e,u&&=Li.utils.toArray(u),t||=1e-9,n||=0,d||=1,te||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(zi.getComputedStyle(Hi).lineHeight)||22;var R,ae,oe,se,z,ce,le,B=this,ue=0,de=0,V=e.passive||!s&&e.passive!==!1,fe=ga(i,fa),pe=ga(i,pa),me=fe(),he=pe(),ge=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&Ji[0]===`pointerdown`,H=aa(i),_e=i.ownerDocument||Bi,ve=[0,0,0],U=[0,0,0],W=0,ye=function(){return W=ta()},G=function(e,t){return(B.event=e)&&u&&ha(e.target,u)||t&&ge&&e.pointerType!==`touch`||A&&A(e,t)},K=function(){B._vx.reset(),B._vy.reset(),ae.pause(),c&&c(B)},be=function(){var e=B.deltaX=ya(ve),n=B.deltaY=ya(U),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(B,e,n,ve,U),r&&(v&&B.deltaX>0&&v(B),y&&B.deltaX<0&&y(B),S&&S(B),T&&B.deltaX<0!=ue<0&&T(B),ue=B.deltaX,ve[0]=ve[1]=ve[2]=0),i&&(x&&B.deltaY>0&&x(B),b&&B.deltaY<0&&b(B),C&&C(B),E&&B.deltaY<0!=de<0&&E(B),de=B.deltaY,U[0]=U[1]=U[2]=0),(se||oe)&&(k&&k(B),oe&&=(p&&oe===1&&p(B),h&&h(B),0),se=!1),ce&&!(ce=!1)&&ie&&ie(B),z&&=(P(B),!1),R=0},xe=function(e,t,n){ve[n]+=e,U[n]+=t,B._vx.update(e),B._vy.update(t),o?R||=requestAnimationFrame(be):be()},Se=function(e,t){L&&!le&&(B.axis=le=Math.abs(e)>Math.abs(t)?`x`:`y`,ce=!0),le!==`y`&&(ve[2]+=e,B._vx.update(e,!0)),le!==`x`&&(U[2]+=t,B._vy.update(t,!0)),o?R||=requestAnimationFrame(be):be()},Ce=function(e){if(!G(e,1)){e=va(e,s);var t=e.clientX,r=e.clientY,i=t-B.x,a=r-B.y,o=B.isDragging;B.x=t,B.y=r,(o||(i||a)&&(Math.abs(B.startX-t)>=n||Math.abs(B.startY-r)>=n))&&(oe||=o?2:1,o||(B.isDragging=!0),Se(i,a))}},we=B.onPress=function(e){G(e,1)||e&&e.button||(B.axis=le=null,ae.pause(),B.isPressed=!0,e=va(e),ue=de=0,B.startX=B.x=e.clientX,B.startY=B.y=e.clientY,B._vx.reset(),B._vy.reset(),oa(j?i:_e,Ji[1],Ce,V,!0),B.deltaX=B.deltaY=0,g&&g(B))},Te=B.onRelease=function(e){if(!G(e,1)){sa(j?i:_e,Ji[1],Ce,!0);var t=!isNaN(B.y-B.startY),n=B.isDragging,r=n&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),a=va(e);!r&&t&&(B._vx.reset(),B._vy.reset(),s&&re&&Li.delayedCall(.08,function(){if(ta()-W>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(_e.createEvent){var t=_e.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,zi,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,c&&n&&!j&&ae.restart(!0),oe&&be(),m&&n&&m(B),_&&_(B,r)}},Ee=function(e){return e.touches&&e.touches.length>1&&(B.isGesturing=!0)&&M(e,B.isDragging)},De=function(){return(B.isGesturing=!1)||N(B)},Oe=function(e){if(!G(e)){var t=fe(),n=pe();xe((t-me)*te,(n-he)*te,1),me=t,he=n,c&&ae.restart(!0)}},ke=function(e){if(!G(e)){e=va(e,s),P&&(z=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?zi.innerHeight:1)*d;xe(e.deltaX*t,e.deltaY*t,0),c&&!j&&ae.restart(!0)}},Ae=function(e){if(!G(e)){var t=e.clientX,n=e.clientY,r=t-B.x,i=n-B.y;B.x=t,B.y=n,se=!0,c&&ae.restart(!0),(r||i)&&Se(r,i)}},je=function(e){B.event=e,D(B)},Me=function(e){B.event=e,O(B)},Ne=function(e){return G(e)||va(e,s)&&ee(B)};ae=B._dc=Li.delayedCall(l||.25,K).pause(),B.deltaX=B.deltaY=0,B._vx=_a(0,50,!0),B._vy=_a(0,50,!0),B.scrollX=fe,B.scrollY=pe,B.isDragging=B.isGesturing=B.isPressed=!1,Yi(this),B.enable=function(e){return B.isEnabled||(oa(H?_e:i,`scroll`,ua),r.indexOf(`scroll`)>=0&&oa(H?_e:i,`scroll`,Oe,V,ne),r.indexOf(`wheel`)>=0&&oa(i,`wheel`,ke,V,ne),(r.indexOf(`touch`)>=0&&Ui||r.indexOf(`pointer`)>=0)&&(oa(i,Ji[0],we,V,ne),oa(_e,Ji[2],Te),oa(_e,Ji[3],Te),re&&oa(i,`click`,ye,!0,!0),ee&&oa(i,`click`,Ne),M&&oa(_e,`gesturestart`,Ee),N&&oa(_e,`gestureend`,De),D&&oa(i,Wi+`enter`,je),O&&oa(i,Wi+`leave`,Me),k&&oa(i,Wi+`move`,Ae)),B.isEnabled=!0,B.isDragging=B.isGesturing=B.isPressed=se=oe=!1,B._vx.reset(),B._vy.reset(),me=fe(),he=pe(),e&&e.type&&we(e),F&&F(B)),B},B.disable=function(){B.isEnabled&&(Qi.filter(function(e){return e!==B&&aa(e.target)}).length||sa(H?_e:i,`scroll`,ua),B.isPressed&&(B._vx.reset(),B._vy.reset(),sa(j?i:_e,Ji[1],Ce,!0)),sa(H?_e:i,`scroll`,Oe,ne),sa(i,`wheel`,ke,ne),sa(i,Ji[0],we,ne),sa(_e,Ji[2],Te),sa(_e,Ji[3],Te),sa(i,`click`,ye,!0),sa(i,`click`,Ne),sa(_e,`gesturestart`,Ee),sa(_e,`gestureend`,De),sa(i,Wi+`enter`,je),sa(i,Wi+`leave`,Me),sa(i,Wi+`move`,Ae),B.isEnabled=B.isPressed=B.isDragging=!1,I&&I(B))},B.kill=B.revert=function(){B.disable();var e=Qi.indexOf(B);e>=0&&Qi.splice(e,1),qi===B&&(qi=0)},Qi.push(B),j&&aa(i)&&(qi=B),B.enable(f)},Ii(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();Sa.version=`3.15.1`,Sa.create=function(e){return new Sa(e)},Sa.register=xa,Sa.getAll=function(){return Qi.slice()},Sa.getById=function(e){return Qi.filter(function(t){return t.vars.id===e})[0]},Xi()&&Li.registerPlugin(Sa);var q,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,$a,eo,to,no=1,ro=Date.now,io=ro(),ao=0,oo=0,so=function(e,t,n){var r=wo(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},co=function(e,t){return t&&(!wo(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},lo=function e(){return oo&&requestAnimationFrame(e)},uo=function(){return Fa=1},fo=function(){return Fa=0},po=function(e){return e},mo=function(e){return Math.round(e*1e5)/1e5||0},ho=function(){return typeof window<`u`},go=function(){return q||ho()&&(q=window.gsap)&&q.registerPlugin&&q},_o=function(e){return!!~Oa.indexOf(e)},vo=function(e){return(e===`Height`?Qa:wa[`inner`+e])||Ea[`client`+e]||Da[`client`+e]},yo=function(e){return ia(e,`getBoundingClientRect`)||(_o(e)?function(){return Ks.width=wa.innerWidth,Ks.height=Qa,Ks}:function(){return Yo(e)})},bo=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=ia(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?vo(i):e[`client`+i])||0}},xo=function(e,t){return!t||~ea.indexOf(e)?yo(e):function(){return Ks}},So=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=ia(e,n))?a()-yo(e)()[i]:_o(e)?(Ea[n]||Da[n])-vo(r):e[n]-e[`offset`+r])},Co=function(e,t){for(var n=0;n<Ba.length;n+=3)(!t||~t.indexOf(Ba[n+1]))&&e(Ba[n],Ba[n+1],Ba[n+2])},wo=function(e){return typeof e==`string`},To=function(e){return typeof e==`function`},Eo=function(e){return typeof e==`number`},Do=function(e){return typeof e==`object`},Oo=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},ko=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},Ao=Math.abs,jo=`left`,Mo=`top`,No=`right`,Po=`bottom`,Fo=`width`,Io=`height`,Lo=`Right`,Ro=`Left`,zo=`Top`,Bo=`Bottom`,Vo=`padding`,Ho=`margin`,Uo=`Width`,Wo=`Height`,Go=`px`,Ko=function(e){return wa.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},qo=function(e){var t=Ko(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},Jo=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Yo=function(e,t){var n=t&&Ko(e)[Ia]!==`matrix(1, 0, 0, 1, 0, 0)`&&q.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Xo=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},Zo=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},Qo=function(e){return function(t){return q.utils.snap(Zo(e),t)}},$o=function(e){var t=q.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},es=function(e){return function(t,n){return $o(Zo(e))(t,n.direction)}},ts=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},ns=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},rs=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},is=function(e,t,n){n&&=n.wheelHandler,n&&(e(t,`wheel`,n),e(t,`touchmove`,n))},as={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},os={toggleActions:`play`,anticipatePin:0},ss={top:0,left:0,center:.5,bottom:1,right:1},cs=function(e,t){if(wo(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in ss?ss[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},ls=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=Ta.createElement(`div`),m=_o(n)||ia(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?Da:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===pa?No:Po)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],us(p,0,r,_),p},us=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+Uo]=1,i[`border`+o+Uo]=0,i[n.p]=t+`px`,q.set(e,i)},ds=[],fs={},ps,ms=function(){return ro()-ao>34&&(ps||=requestAnimationFrame(Ls))},hs=function(){(!Wa||!Wa.isPressed||Wa.startX>Da.clientWidth)&&($i.cache++,Wa?ps||=requestAnimationFrame(Ls):Ls(),ao||xs(`scrollStart`),ao=ro())},gs=function(){qa=wa.innerWidth,Ka=wa.innerHeight},_s=function(e){$i.cache++,(e===!0||!Pa&&!Ua&&!Ta.fullscreenElement&&!Ta.webkitFullscreenElement&&(!Ga||qa!==wa.innerWidth||Math.abs(wa.innerHeight-Ka)>wa.innerHeight*.25))&&ka.restart(!0)},vs={},ys=[],bs=function e(){return rs($s,`scrollEnd`,e)||Ns(!0)},xs=function(e){return vs[e]&&vs[e].map(function(e){return e()})||ys},Ss=[],Cs=function(e){for(var t=0;t<Ss.length;t+=5)(!e||Ss[t+4]&&Ss[t+4].query===e)&&(Ss[t].style.cssText=Ss[t+1],Ss[t].getBBox&&Ss[t].setAttribute(`transform`,Ss[t+2]||``),Ss[t+3].uncache=1)},ws=function(){$i.cache++,$i.forEach(function(e){return To(e)&&(e.rec=e())})},Ts=function(e,t){var n;for(La=0;La<ds.length;La++)n=ds[La],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));$a=!0,t&&Cs(t),t||xs(`revert`)},Es=function(e,t){$i.cache++,(t||!Ds)&&$i.forEach(function(e){return To(e)&&e.cacheID++&&(e.rec=0)}),wo(e)&&(Xa=e,wa.history.scrollRestoration!==e&&(wa.history.scrollRestoration=e))},Ds,Os=0,ks,As=function(){if(ks!==Os){var e=ks=Os;requestAnimationFrame(function(){return e===Os&&Ns(!0)})}},js=function(){Da.appendChild(Za),Qa=!Wa&&Za.offsetHeight||wa.innerHeight,Da.removeChild(Za)},Ms=function(e){return Aa(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},Ns=function(e,t){if(Ea=Ta.documentElement,Da=Ta.body,Oa=[wa,Ta,Ea,Da],ao&&!e&&!$a)ns($s,`scrollEnd`,bs);else{js(),Ds=$s.isRefreshing=!0,$a||ws();var n=xs(`refreshInit`);Va&&$s.sort(),t||Ts(),$i.forEach(function(e){To(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),ds.slice(0).forEach(function(e){return e.refresh()}),$a=!1,ds.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),eo=1,Ms(!0),ds.forEach(function(e){var t=So(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),Ms(!1),eo=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),$i.forEach(function(e){To(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),Es(Xa,1),ka.pause(),Os++,Ds=2,Ls(2),ds.forEach(function(e){return To(e.vars.onRefresh)&&e.vars.onRefresh(e)}),Ds=$s.isRefreshing=!1,xs(`refresh`)}},Ps=0,Fs=1,Is,Ls=function(e){if(e===2||!Ds&&!$a){$s.isUpdating=!0,Is&&Is.update(0);var t=ds.length,n=ro(),r=n-io>=50,i=t&&ds[0].scroll();if(Fs=Ps>i?-1:1,Ds||(Ps=i),r&&(ao&&!Fa&&n-ao>200&&(ao=0,xs(`scrollEnd`)),Ma=io,io=n),Fs<0){for(La=t;La-->0;)ds[La]&&ds[La].update(0,r);Fs=1}else for(La=0;La<t;La++)ds[La]&&ds[La].update(0,r);$s.isUpdating=!1}ps=0},Rs=[jo,Mo,Po,No,Ho+Bo,Ho+Lo,Ho+zo,Ho+Ro,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],zs=Rs.concat([Fo,Io,`boxSizing`,`max`+Uo,`max`+Wo,`position`,Ho,Vo,Vo+zo,Vo+Lo,Vo+Bo,Vo+Ro]),Bs=function(e,t,n){Us(n);var r=e._gsap;if(r.spacerIsNative)Us(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},Vs=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=Rs.length,a=t.style,o=e.style,s;i--;)s=Rs[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[Po]=o[No]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[Fo]=Xo(e,fa)+Go,a[Io]=Xo(e,pa)+Go,a[Vo]=o[Ho]=o[Mo]=o[jo]=`0`,Us(r),o[Fo]=o[`max`+Uo]=n[Fo],o[Io]=o[`max`+Wo]=n[Io],o[Vo]=n[Vo],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Hs=/([A-Z])/g,Us=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||q.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(Hs,`-$1`).toLowerCase())}},Ws=function(e){for(var t=zs.length,n=e.style,r=[],i=0;i<t;i++)r.push(zs[i],n[zs[i]]);return r.t=e,r},Gs=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},Ks={left:0,top:0},qs=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){To(e)&&(e=e(s)),wo(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?cs(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),Eo(e))f&&(e=q.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&us(o,n,r,!0);else{To(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=ma(t,s)||Da,y=Yo(_)||{},y&&(y.left||y.top)||Ko(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=Yo(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=cs(v[0],y[r.d]),x=cs(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&us(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,us(a,C,r,w&&C>20||!w&&(u?Math.max(Da[h],Ea[h]):a.parentNode[h])<=C+1),u&&(c=Yo(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+Go))}return f&&_&&(h=Yo(_),f.seek(d),g=Yo(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},Js=/(webkit|moz|length|cssText|inset)/i,Ys=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===Da){for(a in e._stOrig=i.cssText,o=Ko(e),o)!+a&&!Js.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;q.core.getCache(e).uncache=1,t.appendChild(e)}},Xs=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t),r}},Zs=function(e,t,n){var r={};r[t.p]=`+=`+n,q.set(e,r)},Qs=function(e,t){var n=ga(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=Xs(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){$i.cache++,t.tween&&Ls()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=q.to(e,a),l};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},ns(e,`wheel`,n.wheelHandler),$s.isTouch&&ns(e,`touchmove`,n.wheelHandler),i},$s=function(){function e(t,n){Ca||e.register(q)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),Ya(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!oo)this.update=this.refresh=this.kill=po;else{t=Jo(wo(t)||Eo(t)||t.nodeType?{trigger:t}:t,os);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?fa:pa,T=!l&&l!==0,E=ma(t.scroller||wa),D=q.core.getCache(E),O=_o(E),k=(`pinType`in t?t.pinType:ia(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:os.markers,N=O?0:parseFloat(Ko(E)[`border`+w.p2+Uo])||0,P=this,F=t.onRefreshInit&&function(){return t.onRefreshInit(P)},I=bo(E,O,w),ee=xo(E,O),te=0,ne=0,re=0,L=ga(E,w),ie,R,ae,oe,se,z,ce,le,B,ue,de,V,fe,pe,me,he,ge,H,_e,ve,U,W,ye,G,K,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne;if(P._startClamp=P._endClamp=!1,P._dir=w,m*=45,P.scroller=E,P.scroll=x?x.time.bind(x):L,oe=L(),$a&&L.rec==null&&(L.rec=oe),P.vars=t,n||=t.animation,`refreshPriority`in t&&(Va=1,t.refreshPriority===-9999&&(Is=P)),D.tweenScroll=D.tweenScroll||{top:Qs(E,pa),left:Qs(E,fa)},P.tweenTo=ie=D.tweenScroll[w.p],P.scrubDuration=function(e){De=Eo(e)&&e,De?Ee?Ee.duration(e):Ee=q.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:De,paused:!0,onComplete:function(){return h&&h(P)}}):(Ee&&Ee.progress(1).kill(),Ee=0)},n&&(n.vars.lazy=!1,n._initted&&!P.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),P.animation=n.pause(),n.scrollTrigger=P,P.scrubDuration(l),we=0,o||=n.vars.id),v&&((!Do(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in Da.style&&q.set(O?[Da,Ea]:E,{scrollBehavior:`auto`}),$i.forEach(function(e){return To(e)&&e.target===(O?Ta.scrollingElement||Ea:E)&&(e.smooth=!1)}),ae=To(v.snapTo)?v.snapTo:v.snapTo===`labels`?Qo(n):v.snapTo===`labelsDirectional`?es(n):v.directional===!1?q.utils.snap(v.snapTo):function(e,t){return $o(v.snapTo)(e,ro()-ne<500?0:t.direction)},Oe=v.duration||{min:.1,max:2},Oe=Do(Oe)?ja(Oe.min,Oe.max):ja(Oe,Oe),ke=q.delayedCall(v.delay||De/2||.1,function(){var e=L(),t=ro()-ne<500,r=ie.tween;if((t||Math.abs(P.getVelocity())<10)&&!r&&!Fa&&te!==e){var i=(e-z)/pe,a=n&&!T?n.totalProgress():i,o=t?0:(a-Te)/(ro()-Ma)*1e3||0,s=q.utils.clamp(-i,1-i,Ao(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=ae(c,P),Eo(l)||(l=c),u=Math.max(0,Math.round(z+l*pe)),e<=ce&&e>=z&&u!==e){if(r&&!r._initted&&r.data<=Ao(u-e))return;v.inertia===!1&&(s=l-i),ie(u,{duration:Oe(Ao(Math.max(Ao(c-a),Ao(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:Ao(u-e),onInterrupt:function(){return ke.restart(!0)&&p&&ko(P,p)},onComplete:function(){P.update(),te=L(),n&&!T&&(Ee?Ee.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),we=Te=n&&!T?n.totalProgress():P.progress,g&&g(P),m&&ko(P,m)}},e,s*pe,u-e-s*pe),f&&ko(P,f,ie.tween)}}else P.isActive&&te!==e&&ke.restart(!0)}).pause()),o&&(fs[o]=P),u=P.trigger=ma(u||d!==!0&&d),Ne=u&&u._gsap&&u._gsap.stRevert,Ne&&=Ne(P),d=d===!0?u:ma(d),wo(a)&&(a={targets:u,className:a}),d&&(f===!1||f===Ho||(f=!f&&d.parentNode&&d.parentNode.style&&Ko(d.parentNode).display===`flex`?!1:Vo),P.pin=d,R=q.core.getCache(d),R.spacer?me=R.pinState:(b&&(b=ma(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),R.spacerIsNative=!!b,b&&(R.spacerState=Ws(b))),R.spacer=H=b||Ta.createElement(`div`),H.classList.add(`pin-spacer`),o&&H.classList.add(`pin-spacer-`+o),R.pinState=me=Ws(d)),t.force3D!==!1&&q.set(d,{force3D:!0}),P.spacer=H=R.spacer,Ce=Ko(d),G=Ce[f+w.os2],ve=q.getProperty(d),U=q.quickSetter(d,w.a,Go),Vs(d,H,Ce),ge=Ws(d)),M){V=Do(M)?Jo(M,as):as,ue=ls(`scroller-start`,o,E,w,V,0),de=ls(`scroller-end`,o,E,w,V,0,ue),_e=ue[`offset`+w.op.d2];var Pe=ma(ia(E,`content`)||E);le=this.markerStart=ls(`start`,o,Pe,w,V,_e,0,x),B=this.markerEnd=ls(`end`,o,Pe,w,V,_e,0,x),x&&(Me=q.quickSetter([le,B],w.a,Go)),!k&&!(ea.length&&ia(E,`fixedMarkers`)===!0)&&(qo(O?Da:E),q.set([ue,de],{force3D:!0}),be=q.quickSetter(ue,w.a,Go),Se=q.quickSetter(de,w.a,Go))}if(x){var Fe=x.vars.onUpdate,Ie=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){P.update(0,0,1),Fe&&Fe.apply(x,Ie||[])})}if(P.previous=function(){return ds[ds.indexOf(P)-1]},P.next=function(){return ds[ds.indexOf(P)+1]},P.revert=function(e,t){if(!t)return P.kill(!0);var r=e!==!1||!P.enabled,i=Pa;r!==P.isReverted&&(r&&(Ae=Math.max(L(),P.scroll.rec||0),re=P.progress,je=n&&n.progress()),le&&[le,B,ue,de].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(Pa=P,P.update(r)),!d||y&&P.isActive||(r?Bs(d,H,me):Vs(d,H,Ko(d),K)),r||P.update(r),Pa=i,P.isReverted=r)},P.refresh=function(r,i,a,o){if(!Pa&&P.enabled||i){if(d&&r&&ao)ns(e,`scrollEnd`,bs);else{!Ds&&F&&F(P),Pa=P,ie.tween&&!a&&(ie.tween.kill(),ie.tween=0),Ee&&Ee.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var s=I(),l=ee(),m=x?x.duration():So(E,w),h=pe<=.01||!pe,g=0,_=o||0,v=Do(a)?a.end:t.end,b=t.endTrigger||u,S=Do(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=P.pinnedContainer=t.pinnedContainer&&ma(t.pinnedContainer,P),D=u&&Math.max(0,ds.indexOf(P))||0,A=D,j,R,ae,V,_e,U,G,be,Se,Ce,we,Te,De;for(M&&Do(a)&&(Te=q.getProperty(ue,w.p),De=q.getProperty(de,w.p));A-->0;)U=ds[A],U.end||U.refresh(0,1)||(Pa=P),G=U.pin,G&&(G===u||G===d||G===C)&&!U.isReverted&&(Ce||=[],Ce.unshift(U),U.revert(!0,!0)),U!==ds[A]&&(D--,A--);for(To(S)&&(S=S(P)),S=so(S,`start`,P),z=qs(S,u,s,w,L(),le,ue,P,l,N,k,m,x,P._startClamp&&`_startClamp`)||(d?-.001:0),To(v)&&(v=v(P)),wo(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(wo(S)?S.split(` `)[0]:``)+v:(g=cs(v.substr(2),s),v=wo(S)?S:(x?q.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,z):z)+g,b=u)),v=so(v,`end`,P),ce=Math.max(z,qs(v||(b?`100% 0`:m),b,s,w,L()+g,B,de,P,l,N,k,m,x,P._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)U=ds[A]||{},G=U.pin,G&&U.start-U._pinPush<=z&&!x&&U.end>0&&(j=U.end-(P._startClamp?Math.max(0,U.start):U.start),(G===u&&U.start-U._pinPush<z||G===C)&&isNaN(S)&&(g+=j*(1-U.progress)),G===d&&(_+=j));if(z+=g,ce+=g,P._startClamp&&(P._startClamp+=g),P._endClamp&&!Ds&&(P._endClamp=ce||-.001,ce=Math.min(ce,So(E,w))),pe=ce-z||(z-=.01)&&.001,h&&(re=q.utils.clamp(0,1,q.utils.normalize(z,ce,Ae))),P._pinPush=_,le&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+L()),q.set([le,B],j)),d&&!(eo&&P.end>=So(E,w)))j=Ko(d),V=w===pa,ae=L(),W=parseFloat(ve(w.a))+_,!m&&ce>1&&(we=(O?Ta.scrollingElement||Ea:E).style,we={style:we,value:we[`overflow`+w.a.toUpperCase()]},O&&Ko(Da)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(we.style[`overflow`+w.a.toUpperCase()]=`scroll`)),Vs(d,H,j),ge=Ws(d),R=Yo(d,!0),be=k&&ga(E,V?fa:pa)(),f?(K=[f+w.os2,pe+_+Go],K.t=H,A=f===Vo?Xo(d,w)+pe+_:0,A&&(K.push(w.d,A+Go),H.style.flexBasis!==`auto`&&(H.style.flexBasis=A+Go)),Us(K),C&&ds.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&L(Ae)):(A=Xo(d,w),A&&H.style.flexBasis!==`auto`&&(H.style.flexBasis=A+Go)),k&&(_e={top:R.top+(V?ae-z:be)+Go,left:R.left+(V?be:ae-z)+Go,boxSizing:`border-box`,position:`fixed`},_e[Fo]=_e[`max`+Uo]=Math.ceil(R.width)+Go,_e[Io]=_e[`max`+Wo]=Math.ceil(R.height)+Go,_e[Ho]=_e[Ho+zo]=_e[Ho+Lo]=_e[Ho+Bo]=_e[Ho+Ro]=`0`,_e[Vo]=j[Vo],_e[Vo+zo]=j[Vo+zo],_e[Vo+Lo]=j[Vo+Lo],_e[Vo+Bo]=j[Vo+Bo],_e[Vo+Ro]=j[Vo+Ro],he=Gs(me,_e,y),Ds&&L(0)),n?(Se=n._initted,Ha(1),n.render(n.duration(),!0,!0),ye=ve(w.a)-W+pe+_,xe=Math.abs(pe-ye)>1,k&&xe&&he.splice(he.length-2,2),n.render(0,!0,!0),Se||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Ha(0)):ye=pe,we&&(we.value?we.style[`overflow`+w.a.toUpperCase()]=we.value:we.style.removeProperty(`overflow-`+w.a));else if(u&&L()&&!x)for(R=u.parentNode;R&&R!==Da;)R._pinOffset&&(z-=R._pinOffset,ce-=R._pinOffset),R=R.parentNode;Ce&&Ce.forEach(function(e){return e.revert(!1,!0)}),P.start=z,P.end=ce,oe=se=Ds?Ae:L(),x||Ds||$a||(oe<Ae&&L(Ae),P.scroll.rec=0),P.revert(!1,!0),ne=ro(),ke&&(te=-1,ke.restart(!0)),Pa=0,n&&T&&(n._initted||je)&&n.progress()!==je&&n.progress(je||0,!0).render(n.time(),!0,!0),(h||re!==P.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||re||n.vars.immediateRender!==!1)&&n.totalProgress(x&&z<-.001&&!re?q.utils.normalize(z,ce,0):re,!0),P.progress=h||(oe-z)/pe===re?0:re),d&&f&&(H._pinOffset=Math.round(P.progress*ye)),Ee&&Ee.invalidate(),isNaN(Te)||(Te-=q.getProperty(ue,w.p),De-=q.getProperty(de,w.p),Zs(ue,w,Te),Zs(le,w,Te-(o||0)),Zs(de,w,De),Zs(B,w,De-(o||0))),h&&!Ds&&P.update(),c&&!Ds&&!fe&&(fe=!0,c(P),fe=!1)}}},P.getVelocity=function(){return(L()-se)/(ro()-Ma)*1e3||0},P.endAnimation=function(){Oo(P.callbackAnimation),n&&(Ee?Ee.progress(1):n.paused()?T||Oo(n,P.direction<0,1):Oo(n,n.reversed()))},P.labelToScroll=function(e){return n&&n.labels&&(z||P.refresh()||z)+n.labels[e]/n.duration()*pe||0},P.getTrailing=function(e){var t=ds.indexOf(P),n=P.direction>0?ds.slice(0,t).reverse():ds.slice(t+1);return(wo(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return P.direction>0?e.end<=z:e.start>=ce})},P.update=function(e,t,r){if(!x||r||e){var o=Ds===!0?Ae:P.scroll(),c=e?0:(o-z)/pe,u=c<0?0:c>1?1:c||0,p=P.progress,h,g,b,D,O,M,N,F;if(t&&(se=oe,oe=x?L():o,v&&(Te=we,we=n&&!T?n.totalProgress():u)),m&&d&&!Pa&&!no&&ao&&(!u&&z<o+(o-se)/(ro()-Ma)*m?u=1e-4:u===1&&ce>o+(o-se)/(ro()-Ma)*m&&(u=.9999)),u!==p&&P.enabled){if(h=P.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,P.direction=u>p?1:-1,P.progress=u,O&&!Pa&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],F=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||F)&&(F||l||!n)&&(To(C)?C(P):P.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(Ee&&!Pa&&!no?(Ee._dp._time-Ee._start!==Ee._time&&Ee.render(Ee._dp._time-Ee._start),Ee.resetTo?Ee.resetTo(`totalProgress`,u,n._tTime/n._tDur):(Ee.vars.totalProgress=u,Ee.invalidate().restart())):n&&n.totalProgress(u,!!(Pa&&(ne||e)))),d){if(e&&f&&(H.style[f+w.os2]=G),!k)U(mo(W+ye*u));else if(O){if(N=!e&&u>p&&ce+1>o&&o+1>=So(E,w),y){if(!e&&(h||N)){var I=Yo(d,!0),ee=o-z;Ys(d,Da,I.top+(w===pa?ee:0)+Go,I.left+(w===pa?0:ee)+Go)}else Ys(d,H)}Us(h||N?he:ge),xe&&u<1&&h||U(W+(u===1&&!N?ye:0))}}v&&!ie.tween&&!Pa&&!no&&ke.restart(!0),a&&(M||_&&u&&(u<1||!to))&&Aa(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(P),O&&!Pa?(T&&(F&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(P)),(M||!to)&&(s&&M&&ko(P,s),A[b]&&ko(P,A[b]),_&&(u===1?P.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&ko(P,A[b]))),S&&!h&&Math.abs(P.getVelocity())>(Eo(S)?S:2500)&&(Oo(P.callbackAnimation),Ee?Ee.progress(1):Oo(n,D===`reverse`?1:!u,1))):T&&i&&!Pa&&i(P)}if(Se){var te=x?o/x.duration()*(x._caScrollDist||0):o;be(te+ +!!ue._isFlipped),Se(te)}Me&&Me(-o/x.duration()*(x._caScrollDist||0))}},P.enable=function(t,n){P.enabled||(P.enabled=!0,ns(E,`resize`,_s),O||ns(E,`scroll`,hs),F&&ns(e,`refreshInit`,F),t!==!1&&(P.progress=re=0,oe=se=te=L()),n!==!1&&P.refresh())},P.getTween=function(e){return e&&ie?ie.tween:Ee},P.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}P.refresh(!1,!1,{start:co(e,n&&!!P._startClamp),end:co(t,n&&!!P._endClamp)},r),P.update()},P.adjustPinSpacing=function(e){if(K&&e){var t=K.indexOf(w.d)+1;K[t]=parseFloat(K[t])+e+Go,K[1]=parseFloat(K[1])+e+Go,Us(K)}},P.disable=function(t,n){if(t!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,n||Ee&&Ee.pause(),Ae=0,R&&(R.uncache=1),F&&rs(e,`refreshInit`,F),ke&&(ke.pause(),ie.tween&&ie.tween.kill()&&(ie.tween=0)),!O)){for(var r=ds.length;r--;)if(ds[r].scroller===E&&ds[r]!==P)return;rs(E,`resize`,_s),O||rs(E,`scroll`,hs)}},P.kill=function(e,r){P.disable(e,r),Ee&&!r&&Ee.kill(),o&&delete fs[o];var i=ds.indexOf(P);i>=0&&ds.splice(i,1),i===La&&Fs>0&&La--,i=0,ds.forEach(function(e){return e.scroller===P.scroller&&(i=1)}),i||Ds||$a||(P.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),le&&[le,B,ue,de].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),Is===P&&(Is=0),d&&(R&&(R.uncache=1),i=0,ds.forEach(function(e){return e.pin===d&&i++}),i||(R.spacer=0)),t.onKill&&t.onKill(P)},ds.push(P),P.enable(!1,!1),Ne&&Ne(P),n&&n.add&&!pe){var Le=P.update;P.update=function(){P.update=Le,$i.cache++,z||ce||P.refresh()},q.delayedCall(.01,P.update),pe=.01,z=ce=0}else P.refresh();d&&As()}},e.register=function(t){return Ca||=(q=t||go(),ho()&&window.document&&e.enable(),oo),Ca},e.defaults=function(e){if(e)for(var t in e)os[t]=e[t];return os},e.disable=function(e,t){oo=0,ds.forEach(function(n){return n[t?`kill`:`disable`](e)}),rs(wa,`wheel`,hs),rs(Ta,`scroll`,hs),clearInterval(Na),rs(Ta,`touchcancel`,po),rs(Da,`touchstart`,po),ts(rs,Ta,`pointerdown,touchstart,mousedown`,uo),ts(rs,Ta,`pointerup,touchend,mouseup`,fo),ka.kill(),Co(rs);for(var n=0;n<$i.length;n+=3)is(rs,$i[n],$i[n+1]),is(rs,$i[n],$i[n+2])},e.enable=function(){if(wa=window,Ta=document,Ea=Ta.documentElement,Da=Ta.body,q){if(Aa=q.utils.toArray,ja=q.utils.clamp,Ya=q.core.context||po,Ha=q.core.suppressOverwrites||po,Xa=wa.history.scrollRestoration||`auto`,Ps=wa.pageYOffset||0,q.core.globals(`ScrollTrigger`,e),Da){oo=1,Za=document.createElement(`div`),Za.style.height=`100vh`,Za.style.position=`absolute`,js(),lo(),Sa.register(q),e.isTouch=Sa.isTouch,Ja=Sa.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ga=Sa.isTouch===1,ns(wa,`wheel`,hs),Oa=[wa,Ta,Ea,Da],q.matchMedia?(e.matchMedia=function(e){var t=q.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},q.addEventListener(`matchMediaInit`,function(){ws(),Ts()}),q.addEventListener(`matchMediaRevert`,function(){return Cs()}),q.addEventListener(`matchMedia`,function(){Ns(0,1),xs(`matchMedia`)}),q.matchMedia().add(`(orientation: portrait)`,function(){return gs(),gs})):console.warn(`Requires GSAP 3.11.0 or later`),gs(),ns(Ta,`scroll`,hs);var t=Da.hasAttribute(`style`),n=Da.style,r=n.borderTopStyle,i=q.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=Yo(Da),pa.m=Math.round(a.top+pa.sc())||0,fa.m=Math.round(a.left+fa.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(Da.setAttribute(`style`,``),Da.removeAttribute(`style`)),Na=setInterval(ms,250),q.delayedCall(.5,function(){return no=0}),ns(Ta,`touchcancel`,po),ns(Da,`touchstart`,po),ts(ns,Ta,`pointerdown,touchstart,mousedown`,uo),ts(ns,Ta,`pointerup,touchend,mouseup`,fo),Ia=q.utils.checkPrefix(`transform`),zs.push(Ia),Ca=ro(),ka=q.delayedCall(.2,Ns).pause(),Ba=[Ta,`visibilitychange`,function(){var e=wa.innerWidth,t=wa.innerHeight;Ta.hidden?(Ra=e,za=t):(Ra!==e||za!==t)&&_s()},Ta,`DOMContentLoaded`,Ns,wa,`load`,Ns,wa,`resize`,_s],Co(ns),ds.forEach(function(e){return e.enable(0,1)}),o=0;o<$i.length;o+=3)is(rs,$i[o],$i[o+1]),is(rs,$i[o],$i[o+2])}else Ta&&Ta.addEventListener(`DOMContentLoaded`,function t(){e.enable(),Ta.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(to=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(Na)||(Na=n)&&setInterval(ms,n),`ignoreMobileResize`in t&&(Ga=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(Co(rs)||Co(ns,t.autoRefreshEvents||`none`),Ua=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=ma(e),r=$i.indexOf(n),i=_o(n);~r&&$i.splice(r,i?6:2),t&&(i?ea.unshift(wa,t,Da,t,Ea,t):ea.unshift(n,t))},e.clearMatchMedia=function(e){ds.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(wo(e)?ma(e):e).getBoundingClientRect(),i=r[n?Fo:Io]*t||0;return n?r.right-i>0&&r.left+i<wa.innerWidth:r.bottom-i>0&&r.top+i<wa.innerHeight},e.positionInViewport=function(e,t,n){wo(e)&&(e=ma(e));var r=e.getBoundingClientRect(),i=r[n?Fo:Io],a=t==null?i/2:t in ss?ss[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/wa.innerWidth:(r.top+a)/wa.innerHeight},e.killAll=function(e){if(ds.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=vs.killAll||[];vs={},t.forEach(function(e){return e()})}},e}();$s.version=`3.15.1`,$s.saveStyles=function(e){return e?Aa(e).forEach(function(e){if(e&&e.style){var t=Ss.indexOf(e);t>=0&&Ss.splice(t,5),Ss.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),q.core.getCache(e),Ya())}}):Ss},$s.revert=function(e,t){return Ts(!e,t)},$s.create=function(e,t){return new $s(e,t)},$s.refresh=function(e){return e?_s(!0):(Ca||$s.register())&&Ns(!0)},$s.update=function(e){return++$i.cache&&Ls(e===!0?2:0)},$s.clearScrollMemory=Es,$s.maxScroll=function(e,t){return So(e,t?fa:pa)},$s.getScrollFunc=function(e,t){return ga(ma(e),t?fa:pa)},$s.getById=function(e){return fs[e]},$s.getAll=function(){return ds.filter(function(e){return e.vars.id!==`ScrollSmoother`})},$s.isScrolling=function(){return!!ao},$s.snapDirectional=$o,$s.addEventListener=function(e,t){var n=vs[e]||(vs[e]=[]);~n.indexOf(t)||n.push(t)},$s.removeEventListener=function(e,t){var n=vs[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},$s.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=q.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&To(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return To(a)&&(a=a(),ns($s,`refresh`,function(){return a=t.batchMax()})),Aa(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push($s.create(t))}),n};var ec=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},tc=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(Sa.isTouch?` pinch-zoom`:``):`none`,t===Ea&&e(Da,n)},nc={auto:1,scroll:1},rc=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||q.core.getCache(i),o=ro(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==Da&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(nc[(s=Ko(i)).overflowY]||nc[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!_o(i)&&(nc[(s=Ko(i)).overflowY]||nc[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},ic=function(e,t,n,r){return Sa.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=rc,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&ns(Ta,Sa.eventTypes[0],sc,!1,!0)},onDisable:function(){return rs(Ta,Sa.eventTypes[0],sc,!0)}})},ac=/(input|label|select|textarea)/i,oc,sc=function(e){var t=ac.test(e.target.tagName);(t||oc)&&(e._gsapAllow=!0,oc=t)},cc=function(e){Do(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=ma(e.target)||Ea,l=q.core.globals().ScrollSmoother,u=l&&l.get(),d=Ja&&(e.content&&ma(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=ga(c,pa),p=ga(c,fa),m=1,h=(Sa.isTouch&&wa.visualViewport?wa.visualViewport.scale*wa.visualViewport.width:wa.outerWidth)/wa.innerWidth,g=0,_=To(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=ic(c,e.type,!0,i),x=function(){return y=!1},S=po,C=po,w=function(){s=So(c,pa),C=ja(+!!Ja,s),n&&(S=ja(0,So(c,fa))),v=Os},T=function(){d._gsap.y=mo(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=mo(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=mo((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=$i.cache,Ls()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&q.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return Ja&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=mo((wa.visualViewport&&wa.visualViewport.scale||1)/h),D.pause(),e!==m&&tc(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=Os},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{$i.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=ec(p,i,o,So(c,fa)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=ec(f,i,o,So(c,pa)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(Ja&&D.vars.scrollY>=s||i>=s-1)&&q.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),ro()-g>1e3&&(v=0,g=ro())},e.onChange=function(e,t,r,i,a){if(Os!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&Ls()},e.onEnable=function(){tc(c,!n&&`x`),$s.addEventListener(`refresh`,j),ns(wa,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){tc(c,!0),rs(wa,`resize`,j),$s.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new Sa(e),o.iOS=Ja,Ja&&!f()&&f(1),Ja&&q.ticker.add(po),A=o._dc,D=q.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:Xs(f,f(),function(){return D.pause()})},onUpdate:Ls,onComplete:A.vars.onComplete}),o};$s.sort=function(e){if(To(e))return ds.sort(e);var t=wa.pageYOffset||0;return $s.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+wa.innerHeight}),ds.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},$s.observe=function(e){return new Sa(e)},$s.normalizeScroll=function(e){if(e===void 0)return Wa;if(e===!0&&Wa)return Wa.enable();if(e===!1)Wa&&Wa.kill(),Wa=e;else{var t=e instanceof Sa?e:cc(e);return Wa&&Wa.target===t.target&&Wa.kill(),_o(t.target)&&(Wa=t),t}},$s.core={_getVelocityProp:_a,_inputObserver:ic,_scrollers:$i,_proxies:ea,bridge:{ss:function(){ao||xs(`scrollStart`),ao=ro()},ref:function(){return Pa}}},go()&&q.registerPlugin($s);var lc=1e3,uc=1001,dc=1002,fc=1003,pc=1004,mc=1005,hc=1006,gc=1007,_c=1008,vc=1009,yc=1010,bc=1011,xc=1012,Sc=1013,Cc=1014,wc=1015,Tc=1016,Ec=1017,Dc=1018,Oc=1020,kc=35902,Ac=35899,jc=1021,Mc=1022,Nc=1023,Pc=1026,Fc=1027,Ic=1028,Lc=1029,Rc=1030,zc=1031,Bc=1033,Vc=33776,Hc=33777,Uc=33778,Wc=33779,Gc=35840,Kc=35841,qc=35842,Jc=35843,Yc=36196,Xc=37492,Zc=37496,Qc=37488,$c=37489,el=37490,tl=37491,nl=37808,rl=37809,il=37810,al=37811,ol=37812,sl=37813,cl=37814,ll=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,hl=37821,gl=36492,_l=36494,vl=36495,yl=36283,bl=36284,xl=36285,Sl=36286,Cl=2300,wl=2301,Tl=2302,El=2303,Dl=2400,Ol=2401,kl=2402,Al=3200,jl=`srgb`,Ml=`srgb-linear`,Nl=`linear`,Pl=`srgb`,Fl=7680,Il=35044,Ll=2e3;function Rl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function zl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Bl(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Vl(){let e=Bl(`canvas`);return e.style.display=`block`,e}var Hl={};function Ul(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Wl(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Gl(...e){e=Wl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Kl(...e){e=Wl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ql(...e){let t=e.join(` `);t in Hl||(Hl[t]=!0,Gl(...e))}function Jl(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Yl={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Xl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Zl=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ql=Math.PI/180,$l=180/Math.PI;function eu(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Zl[e&255]+Zl[e>>8&255]+Zl[e>>16&255]+Zl[e>>24&255]+`-`+Zl[t&255]+Zl[t>>8&255]+`-`+Zl[t>>16&15|64]+Zl[t>>24&255]+`-`+Zl[n&63|128]+Zl[n>>8&255]+`-`+Zl[n>>16&255]+Zl[n>>24&255]+Zl[r&255]+Zl[r>>8&255]+Zl[r>>16&255]+Zl[r>>24&255]).toLowerCase()}function tu(e,t,n){return Math.max(t,Math.min(n,e))}function nu(e,t){return(e%t+t)%t}function ru(e,t,n){return(1-n)*e+n*t}function iu(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function au(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ou(e,t){if(t.constructor===Float32Array)return e;let n=au(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function su(e,t){if(t.constructor===Float32Array)return e;let n=au(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var cu=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tu(this.x,e.x,t.x),this.y=tu(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tu(this.x,e,t),this.y=tu(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lu=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Gl(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tu(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tu(this.x,e.x,t.x),this.y=tu(this.y,e.y,t.y),this.z=tu(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tu(this.x,e,t),this.y=tu(this.y,e,t),this.z=tu(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uu.copy(this).projectOnVector(e),this.sub(uu)}reflect(e){return this.sub(uu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tu(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uu=new J,du=new lu,fu=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ql(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(pu.makeScale(e,t)),this}rotate(e){return ql(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(pu.makeRotation(-e)),this}translate(e,t){return ql(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pu=new fu,mu=new fu().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new fu().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gu(){let e={enabled:!0,workingColorSpace:Ml,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vu(e.r),e.g=vu(e.g),e.b=vu(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yu(e.r),e.g=yu(e.g),e.b=yu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Nl:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ml]:{primaries:t,whitePoint:r,transfer:Nl,toXYZ:mu,fromXYZ:hu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:jl},outputColorSpaceConfig:{drawingBufferColorSpace:jl}},[jl]:{primaries:t,whitePoint:r,transfer:Pl,toXYZ:mu,fromXYZ:hu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:jl}}}),e}var _u=gu();function vu(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bu,xu=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bu===void 0&&(bu=Bl(`canvas`)),bu.width=e.width,bu.height=e.height;let t=bu.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bu}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Bl(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vu(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vu(t[e]/255)*255):t[e]=vu(t[e]);return{data:t,width:e.width,height:e.height}}return Gl(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Su=0,Cu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=eu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wu(r[t].image)):e.push(wu(r[t]))}else e=wu(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wu(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Gl(`Texture: Unable to serialize Texture.`),{})}var Tu=0,Eu=new J,Du=class e extends Xl{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=uc,i=uc,a=hc,o=_c,s=Nc,c=vc,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=eu(),this.name=``,this.source=new Cu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new cu(0,0),this.repeat=new cu(1,1),this.center=new cu(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fu,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eu).x}get height(){return this.source.getSize(Eu).y}get depth(){return this.source.getSize(Eu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Gl(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Gl(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lc:e.x-=Math.floor(e.x);break;case uc:e.x=e.x<0?0:1;break;case dc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case lc:e.y-=Math.floor(e.y);break;case uc:e.y=e.y<0?0:1;break;case dc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Du.DEFAULT_IMAGE=null,Du.DEFAULT_MAPPING=300,Du.DEFAULT_ANISOTROPY=1;var Ou=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tu(this.x,e.x,t.x),this.y=tu(this.y,e.y,t.y),this.z=tu(this.z,e.z,t.z),this.w=tu(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tu(this.x,e,t),this.y=tu(this.y,e,t),this.z=tu(this.z,e,t),this.w=tu(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tu(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ku=class extends Xl{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ou(0,0,e,t),this.scissorTest=!1,this.viewport=new Ou(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Du({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cu(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Au=class extends ku{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ju=class extends Du{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fc,this.minFilter=fc,this.wrapR=uc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mu=class extends Du{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fc,this.minFilter=fc,this.wrapR=uc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Nu=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Pu.setFromMatrixColumn(e,0).length(),i=1/Pu.setFromMatrixColumn(e,1).length(),a=1/Pu.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iu,e,Lu)}lookAt(e,t,n){let r=this.elements;return Bu.subVectors(e,t),Bu.lengthSq()===0&&(Bu.z=1),Bu.normalize(),Ru.crossVectors(n,Bu),Ru.lengthSq()===0&&(Math.abs(n.z)===1?Bu.x+=1e-4:Bu.z+=1e-4,Bu.normalize(),Ru.crossVectors(n,Bu)),Ru.normalize(),zu.crossVectors(Bu,Ru),r[0]=Ru.x,r[4]=zu.x,r[8]=Bu.x,r[1]=Ru.y,r[5]=zu.y,r[9]=Bu.y,r[2]=Ru.z,r[6]=zu.z,r[10]=Bu.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Pu.set(r[0],r[1],r[2]).length(),o=Pu.set(r[4],r[5],r[6]).length(),s=Pu.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Fu.copy(this);let c=1/a,l=1/o,u=1/s;return Fu.elements[0]*=c,Fu.elements[1]*=c,Fu.elements[2]*=c,Fu.elements[4]*=l,Fu.elements[5]*=l,Fu.elements[6]*=l,Fu.elements[8]*=u,Fu.elements[9]*=u,Fu.elements[10]*=u,t.setFromRotationMatrix(Fu),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ll,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ll,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pu=new J,Fu=new Nu,Iu=new J(0,0,0),Lu=new J(1,1,1),Ru=new J,zu=new J,Bu=new J,Vu=new Nu,Hu=new lu,Uu=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(tu(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-tu(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(tu(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-tu(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(tu(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-tu(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Gl(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Uu.DEFAULT_ORDER=`XYZ`;var Wu=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Gu=0,Ku=new J,qu=new lu,Ju=new Nu,Yu=new J,Xu=new J,Zu=new J,Qu=new lu,$u=new J(1,0,0),ed=new J(0,1,0),td=new J(0,0,1),nd={type:`added`},rd={type:`removed`},id={type:`childadded`,child:null},ad={type:`childremoved`,child:null},od=class e extends Xl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=eu(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new Uu,r=new lu,i=new J(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nu},normalMatrix:{value:new fu}}),this.matrix=new Nu,this.matrixWorld=new Nu,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qu.setFromAxisAngle(e,t),this.quaternion.multiply(qu),this}rotateOnWorldAxis(e,t){return qu.setFromAxisAngle(e,t),this.quaternion.premultiply(qu),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(ed,e)}rotateZ(e){return this.rotateOnAxis(td,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(ed,e)}translateZ(e){return this.translateOnAxis(td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ju.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yu.copy(e):Yu.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ju.lookAt(Xu,Yu,this.up):Ju.lookAt(Yu,Xu,this.up),this.quaternion.setFromRotationMatrix(Ju),r&&(Ju.extractRotation(r.matrixWorld),qu.setFromRotationMatrix(Ju),this.quaternion.premultiply(qu.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Kl(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nd),id.child=e,this.dispatchEvent(id),id.child=null):Kl(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rd),ad.child=e,this.dispatchEvent(ad),ad.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ju.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ju.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ju),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nd),id.child=e,this.dispatchEvent(id),id.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xu,e,Zu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xu,Qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};od.DEFAULT_UP=new J(0,1,0),od.DEFAULT_MATRIX_AUTO_UPDATE=!0,od.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sd=class extends od{constructor(){super(),this.isGroup=!0,this.type=`Group`}},cd={type:`move`},ld=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sd,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sd,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sd,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sd;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ud={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},dd={h:0,s:0,l:0},fd={h:0,s:0,l:0};function pd(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var md=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jl){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_u.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_u.workingColorSpace){return this.r=e,this.g=t,this.b=n,_u.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_u.workingColorSpace){if(e=nu(e,1),t=tu(t,0,1),n=tu(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pd(i,r,e+1/3),this.g=pd(i,r,e),this.b=pd(i,r,e-1/3)}return _u.colorSpaceToWorking(this,r),this}setStyle(e,t=jl){function n(t){t!==void 0&&parseFloat(t)<1&&Gl(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Gl(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Gl(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jl){let n=ud[e.toLowerCase()];return n===void 0?Gl(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vu(e.r),this.g=vu(e.g),this.b=vu(e.b),this}copyLinearToSRGB(e){return this.r=yu(e.r),this.g=yu(e.g),this.b=yu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jl){return _u.workingToColorSpace(hd.copy(this),e),Math.round(tu(hd.r*255,0,255))*65536+Math.round(tu(hd.g*255,0,255))*256+Math.round(tu(hd.b*255,0,255))}getHexString(e=jl){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_u.workingColorSpace){_u.workingToColorSpace(hd.copy(this),t);let n=hd.r,r=hd.g,i=hd.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_u.workingColorSpace){return _u.workingToColorSpace(hd.copy(this),t),e.r=hd.r,e.g=hd.g,e.b=hd.b,e}getStyle(e=jl){_u.workingToColorSpace(hd.copy(this),e);let t=hd.r,n=hd.g,r=hd.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(dd),this.setHSL(dd.h+e,dd.s+t,dd.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dd),e.getHSL(fd);let n=ru(dd.h,fd.h,t),r=ru(dd.s,fd.s,t),i=ru(dd.l,fd.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hd=new md;md.NAMES=ud;var gd=class extends od{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Uu,this.environmentIntensity=1,this.environmentRotation=new Uu,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_d=new J,vd=new J,yd=new J,bd=new J,xd=new J,Sd=new J,Cd=new J,wd=new J,Td=new J,Ed=new J,Dd=new Ou,Od=new Ou,kd=new Ou,Ad=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_d.subVectors(e,t),r.cross(_d);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_d.subVectors(r,t),vd.subVectors(n,t),yd.subVectors(e,t);let a=_d.dot(_d),o=_d.dot(vd),s=_d.dot(yd),c=vd.dot(vd),l=vd.dot(yd),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bd)!==null&&bd.x>=0&&bd.y>=0&&bd.x+bd.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bd)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bd.x),s.addScaledVector(a,bd.y),s.addScaledVector(o,bd.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Dd.setScalar(0),Od.setScalar(0),kd.setScalar(0),Dd.fromBufferAttribute(e,t),Od.fromBufferAttribute(e,n),kd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Dd,i.x),a.addScaledVector(Od,i.y),a.addScaledVector(kd,i.z),a}static isFrontFacing(e,t,n,r){return _d.subVectors(n,t),vd.subVectors(e,t),_d.cross(vd).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _d.subVectors(this.c,this.b),vd.subVectors(this.a,this.b),_d.cross(vd).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xd.subVectors(r,n),Sd.subVectors(i,n),wd.subVectors(e,n);let s=xd.dot(wd),c=Sd.dot(wd);if(s<=0&&c<=0)return t.copy(n);Td.subVectors(e,r);let l=xd.dot(Td),u=Sd.dot(Td);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xd,a);Ed.subVectors(e,i);let f=xd.dot(Ed),p=Sd.dot(Ed);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sd,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cd.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cd,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xd,a).addScaledVector(Sd,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jd=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nd.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nd.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Nd):Nd.fromBufferAttribute(r,t),Nd.applyMatrix4(e.matrixWorld),this.expandByPoint(Nd);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Pd.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Pd.copy(e.boundingBox)),Pd.applyMatrix4(e.matrixWorld),this.union(Pd)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nd),Nd.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vd),Hd.subVectors(this.max,Vd),Fd.subVectors(e.a,Vd),Id.subVectors(e.b,Vd),Ld.subVectors(e.c,Vd),Rd.subVectors(Id,Fd),zd.subVectors(Ld,Id),Bd.subVectors(Fd,Ld);let t=[0,-Rd.z,Rd.y,0,-zd.z,zd.y,0,-Bd.z,Bd.y,Rd.z,0,-Rd.x,zd.z,0,-zd.x,Bd.z,0,-Bd.x,-Rd.y,Rd.x,0,-zd.y,zd.x,0,-Bd.y,Bd.x,0];return!Gd(t,Fd,Id,Ld,Hd)||(t=[1,0,0,0,1,0,0,0,1],!Gd(t,Fd,Id,Ld,Hd))?!1:(Ud.crossVectors(Rd,zd),t=[Ud.x,Ud.y,Ud.z],Gd(t,Fd,Id,Ld,Hd))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nd).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nd).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Md[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Md[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Md[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Md[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Md[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Md[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Md[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Md[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Md)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Md=[new J,new J,new J,new J,new J,new J,new J,new J],Nd=new J,Pd=new jd,Fd=new J,Id=new J,Ld=new J,Rd=new J,zd=new J,Bd=new J,Vd=new J,Hd=new J,Ud=new J,Wd=new J;function Gd(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Wd.fromArray(e,a);let o=i.x*Math.abs(Wd.x)+i.y*Math.abs(Wd.y)+i.z*Math.abs(Wd.z),s=t.dot(Wd),c=n.dot(Wd),l=r.dot(Wd);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Kd=new J,qd=new cu,Jd=0,Yd=class extends Xl{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=wc,this.version=0,this._normalizationScale=e===void 0?void 0:au(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qd.fromBufferAttribute(this,t),qd.applyMatrix3(e),this.setXY(t,qd.x,qd.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kd.fromBufferAttribute(this,t),Kd.applyMatrix3(e),this.setXYZ(t,Kd.x,Kd.y,Kd.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kd.fromBufferAttribute(this,t),Kd.applyMatrix4(e),this.setXYZ(t,Kd.x,Kd.y,Kd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kd.fromBufferAttribute(this,t),Kd.applyNormalMatrix(e),this.setXYZ(t,Kd.x,Kd.y,Kd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kd.fromBufferAttribute(this,t),Kd.transformDirection(e),this.setXYZ(t,Kd.x,Kd.y,Kd.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ou(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?su(e,this.array):Math.round(e*t)}},Xd=class extends Yd{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Zd=class extends Yd{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Qd=class extends Yd{constructor(e,t,n){super(new Float32Array(e),t,n)}},$d=new jd,ef=new J,tf=new J,nf=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?$d.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ef.subVectors(e,this.center);let t=ef.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ef,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ef.copy(e.center).add(tf)),this.expandByPoint(ef.copy(e.center).sub(tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rf=0,af=new Nu,of=new od,sf=new J,cf=new jd,lf=new jd,uf=new J,df=class e extends Xl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=eu(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Rl(e)?Zd:Xd)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new fu().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return af.makeRotationFromQuaternion(e),this.applyMatrix4(af),this}rotateX(e){return af.makeRotationX(e),this.applyMatrix4(af),this}rotateY(e){return af.makeRotationY(e),this.applyMatrix4(af),this}rotateZ(e){return af.makeRotationZ(e),this.applyMatrix4(af),this}translate(e,t,n){return af.makeTranslation(e,t,n),this.applyMatrix4(af),this}scale(e,t,n){return af.makeScale(e,t,n),this.applyMatrix4(af),this}lookAt(e){return of.lookAt(e),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sf).negate(),this.translate(sf.x,sf.y,sf.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Qd(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Gl(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jd);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Kl(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cf.setFromBufferAttribute(n),this.morphTargetsRelative?(uf.addVectors(this.boundingBox.min,cf.min),this.boundingBox.expandByPoint(uf),uf.addVectors(this.boundingBox.max,cf.max),this.boundingBox.expandByPoint(uf)):(this.boundingBox.expandByPoint(cf.min),this.boundingBox.expandByPoint(cf.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kl(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Kl(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(cf.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lf.setFromBufferAttribute(n),this.morphTargetsRelative?(uf.addVectors(cf.min,lf.min),cf.expandByPoint(uf),uf.addVectors(cf.max,lf.max),cf.expandByPoint(uf)):(cf.expandByPoint(lf.min),cf.expandByPoint(lf.max))}cf.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uf.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uf));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uf.fromBufferAttribute(a,t),o&&(sf.fromBufferAttribute(e,t),uf.add(sf)),r=Math.max(r,n.distanceToSquared(uf))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Kl(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Kl(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Yd(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new cu,p=new cu,m=new cu,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Yd(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uf.fromBufferAttribute(e,t),uf.normalize(),e.setXYZ(t,uf.x,uf.y,uf.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Yd(a,r,i)}if(this.index===null)return Gl(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ff=new J,pf=new J,mf=new fu,hf=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ff.subVectors(n,t).cross(pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ff),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mf.getNormalMatrix(e),r=this.coplanarPoint(ff).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gf=0,_f=class extends Xl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=eu(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new md(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Gl(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Gl(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new md().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new hf().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new cu().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new cu().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vf=new J,yf=new J,bf=new J,xf=new J,Sf=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vf)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vf.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vf.copy(this.origin).addScaledVector(this.direction,t),vf.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yf.copy(e).add(t).multiplyScalar(.5),bf.copy(t).sub(e).normalize(),xf.copy(this.origin).sub(yf);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bf),o=xf.dot(this.direction),s=-xf.dot(bf),c=xf.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yf).addScaledVector(bf,d),f}intersectSphere(e,t){if(e.radius<0)return null;vf.subVectors(e.center,this.origin);let n=vf.dot(this.direction),r=vf.dot(vf)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vf)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,L=j-P*N,ie=M-F*N,R=L*re-ie*ne,ae=ee*ie-te*L,oe=ne*te-re*ee;if(r){if(R<0||ae<0||oe<0)return null}else if((R<0||ae<0||oe<0)&&(R>0||ae>0||oe>0))return null;let se=R+ae+oe;if(se===0)return null;let z=I*(R*D+ae*A+oe*N);return(se>0?z<0:z>0)?null:this.at(z/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cf=class extends _f{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new md(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Uu,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wf=new Nu,Tf=new Sf,Ef=new nf,Df=new J,Of=new J,kf=new J,Af=new J,jf=new J,Mf=new J,Nf=new J,Pf=new J,Ff=class extends od{constructor(e=new df,t=new Cf){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Mf.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(jf.fromBufferAttribute(s,e),a?Mf.addScaledVector(jf,r):Mf.addScaledVector(jf.sub(t),r))}t.add(Mf)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ef.copy(n.boundingSphere),Ef.applyMatrix4(i),Tf.copy(e.ray).recast(e.near),Ef.containsPoint(Tf.origin)===!1&&(Tf.intersectSphere(Ef,Df)===null||Tf.origin.distanceToSquared(Df)>(e.far-e.near)**2)||(wf.copy(i).invert(),Tf.copy(e.ray).applyMatrix4(wf),(n.boundingBox===null||Tf.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Tf)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Lf(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Lf(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Lf(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Lf(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function If(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Pf.copy(s),Pf.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Pf);return l<n.near||l>n.far?null:{distance:l,point:Pf.clone(),object:e}}function Lf(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Of),e.getVertexPosition(c,kf),e.getVertexPosition(l,Af);let u=If(e,t,n,r,Of,kf,Af,Nf);if(u){let e=new J;Ad.getBarycoord(Nf,Of,kf,Af,e),i&&(u.uv=Ad.getInterpolatedAttribute(i,s,c,l,e,new cu)),a&&(u.uv1=Ad.getInterpolatedAttribute(a,s,c,l,e,new cu)),o&&(u.normal=Ad.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};Ad.getNormal(Of,kf,Af,t.normal),u.face=t,u.barycoord=e}return u}var Rf=class extends Du{constructor(e=null,t=1,n=1,r,i,a,o,s,c=fc,l=fc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zf=new nf,Bf=new cu(.5,.5),Vf=new J,Hf=class{constructor(e=new hf,t=new hf,n=new hf,r=new hf,i=new hf,a=new hf){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ll,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zf)}intersectsSprite(e){return zf.center.set(0,0,0),zf.radius=.7071067811865476+Bf.distanceTo(e.center),zf.applyMatrix4(e.matrixWorld),this.intersectsSphere(zf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Vf.x=r.normal.x>0?e.max.x:e.min.x,Vf.y=r.normal.y>0?e.max.y:e.min.y,Vf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uf=new Nu,Wf=class e{constructor(){this.coordinateSystem=Ll,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Hf),n[e].setFromProjectionMatrix(Uf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Hf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Gf=class extends _f{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new md(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kf=new J,qf=new J,Jf=new Nu,Yf=new Sf,Xf=new nf,Zf=new J,Qf=new J,$f=class extends od{constructor(e=new df,t=new Gf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Kf.fromBufferAttribute(t,e-1),qf.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Kf.distanceTo(qf);e.setAttribute(`lineDistance`,new Qd(n,1))}else Gl(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xf.copy(n.boundingSphere),Xf.applyMatrix4(r),Xf.radius+=i,e.ray.intersectsSphere(Xf)===!1)return;Jf.copy(r).invert(),Yf.copy(e.ray).applyMatrix4(Jf);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ep(this,e,Yf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ep(this,e,Yf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ep(this,e,Yf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ep(this,e,Yf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ep(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Kf.fromBufferAttribute(s,i),qf.fromBufferAttribute(s,a),n.distanceSqToSegment(Kf,qf,Zf,Qf)>r)return;Zf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Zf);if(!(c<t.near||c>t.far))return{distance:c,point:Qf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var tp=new J,np=new J,rp=class extends $f{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)tp.fromBufferAttribute(t,e),np.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+tp.distanceTo(np);e.setAttribute(`lineDistance`,new Qd(n,1))}else Gl(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ip=class extends _f{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new md(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ap=new Nu,op=new Sf,sp=new nf,cp=new J,lp=class extends od{constructor(e=new df,t=new ip){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sp.copy(n.boundingSphere),sp.applyMatrix4(r),sp.radius+=i,e.ray.intersectsSphere(sp)===!1)return;ap.copy(r).invert(),op.copy(e.ray).applyMatrix4(ap);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);cp.fromBufferAttribute(l,n),up(cp,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)cp.fromBufferAttribute(l,a),up(cp,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function up(e,t,n,r,i,a,o){let s=op.distanceSqToPoint(e);if(s<n){let n=new J;op.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var dp=class extends Du{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fp=class extends Du{constructor(e,t,n=Cc,r,i,a,o=fc,s=fc,c,l=Pc,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pp=class extends fp{constructor(e,t=Cc,n=301,r,i,a=fc,o=fc,s,c=Pc){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mp=class extends Du{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hp=class e extends df{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Qd(c,3)),this.setAttribute(`normal`,new Qd(l,3)),this.setAttribute(`uv`,new Qd(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gp=class e extends df{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Qd(i,3)),this.setAttribute(`normal`,new Qd(i.slice(),3)),this.setAttribute(`uv`,new Qd(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new J,r=new J,i=new J;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new J;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new J;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new J,t=new J,n=new J,r=new J,o=new cu,s=new cu,c=new cu;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},_p=class e extends gp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vp=class e extends gp{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yp=class e extends df{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Qd(p,3)),this.setAttribute(`normal`,new Qd(m,3)),this.setAttribute(`uv`,new Qd(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bp=class e extends df{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new J,p=new cu;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Qd(s,3)),this.setAttribute(`normal`,new Qd(c,3)),this.setAttribute(`uv`,new Qd(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xp=class e extends df{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new J,d=new J,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Qd(p,3)),this.setAttribute(`normal`,new Qd(m,3)),this.setAttribute(`uv`,new Qd(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Sp=class e extends gp{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}};function Cp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tp(i))i.isRenderTargetTexture?(Gl(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wp(e){let t={};for(let n=0;n<e.length;n++){let r=Cp(e[n]);for(let e in r)t[e]=r[e]}return t}function Tp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ep(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Dp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_u.workingColorSpace}var Op={clone:Cp,merge:wp},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jp=class extends _f{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cp(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new md().setHex(r.value);break;case`v2`:this.uniforms[n].value=new cu().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ou().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new fu().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Nu().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mp=class extends jp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Np=class extends _f{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Al,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pp=class extends _f{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ip(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Lp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Rp=class extends Lp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:i=e,o=2*t-n;break;case kl:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ol:a=e,s=2*n-t;break;case kl:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},zp=class extends Lp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Bp=class extends Lp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vp=class extends Lp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Wp(n,t,g,y,r);i[p]=Hp(x,o,_,b,m)}return i}};function Hp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Up(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Wp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Hp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Up(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Gp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Fp(t,this.TimeBufferType),this.values=Fp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fp(e.times,Array),values:Fp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ip(e.settings)&&(n.settings={inTangents:Fp(e.settings.inTangents,Array),outTangents:Fp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Cl:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case Tl:t=this.InterpolantFactoryMethodSmooth;break;case El:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Gl(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cl;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return Tl;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ip(this.settings)&&(Kp(this.settings.inTangents,e),Kp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ip(this.settings)&&(qp(this.settings.inTangents,e),qp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Kl(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Kl(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Kl(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Kl(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&zl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Kl(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Tl,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ip(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Kp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function qp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Gp.prototype.ValueTypeName=``,Gp.prototype.TimeBufferType=Float32Array,Gp.prototype.ValueBufferType=Float32Array,Gp.prototype.DefaultInterpolation=wl;var Jp=class extends Gp{constructor(e,t,n){super(e,t,n)}};Jp.prototype.ValueTypeName=`bool`,Jp.prototype.ValueBufferType=Array,Jp.prototype.DefaultInterpolation=Cl,Jp.prototype.InterpolantFactoryMethodLinear=void 0,Jp.prototype.InterpolantFactoryMethodSmooth=void 0;var Yp=class extends Gp{constructor(e,t,n,r){super(e,t,n,r)}};Yp.prototype.ValueTypeName=`color`;var Xp=class extends Gp{constructor(e,t,n,r){super(e,t,n,r)}};Xp.prototype.ValueTypeName=`number`;var Zp=class extends Lp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)lu.slerpFlat(i,0,a,c-o,a,c,s);return i}},Qp=class extends Gp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Zp(this.times,this.values,this.getValueSize(),e)}};Qp.prototype.ValueTypeName=`quaternion`,Qp.prototype.InterpolantFactoryMethodSmooth=void 0;var $p=class extends Gp{constructor(e,t,n){super(e,t,n)}};$p.prototype.ValueTypeName=`string`,$p.prototype.ValueBufferType=Array,$p.prototype.DefaultInterpolation=Cl,$p.prototype.InterpolantFactoryMethodLinear=void 0,$p.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends Gp{constructor(e,t,n,r){super(e,t,n,r)}};em.prototype.ValueTypeName=`vector`;var tm=new J,nm=new lu,rm=new J,im=class extends od{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Nu,this.projectionMatrix=new Nu,this.projectionMatrixInverse=new Nu,this.coordinateSystem=Ll,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tm,nm,rm),rm.x===1&&rm.y===1&&rm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tm,nm,rm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(tm,nm,rm),rm.x===1&&rm.y===1&&rm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tm,nm,rm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},am=new J,om=new cu,sm=new cu,cm=class extends im{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$l*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(Ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){am.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(am.x,am.y).multiplyScalar(-e/am.z),am.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(am.x,am.y).multiplyScalar(-e/am.z)}getViewSize(e,t){return this.getViewBounds(e,om,sm),t.subVectors(sm,om)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ql*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lm=class extends im{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},um=-90,dm=1,fm=class extends od{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cm(um,dm,e,t);r.layers=this.layers,this.add(r);let i=new cm(um,dm,e,t);i.layers=this.layers,this.add(i);let a=new cm(um,dm,e,t);a.layers=this.layers,this.add(a);let o=new cm(um,dm,e,t);o.layers=this.layers,this.add(o);let s=new cm(um,dm,e,t);s.layers=this.layers,this.add(s);let c=new cm(um,dm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pm=class extends cm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mm=`\\[\\]\\.:\\/`,hm=RegExp(`[\\[\\]\\.:\\/]`,`g`),gm=`[^\\[\\]\\.:\\/]`,_m=`[^`+mm.replace(`\\.`,``)+`]`,vm=`((?:WC+[\\/:])*)`.replace(`WC`,gm),ym=`(WCOD+)?`.replace(`WCOD`,_m),bm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gm),xm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gm),Sm=RegExp(`^`+vm+ym+bm+xm+`$`),Cm=[`material`,`materials`,`bones`,`map`],wm=class{constructor(e,t,n){let r=n||Tm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hm,``)}static parseTrackName(e){let t=Sm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gl(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Kl(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Kl(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Kl(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Kl(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Kl(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Kl(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Kl(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Kl(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Kl(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Kl(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tm.Composite=wm,Tm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tm.prototype.GetterByBindingType=[Tm.prototype._getValue_direct,Tm.prototype._getValue_array,Tm.prototype._getValue_arrayElement,Tm.prototype._getValue_toArray],Tm.prototype.SetterByBindingTypeAndVersioning=[[Tm.prototype._setValue_direct,Tm.prototype._setValue_direct_setNeedsUpdate,Tm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_array,Tm.prototype._setValue_array_setNeedsUpdate,Tm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_arrayElement,Tm.prototype._setValue_arrayElement_setNeedsUpdate,Tm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tm.prototype._setValue_fromArray,Tm.prototype._setValue_fromArray_setNeedsUpdate,Tm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Em(e,t,n,r){let i=Dm(r);switch(n){case jc:return e*t;case Ic:case Lc:return e*t/i.components*i.byteLength;case Rc:case zc:return e*t*2/i.components*i.byteLength;case Mc:return e*t*3/i.components*i.byteLength;case Nc:case Bc:return e*t*4/i.components*i.byteLength;case Vc:case Hc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Uc:case Wc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Kc:case Jc:return Math.max(e,16)*Math.max(t,8)/4;case Gc:case qc:return Math.max(e,8)*Math.max(t,8)/2;case Yc:case Xc:case Qc:case $c:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Zc:case el:case tl:case nl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case gl:case _l:case vl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case yl:case bl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xl:case Sl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Dm(e){switch(e){case vc:case yc:return{byteLength:1,components:1};case xc:case bc:case Tc:return{byteLength:2,components:1};case Ec:case Dc:return{byteLength:2,components:4};case Cc:case Sc:case wc:return{byteLength:4,components:1};case kc:case Ac:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Gl(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Om(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function km(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Am={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Y={common:{diffuse:{value:new md(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new fu},alphaMap:{value:null},alphaMapTransform:{value:new fu},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fu}},envmap:{envMap:{value:null},envMapRotation:{value:new fu},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fu}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fu}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fu},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fu},normalScale:{value:new cu(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fu},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fu}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fu}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fu}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new md(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new md(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fu},alphaTest:{value:0},uvTransform:{value:new fu}},sprite:{diffuse:{value:new md(0xffffff)},opacity:{value:1},center:{value:new cu(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fu},alphaMap:{value:null},alphaMapTransform:{value:new fu},alphaTest:{value:0}}},jm={basic:{uniforms:wp([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Am.meshbasic_vert,fragmentShader:Am.meshbasic_frag},lambert:{uniforms:wp([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new md(0)},envMapIntensity:{value:1}}]),vertexShader:Am.meshlambert_vert,fragmentShader:Am.meshlambert_frag},phong:{uniforms:wp([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new md(0)},specular:{value:new md(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Am.meshphong_vert,fragmentShader:Am.meshphong_frag},standard:{uniforms:wp([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new md(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Am.meshphysical_vert,fragmentShader:Am.meshphysical_frag},toon:{uniforms:wp([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new md(0)}}]),vertexShader:Am.meshtoon_vert,fragmentShader:Am.meshtoon_frag},matcap:{uniforms:wp([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Am.meshmatcap_vert,fragmentShader:Am.meshmatcap_frag},points:{uniforms:wp([Y.points,Y.fog]),vertexShader:Am.points_vert,fragmentShader:Am.points_frag},dashed:{uniforms:wp([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Am.linedashed_vert,fragmentShader:Am.linedashed_frag},depth:{uniforms:wp([Y.common,Y.displacementmap]),vertexShader:Am.depth_vert,fragmentShader:Am.depth_frag},normal:{uniforms:wp([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Am.meshnormal_vert,fragmentShader:Am.meshnormal_frag},sprite:{uniforms:wp([Y.sprite,Y.fog]),vertexShader:Am.sprite_vert,fragmentShader:Am.sprite_frag},background:{uniforms:{uvTransform:{value:new fu},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Am.background_vert,fragmentShader:Am.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fu}},vertexShader:Am.backgroundCube_vert,fragmentShader:Am.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Am.cube_vert,fragmentShader:Am.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Am.equirect_vert,fragmentShader:Am.equirect_frag},distance:{uniforms:wp([Y.common,Y.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Am.distance_vert,fragmentShader:Am.distance_frag},shadow:{uniforms:wp([Y.lights,Y.fog,{color:{value:new md(0)},opacity:{value:1}}]),vertexShader:Am.shadow_vert,fragmentShader:Am.shadow_frag}};jm.physical={uniforms:wp([jm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fu},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fu},clearcoatNormalScale:{value:new cu(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fu},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fu},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fu},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fu},sheen:{value:0},sheenColor:{value:new md(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fu},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fu},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fu},transmissionSamplerSize:{value:new cu},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fu},attenuationDistance:{value:0},attenuationColor:{value:new md(0)},specularColor:{value:new md(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fu},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fu},anisotropyVector:{value:new cu},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fu}}]),vertexShader:Am.meshphysical_vert,fragmentShader:Am.meshphysical_frag};var Mm={r:0,b:0,g:0},Nm=new Nu,Pm=new fu;Pm.set(-1,0,0,0,1,0,0,0,1);function Fm(e,t,n,r,i,a){let o=new md(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ff(new hp(1,1,1),new jp({name:`BackgroundCubeMaterial`,uniforms:Cp(jm.backgroundCube.uniforms),vertexShader:jm.backgroundCube.vertexShader,fragmentShader:jm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pm),l.material.toneMapped=_u.getTransfer(i.colorSpace)!==Pl,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ff(new yp(2,2),new jp({name:`BackgroundMaterial`,uniforms:Cp(jm.background.uniforms),vertexShader:jm.background.vertexShader,fragmentShader:jm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_u.getTransfer(i.colorSpace)!==Pl,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Mm,Dp(e)),n.buffers.color.setClear(Mm.r,Mm.g,Mm.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Im(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Lm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Rm(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Gl(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Gl(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Gl(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function zm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new hf,s=new fu,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Bm=class extends Au{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hp(5,5,5),i=new jp({name:`CubemapFromEquirect`,uniforms:Cp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ff(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=hc),new fm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Vm=256,Hm=3,Um=20,Wm=256,Gm=16,Km=3,qm=new J,Jm=new md,Ym=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fm(1,10,null),this._boxMesh=new Ff(new hp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=qm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Jm));let h=new fm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vm,iu(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xm(e,!1,!1),n=Math.log2(e)-Hm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=th()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qm(),this._integrationMaterial=$m());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Gm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Km)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Wm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Xm(e,t,n){return new Bm(e,{minFilter:_c,generateMipmaps:t,type:Tc,colorSpace:Ml,depthBuffer:n})}function Zm(e,t,n){return new jp({name:e,uniforms:t,vertexShader:Am.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Qm(){return Zm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wm}u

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
	`)}function $m(){return Zm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gm}},`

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
	`)}function eh(){return Zm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Um}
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
	`)}function th(){return Zm(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function nh(){return Zm(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Bm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ym(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ym(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ih(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ql(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ah(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Zd:Xd)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function oh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function sh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Kl(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ch(e,t,n){let r=new WeakMap,i=new Ou;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ju(h,p,m,u);g.type=wc,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new cu(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function lh(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var uh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dh(e,t,n,r,i,a){let o=new Au(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new df;u.setAttribute(`position`,new Qd([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Qd([0,2,0,0,2,0],2));let d=new Mp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ff(u,d),p=new lm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Au(t,n,{type:Tc,depthBuffer:!1,stencilBuffer:!1}),c=new Au(t,n,{type:Tc,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fp(t,n),a===!0&&(l.format=Fc,l.type=Oc)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_u.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=uh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var fh=new Du,ph=new fp(1,1),mh=new pp(1),hh=new ju,gh=new Mu,_h=new dp,vh=[],yh=[],bh=new Float32Array(16),xh=new Float32Array(9),Sh=new Float32Array(4);function Ch(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vh[i];if(a===void 0&&(a=new Float32Array(i),vh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function wh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Th(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Eh(e,t){let n=yh[t];n===void 0&&(n=new Int32Array(t),yh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Dh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wh(n,t))return;e.uniform2fv(this.addr,t),Th(n,t)}}function kh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wh(n,t))return;e.uniform3fv(this.addr,t),Th(n,t)}}function Ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wh(n,t))return;e.uniform4fv(this.addr,t),Th(n,t)}}function jh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Th(n,t)}else{if(wh(n,r))return;Sh.set(r),e.uniformMatrix2fv(this.addr,!1,Sh),Th(n,r)}}function Mh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Th(n,t)}else{if(wh(n,r))return;xh.set(r),e.uniformMatrix3fv(this.addr,!1,xh),Th(n,r)}}function Nh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Th(n,t)}else{if(wh(n,r))return;bh.set(r),e.uniformMatrix4fv(this.addr,!1,bh),Th(n,r)}}function Ph(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wh(n,t))return;e.uniform2iv(this.addr,t),Th(n,t)}}function Ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wh(n,t))return;e.uniform3iv(this.addr,t),Th(n,t)}}function Lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wh(n,t))return;e.uniform4iv(this.addr,t),Th(n,t)}}function Rh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function zh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wh(n,t))return;e.uniform2uiv(this.addr,t),Th(n,t)}}function Bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wh(n,t))return;e.uniform3uiv(this.addr,t),Th(n,t)}}function Vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wh(n,t))return;e.uniform4uiv(this.addr,t),Th(n,t)}}function Hh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Uh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Hh(ph):fh,n.setTexture2D(t||a,i)}function Wh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gh,i)}function Gh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Hh(mh):_h,n.setTextureCube(t||a,i)}function Kh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hh,i)}function qh(e){switch(e){case 5126:return Dh;case 35664:return Oh;case 35665:return kh;case 35666:return Ah;case 35674:return jh;case 35675:return Mh;case 35676:return Nh;case 5124:case 35670:return Ph;case 35667:case 35671:return Fh;case 35668:case 35672:return Ih;case 35669:case 35673:return Lh;case 5125:return Rh;case 36294:return zh;case 36295:return Bh;case 36296:return Vh;case 35678:case 36198:case 36298:case 36306:case 35682:return Uh;case 35679:case 36299:case 36307:return Wh;case 35680:case 36300:case 36308:case 36293:return Gh;case 36289:case 36303:case 36311:case 36292:return Kh}}function Jh(e,t){e.uniform1fv(this.addr,t)}function Yh(e,t){let n=Ch(t,this.size,2);e.uniform2fv(this.addr,n)}function Xh(e,t){let n=Ch(t,this.size,3);e.uniform3fv(this.addr,n)}function Zh(e,t){let n=Ch(t,this.size,4);e.uniform4fv(this.addr,n)}function Qh(e,t){let n=Ch(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $h(e,t){let n=Ch(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function eg(e,t){let n=Ch(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tg(e,t){e.uniform1iv(this.addr,t)}function ng(e,t){e.uniform2iv(this.addr,t)}function rg(e,t){e.uniform3iv(this.addr,t)}function ig(e,t){e.uniform4iv(this.addr,t)}function ag(e,t){e.uniform1uiv(this.addr,t)}function og(e,t){e.uniform2uiv(this.addr,t)}function sg(e,t){e.uniform3uiv(this.addr,t)}function cg(e,t){e.uniform4uiv(this.addr,t)}function lg(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i);wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Hh(ph):fh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ug(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i);wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gh,a[e])}function dg(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i);wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Hh(mh):_h;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fg(e,t,n){let r=this.cache,i=t.length,a=Eh(n,i);wh(r,a)||(e.uniform1iv(this.addr,a),Th(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hh,a[e])}function pg(e){switch(e){case 5126:return Jh;case 35664:return Yh;case 35665:return Xh;case 35666:return Zh;case 35674:return Qh;case 35675:return $h;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return rg;case 35669:case 35673:return ig;case 5125:return ag;case 36294:return og;case 36295:return sg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var mg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qh(t.type)}},hg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}},gg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_g=/(\w+)(\])?(\[|\.)?/g;function vg(e,t){e.seq.push(t),e.map[t.id]=t}function yg(e,t,n){let r=e.name,i=r.length;for(_g.lastIndex=0;;){let a=_g.exec(r),o=_g.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vg(n,l===void 0?new mg(s,e,t):new hg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gg(s),vg(n,e)),n=e}}}var bg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sg=37297,Cg=0;function wg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Tg=new fu;function Eg(e){_u._getMatrix(Tg,_u.workingColorSpace,e);let t=`mat3( ${Tg.elements.map(e=>e.toFixed(4))} )`;switch(_u.getTransfer(e)){case Nl:return[t,`LinearTransferOETF`];case Pl:return[t,`sRGBTransferOETF`];default:return Gl(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Dg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wg(e.getShaderSource(t),r)}return i}function Og(e,t){let n=Eg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var kg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ag(e,t){let n=kg[t];return n===void 0?(Gl(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var jg=new J;function Mg(){return _u.getLuminanceCoefficients(jg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${jg.x.toFixed(4)}, ${jg.y.toFixed(4)}, ${jg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ng(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ig).join(`
`)}function Pg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Fg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ig(e){return e!==``}function Lg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bg(e){return e.replace(zg,Vg)}function Vg(e,t){let n=Am[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Bg(n)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(e){return e.replace(Hg,Wg)}function Wg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Gg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Kg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function qg(e){return Kg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Jg={302:`ENVMAP_MODE_REFRACTION`};function Yg(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Jg[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Xg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Zg(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Xg[e.combine]||`ENVMAP_BLENDING_NONE`}function Qg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=qg(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Yg(n),d=Zg(n),f=Ng(n),p=Pg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ig).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ig).join(`
`),g.length>0&&(g+=`
`)):(h=[Gg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ig).join(`
`),g=[Gg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Am.tonemapping_pars_fragment,n.toneMapping===0?``:Ag(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Am.colorspace_pars_fragment,Og(`linearToOutputTexel`,n.outputColorSpace),Mg(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ig).join(`
`)),o=Bg(o),o=Lg(o,n),o=Rg(o,n),s=Bg(s),s=Lg(s,n),s=Rg(s,n),o=Ug(o),s=Ug(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xg(i,i.VERTEX_SHADER,v),x=xg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Dg(i,b,`vertex`),n=Dg(i,x,`fragment`);Kl(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Gl(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bg(i,m),w=Fg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var $g=0,e_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new t_(e),t.set(e,n)),n}},t_=class{constructor(e){this.id=$g++,this.code=e,this.usedTimes=0}};function n_(e){return e===1030||e===37490||e===36285}function r_(e,t,n,r,i,a){let o=new Wu,s=new e_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Gl(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=jm[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ie=!!i.displacementMap,R=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,z=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,B=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,V=i.transmission>0,fe=se&&!!i.anisotropyMap,pe=z&&!!i.clearcoatMap,me=z&&!!i.clearcoatNormalMap,he=z&&!!i.clearcoatRoughnessMap,ge=ce&&!!i.diffuseRoughnessMap,H=ue&&!!i.iridescenceMap,_e=ue&&!!i.iridescenceThicknessMap,ve=de&&!!i.sheenColorMap,U=de&&!!i.sheenRoughnessMap,W=!!i.specularMap,ye=!!i.specularColorMap,G=!!i.specularIntensityMap,K=V&&!!i.transmissionMap,be=V&&!!i.thicknessMap,xe=!!i.gradientMap,Se=!!i.alphaMap,Ce=i.alphaTest>0,we=!!i.alphaHash,Te=!!i.extensions,Ee=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=e.toneMapping);let De=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Oe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:_u.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?De.length-1:null,envMapSize:ee?De[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:L,displacementMap:ie,emissiveMap:R,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&n_(i.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:fe,clearcoat:z,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,diffuseRoughness:ce,diffuseRoughnessMap:ge,dispersion:le,retroreflection:B,iridescence:ue,iridescenceMap:H,iridescenceThicknessMap:_e,sheen:de,sheenColorMap:ve,sheenRoughnessMap:U,specularMap:W,specularColorMap:ye,specularIntensityMap:G,transmission:V,transmissionMap:K,thicknessMap:be,gradientMap:xe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:we,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:R&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:fe&&p(i.anisotropyMap.channel),clearcoatMapUv:pe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:H&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(i.sheenRoughnessMap.channel),specularMapUv:W&&p(i.specularMap.channel),specularColorMapUv:ye&&p(i.specularColorMap.channel),specularIntensityMapUv:G&&p(i.specularIntensityMap.channel),transmissionMapUv:K&&p(i.transmissionMap.channel),thicknessMapUv:be&&p(i.thicknessMap.channel),alphaMapUv:Se&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(L||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Se),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&_u.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&_u.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Te&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Te&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=jm[t];n=Op.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Qg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function i_(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function a_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s_(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||a_),r.length>1&&r.sort(t||o_),i.length>1&&i.sort(t||o_)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function c_(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new s_,e.set(t,[i])):n>=r.length?(i=new s_,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function l_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new md};break;case`SpotLight`:n={position:new J,direction:new J,color:new md,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new md,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new md,groundColor:new md};break;case`RectAreaLight`:n={color:new md,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function u_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cu};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cu,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var d_=0;function f_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p_(e){let t=new l_,n=u_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new Nu,o=new Nu;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(f_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=d_++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function m_(e){let t=new p_(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function h_(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m_(e),t.set(n,[a])):r>=i.length?(a=new m_(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`,v_=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],y_=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],b_=new Nu,x_=new J,S_=new J;function C_(e,t,n){let r=new Hf,i=new cu,a=new cu,o=new Ou,s=new Np,c=new Pp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new jp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new cu},radius:{value:4}},vertexShader:g_,fragmentShader:__}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new df;m.setAttribute(`position`,new Yd(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ff(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(Gl(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Gl(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){Gl(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Au(i.x,i.y,{format:Rc,type:Tc,minFilter:hc,magFilter:hc,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new fp(i.x,i.y,wc),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Pc,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=fc,d.map.depthTexture.magFilter=fc}else l.isPointLight?(d.map=new Bm(i.x),d.map.depthTexture=new pp(i.x,Cc)):(d.map=new Au(i.x,i.y),d.map.depthTexture=new fp(i.x,i.y,Cc)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Pc,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=hc,d.map.depthTexture.magFilter=hc):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=fc,d.map.depthTexture.magFilter=fc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x_.setFromMatrixPosition(l.matrixWorld),e.position.copy(x_),S_.copy(e.position),S_.add(v_[t]),e.up.copy(y_[t]),e.lookAt(S_),e.updateMatrixWorld(),n.makeTranslation(-x_.x,-x_.y,-x_.z),b_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(b_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Au(i.x,i.y,{format:Rc,type:Tc}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w_(e,t){function n(){let t=!1,n=new Ou,r=null,i=new Ou(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Yl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new md(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Ou().fromArray(te),L=new Ou().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ae(e.DEPTH_TEST),o.setFunc(3),V(!1),fe(1),ae(e.CULL_FACE),ue(0);function ae(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function z(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ce(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let B={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(ae(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Kl(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Kl(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Kl(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Kl(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(B[r],B[i],B[o],B[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function de(t,n){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let r=t.side===1;n&&(r=!r),V(r),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function V(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function fe(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function pe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function me(t,n,r){t?(ae(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function he(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ge(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function H(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function _e(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ve(){try{e.compressedTexImage2D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function U(){try{e.compressedTexImage3D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function W(){try{e.texSubImage2D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function ye(){try{e.texSubImage3D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function G(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function K(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function be(){try{e.texStorage2D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function xe(){try{e.texStorage3D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function Se(){try{e.texImage2D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function Ce(){try{e.texImage3D(...arguments)}catch(e){Kl(`WebGLState:`,e)}}function we(t){return d[t]===void 0?e.getParameter(t):d[t]}function Te(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ee(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function De(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))}function Oe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ke(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new md(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ae,disable:oe,bindFramebuffer:se,drawBuffers:z,useProgram:ce,setBlending:ue,setMaterial:de,setFlipSided:V,setCullFace:fe,setLineWidth:pe,setPolygonOffset:me,setScissorTest:he,activeTexture:ge,bindTexture:H,unbindTexture:_e,compressedTexImage2D:ve,compressedTexImage3D:U,texImage2D:Se,texImage3D:Ce,pixelStorei:Te,getParameter:we,updateUBOMapping:Oe,uniformBlockBinding:ke,texStorage2D:be,texStorage3D:xe,texSubImage2D:W,texSubImage3D:ye,compressedTexSubImage2D:G,compressedTexSubImage3D:K,scissor:Ee,viewport:De,reset:Ae}}function T_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new cu,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Bl(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Gl(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Gl(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Gl(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Gl(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Nl:_u.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Gl(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&fe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Gl(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Gl(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[lc]:e.REPEAT,[uc]:e.CLAMP_TO_EDGE,[dc]:e.MIRRORED_REPEAT},ne={[fc]:e.NEAREST,[pc]:e.NEAREST_MIPMAP_NEAREST,[mc]:e.NEAREST_MIPMAP_LINEAR,[hc]:e.LINEAR,[gc]:e.LINEAR_MIPMAP_NEAREST,[_c]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Gl(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=_u.getPrimaries(_u.workingColorSpace),r=o.colorSpace===``?null:_u.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=pe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);L(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Fc,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ae(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Em(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Gl(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?Gl(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Em(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=me(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=me(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=_u.getPrimaries(_u.workingColorSpace),r=o.colorSpace===``?null:_u.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);L(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Fc,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?Gl(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function z(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),V(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;V(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);V(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)V(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)V(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function B(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function V(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_u.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Gl(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Kl(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&Gl(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&z(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&B(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&V(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)z(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),L(c,a),z(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else z(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&B(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(V(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=z,this.useMultisampledRTT=V,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function E_(e,t){function n(n,r=``){let i,a=_u.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`,k_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jp({vertexShader:D_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ff(new yp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},A_=class extends Xl{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new k_,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new cu,C=null,w=null,T=new cm;T.viewport=new Ou;let E=new cm;E.viewport=new Ou;let D=[T,E],O=new pm,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ld,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ld,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ld,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Gl(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Gl(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Fc:Pc,a=_.stencil?Oc:Cc);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Au(d.textureWidth,d.textureHeight,{format:Nc,type:vc,depthTexture:new fp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Au(f.framebufferWidth,f.framebufferHeight,{format:Nc,type:vc,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=$l*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function ee(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new cm,o.layers.enable(n),o.viewport=new Ou,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new mp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let te=new Om;te.setAnimationLoop(ee),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},j_=new Nu,M_=new fu;M_.set(-1,0,0,0,1,0,0,0,1);function N_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Dp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(M_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function P_(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Gl(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Gl(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var F_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),I_=null;function L_(){return I_===null&&(I_=new Rf(F_,16,16,Rc,Tc),I_.name=`DFG_LUT`,I_.minFilter=hc,I_.magFilter=hc,I_.wrapS=uc,I_.wrapT=uc,I_.generateMipmaps=!1,I_.needsUpdate=!0),I_}var R_=class{constructor(e={}){let{canvas:t=Vl(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vc}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Bc,zc,Lc]),g=new Set([vc,Cc,xc,Oc,Ec,Dc]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=jl;let j=0,M=0,N=null,P=-1,F=null,I=new Ou,ee=new Ou,te=null,ne=new md(0),re=0,L=t.width,ie=t.height,R=1,ae=null,oe=null,se=new Ou(0,0,L,ie),z=new Ou(0,0,L,ie),ce=!1,le=new Hf,B=new Wf,ue=!1,de=!1,V=new Nu,fe=new J,pe=new Ou,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return N===null?R:1}let H=n;function _e(e,n){return t.getContext(e,n)}let ve,U,W,ye,G,K,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ze,!1),t.addEventListener(`webglcontextrestored`,Be,!1),t.addEventListener(`webglcontextcreationerror`,Ve,!1),H===null){let t=`webgl2`;if(H=_e(t,e),H===null)throw _e(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Le()}catch(e){throw t.removeEventListener(`webglcontextlost`,ze,!1),t.removeEventListener(`webglcontextrestored`,Be,!1),t.removeEventListener(`webglcontextcreationerror`,Ve,!1),Kl(`WebGLRenderer: `+e.message),e}function Le(){ve=new ih(H),ve.init(),Pe=new E_(H,ve),U=new Rm(H,ve,e,Pe),W=new w_(H,ve),U.reversedDepthBuffer&&d&&W.buffers.depth.setReversed(!0),O=H.createFramebuffer(),k=H.createFramebuffer(),A=H.createFramebuffer(),ye=new sh(H),G=new i_,K=new T_(H,ve,W,G,U,Pe,ye),be=new rh(T),xe=new km(H),Fe=new Im(H,xe),Se=new ah(H,xe,ye,Fe),Ce=new lh(H,Se,xe,Fe,ye),je=new ch(H,U,K),Oe=new zm(G),we=new r_(T,be,ve,U,Fe,Oe),Te=new N_(T,G),Ee=new c_,De=new h_(ve),Ae=new Fm(T,be,W,Ce,p,s),ke=new C_(T,Ce,U),Ie=new P_(H,ye,U,W),Me=new Lm(H,ve,ye),Ne=new oh(H,ve,ye),ye.programs=we.programs,T.capabilities=U,T.extensions=ve,T.properties=G,T.renderLists=Ee,T.shadowMap=ke,T.state=W,T.info=ye}m!==1009&&(w=new dh(m,t.width,t.height,o,r,i));let Re=new A_(T,H);this.xr=Re,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(e){e!==void 0&&(R=e,this.setSize(L,ie,!1))},this.getSize=function(e){return e.set(L,ie)},this.setSize=function(e,n,r=!0){Re.isPresenting?Gl(`WebGLRenderer: Can't change size while VR device is presenting.`):(L=e,ie=n,t.width=Math.floor(e*R),t.height=Math.floor(n*R),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(L*R,ie*R).floor()},this.setDrawingBufferSize=function(e,n,r){L=e,ie=n,R=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Kl(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Gl(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),W.viewport(I.copy(se).multiplyScalar(ge()).round())},this.getScissor=function(e){return e.copy(z)},this.setScissor=function(e,t,n,r){e.isVector4?z.set(e.x,e.y,e.z,e.w):z.set(e,t,n,r),W.scissor(ee.copy(z).multiplyScalar(ge()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(e){W.setScissorTest(ce=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ae.getClearColor(),r=Ae.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,H.clearBufferiv(H.COLOR,0,v))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ze,!1),t.removeEventListener(`webglcontextrestored`,Be,!1),t.removeEventListener(`webglcontextcreationerror`,Ve,!1),Ae.dispose(),Ee.dispose(),De.dispose(),K.dispose(),G.dispose(),be.dispose(),Ce.dispose(),Se.dispose(),Fe.dispose(),Ie.dispose(),we.dispose(),Re.dispose(),Re.removeEventListener(`sessionstart`,Je),Re.removeEventListener(`sessionend`,Ye),Xe.stop()};function ze(e){e.preventDefault(),Ul(`WebGLRenderer: Context Lost.`),E=!0}function Be(){Ul(`WebGLRenderer: Context Restored.`),E=!1;let e=ye.autoReset,t=ke.enabled,n=ke.autoUpdate,r=ke.needsUpdate,i=ke.type;Le(),ye.autoReset=e,ke.enabled=t,ke.autoUpdate=n,ke.needsUpdate=r,ke.type=i}function Ve(e){Kl(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function He(e){let t=e.target;t.removeEventListener(`dispose`,He),Ue(t)}function Ue(e){We(e),G.remove(e)}function We(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){we.releaseProgram(e)}),e.isShaderMaterial&&we.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=st(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Se.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Fe.setup(i,r,s,n,c);let h,g=Me;if(c!==null&&(h=xe.get(c),g=Ne,g.setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*ge()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*ge()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(ve.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xe.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ge(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&Oe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rt(e,t,r),e.side=0,e.needsUpdate=!0,rt(e,t,r),e.side=2):rt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=De.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,ue=Oe.init(this.clippingPlanes,de),ue===!0&&Oe.setGlobalState(this.clippingPlanes,t),D!==null&&ke.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ge(o,n,t,e),r.add(o)}else Ge(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ke=null;function qe(e){Ke&&Ke(e)}function Je(){Xe.stop()}function Ye(){Xe.start()}let Xe=new Om;Xe.setAnimationLoop(qe),typeof self<`u`&&Xe.setContext(self),this.setAnimationLoop=function(e){Ke=e,Re.setAnimationLoop(e),e===null?Xe.stop():Xe.start()},Re.addEventListener(`sessionstart`,Je),Re.addEventListener(`sessionend`,Ye),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Kl(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Re.enabled===!0&&Re.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(t),t=Re.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=De.get(e,C.length),x.init(t),x.state.textureUnits=K.getTextureUnits(),C.push(x),V.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?B.setFromArrayCamera(t):le.setFromProjectionMatrix(V,Ll,t.reversedDepth),de=this.localClippingEnabled,ue=Oe.init(this.clippingPlanes,de),b=Ee.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ze(e,t,-1/0,T.sortObjects)}Ze(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ae,oe),he=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,he&&Ae.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Oe.beginShadows();let i=x.state.shadowsArray;if(ke.render(i,e,t),ue===!0&&Oe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)$e(n,r,e,i[t]);he&&Ae.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Qe(b,e,n,n.viewport)}}else r.length>0&&$e(n,r,e,t),he&&Ae.render(e),Qe(b,e,t)}N!==null&&M===0&&(K.updateMultisampleRenderTarget(N),K.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Fe.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],K.setTextureUnits(x.state.textureUnits),ue===!0&&Oe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Ze(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?B:le;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(V);let i=Ce.update(e),a=e.material;a.visible&&b.push(e,i,a,n,pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?B:le;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ce.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pe.copy(e.boundingSphere.center)),pe.applyMatrix4(e.matrixWorld).applyMatrix4(V)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,pe.z,s,t)}}else a.visible&&b.push(e,i,a,n,pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ze(i[e],t,n,r)}function Qe(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&Oe.setGlobalState(T.clippingPlanes,n),r&&W.viewport(I.copy(r)),i.length>0&&et(i,t,n),a.length>0&&et(a,t,n),o.length>0&&et(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function $e(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ve.has(`EXT_color_buffer_half_float`)||ve.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Au(1,1,{generateMipmaps:!0,type:e?Tc:vc,minFilter:_c,samples:Math.max(4,U.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_u.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),re=T.getClearAlpha(),re<1&&T.setClearColor(0xffffff,.5),T.clear(),he&&Ae.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&Oe.setGlobalState(T.clippingPlanes,r),et(e,n,r),K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a),ve.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(a),K.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tt(o,t,n,s,l,c)}}function tt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function nt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rt(e,t,n){t.isScene!==!0&&(t=me);let r=G.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=we.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=we.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,He),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ot(e,s),d}else s.uniforms=we.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=we.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Oe.uniform),ot(e,s),r.needsLights=lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function it(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function at(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ot(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function st(e,t,n,r,i){t.isScene!==!0&&(t=me),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:_u.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==F)){let t=e===F&&r.id===P;Oe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Oe.numPlanes||v.numIntersection!==Oe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===nt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?it(r,t,i,s,h):rt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(W.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,fe.setFromMatrixPosition(e.matrixWorld)),U.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(H,`sunShadowMap`,b.state.sunShadowMap,K),b.state.directionalShadowMap.length>0&&A.setValue(H,`directionalShadowMap`,b.state.directionalShadowMap,K),b.state.spotShadowMap.length>0&&A.setValue(H,`spotShadowMap`,b.state.spotShadowMap,K),b.state.pointShadowMap.length>0&&A.setValue(H,`pointShadowMap`,b.state.pointShadowMap,K)),i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,K),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,K),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,K));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&je.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=L_()),O){if(A.setValue(H,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ct(j,k),a&&r.fog===!0&&Te.refreshFogUniforms(j,a),Te.refreshMaterialUniforms(j,r,R,ie,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}bg.upload(H,at(v),j,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bg.upload(H,at(v),j,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ie.update(n,w),Ie.bind(n,w)}}return w}function ct(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest,W.viewport(I),W.scissor(ee),W.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else I.copy(se).multiplyScalar(R).floor(),ee.copy(z).multiplyScalar(R).floor(),te=ce;if(n!==0&&(r=O),W.bindFramebuffer(H.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(I),W.scissor(ee),W.setScissorTest(te),i){let r=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}P=-1};function ut(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=U.textureFormatReadable(e.format),t.__typeReadable=U.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Kl(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=ut(o);if(u.__formatReadable===!1){Kl(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Kl(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,Pe.convert(c),Pe.convert(l),a)}finally{let e=N===null?null:G.get(N).__webglFramebuffer;W.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=ut(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,Pe.convert(l),Pe.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=N===null?null:G.get(N).__webglFramebuffer;W.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Jl(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Pe.convert(t.format),_=Pe.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=H.TEXTURE_2D),W.activeTexture(H.TEXTURE0),W.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(H.UNPACK_ROW_LENGTH),b=W.getParameter(H.UNPACK_IMAGE_HEIGHT),x=W.getParameter(H.UNPACK_SKIP_PIXELS),S=W.getParameter(H.UNPACK_SKIP_ROWS),C=W.getParameter(H.UNPACK_SKIP_IMAGES);W.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(H.UNPACK_SKIP_PIXELS,l),W.pixelStorei(H.UNPACK_SKIP_ROWS,u),W.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);W.bindFramebuffer(H.READ_FRAMEBUFFER,null),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(H.READ_FRAMEBUFFER,k),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);W.bindFramebuffer(H.READ_FRAMEBUFFER,null),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(H.UNPACK_ROW_LENGTH,y),W.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(H.UNPACK_SKIP_PIXELS,x),W.pixelStorei(H.UNPACK_SKIP_ROWS,S),W.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,W.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ll}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_u._getDrawingBufferColorSpace(e),t.unpackColorSpace=_u._getUnpackColorSpace()}},z_=class{constructor(){this.canvas=document.querySelector(`.three-canvas`),this.canvas&&this.init()}init(){this.scene=new gd,this.camera=new cm(60,window.innerWidth/window.innerHeight,.1,1e3),this.camera.position.z=50,this.renderer=new R_({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:`high-performance`}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.buildParticles(),this.buildMesh(),this.bindEvents(),this.animate()}buildParticles(){let e=3e3,t=new df,n=new Float32Array(e*3),r=new Float32Array(e),i=new Float32Array(e),a=new Float32Array(e*3);for(let t=0;t<e;t++){let e=15+Math.random()*35,o=Math.random()*Math.PI*2,s=Math.acos(2*Math.random()-1);n[t*3]=e*Math.sin(s)*Math.cos(o),n[t*3+1]=e*Math.sin(s)*Math.sin(o),n[t*3+2]=e*Math.cos(s)-20,r[t]=.5+Math.random()*2,i[t]=.1+Math.random()*.4;let c=Math.random();c<.33?(a[t*3]=.38,a[t*3+1]=.88,a[t*3+2]=1):c<.66?(a[t*3]=.59,a[t*3+1]=.48,a[t*3+2]=1):(a[t*3]=.29,a[t*3+1]=.95,a[t*3+2]=.8)}t.setAttribute(`position`,new Yd(n,3)),t.setAttribute(`aSize`,new Yd(r,1)),t.setAttribute(`aAlpha`,new Yd(i,1)),t.setAttribute(`aColor`,new Yd(a,3));let o=new jp({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      `,uniforms:{uTime:{value:0},uProgress:{value:0}}});this.particles=new lp(t,o),this.scene.add(this.particles),this.particleUniforms=o.uniforms}buildMesh(){let e=new bp(25,28,64),t=new Cf({color:4911103,transparent:!0,opacity:.03,side:2,blending:2});this.ring=new Ff(e,t),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=-15,this.scene.add(this.ring);let n=new xp(8,64,64),r=new jp({transparent:!0,side:1,blending:2,uniforms:{uTime:{value:0},uProgress:{value:0}},vertexShader:`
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
      `});this.sphere=new Ff(n,r),this.sphere.position.y=-10,this.scene.add(this.sphere),this.sphereUniforms=r.uniforms}bindEvents(){window.addEventListener(`resize`,()=>this.onResize()),window.addEventListener(`sim-progress`,e=>this.onProgress(e.detail))}onResize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))}onProgress(e){Pi.to(this.particleUniforms.uProgress,{value:e.progress,duration:.3}),Pi.to(this.sphereUniforms.uProgress,{value:e.progress,duration:.3}),this.ring.material.opacity=.03+e.progress*.05}animate(){this.particleUniforms.uTime.value+=.016,this.sphereUniforms.uTime.value+=.016,this.particles.rotation.y+=1e-4,this.particles.rotation.x+=5e-5,this.ring.rotation.z+=2e-4,this.sphere.rotation.y-=15e-5,this.renderer.render(this.scene,this.camera),requestAnimationFrame(()=>this.animate())}},B_=class{constructor(e,t){this.card=e,this.type=t,this.mouse={x:0,y:0},this.target={x:0,y:0},this.init()}init(){this.canvas=document.createElement(`canvas`),this.canvas.className=`card-3d-canvas`,this.canvas.style.cssText=`
      position:absolute;top:0;left:0;width:100%;height:100%;
      pointer-events:none;z-index:0;border-radius:inherit;
    `,this.card.style.position=`relative`,this.card.style.overflow=`hidden`,this.card.insertBefore(this.canvas,this.card.firstChild),this.scene=new gd;let e=this.card.getBoundingClientRect();e.width===0||e.height===0?requestAnimationFrame(()=>this.init()):(this.camera=new cm(50,e.width/e.height,.1,100),this.camera.position.z=30,this.renderer=new R_({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:`high-performance`}),this.renderer.setSize(e.width,e.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.build(),this.card.addEventListener(`mousemove`,e=>this.onMouseMove(e)),this.card.addEventListener(`mouseleave`,()=>this.onMouseLeave()),window.addEventListener(`resize`,()=>this.onResize()),this.animate())}build(){switch(this.type){case`how`:this.buildGeometric();break;case`result`:this.buildDataParticles();break;case`member`:this.buildAvatarSphere()}}buildGeometric(){let e=new sd;[{geo:new vp(4,0),color:6349055},{geo:new _p(3.5,0),color:9927423},{geo:new Sp(3,0),color:4911820}].forEach((t,n)=>{let r=new Cf({color:t.color,wireframe:!0,transparent:!0,opacity:.15+n*.05,blending:2}),i=new Ff(t.geo,r);i.position.set((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6),i.userData={rotSpeed:{x:(Math.random()-.5)*.005,y:(Math.random()-.5)*.005,z:(Math.random()-.5)*.003},basePos:i.position.clone()},e.add(i)});let t=new df,n=[];e.children.forEach((t,r)=>{e.children.forEach((e,i)=>{r<i&&(n.push(t.position.x,t.position.y,t.position.z),n.push(e.position.x,e.position.y,e.position.z))})}),t.setAttribute(`position`,new Qd(n,3));let r=new Gf({color:6349055,transparent:!0,opacity:.08,blending:2});this.lines=new rp(t,r),e.add(this.lines),this.geometricGroup=e,this.scene.add(e)}buildDataParticles(){let e=new df,t=new Float32Array(450),n=new Float32Array(150),r=new Float32Array(150),i=new Float32Array(450),a=new Float32Array(450);for(let e=0;e<150;e++){let o=8+Math.random()*6,s=Math.random()*Math.PI*2,c=Math.acos(2*Math.random()-1);t[e*3]=o*Math.sin(c)*Math.cos(s),t[e*3+1]=o*Math.sin(c)*Math.sin(s),t[e*3+2]=o*Math.cos(c);let l=e/150*Math.PI*4;a[e*3]=(l-2*Math.PI)*2,a[e*3+1]=Math.sin(l)*4,a[e*3+2]=Math.cos(l*.5)*3,n[e]=.3+Math.random()*.8,r[e]=.2+Math.random()*.4;let u=Math.random();u<.4?(i[e*3]=.38,i[e*3+1]=.88,i[e*3+2]=1):u<.7?(i[e*3]=.59,i[e*3+1]=.48,i[e*3+2]=1):(i[e*3]=.29,i[e*3+1]=.95,i[e*3+2]=.8)}e.setAttribute(`position`,new Yd(t,3)),e.setAttribute(`aSize`,new Yd(n,1)),e.setAttribute(`aAlpha`,new Yd(r,1)),e.setAttribute(`aColor`,new Yd(i,3)),e.setAttribute(`aTarget`,new Yd(a,3));let o=new jp({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      `,uniforms:{uTime:{value:0},uMorph:{value:0},uMouse:{value:new cu(0,0)}}});this.dataParticles=new lp(e,o),this.dataUniforms=o.uniforms,this.scene.add(this.dataParticles),Pi.to(this.dataUniforms.uMorph,{value:1,duration:3,ease:`power2.inOut`,yoyo:!0,repeat:-1})}buildAvatarSphere(){let e=new df,t=new Float32Array(600),n=new Float32Array(200),r=new Float32Array(200),i=new Float32Array(600),a=new Float32Array(600);for(let e=0;e<200;e++){let o=6+Math.random()*4,s=Math.random()*Math.PI*2,c=Math.acos(2*Math.random()-1);t[e*3]=o*Math.sin(c)*Math.cos(s),t[e*3+1]=o*Math.sin(c)*Math.sin(s),t[e*3+2]=o*Math.cos(c),a[e*3]=Math.random()*Math.PI*2,a[e*3+1]=Math.random()*Math.PI*2,a[e*3+2]=Math.random()*Math.PI*2,n[e]=.4+Math.random()*.6,r[e]=.3+Math.random()*.3,Array.from(this.card.parentElement.children).indexOf(this.card)%2==0?(i[e*3]=.38,i[e*3+1]=.72,i[e*3+2]=1):(i[e*3]=.83,i[e*3+1]=.48,i[e*3+2]=1)}e.setAttribute(`position`,new Yd(t,3)),e.setAttribute(`aSize`,new Yd(n,1)),e.setAttribute(`aAlpha`,new Yd(r,1)),e.setAttribute(`aColor`,new Yd(i,3)),e.setAttribute(`aOffset`,new Yd(a,3));let o=new jp({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      `,uniforms:{uTime:{value:0},uMouse:{value:new cu(0,0)}}});this.avatarParticles=new lp(e,o),this.avatarUniforms=o.uniforms,this.scene.add(this.avatarParticles)}onMouseMove(e){let t=this.card.getBoundingClientRect();this.target.x=((e.clientX-t.left)/t.width-.5)*2,this.target.y=((e.clientY-t.top)/t.height-.5)*2}onMouseLeave(){this.target.x=0,this.target.y=0}onResize(){let e=this.card.getBoundingClientRect();this.camera.aspect=e.width/e.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(e.width,e.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))}animate(){this.mouse.x+=(this.target.x-this.mouse.x)*.1,this.mouse.y+=(this.target.y-this.mouse.y)*.1;let e=performance.now()*.001;this.geometricGroup&&(this.geometricGroup.children.forEach(e=>{e.userData.rotSpeed&&(e.rotation.x+=e.userData.rotSpeed.x,e.rotation.y+=e.userData.rotSpeed.y,e.rotation.z+=e.userData.rotSpeed.z,e.rotation.x+=this.mouse.y*.002,e.rotation.y+=this.mouse.x*.002)}),this.lines&&(this.lines.rotation.y+=2e-4,this.lines.rotation.x+=this.mouse.y*5e-4)),this.dataUniforms&&(this.dataUniforms.uTime.value=e,this.dataUniforms.uMouse.value.set(this.mouse.x,this.mouse.y)),this.avatarUniforms&&(this.avatarUniforms.uTime.value=e,this.avatarUniforms.uMouse.value.set(this.mouse.x,this.mouse.y)),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(()=>this.animate())}destroy(){cancelAnimationFrame(this.rafId),this.renderer.dispose(),this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material.dispose())})}};function V_(e){e()||(document.querySelectorAll(`.how-card`).forEach(e=>{new B_(e,`how`)}),document.querySelectorAll(`.result-card`).forEach(e=>{new B_(e,`result`)}),document.querySelectorAll(`.member-card`).forEach(e=>{new B_(e,`member`)}))}var H_=class{constructor(){this.badge=document.querySelector(`.valuation-badge`),this.canvas=this.badge?.querySelector(`.valuation-canvas`),this.badge&&this.canvas&&(this.mouse={x:0,y:0},this.target={x:0,y:0},this.isHovering=!1,this.init())}init(){this.scene=new gd;let e=this.badge.getBoundingClientRect();e.width===0||e.height===0?requestAnimationFrame(()=>this.init()):(this.camera=new cm(50,e.width/e.height,.1,100),this.camera.position.z=25,this.renderer=new R_({canvas:this.canvas,alpha:!0,antialias:!0,powerPreference:`high-performance`}),this.renderer.setSize(e.width,e.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.buildGoldParticles(),this.badge.addEventListener(`mouseenter`,()=>{this.isHovering=!0}),this.badge.addEventListener(`mousemove`,e=>this.onMouseMove(e)),this.badge.addEventListener(`mouseleave`,()=>this.onMouseLeave()),window.addEventListener(`resize`,()=>this.onResize()),this.animate())}buildGoldParticles(){let e=new df,t=new Float32Array(2400),n=new Float32Array(800),r=new Float32Array(800),i=new Float32Array(2400),a=new Float32Array(2400),o=new Float32Array(2400),s=this.generateTextPoints(`300`,800);for(let e=0;e<800;e++){let c=s[e%s.length];o[e*3]=c.x,o[e*3+1]=c.y,o[e*3+2]=c.z;let l=15+Math.random()*10,u=Math.random()*Math.PI*2,d=Math.acos(2*Math.random()-1);t[e*3]=l*Math.sin(d)*Math.cos(u),t[e*3+1]=l*Math.sin(d)*Math.sin(u),t[e*3+2]=l*Math.cos(d),a[e*3]=Math.random()*Math.PI*2,a[e*3+1]=Math.random()*Math.PI*2,a[e*3+2]=Math.random()*Math.PI*2,n[e]=.4+Math.random()*.6,r[e]=.3+Math.random()*.5;let f=Math.random();f<.4?(i[e*3]=1,i[e*3+1]=.84,i[e*3+2]=0):f<.7?(i[e*3]=1,i[e*3+1]=.95,i[e*3+2]=.4):(i[e*3]=1,i[e*3+1]=.65,i[e*3+2]=.15)}e.setAttribute(`position`,new Yd(t,3)),e.setAttribute(`aBasePosition`,new Yd(o,3)),e.setAttribute(`aSize`,new Yd(n,1)),e.setAttribute(`aAlpha`,new Yd(r,1)),e.setAttribute(`aColor`,new Yd(i,3)),e.setAttribute(`aOffset`,new Yd(a,3));let c=new jp({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      `,uniforms:{uTime:{value:0},uHover:{value:0},uMouse:{value:new cu(0,0)}}});this.particles=new lp(e,c),this.uniforms=c.uniforms,this.scene.add(this.particles);let l=new bp(18,20,64),u=new Cf({color:0xffd700,transparent:!0,opacity:.05,side:2,blending:2});this.ring=new Ff(l,u),this.ring.rotation.x=-Math.PI/2,this.scene.add(this.ring)}generateTextPoints(e,t){let n=[],r=e.split(``),i=-(r.length*6)/2+3;for(let e=0;e<t;e++){let a=Math.floor(e/t*r.length),o=r[Math.min(a,r.length-1)],s=i+a*6,c,l,u,d=2.5;switch(o){case`3`:let n=e/t*Math.PI*4;c=s+Math.sin(n)*d*.6,l=Math.cos(n)*d*(n<Math.PI*2?1:.5),u=(Math.random()-.5)*2;break;case`0`:let r=e/t*Math.PI*2;c=s+Math.cos(r)*d,l=Math.sin(r)*d,u=(Math.random()-.5)*2;break;default:c=s+(Math.random()-.5)*d*2,l=(Math.random()-.5)*d*2,u=(Math.random()-.5)*2}n.push({x:c,y:l,z:u})}return n}onMouseMove(e){let t=this.badge.getBoundingClientRect();this.target.x=((e.clientX-t.left)/t.width-.5)*2,this.target.y=((e.clientY-t.top)/t.height-.5)*2}onMouseLeave(){this.target.x=0,this.target.y=0,this.isHovering=!1}onResize(){let e=this.badge.getBoundingClientRect();this.camera.aspect=e.width/e.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(e.width,e.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))}animate(){this.mouse.x+=(this.target.x-this.mouse.x)*.1,this.mouse.y+=(this.target.y-this.mouse.y)*.1;let e=+!!this.isHovering;this.uniforms.uHover.value+=(e-this.uniforms.uHover.value)*.08;let t=performance.now()*.001;this.uniforms.uTime.value=t,this.uniforms.uMouse.value.set(this.mouse.x,this.mouse.y),this.ring.rotation.z+=5e-4,this.ring.rotation.y+=2e-4,this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(()=>this.animate())}destroy(){cancelAnimationFrame(this.rafId),this.renderer.dispose(),this.scene.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.dispose()):e.material.dispose())})}},U_=`tsParticles - Error`,W_=/^\[tsParticles Error (TSP-\d+)\]\s*/,G_=0,K_=1,q_=e=>(...t)=>{e(...t)},J_={debug:q_(console.debug),error:(e,...t)=>{if(typeof e==`string`){let n=W_.exec(e);if(n?.[K_]){console.error(`tsParticles - ${n[K_]} - ${e.slice(n[G_].length)}`,...t);return}}console.error(`${U_} - ${e}`,...t)},info:q_(console.info),log:q_(console.log),trace:q_(console.trace),verbose:q_(console.log),warning:q_(console.warn)};function Y_(){return J_}var X_;(function(e){e.bottom=`bottom`,e.bottomLeft=`bottom-left`,e.bottomRight=`bottom-right`,e.left=`left`,e.none=`none`,e.right=`right`,e.top=`top`,e.topLeft=`top-left`,e.topRight=`top-right`,e.outside=`outside`,e.inside=`inside`})(X_||={});var Z_=`source-over`,Q_=`visibilitychange`,$_=.5,e1=1e3,t1={x:0,y:0,z:0},n1=`random`,r1=Math.PI*2,i1=.25;function a1(e){return`z`in e?e.z:t1.z}var o1=class e{x;y;z;constructor(e=t1.x,t=t1.y,n=t1.z){this.x=e,this.y=t,this.z=n}static get origin(){return e.create(t1.x,t1.y,t1.z)}get angle(){return Math.atan2(this.y,this.x)}set angle(e){this.#e(e,this.length)}get length(){return Math.sqrt(this.getLengthSq())}set length(e){this.#e(this.angle,e)}static clone(t){return e.create(t.x,t.y,a1(t))}static create(t,n,r){return typeof t==`number`?new e(t,n??t1.y,r??t1.z):new e(t.x,t.y,a1(t))}add(t){return e.create(this.x+t.x,this.y+t.y,this.z+a1(t))}addTo(e){this.x+=e.x,this.y+=e.y,this.z+=a1(e)}copy(){return e.clone(this)}div(t){return e.create(this.x/t,this.y/t,this.z/t)}getLengthSq(){return this.x*this.x+this.y*this.y}mult(t){return e.create(this.x*t,this.y*t,this.z*t)}multTo(e){this.x*=e,this.y*=e,this.z*=e}normalize(){let e=this.length;e!==0&&this.multTo(1/e)}rotate(t){return e.create(this.x*Math.cos(t)-this.y*Math.sin(t),this.x*Math.sin(t)+this.y*Math.cos(t),t1.z)}setTo(e){this.x=e.x,this.y=e.y,this.z=a1(e)}sub(t){return e.create(this.x-t.x,this.y-t.y,this.z-a1(t))}subFrom(e){this.x-=e.x,this.y-=e.y,this.z-=a1(e)}#e(e,t){this.x=Math.cos(e)*t,this.y=Math.sin(e)*t}},s1=class e extends o1{constructor(e=t1.x,t=t1.y){super(e,t,t1.z)}static get origin(){return e.create(t1.x,t1.y)}static clone(t){return e.create(t.x,t.y)}static create(t,n){return typeof t==`number`?new e(t,n??t1.y):new e(t.x,t.y)}};function c1(e){return typeof e==`boolean`}function l1(e){return typeof e==`string`}function u1(e){return typeof e==`number`}function d1(e,t){return Object.values(e).some(e=>e===t)}function f1(e,t,n){return d1(e,t)?t:n}function p1(e){return typeof e==`object`&&!!e}function m1(e){return Array.isArray(e)}function X(e){return e==null}var h1=Math.PI/180,g1=Math.random;function _1(){return y1(g1(),0,1-2**-52)}function v1(e,t){return _1()*(t-e)+e}function y1(e,t,n){return Math.min(Math.max(e,t),n)}function b1(e,t,n,r){return Math.floor((e*n+t*r)/(n+r))}function x1(e){let t=C1(e),n=S1(e);return t===n&&(n=0),v1(n,t)}function Z(e){return u1(e)?e:x1(e)}function S1(e){return u1(e)?e:e.min}function C1(e){return u1(e)?e:e.max}function w1(e,t){if(e===t||t===void 0&&u1(e))return e;let n=S1(e),r=C1(e);return t===void 0?w1(n,r):{min:Math.min(n,t),max:Math.max(r,t)}}function T1(e,t){return Math.sqrt(e*e+t*t)}function E1(e,t){let n=e.x-t.x,r=e.y-t.y;return n*n+r*r}function D1(e,t){return Math.sqrt(E1(e,t))}function O1(e,t,n){return E1(e,t)<=n*n}function k1(e){return e*h1}function A1(e,t,n,r){return s1.create(e.x*(n-r)/(n+r)+t.x*2*r/(n+r),e.y)}function j1(e){return{x:(e.position?.x??_1()*100)*e.size.width/100,y:(e.position?.y??_1()*100)*e.size.height/100}}function M1(e){let t={x:e.position?.x===void 0?void 0:Z(e.position.x),y:e.position?.y===void 0?void 0:Z(e.position.y)};return j1({size:e.size,position:t})}function N1(e){return e?e.endsWith(`%`)?Number.parseFloat(e)/100:Number.parseFloat(e):1}var P1={engineVersionMismatch:`TSP-1001`,particlePositionNotFound:`TSP-1002`,pluginRegisterAfterLoad:`TSP-1003`,offscreenCanvasUnsupported:`TSP-1101`,offscreenCanvasTransferFailed:`TSP-1102`,hdrEnableInvalid:`TSP-1201`,hdrModeInvalid:`TSP-1202`,hdrPeakNitsInvalid:`TSP-1203`},F1={[P1.engineVersionMismatch]:`The tsParticles version is different from the loaded plugins version. Engine version: {0}. Plugin version: {1}`,[P1.particlePositionNotFound]:`a valid position cannot be found for particle`,[P1.pluginRegisterAfterLoad]:`Registration APIs must be called before engine initialization; plugins must be added from a registered loader`,[P1.offscreenCanvasUnsupported]:`OffscreenCanvas is required but not supported by this browser`,[P1.offscreenCanvasTransferFailed]:`OffscreenCanvas transfer failed`,[P1.hdrEnableInvalid]:`Invalid HDR "enable" value: expected a boolean, got "{0}"`,[P1.hdrModeInvalid]:`Invalid HDR "mode" value: expected one of {0}, got "{1}"`,[P1.hdrPeakNitsInvalid]:`Invalid HDR "peakNits" value: expected a positive number, got "{0}"`},I1,L1=()=>(I1??=new Map(Object.entries(F1)),I1),R1=e=>String(e),z1=(e,t)=>e.replace(/\{(\d+)\}/g,(e,n)=>{let r=t[Number(n)];return r===void 0?e:R1(r)});function B1(e,...t){return typeof process<`u`?`[tsParticles Error ${e}] https://particles.js.org/errors/#${e}`:z1(L1().get(e)??`Unknown error code ${e}`,t)}var V1;(function(e){e.bottom=`bottom`,e.left=`left`,e.right=`right`,e.top=`top`})(V1||={});var H1;(function(e){e.precise=`precise`,e.percent=`percent`})(H1||={});function U1(e){return e===`__proto__`||e===`constructor`||e===`prototype`}function W1(){return globalThis.document}function G1(e,t){return e===t||m1(t)&&t.includes(e)}function K1(e,t,n=!0){return e[t!==void 0&&n?t%e.length:Math.floor(_1()*e.length)]}function q1(e,t,n,r,i){return J1(Y1(e,r??0),t,n,i)}function J1(e,t,n,r){let i=!0;return r&&r!==V1.bottom||(i=e.top<t.height+n.x),i&&(!r||r===V1.left)&&(i=e.right>n.x),i&&(!r||r===V1.right)&&(i=e.left<t.width+n.y),i&&(!r||r===V1.top)&&(i=e.bottom>n.y),i}function Y1(e,t){return{bottom:e.y+t,left:e.x-t,right:e.x+t,top:e.y-t}}function X1(e,...t){for(let n of t){if(X(n))continue;if(!p1(n)){e=n;continue}Array.isArray(n)?Array.isArray(e)||(e=[]):(!p1(e)||Array.isArray(e))&&(e=Object.create(null));let t=Object.keys(n);if(t.some(e=>{let t=n[e];return p1(t)||Array.isArray(t)}))for(let r of t){if(U1(r))continue;let t=n,i=e,a=t[r];i[r]=Array.isArray(a)?a.map(e=>X1(void 0,e)):X1(i[r],a)}else{let r=n,i=e;for(let e of t){if(U1(e))continue;let t=r[e];t!==void 0&&(i[e]=t)}}}return e}function Z1(e){return{position:e.getPosition(),radius:e.getRadius(),mass:e.getMass(),velocity:e.velocity,factor:s1.create(Z(e.options.bounce.horizontal.value),Z(e.options.bounce.vertical.value))}}function Q1(e,t){let{x:n,y:r}=e.velocity.sub(t.velocity),[i,a]=[e.position,t.position],o=a.x-i.x,s=a.y-i.y;if(n*o+r*s<0)return;let c=-Math.atan2(s,o),l=e.mass,u=t.mass,d=e.velocity.rotate(c),f=t.velocity.rotate(c),p=A1(d,f,l,u),m=A1(f,d,l,u),h=p.rotate(-c),g=m.rotate(-c);e.velocity.x=h.x*e.factor.x,e.velocity.y=h.y*e.factor.y,t.velocity.x=g.x*t.factor.x,t.velocity.y=g.y*t.factor.y}function $1(e,t){return m1(e)?e.map((e,n)=>t(e,n)):t(e,0)}function e0(e,t,n){return m1(e)?K1(e,t,n):e}function t0(e,t,n,r,i){if(r){let r={passive:!0};c1(i)?r.capture=i:i!==void 0&&(r=i),e.addEventListener(t,n,r)}else{let r=i;e.removeEventListener(t,n,r)}}async function n0(e,t){return await Promise.all([...t.values()].map(t=>t(e)))}async function r0(e,t){let n=await Promise.all([...t.entries()].map(([t,n])=>n(e).then(e=>[t,e])));return new Map(n)}var i0=`modulepreload`,a0=function(e){return`/`+e},o0={},s0={},c0=function(e){return e.pathname.endsWith(`.css`)},l0=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},u0=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=a0(t,n);let r=s(t),i=c0(r);return l0(o0,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?s0[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:i0,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete s0[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(s0[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},d0;(function(e){e.circle=`circle`,e.rectangle=`rectangle`})(d0||={});var f0=class{position;type;constructor(e,t,n){this.position={x:e,y:t},this.type=n}_resetPosition(e,t){this.position.x=e,this.position.y=t}},p0=class e extends f0{radius;constructor(e,t,n){super(e,t,d0.circle),this.radius=n}contains(e){return O1(e,this.position,this.radius)}intersects(t){let n=this.position,r=t.position,i=this.radius,a=r.x-n.x,o=r.y-n.y;if(t instanceof e||t.type===d0.circle){let e=i+t.radius;return e>0&&a*a+o*o<e*e}if(t instanceof m0||t.type===d0.rectangle){let{width:e,height:n}=t.size,r=Math.abs(a),s=Math.abs(o),c=r-e,l=s-n;return c*c+l*l<=i*i||r<=i+e&&s<=i+n||r<=e||s<=n}return!1}reset(e,t,n){return this._resetPosition(e,t),this.radius=n,this}},m0=class e extends f0{size;constructor(e,t,n,r){super(e,t,d0.rectangle),this.size={height:r,width:n}}contains(e){let t=this.size.width,n=this.size.height,r=this.position;return e.x>=r.x&&e.x<=r.x+t&&e.y>=r.y&&e.y<=r.y+n}intersects(t){if(t instanceof p0)return t.intersects(this);if(!(t instanceof e))return!1;let n=this.size.width,r=this.size.height,i=this.position,a=t.position,o=t.size,s=o.width,c=o.height;return a.x<i.x+n&&a.x+s>i.x&&a.y<i.y+r&&a.y+c>i.y}reset(e,t,n,r){return this._resetPosition(e,t),this.size.width=n,this.size.height=r,this}},h0;(function(e){e.clockwise=`clockwise`,e.counterClockwise=`counter-clockwise`,e.random=`random`})(h0||={});var g0;(function(e){e.auto=`auto`,e.increase=`increase`,e.decrease=`decrease`,e.random=`random`})(g0||={});var _0;(function(e){e.standard=`standard`,e.natural=`natural`,e.vivid=`vivid`,e.cinematic=`cinematic`,e.dynamic=`dynamic`})(_0||={});var v0;(function(e){e.delete=`delete`,e.wait=`wait`})(v0||={});var y0;(function(e){e.bounce=`bounce`,e.none=`none`,e.out=`out`,e.destroy=`destroy`,e.split=`split`})(y0||={});var b0;(function(e){e.darken=`darken`,e.enlighten=`enlighten`})(b0||={});var x0;(function(e){e.none=`none`,e.max=`max`,e.min=`min`})(x0||={});var S0;(function(e){e.normal=`normal`,e.inside=`inside`,e.outside=`outside`})(S0||={});var C0;(function(e){e.max=`max`,e.min=`min`,e.random=`random`})(C0||={});var w0;(function(e){e.increasing=`increasing`,e.decreasing=`decreasing`})(w0||={});function Q(e,t,n){n!==void 0&&(e[t]=n)}function T0(e,t,n){n!==void 0&&(e[t]=w1(n))}function E0(e,t,n){n!==void 0&&e[t].load(n)}function D0(e,t,n,r){if(n!==void 0){let i=e;i[t]??=r(),i[t].load(n)}}function O0(e,t,n,...r){let i=e;i[t]??=new n;let a=i[t];for(let e of r)a.load(e?.[t])}var k0=class{load(e){X(e)||this.doLoad(e)}};function A0(e,...t){for(let n of t)e.load(n)}var j0=class extends k0{count=0;decay=0;delay=0;enable=!1;speed=1;sync=!1;doLoad(e){T0(this,`count`,e.count),Q(this,`enable`,e.enable),T0(this,`speed`,e.speed),T0(this,`decay`,e.decay),T0(this,`delay`,e.delay),Q(this,`sync`,e.sync)}},M0=class extends j0{mode=g0.auto;startValue=C0.random;doLoad(e){super.doLoad(e),Q(this,`mode`,e.mode),Q(this,`startValue`,e.startValue)}},N0=class extends j0{max;min;offset=0;sync=!0;constructor(e,t){super(),this.min=e,this.max=t}doLoad(e){super.doLoad(e),Q(this,`max`,e.max),Q(this,`min`,e.min),T0(this,`offset`,e.offset)}},P0=class extends k0{h=new N0(0,360);l=new N0(0,100);s=new N0(0,100);doLoad(e){this.h.load(e.h),this.s.load(e.s),this.l.load(e.l)}},F0=class e extends k0{value=``;static create(t,n){let r=new e;return r.load(t),n!==void 0&&(l1(n)||m1(n)?r.load({value:n}):r.load(n)),r}doLoad(e){X(e.value)||(this.value=e.value)}},I0=class e extends F0{animation=new P0;static create(t,n){let r=new e;return r.load(t),n!==void 0&&(l1(n)||m1(n)?r.load({value:n}):r.load(n)),r}doLoad(e){super.doLoad(e);let t=e.animation;t!==void 0&&(t.enable===void 0?this.animation.load(e.animation):this.animation.h.load(t))}},L0=class extends k0{close=!0;options={};type=[];doLoad(e){let t=e.options;if(t!==void 0)for(let e in t){let n=t[e];n&&(this.options[e]=X1(this.options[e]??{},n))}Q(this,`close`,e.close),Q(this,`type`,e.type)}},R0=class extends k0{color;enable=!0;opacity=1;doLoad(e){e.color!==void 0&&(this.color=I0.create(this.color,e.color)),Q(this,`enable`,e.enable),T0(this,`opacity`,e.opacity)}},z0=class extends k0{offset=0;value=90;doLoad(e){T0(this,`offset`,e.offset),T0(this,`value`,e.value)}},B0=class extends k0{mode=H1.percent;radius=0;x=50;y=50;doLoad(e){Q(this,`x`,e.x),Q(this,`y`,e.y),Q(this,`mode`,e.mode),Q(this,`radius`,e.radius)}},V0=class extends k0{acceleration=9.81;enable=!1;inverse=!1;maxSpeed=50;doLoad(e){T0(this,`acceleration`,e.acceleration),Q(this,`enable`,e.enable),Q(this,`inverse`,e.inverse),T0(this,`maxSpeed`,e.maxSpeed)}},H0=class extends k0{value=0;doLoad(e){X(e.value)||(this.value=w1(e.value))}},U0=class extends H0{animation=new j0;doLoad(e){super.doLoad(e),E0(this,`animation`,e.animation)}},W0=class extends U0{animation=new M0},G0=class extends k0{clamp=!0;delay=new H0;enable=!1;generator;options={};doLoad(e){Q(this,`clamp`,e.clamp),this.delay.load(e.delay),Q(this,`enable`,e.enable),this.generator=e.generator,e.options&&(this.options=X1(this.options,e.options))}},K0=class extends k0{bottom;default=y0.out;left;right;top;doLoad(e){e.default!==void 0&&(this.default=e.default),this.bottom=e.bottom??e.default,this.left=e.left??e.default,this.right=e.right??e.default,this.top=e.top??e.default}},q0=class extends k0{acceleration=0;enable=!1;position;doLoad(e){T0(this,`acceleration`,e.acceleration),Q(this,`enable`,e.enable),e.position&&(this.position=X1({},e.position))}},J0=class extends k0{angle=new z0;center=new B0;decay=0;direction=X_.none;distance={};drift=0;enable=!1;gravity=new V0;outModes=new K0;path=new G0;random=!1;size=!1;speed=2;spin=new q0;straight=!1;vibrate=!1;warp=!1;doLoad(e){this.angle.load(u1(e.angle)?{value:e.angle}:e.angle),this.center.load(e.center),T0(this,`decay`,e.decay),Q(this,`direction`,e.direction),e.distance!==void 0&&(this.distance=u1(e.distance)?{horizontal:e.distance,vertical:e.distance}:{...e.distance}),T0(this,`drift`,e.drift),Q(this,`enable`,e.enable),this.gravity.load(e.gravity);let t=e.outModes;t!==void 0&&(p1(t)?this.outModes.load(t):this.outModes.load({default:t})),this.path.load(e.path),Q(this,`random`,e.random),Q(this,`size`,e.size),T0(this,`speed`,e.speed),this.spin.load(e.spin),Q(this,`straight`,e.straight),Q(this,`vibrate`,e.vibrate),Q(this,`warp`,e.warp)}},Y0=class extends k0{color;opacity;width=0;doLoad(e){e.color!==void 0&&(this.color=I0.create(this.color,e.color)),T0(this,`width`,e.width),T0(this,`opacity`,e.opacity)}},X0=class extends k0{color;fill;stroke;doLoad(e){e.color!==void 0&&(this.color=I0.create(this.color,e.color)),D0(this,`fill`,e.fill,()=>new R0),D0(this,`stroke`,e.stroke,()=>new Y0)}},Z0=class extends H0{value=1},Q0=class extends k0{horizontal=new Z0;vertical=new Z0;doLoad(e){this.horizontal.load(e.horizontal),this.vertical.load(e.vertical)}},$0=class extends k0{enable=!1;height=1080;width=1920;doLoad(e){Q(this,`enable`,e.enable),Q(this,`width`,e.width),Q(this,`height`,e.height)}},ev=class extends k0{mode=v0.delete;value=0;doLoad(e){Q(this,`mode`,e.mode),Q(this,`value`,e.value)}},tv=class extends k0{density=new $0;limit=new ev;value=0;doLoad(e){this.density.load(e.density),this.limit.load(e.limit),Q(this,`value`,e.value)}},nv=class extends k0{close=!0;options={};type=`circle`;doLoad(e){let t=e.options;if(t!==void 0)for(let e in t){let n=t[e];n&&(this.options[e]=X1(this.options[e]??{},n))}Q(this,`close`,e.close),Q(this,`type`,e.type)}},rv=class extends H0{opacityRate=1;sizeRate=1;velocityRate=1;doLoad(e){super.doLoad(e),Q(this,`opacityRate`,e.opacityRate),Q(this,`sizeRate`,e.sizeRate),Q(this,`velocityRate`,e.velocityRate)}},iv=class extends k0{bounce=new Q0;effect=new L0;groups={};move=new J0;number=new tv;paint;palette;reduceDuplicates=!1;shape=new nv;zIndex=new rv;#e;#t;constructor(e,t){super(),this.#t=e,this.#e=t,this.paint=new X0,this.paint.color=new I0,this.paint.color.value=`#fff`,this.paint.fill=new R0,this.paint.fill.enable=!0}doLoad(e){if(e.palette&&(this.palette=e.palette,this.#n(this.palette)),e.groups!==void 0)for(let t of Object.keys(e.groups)){if(!(t in e.groups))continue;let n=e.groups[t];n!==void 0&&(this.groups[t]=X1(this.groups[t]??{},n))}e.reduceDuplicates!==void 0&&(this.reduceDuplicates=e.reduceDuplicates),this.bounce.load(e.bounce),this.effect.load(e.effect),this.move.load(e.move),this.number.load(e.number);let t=e.paint;if(t&&(m1(t)?this.paint=$1(t,e=>{let t=new X0;return t.load(e),t}):(m1(this.paint)&&(this.paint=new X0),this.paint.load(t))),this.shape.load(e.shape),this.zIndex.load(e.zIndex),this.#e){for(let t of this.#t.plugins)t.loadParticlesOptions&&t.loadParticlesOptions(this.#e,this,e);let t=this.#e.particleUpdaters;for(let n of t)n.loadOptions&&n.loadOptions(this,e)}}#n(e){let t=this.#t.getPalette(e);if(!t)return;let n=t.colors,r={},i=(m1(n)?n:[n]).flatMap(e=>{let t=e.fill,n=e.stroke,r=t?{color:{value:t.value},enable:t.enable,opacity:t.opacity}:void 0;return n?[{fill:r,stroke:{color:{value:n.value},opacity:n.opacity,width:n.width||0}}]:[{fill:r}]}),a=i.length>1?i:i[0]??r;this.load({paint:a,blend:{enable:!0,mode:t.blendMode}})}};function av(e,t,...n){let r=new iv(e,t);return A0(r,...n),r}var ov=new Map,sv=2e3,cv=2,lv=2,uv=4,dv=4,fv=203,pv=2.51,mv=.03,hv=2.43,gv=.59,_v=.14,vv=1.15,yv=1.05,bv=1.05,xv=.95,Sv=1.1,Cv=.2126,wv=.7152,Tv=.0722,Ev=2,Dv=3,Ov=.04045,kv=12.92,Av=.055,jv=1.055,Mv=2.4,Nv=.0031308,Pv=12.92;function Fv(e,t){let n=ov.get(e);return n||(n=t(),ov.size>sv&&ov.clear(),ov.set(e,n)),n}function Iv(e){return y1(e*(pv*e+mv)/(e*(hv*e+gv)+_v),0,1)}function Lv(e){return e<=Ov?e/kv:((e+Av)/jv)**+Mv}function Rv(e){return e<=Nv?e*Pv:jv*e**(1/Mv)-Av}function zv(e,t,n,r,i){switch(r){case _0.vivid:{let r=(e+t+n)/Dv;return{b:y1(y1(r+(n-r)*vv,0,i)*yv,0,i),g:y1(y1(r+(t-r)*vv,0,i)*yv,0,i),r:y1(y1(r+(e-r)*vv,0,i)*yv,0,i)}}case _0.cinematic:{let r=e*bv,a=n*xv,o=(r+t+a)/Dv;return{b:y1(o+(a-o)*Sv,0,i),g:y1(o+(t-o)*Sv,0,i),r:y1(o+(r-o)*Sv,0,i)}}case _0.dynamic:{let r=Cv*e+wv*t+Tv*n,a=Math.min(1,r*Ev),o=1-a,s=(e+t+n)/Dv,c=y1(s+(e-s)*vv,0,i)*yv,l=y1(s+(t-s)*vv,0,i)*yv,u=y1(s+(n-s)*vv,0,i)*yv;return{b:y1(n*o+u*a,0,i),g:y1(t*o+l*a,0,i),r:y1(e*o+c*a,0,i)}}case _0.standard:case _0.natural:default:return{b:n,g:t,r:e}}}function Bv(e,t){if(t){for(let n of e.colorManagers.values())if(n.accepts(t))return n.parseString(t)}}function Vv(e,t,n,r=!0){if(!t)return;let i=l1(t)?{value:t}:t;if(l1(i.value))return Hv(e,i.value,n,r);if(m1(i.value)){let t=K1(i.value,n,r);return t?Vv(e,{value:t}):void 0}for(let t of e.colorManagers.values()){let e=t.handleRangeColor(i);if(e)return e}}function Hv(e,t,n,r=!0){if(!t)return;let i=l1(t)?{value:t}:t;if(l1(i.value))return i.value===`random`?Xv():Gv(e,i.value);if(m1(i.value)){let t=K1(i.value,n,r);return t?Hv(e,{value:t}):void 0}for(let t of e.colorManagers.values()){let e=t.handleColor(i);if(e)return e}}function Uv(e,t,n,r=!0){let i=Vv(e,t,n,r);return i?Wv(i):void 0}function Wv(e){let t=e.r/255,n=e.g/255,r=e.b/255,i=Math.max(t,n,r),a=Math.min(t,n,r),o={h:0,l:(i+a)*$_,s:0};return i!==a&&(o.s=o.l<.5?(i-a)/(i+a):(i-a)/(2-i-a),o.h=t===i?(n-r)/(i-a):n===i?2+(r-t)/(i-a):4+(t-n)/(i-a)),o.l*=100,o.s*=100,o.h*=60,o.h<0&&(o.h+=360),o.h>=360&&(o.h-=360),o}function Gv(e,t){return Bv(e,t)}function Kv(e,t,n){return n<0&&n++,n>1&&n--,n*6<1?e+(t-e)*6*n:n*2<1?t:n*3<2?e+(t-e)*(.6666666666666666-n)*6:e}function qv(e){let t=(e.h%360+360)%360,n=Math.max(0,Math.min(100,e.s)),r=Math.max(0,Math.min(100,e.l)),i=t/360,a=n/100,o=r/100;if(n===0){let e=Math.round(o*255);return{r:e,g:e,b:e}}let s=o<.5?o*(1+a):o+a-o*a,c=2*o-s,l=1/3,u=Math.min(255,255*Kv(c,s,i+l)),d=Math.min(255,255*Kv(c,s,i)),f=Math.min(255,255*Kv(c,s,i-l));return{r:Math.round(u),g:Math.round(d),b:Math.round(f)}}function Jv(e){let t=(e.h%360+360)%360,n=Math.max(0,Math.min(100,e.s)),r=Math.max(0,Math.min(100,e.l)),i=t/360,a=n/100,o=r/100;if(n===0){let e=o*255;return{r:e,g:e,b:e}}let s=o<.5?o*(1+a):o+a-o*a,c=2*o-s,l=1/3;return{r:Math.min(255,255*Kv(c,s,i+l)),g:Math.min(255,255*Kv(c,s,i)),b:Math.min(255,255*Kv(c,s,i-l))}}function Yv(e){let t=qv(e);return{a:e.a,b:t.b,g:t.g,r:t.r}}function Xv(e,t){let n=e??0;if(t)return{r:v1(n,255),g:v1(n,255),b:v1(n,255)};let r=()=>Math.floor(v1(n,256));return{b:r(),g:r(),r:r()}}function Zv(e,t,n,r,i){let a=t?uv:cv,o=n??1;return Fv(t?`rgb-${e.r.toFixed(a)}-${e.g.toFixed(a)}-${e.b.toFixed(a)}-hdr-${o.toString()}-${(r??400).toString()}-${i??_0.standard}`:`rgb-${e.r.toFixed(a)}-${e.g.toFixed(a)}-${e.b.toFixed(a)}-sdr-${o.toString()}`,()=>t?Qv(e,n,r,i):ty(e,n))}function Qv(e,t,n=400,r=_0.standard){let i=$v(e,n/fv,.18,r);return`color(display-p3 ${i.r.toString()} ${i.g.toString()} ${i.b.toString()} / ${(t??1).toString()})`}function $v(e,t,n,r){let i=e.r/255,a=e.g/255,o=e.b/255;if(r!==_0.natural&&r!==_0.vivid&&r!==_0.cinematic&&r!==_0.dynamic)return{b:o,g:a,r:i};let s=Math.max(1,t),c=Cv*i+wv*a+Tv*o,l=ey(c,t,n),u=c>0?l/c:1;return zv(y1(i*u,0,s),y1(a*u,0,s),y1(o*u,0,s),r,s)}function ey(e,t,n){return Iv(e<=n?e:e+(e-n)*(t-1))}function ty(e,t){return`rgba(${e.r.toString()}, ${e.g.toString()}, ${e.b.toString()}, ${(t??1).toString()})`}function ny(e,t,n,r,i){let a=t?dv:lv,o=n??1;return Fv(t?`hsl-${e.h.toFixed(a)}-${e.s.toFixed(a)}-${e.l.toFixed(a)}-hdr-${o.toString()}-${(r??400).toString()}-${i??_0.standard}`:`hsl-${e.h.toFixed(a)}-${e.s.toFixed(a)}-${e.l.toFixed(a)}-sdr-${o.toString()}`,()=>t?Zv(Jv(e),!0,n,r,i):`hsla(${e.h.toString()}, ${e.s.toString()}%, ${e.l.toString()}%, ${o.toString()})`)}function ry(e,t,n,r,i){let a=e,o=t;if(`r`in a||(a=i?Jv(e):qv(e)),`r`in o||(o=i?Jv(t):qv(t)),i){let e={b:Lv(a.b/255),g:Lv(a.g/255),r:Lv(a.r/255)},t={b:Lv(o.b/255),g:Lv(o.g/255),r:Lv(o.r/255)},i=n+r;return{b:Rv((e.b*n+t.b*r)/i)*255,g:Rv((e.g*n+t.g*r)/i)*255,r:Rv((e.r*n+t.r*r)/i)*255}}return{b:b1(a.b,o.b,n,r),g:b1(a.g,o.g,n,r),r:b1(a.r,o.r,n,r)}}function iy(e,t,n,r){if(n===`random`)return Xv();if(n===`mid`){let n=e.getFillColor()??e.getStrokeColor(),i=t?.getFillColor()??t?.getStrokeColor();if(n&&i&&t)return ry(n,i,e.getRadius(),t.getRadius(),r);{let e=n??i;if(e)return qv(e)}}else return n}function ay(e,t,n,r){let i=l1(t)?t:t.value;return i===`random`?r?Vv(e,{value:i}):n?n1:`mid`:i===`mid`?`mid`:Vv(e,{value:i})}function oy(e,t,n){let r={h:{enable:!1,value:e.h,min:0,max:360},s:{enable:!1,value:e.s,min:0,max:100},l:{enable:!1,value:e.l,min:0,max:100}};return t&&(sy(r.h,t.h,n),sy(r.s,t.s,n),sy(r.l,t.l,n)),r}function sy(e,t,n){e.enable=t.enable,e.min=t.min,e.max=t.max,e.enable?(e.velocity=Z(t.speed)/100*n,e.decay=1-Z(t.decay),e.status=w0.increasing,e.loops=0,e.maxLoops=Z(t.count),e.time=0,e.delayTime=Z(t.delay)*e1,t.sync||(e.velocity*=_1(),e.value*=_1()),e.initialValue=e.value,e.offset=w1(t.offset)):e.velocity=0}function cy(e,t,n,r){if(!e.enable||(e.maxLoops??0)>0&&(e.loops??0)>(e.maxLoops??0)||(e.time??=0,(e.delayTime??0)>0&&e.time<(e.delayTime??0)&&(e.time+=n.value),(e.delayTime??0)>0&&e.time<(e.delayTime??0)))return;let i=e.offset?x1(e.offset):0,a=(e.velocity??0)*n.factor+i*3.6,o=e.decay??1,s=e.max,c=e.min;!t||e.status===w0.increasing?(e.value+=a,e.value>s&&(e.loops??=0,e.loops++,t?e.status=w0.decreasing:e.value-=s)):(e.value-=a,e.value<c&&(e.loops??=0,e.loops++,e.status=w0.increasing)),e.velocity&&o!==1&&(e.velocity*=o),e.value=y1(e.value,c,s)}function ly(e,t,n){if(!e)return;let{h:r,s:i,l:a}=e;cy(r,!1,t,n),cy(i,!0,t,n),cy(a,!0,t,n)}var uy={interactivityPluginNotLoaded:`TSP-3201`,interactivityClickHandlerNotSet:`TSP-3202`},dy=class{enable=!1;mode=[];load(e){X(e)||(Q(this,`enable`,e.enable),Q(this,`mode`,e.mode))}},fy;(function(e){e.circle=`circle`,e.rectangle=`rectangle`})(fy||={});var py=class{enable=!1;mode=[];selectors=[];type=fy.circle;load(e){X(e)||(Q(this,`selectors`,e.selectors),Q(this,`enable`,e.enable),Q(this,`mode`,e.mode),Q(this,`type`,e.type))}},my=class{enable=!1;mode=[];load(e){X(e)||(Q(this,`enable`,e.enable),Q(this,`mode`,e.mode))}},hy=class{onClick=new dy;onDiv=new py;onHover=new my;load(e){if(X(e))return;this.onClick.load(e.onClick);let t=e.onDiv;t!==void 0&&(this.onDiv=$1(t,e=>{let t=new py;return t.load(e),t})),this.onHover.load(e.onHover)}},gy;(function(e){e.canvas=`canvas`,e.parent=`parent`,e.window=`window`})(gy||={});var _y=class{#e;constructor(e){this.#e=e}load(e){if(X(e)||!this.#e)return;let t=this.#e.interactionManager?.interactors??[];for(let n of t)n.loadModeOptions&&n.loadModeOptions(this,e)}},vy=class{detectsOn=gy.window;events=new hy;modes;constructor(e){this.modes=new _y(e)}load(e){if(X(e))return;let t=e.detectsOn;t!==void 0&&(this.detectsOn=t),this.events.load(e.events),this.modes.load(e.modes)}},yy=class{id=`interactivity`;#e;constructor(e){this.#e=e}async getPlugin(e){let{InteractivityPluginInstance:t}=await u0(async()=>{let{InteractivityPluginInstance:e}=await import(`./InteractivityPluginInstance-C7Ekv5Pb.js`);return{InteractivityPluginInstance:e}},[]);return new t(this.#e,e)}loadOptions(e,t,n){if(!this.needsPlugin())return;let r=t.interactivity;r?.load||(t.interactivity=r=new vy(e)),r.load(n?.interactivity);let i=e.interactionManager?.interactors;if(i)for(let e of i)e.loadOptions&&e.loadOptions(t,n)}loadParticlesOptions(e,t,n){n?.interactivity&&(t.interactivity=X1({},n.interactivity));let r=e.interactionManager?.interactors;if(r)for(let e of r)e.loadParticlesOptions?.(t,n)}needsPlugin(){return!0}},by;(function(e){e.external=`external`,e.particles=`particles`})(by||={});var xy=class{type=by.external;container;constructor(e){this.container=e}},Sy=class{type=by.particles;container;constructor(e){this.container=e}},Cy=`click`,wy=`pointerdown`,Ty=`pointerup`,Ey=`pointerleave`,Dy=`pointermove`,Oy=`touchstart`,ky=`touchend`,Ay=`touchmove`,jy=`touchcancel`;function My(e,t){return m1(e)?e.find((e,n)=>t(e,n)):t(e,0)?e:void 0}function Ny(e,t){let n=$1(t,t=>e.matches(t));return m1(n)?n.some(e=>e):n}function Py(e,t){return!!My(t,t=>t.enable&&G1(e,t.mode))}function Fy(e,t,n){$1(t,t=>{let r=t.mode;t.enable&&G1(e,r)&&Iy(t,n)})}function Iy(e,t){$1(e.selectors,n=>{t(n,e)})}function Ly(e,t){if(t&&e)return My(e,e=>Ny(t,e.selectors))}async function Ry(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{let t=e,n=t.pluginManager;n.addPlugin(new yy(n)),n.initializers.interactors??=new Map,n.addInteractor=(e,t)=>{n.initialized||(n.initializers.interactors??=new Map,n.initializers.interactors.set(e,t))},n.setOnClickHandler=e=>{let{items:n}=t;if(!n.length)throw Error(B1(uy.interactivityClickHandlerNotSet));n.forEach(t=>{t.addClickHandler?.(e)})}})}function zy(e){if(!e.pluginManager.addInteractor)throw Error(B1(uy.interactivityPluginNotLoaded))}var By=class{count;delay;duration;wait=!1;load(e){X(e)||(Q(this,`count`,e.count),T0(this,`delay`,e.delay),T0(this,`duration`,e.duration),Q(this,`wait`,e.wait))}},Vy=class{mass=0;radius=0;load(e){X(e)||(Q(this,`mass`,e.mass),Q(this,`radius`,e.radius))}},Hy=class extends H0{density=5;limit=new Vy;value=50;load(e){X(e)||(super.load(e),Q(this,`density`,e.density),u1(e.limit)?this.limit.radius=e.limit:this.limit.load(e.limit))}},Uy=4,Wy=0,Gy=1e3,Ky=class{enable=!1;quantity=Uy;load(e){if(X(e))return;Q(this,`enable`,e.enable);let t=e.quantity;u1(t)&&Number.isFinite(t)&&(this.quantity=Math.min(Math.max(Math.trunc(t),Wy),Gy))}},qy=class{color;destroy;draggable;life;name;opacity;orbits;position;size;split;constructor(){this.color=new F0,this.color.value=`#000000`,this.draggable=!1,this.opacity=1,this.destroy=!0,this.orbits=!1,this.life=new By,this.size=new Hy,this.split=new Ky}load(e){X(e)||(e.color!==void 0&&(this.color=F0.create(this.color,e.color)),Q(this,`draggable`,e.draggable),e.life!==void 0&&this.life.load(e.life),this.name=e.name,Q(this,`opacity`,e.opacity),e.position!==void 0&&(this.position={},e.position.x!==void 0&&(this.position.x=w1(e.position.x)),e.position.y!==void 0&&(this.position.y=w1(e.position.y))),e.size!==void 0&&this.size.load(e.size),e.split!==void 0&&this.split.load(e.split),Q(this,`destroy`,e.destroy),Q(this,`orbits`,e.orbits))}},Jy=`absorbers`,Yy=`absorber-split`,Xy=class extends xy{handleClickMode;maxDistance;#e=!1;#t;#n;constructor(e,t){super(e),this.maxDistance=0,this.#n=t,this.#n.initContainer(e),this.handleClickMode=(e,n)=>{let r=this.container,i=r.actualOptions.interactivity.modes.absorbers,{clickPosition:a}=n.mouse;if(e===Yy){if(!a)return;let e,n=1/0;for(let i of t.getArray(r)){let t=E1(i.position,a);i.size>0&&t<i.size*i.size&&t<n&&(e=i,n=t)}e?.options.split.enable&&this.#n.splitAbsorber(r,e);return}if(e!==Jy||!i||a&&t.getArray(r).some(e=>e.size>0&&E1(e.position,a)<e.size*e.size))return;let o=K1(i)??new qy;this.#n.addAbsorber(r,o,a)}}clear(){}init(){}interact(e,t){let n=this.#n.getArray(this.container),r=e.mouse;for(let e of n)e.options.draggable&&(r.clicking&&r.downPosition?this.#e||e.size>=0&&E1(e.position,r.downPosition)<=e.size*e.size&&(this.#e=!0,this.#t=e):(this.#e=!1,this.#t=void 0),this.#e&&this.#t===e&&r.position&&(e.position.x=r.position.x,e.position.y=r.position.y))}isEnabled(e,t){let n=this.container,r=n.actualOptions,i=e.mouse,a=(t?.interactivity??r.interactivity).events;return!i.clicking&&this.#e&&(this.#e=!1,this.#t=void 0),!t&&i.clicking&&this.#n.getArray(n).some(e=>e.options.draggable)?!0:!i.clickPosition||!a.onClick.enable?!1:G1(Jy,a.onClick.mode)||G1(Yy,a.onClick.mode)}loadModeOptions(e,...t){e.absorbers??=[];for(let n of t)if(n){if(m1(n.absorbers))for(let t of n.absorbers){let n=new qy;n.load(t),e.absorbers.push(n)}else{let t=new qy;t.load(n.absorbers),e.absorbers.push(t)}}}reset(){}},Zy=new WeakMap;function Qy(e){let t=e.pluginManager,n=Zy.get(t);return n||(n=u0(async()=>{let{AbsorbersInstancesManager:e}=await import(`./AbsorbersInstancesManager-CXcW0_yF.js`);return{AbsorbersInstancesManager:e}},[]).then(({AbsorbersInstancesManager:e})=>new e(t)).catch(e=>{throw Zy.delete(t),e}),Zy.set(t,n)),n}async function $y(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=e.pluginManager,n=await Qy(e);zy(e),t.addInteractor?.(`externalAbsorbers`,e=>Promise.resolve(new Xy(e,n)))})}var e2=class{id=`absorbers`;#e;constructor(e){this.#e=e}async getPlugin(e){let{AbsorbersPluginInstance:t}=await u0(async()=>{let{AbsorbersPluginInstance:e}=await import(`./AbsorbersPluginInstance-DCCaUSlG.js`);return{AbsorbersPluginInstance:e}},[]);return new t(e,this.#e)}loadOptions(e,t,n){(this.needsPlugin(t)||this.needsPlugin(n))&&n?.absorbers&&(t.absorbers=$1(n.absorbers,e=>{let t=new qy;return t.load(e),t}))}needsPlugin(e){if(!e)return!1;let t=e.absorbers;return m1(t)?!!t.length:!!t}};async function t2(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=e.pluginManager,n=await Qy(e);t.addPlugin(new e2(n))})}async function n2(e){await t2(e),await $y(e)}var r2=class{bottom;left;right;top;load(e){X(e)||(T0(this,`bottom`,e.bottom),T0(this,`left`,e.left),T0(this,`right`,e.right),T0(this,`top`,e.top))}},i2;(function(e){e.explode=`explode`,e.none=`none`,e.split=`split`})(i2||={});var a2=class{maxSizeFactor=3;speed=2;load(e){X(e)||(Q(this,`maxSizeFactor`,e.maxSizeFactor),Q(this,`speed`,e.speed))}},o2=class extends H0{value=3},s2=class extends H0{value={min:4,max:9}},c2=class{count=1;factor=new o2;fillColor;fillColorOffset;particles;rate=new s2;sizeOffset=!0;strokeColor;strokeColorOffset;load(e){X(e)||(e.fillColor!==void 0&&(this.fillColor=F0.create(this.fillColor,e.fillColor)),e.strokeColor!==void 0&&(this.strokeColor=F0.create(this.strokeColor,e.strokeColor)),Q(this,`count`,e.count),this.factor.load(e.factor),this.rate.load(e.rate),this.particles=$1(e.particles,e=>X1({},e)),Q(this,`sizeOffset`,e.sizeOffset),e.fillColorOffset&&(this.fillColorOffset=this.fillColorOffset??{},e.fillColorOffset.h!==void 0&&(this.fillColorOffset.h=e.fillColorOffset.h),e.fillColorOffset.s!==void 0&&(this.fillColorOffset.s=e.fillColorOffset.s),e.fillColorOffset.l!==void 0&&(this.fillColorOffset.l=e.fillColorOffset.l)),e.strokeColorOffset&&(this.strokeColorOffset=this.strokeColorOffset??{},e.strokeColorOffset.h!==void 0&&(this.strokeColorOffset.h=e.strokeColorOffset.h),e.strokeColorOffset.s!==void 0&&(this.strokeColorOffset.s=e.strokeColorOffset.s),e.strokeColorOffset.l!==void 0&&(this.strokeColorOffset.l=e.strokeColorOffset.l)))}},l2=class{bounds=new r2;explode=new a2;mode=i2.none;split=new c2;load(e){X(e)||(e.mode&&(this.mode=e.mode),e.bounds&&this.bounds.load(e.bounds),this.explode.load(e.explode),this.split.load(e.split))}},u2=0,d2=.5,f2=0,p2=1,m2=500,h2=0,g2=0,_2=360,v2=0,y2=100,b2=0,x2=100;function S2(e){return I0.create(void 0,{value:{hsl:e}})}function C2(e,t){let n=Z(t.h??u2),r=Z(t.s??u2),i=Z(t.l??u2),a=(e.h+n)%_2,o=Math.max(v2,Math.min(y2,e.s+r)),s=Math.max(b2,Math.min(x2,e.l+i));return I0.create(void 0,{value:{hsl:{h:a<g2?a+_2:a,s:o,l:s}}})}function w2(e,t,n,r){return e&&r?C2(r,e):t?I0.create(void 0,t):n?I0.create(void 0,n):r?S2(r):void 0}function T2(e,t,n,r){let i=n.options.destroy;if(!i)return;let a=i.split,o=av(e,t,n.options),s=e0(a.fillColor),c=e0(a.strokeColor),l=n.getFillColor(),u=n.getStrokeColor();o.move.load({center:{x:n.position.x,y:n.position.y,mode:H1.precise}});let d=1/Z(a.factor.value),f=o.size;f&&(u1(f.value)?f.value*=d:(f.value.min*=d,f.value.max*=d)),o.load(r);let p=e0(o.paint),m=p?.fill,h=p?.stroke,g=w2(a.fillColorOffset,s,m?.color,l),_=w2(a.strokeColorOffset,c,h?.color,u);g&&m&&(m.color=g),_&&h&&(h.color=_);let v=a.sizeOffset?w1(-n.size.value,n.size.value):u2,y={x:n.position.x+x1(v),y:n.position.y+x1(v)};return t.particles.addParticle(y,o,n.group,e=>e.size.value<d2?!1:(e.velocity.length=x1(w1(n.velocity.length,e.velocity.length)),e.splitCount=(n.splitCount??f2)+p2,e.unbreakable=!0,e.unbreakableUntil=performance.now()+m2,!0))}function E2(e,t,n){let r=n.options.destroy;if(!r)return;let i=r.split;if(i.count>=h2){if(n.splitCount===void 0||n.splitCount>i.count)return;n.splitCount++}let a=Z(i.rate.value),o=e0(i.particles);for(let r=0;r<a;r++)T2(e,t,n,o)}var D2=1,O2=60,k2=.01,A2=1,j2=class{#e;#t;constructor(e,t){this.#e=t,this.#t=e}init(e){let t=this.#e,n=e.options.destroy;if(!n)return;e.exploding=void 0,e.splitCount=0;let r=n.bounds;e.destroyBounds??={};let{bottom:i,left:a,right:o,top:s}=r,{destroyBounds:c}=e,l=t.canvas.size;i&&(c.bottom=Z(i)*l.height/100),a&&(c.left=Z(a)*l.width/100),o&&(c.right=Z(o)*l.width/100),s&&(c.top=Z(s)*l.height/100)}isEnabled(e){let t=e;return!t.destroyed||!!t.exploding}loadOptions(e,...t){O0(e,`destroy`,l2,...t)}particleDestroyed(e,t){if(t)return;let n=e.options.destroy;switch(n?.mode){case i2.split:E2(this.#t,this.#e,e);break;case i2.explode:{if(e.exploding){e.destroyed=!1;break}let{explode:t}=n,r=e.size.value,i=r*t.maxSizeFactor,a=e.getOpacity();e.exploding={initialFillOpacity:a.fillOpacity,initialSize:r,initialStrokeOpacity:a.strokeOpacity,maxSize:i,progress:0,speed:Math.max(t.speed,k2)},e.fillOpacity=a.fillOpacity,e.strokeOpacity=a.strokeOpacity,e.destroyed=!1;break}}}update(e,t){if(e.exploding){let n=e.exploding,r=t.factor||D2;n.progress=Math.min(A2,n.progress+n.speed*r/O2);let i=n.progress;e.size.value=n.initialSize+(n.maxSize-n.initialSize)*i,e.fillOpacity=n.initialFillOpacity*(A2-i),e.strokeOpacity=n.initialStrokeOpacity*(A2-i),i>=A2&&(e.exploding=void 0,e.destroy(!0));return}e.unbreakableUntil!==void 0&&performance.now()>=e.unbreakableUntil&&(e.unbreakable=!1,e.unbreakableUntil=void 0);let n=e.getPosition(),r=e.destroyBounds;r&&(r.bottom!==void 0&&n.y>=r.bottom||r.left!==void 0&&n.x<=r.left||r.right!==void 0&&n.x>=r.right||r.top!==void 0&&n.y<=r.top)&&e.destroy()}};async function M2(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`destroy`,t=>Promise.resolve(new j2(e.pluginManager,t)))})}var N2=class{count;delay;duration;wait=!1;load(e){X(e)||(Q(this,`count`,e.count),T0(this,`delay`,e.delay),T0(this,`duration`,e.duration),Q(this,`wait`,e.wait))}},P2=class{delay=.1;quantity=1;load(e){X(e)||(T0(this,`quantity`,e.quantity),T0(this,`delay`,e.delay))}},F2=class{color=!1;opacity=!1;load(e){X(e)||(Q(this,`color`,e.color),Q(this,`opacity`,e.opacity))}},I2=class{options={};replace=new F2;type=`square`;load(e){X(e)||(e.options!==void 0&&(this.options=X1({},e.options??{})),this.replace.load(e.replace),Q(this,`type`,e.type))}},L2=class{height=0;mode=H1.percent;width=0;load(e){X(e)||(Q(this,`mode`,e.mode),Q(this,`height`,e.height),Q(this,`width`,e.width))}},R2=class{fill;stroke;load(e){X(e)||(e.fill&&(this.fill??=new R0,this.fill.load(e.fill)),e.stroke&&(this.stroke??=new Y0,this.stroke.load(e.stroke)))}},z2=class{autoPlay=!0;direction;domId;draggable=!1;draw=!1;fill=!0;life=new N2;name;particles;position;rate=new P2;shape=new I2;size;spawn=new R2;spawnFillColor;spawnStrokeColor;startCount=0;load(e){X(e)||(Q(this,`autoPlay`,e.autoPlay),e.size!==void 0&&(this.size??=new L2,this.size.load(e.size)),Q(this,`direction`,e.direction),Q(this,`domId`,e.domId),Q(this,`draggable`,e.draggable),Q(this,`draw`,e.draw),Q(this,`fill`,e.fill),this.life.load(e.life),Q(this,`name`,e.name),this.particles=$1(e.particles,e=>X1({},e)),this.rate.load(e.rate),this.shape.load(e.shape),this.spawn.load(e.spawn),e.position!==void 0&&(this.position={},e.position.x!==void 0&&(this.position.x=w1(e.position.x)),e.position.y!==void 0&&(this.position.y=w1(e.position.y))),e.spawnFillColor!==void 0&&(this.spawnFillColor??=new I0,this.spawnFillColor.load(e.spawnFillColor)),e.spawnStrokeColor!==void 0&&(this.spawnStrokeColor??=new I0,this.spawnStrokeColor.load(e.spawnStrokeColor)),Q(this,`startCount`,e.startCount))}},B2;(function(e){e.emitter=`emitter`})(B2||={});var V2=t({EmittersPluginInstance:()=>H2}),H2=class{#e;#t;constructor(e,t){this.#t=e,this.#e=t,this.#t.initContainer(t)}draw(e,t){for(let t of this.#t.getArray(this.#e))t.draw(e)}async init(){let e=this.#e.actualOptions.emitters;if(m1(e))for(let t of e)await this.#t.addEmitter(this.#e,t);else await this.#t.addEmitter(this.#e,e)}pause(){for(let e of this.#t.getArray(this.#e))e.pause()}play(){for(let e of this.#t.getArray(this.#e))e.play()}resize(){for(let e of this.#t.getArray(this.#e))e.resize()}stop(){this.#t.clear(this.#e)}update(e){this.#t.getArray(this.#e).forEach(t=>{t.update(e)})}},U2={count:1,enable:!0},W2=B2.emitter,G2=class extends xy{handleClickMode;maxDistance;#e=!1;#t;#n;constructor(e,t){super(t),this.#n=e,this.maxDistance=0,this.handleClickMode=(e,t)=>{let n=this.container.actualOptions.interactivity.modes.emitters;if(!n||e!==W2)return;let r;if(m1(n.value)){let e=n.value.length;if(e>0&&n.random.enable){r=[];let t=new Set;for(let i=0;i<n.random.count;i++){let a=Math.floor(_1()*n.value.length);if(t.has(a)&&t.size<e){i--;continue}t.add(a);let o=K1(n.value,a);o&&r.push(o)}}else r=n.value}else r=n.value;let i=r,a=t.mouse.clickPosition;$1(i,async e=>{await this.#n.addEmitter(this.container,e,a)})}}clear(){}init(){}interact(e,t){let n=this.container,r=this.#n.getArray(n),i=!n.plugins.some(e=>e instanceof H2);e.mouse.clicking||(this.#e=!1,this.#t=void 0);for(let n of r){if(n.options.draggable&&!n.options.domId){let t=e.mouse;t.clicking&&t.downPosition&&(this.#e||Math.abs(t.downPosition.x-n.position.x)<=n.size.width*.5&&Math.abs(t.downPosition.y-n.position.y)<=n.size.height*.5&&(this.#e=!0,this.#t=n)),this.#e&&this.#t===n&&t.position&&n.setPosition(t.position)}i&&n.update(t)}}isEnabled(e,t){let n=this.container,r=n.actualOptions,i=e.mouse,a=(t?.interactivity??r.interactivity).events;return!i.clicking&&this.#e&&(this.#e=!1,this.#t=void 0),this.#e||i.clicking&&this.#n.getArray(n).some(e=>e.options.draggable&&!e.options.domId)?!0:!i.clickPosition||!a.onClick.enable?!1:G1(W2,a.onClick.mode)}loadModeOptions(e,...t){e.emitters={random:U2,value:[]};for(let n of t)if(n?.emitters){if(m1(n.emitters))for(let t of n.emitters){let n=new z2;n.load(t),e.emitters.value.push(n)}else if(`value`in n.emitters){let t=n.emitters;if(e.emitters.random.enable=t.random?.enable??e.emitters.random.enable,e.emitters.random.count=t.random?.count??e.emitters.random.count,m1(t.value))for(let n of t.value){let t=new z2;t.load(n),e.emitters.value.push(t)}else{let n=new z2;n.load(t.value),e.emitters.value.push(n)}}else{let t=new z2;t.load(n.emitters),e.emitters.value.push(t)}}}removeEmitter(e){let t=this.#n.getArray(this.container).indexOf(e);t>=0&&this.#n.getArray(this.container).splice(t,1)}reset(){}};async function K2(e){let{ShapeManager:t}=await u0(async()=>{let{ShapeManager:e}=await import(`./ShapeManager-De7IhfJM.js`);return{ShapeManager:e}},[]),n=e.pluginManager;n.emitterShapeManager??=new t,n.addEmitterShapeGenerator??=(e,t)=>{n.emitterShapeManager?.addShapeGenerator(e,t)}}var q2=new WeakMap;function J2(e){let t=e.pluginManager,n=q2.get(t);return n||(n=u0(async()=>{let{EmittersInstancesManager:e}=await import(`./EmittersInstancesManager-DSqr5k51.js`);return{EmittersInstancesManager:e}},[]).then(({EmittersInstancesManager:e})=>new e(t)).catch(e=>{throw q2.delete(t),e}),q2.set(t,n)),n}var Y2=class{fill;options;position;size;constructor(e,t,n,r){this.position=e,this.size=t,this.fill=n,this.options=r}draw(e){}resize(e,t){this.position=e,this.size=t}};async function X2(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=await J2(e);zy(e),await K2(e),e.pluginManager.addInteractor?.(`externalEmitters`,e=>Promise.resolve(new G2(t,e)))})}var Z2=class{id=`emitters`;#e;constructor(e){this.#e=e}async getPlugin(e){let{EmittersPluginInstance:t}=await u0(async()=>{let{EmittersPluginInstance:e}=await Promise.resolve().then(()=>V2);return{EmittersPluginInstance:e}},void 0);return new t(this.#e,e)}loadOptions(e,t,n){(this.needsPlugin(t)||this.needsPlugin(n))&&n?.emitters&&(t.emitters=$1(n.emitters,e=>{let t=new z2;return t.load(e),t}))}needsPlugin(e){if(!e)return!1;let t=e.emitters;return m1(t)&&!!t.length||t!==void 0}},Q2={emittersPluginNotLoaded:`TSP-3101`};async function $2(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=await J2(e);await K2(e),e.pluginManager.addPlugin(new Z2(t))})}function e4(e){if(!e.pluginManager.addEmitterShapeGenerator)throw Error(B1(Q2.emittersPluginNotLoaded))}async function t4(e){await $2(e),await X2(e)}var n4=class extends Y2{constructor(e,t,n,r){super(e,t,n,r)}draw(e){let t=this.position,n=this.size,r=r1;e.ellipse(t.x,t.y,n.width*$_,n.height*$_,0,0,r)}async init(){}randomPosition(){let e=this.size,t=this.fill,n=this.position,r=(e,t)=>{let n=_1()*i1,r=Math.atan(t/e*Math.tan(r1*n)),i=_1();return i<.25?r:i<.5?Math.PI-r:i<.75?Math.PI+r:-r},i=(e,t,n)=>e*t/Math.sqrt((t*Math.cos(n))**2+(e*Math.sin(n))**2),[a,o]=[e.width*$_,e.height*$_],s=r(a,o),c=i(a,o,s),l=t?c*Math.sqrt(_1()):c;return{position:{x:n.x+l*Math.cos(s),y:n.y+l*Math.sin(s)}}}},r4=class{generate(e,t,n,r,i){return new n4(t,n,r,i)}};async function i4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e4(e),e.pluginManager.addEmitterShapeGenerator?.(`circle`,new r4)})}var a4=4,o4;(function(e){e[e.TopLeft=0]=`TopLeft`,e[e.TopRight=1]=`TopRight`,e[e.BottomRight=2]=`BottomRight`,e[e.BottomLeft=3]=`BottomLeft`})(o4||={});function s4(e,t){return e+t*(_1()-$_)}function c4(e){return f1(o4,Math.floor(_1()*e),o4.BottomLeft)}var l4=class extends Y2{constructor(e,t,n,r){super(e,t,n,r)}draw(e){let t=this.position,n=this.size,r=n.width*$_,i=n.height*$_;e.rect(t.x-r,t.y-i,n.width,n.height)}async init(){}randomPosition(){let e=this.fill,t=this.position,n=this.size;if(e)return{position:{x:s4(t.x,n.width),y:s4(t.y,n.height)}};{let e=n.width*$_,r=n.height*$_,i=c4(a4),a=(_1()-$_)*2;switch(i){case o4.TopLeft:return{position:{x:t.x+a*e,y:t.y-r}};case o4.TopRight:return{position:{x:t.x-e,y:t.y+a*r}};case o4.BottomRight:return{position:{x:t.x+a*e,y:t.y+r}};case o4.BottomLeft:default:return{position:{x:t.x+e,y:t.y+a*r}}}}}},u4=class{generate(e,t,n,r,i){return new l4(t,n,r,i)}};async function d4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e4(e),e.pluginManager.addEmitterShapeGenerator?.(`square`,new u4)})}var f4=.03,p4=!1,m4=class{momentumFactor=f4;preserveMomentum=p4;load(e){X(e)||(Q(this,`momentumFactor`,e.momentumFactor),Q(this,`preserveMomentum`,e.preserveMomentum))}},h4=50,g4=.03,_4=`drag`,v4=0,y4=1,b4=5,x4=2,S4=e1/60,C4=0,w4=class extends xy{maxDistance=0;#e;#t;#n;#r;#i;#a=[];#o=!1;#s;constructor(e){super(e)}clear(e,t){}init(){}interact(e,t){let n=e.mouse,r=n.position;if(r&&(this.#i=r),this.#e){let e=performance.now();n.clicking?this.#t=void 0:this.#t??=e;let t=this.#n===void 0&&this.#t!==void 0&&e-this.#t>=h4;if(!n.inside||this.#l(n)||t){this.#u(),this.#o=!1;return}let i=r??this.#i;if(!i)return;this.#a.push({x:i.x,y:i.y,t:e}),this.#a.length>b4&&this.#a.shift();let a=i.x+(this.#r?.x??C4),o=i.y+(this.#r?.y??C4);this.#e.position.x=a-this.#e.offset.x,this.#e.position.y=o-this.#e.offset.y,this.#e.velocity.x=C4,this.#e.velocity.y=C4,this.#e.initialPosition.x=this.#e.position.x,this.#e.initialPosition.y=this.#e.position.y,this.#e.misplaced=!1;return}if(!n.clicking){this.#u(),this.#o=!1;return}if(this.#o)return;this.#o=!0;let i=n.downPosition??r??this.#i,a=this.#c(e,i);if(!a||!r){a||(this.#o=!1);return}let o=a.getPosition();this.#e=a,this.#n=n.clickTime,this.#r={x:o.x-r.x,y:o.y-r.y},this.#s={x:a.velocity.x,y:a.velocity.y},this.#t=void 0,this.#a=[{x:r.x,y:r.y,t:performance.now()}],a.velocity.x=C4,a.velocity.y=C4,a.position.x=o.x-a.offset.x,a.position.y=o.y-a.offset.y,a.initialPosition.x=a.position.x,a.initialPosition.y=a.position.y,a.misplaced=!1}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return this.#e||this.#o?!0:!!i?.onClick.enable&&r.clicking&&!!r.position&&G1(_4,i.onClick.mode)}loadModeOptions(e,...t){O0(e,`drag`,m4,...t)}reset(e,t){}#c(e,t){if(!t)return;let n=this.container.particles.filter(t=>this.isEnabled(e,t)),r,i=1/0;for(let e of n){let n=E1(e.getPosition(),t),a=e.getRadius();!Number.isFinite(n)||!Number.isFinite(a)||a<0||n>a*a||n>=i||(r=e,i=n)}return r}#l(e){return this.#n!==void 0&&e.clickTime!==void 0&&e.clickTime!==this.#n}#u(){if(this.#e){let e=this.container.actualOptions.interactivity?.modes.drag;if((e?.preserveMomentum??!1)&&this.#a.length>=x4){let t=this.#a[v4],n=this.#a[this.#a.length-y4];if(t&&n){let r=n.t-t.t;if(r>C4){let i=e?.momentumFactor??g4;this.#e.velocity.x=(n.x-t.x)/r*S4*i,this.#e.velocity.y=(n.y-t.y)/r*S4*i}else this.#s&&(this.#e.velocity.x=this.#s.x,this.#e.velocity.y=this.#s.y)}else this.#s&&(this.#e.velocity.x=this.#s.x,this.#e.velocity.y=this.#s.y)}else this.#s&&(this.#e.velocity.x=this.#s.x,this.#e.velocity.y=this.#s.y)}this.#e=void 0,this.#n=void 0,this.#t=void 0,this.#r=void 0,this.#i=void 0,this.#a=[],this.#s=void 0}};async function T4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalDrag`,e=>Promise.resolve(new w4(e)))})}var E4=class{x=0;y=0;load(e){e&&(Q(this,`x`,e.x),Q(this,`y`,e.y))}},D4=class{value;weights=new E4;load(e){e&&(e.weights&&(this.weights??=new E4,this.weights.load(e.weights)),X(e.value)||(this.value=w1(e.value)))}},O4=class{h=new D4;l=new D4;s=new D4;load(e){e&&(e.h&&(this.h??=new D4,this.h.load(e.h)),e.s&&(this.s??=new D4,this.s.load(e.s)),e.l&&(this.l??=new D4,this.l.load(e.l)))}},k4=class{colorCoords=new O4;delay=1;particles;pauseOnStop=!1;quantity=1;load(e){X(e)||(Q(this,`delay`,e.delay),Q(this,`quantity`,e.quantity),Q(this,`pauseOnStop`,e.pauseOnStop),e.particles!==void 0&&(this.particles=X1({},e.particles)),e.colorCoords&&(this.colorCoords??=new O4,this.colorCoords.load(e.colorCoords)))}},A4=`trail`,j4=0,M4=0,N4=class extends xy{maxDistance=0;#e;#t;#n;constructor(e,t){super(t),this.#n=e,this.#e=0}clear(){}init(){}interact(e,t){let n=this.container;if(!n.retina.reduceFactor)return;let r=n.actualOptions.interactivity?.modes.trail;if(!r)return;let i=r.delay*e1/this.container.retina.reduceFactor;if(this.#e<i&&(this.#e+=t.value),this.#e<i)return;let a=e.mouse.position,o=!(r.pauseOnStop&&(a===this.#t||a?.x===this.#t?.x&&a?.y===this.#t?.y));if(this.#t=a?{...a}:void 0,o&&a){let e=r.particles,t=r.colorCoords;if(t){let{width:i,height:o}=n.canvas.size,s={x:a.x/i,y:a.y/o},c=e=>!!(e?.weights?.x??e?.weights?.y),l=(e,t,n)=>{if(!c(e))return;let r=e?.weights,i=s.x*(r?.x??M4)+s.y*(r?.y??M4),a=e?.value??t,o=S1(a??j4),l=C1(a??n),u=o+i*(l-o);return Math.min(l,Math.max(o,u))},u=(r.particles?.paint?e0(r.particles.paint):void 0)?.fill,d=u?Uv(this.#n,I0.create(void 0,u.color)):void 0,f=l(t.h,d?.h,360),p=l(t.s,d?.s,100),m=l(t.l,d?.l,100);(f!==void 0||p!==void 0||m!==void 0)&&(e=X1({},r.particles,{paint:{fill:{color:{value:{h:f??d?.h,s:p??d?.s,l:m??d?.l}}}}}))}n.particles.push(r.quantity,a,e)}this.#e-=i}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;return!!i&&(r.clicking&&r.inside&&!!r.position&&G1(A4,i.onClick.mode)||r.inside&&!!r.position&&G1(A4,i.onHover.mode))}loadModeOptions(e,...t){O0(e,`trail`,k4,...t)}reset(){}};async function P4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalTrail`,t=>Promise.resolve(new N4(e.pluginManager,t)))})}var F4;(function(e){e.both=`both`,e.horizontal=`horizontal`,e.vertical=`vertical`})(F4||={});var I4=360;function L4(e,t){let n=t.options.roll;if(!n?.enable)t.roll={enable:!1,horizontal:!1,vertical:!1,angle:0,speed:0};else if(t.roll={enable:n.enable,horizontal:n.mode===F4.horizontal||n.mode===F4.both,vertical:n.mode===F4.vertical||n.mode===F4.both,angle:_1()*r1,speed:Z(n.speed)/I4},n.backColor)t.backColor=Uv(e,n.backColor);else if(n.darken.enable&&n.enlighten.enable){let e=_1()>=.5?b0.darken:b0.enlighten;t.roll.alter={type:e,value:Z(e===b0.darken?n.darken.value:n.enlighten.value)}}else n.darken.enable?t.roll.alter={type:b0.darken,value:Z(n.darken.value)}:n.enlighten.enable&&(t.roll.alter={type:b0.enlighten,value:Z(n.enlighten.value)})}function R4(e,t){let n=e.options.roll,r=e.roll;if(!r||!n?.enable)return;let i=r.speed*t.factor,a=r1;r.angle+=i,r.angle>a&&(r.angle-=a)}var z4=class{enable=!1;value=0;load(e){X(e)||(Q(this,`enable`,e.enable),T0(this,`value`,e.value))}},B4=class{backColor;darken=new z4;enable=!1;enlighten=new z4;mode=F4.vertical;speed=25;load(e){X(e)||(e.backColor!==void 0&&(this.backColor=F0.create(this.backColor,e.backColor)),this.darken.load(e.darken),Q(this,`enable`,e.enable),this.enlighten.load(e.enlighten),Q(this,`mode`,e.mode),T0(this,`speed`,e.speed))}},V4=class{#e;constructor(e){this.#e=e}getTransformValues(e){let t=e.roll?.enable&&e.roll,n=t&&t.horizontal,r=t&&t.vertical;return{a:n?Math.cos(t.angle):void 0,d:r?Math.sin(t.angle):void 0}}init(e){L4(this.#e,e)}isEnabled(e){let t=e.options.roll;return!e.destroyed&&!e.spawning&&!!t?.enable}loadOptions(e,...t){O0(e,`roll`,B4,...t)}update(e,t){this.isEnabled(e)&&R4(e,t)}};async function H4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`roll`,()=>Promise.resolve(new V4(e.pluginManager)))})}var U4=class{enable=!1;mode=`destination-out`;load(e){X(e)||(Q(this,`mode`,e.mode),Q(this,`enable`,e.enable))}};function W4(e){if(!e||typeof e!=`object`||!(`blend`in e))return!1;let t=e.blend;return!!t&&typeof t==`object`&&`enable`in t&&!!t.enable}var G4=class{id=`blend`;async getPlugin(e){let{BlendPluginInstance:t}=await u0(async()=>{let{BlendPluginInstance:e}=await import(`./BlendPluginInstance-C3Qy1NQb.js`);return{BlendPluginInstance:e}},[]);return new t(e)}loadOptions(e,t,n){if(!this.needsPlugin(t)&&!this.needsPlugin(n))return;let r=t.blend;r?.load||(t.blend=r=new U4),r.load(n?.blend)}loadParticlesOptions(e,t,n){t.blend??=new U4,t.blend.load(n?.blend)}needsPlugin(e){if(e?.blend?.enable||e?.particles?.blend?.enable||Object.values(e?.particles?.groups??{}).some(W4))return!0;let t=e?.emitters,n=[];return Array.isArray(t)?n=t:t&&(n=[t]),n.some(e=>{if(!e||typeof e!=`object`||!(`particles`in e))return!1;let t=e.particles;return Array.isArray(t)?t.some(W4):W4(t)})}};async function K4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addPlugin(new G4)})}var q4=0;function J4(e){let{context:t,particle:n,radius:r}=e;n.circleRange??={min:q4,max:r1};let i=n.circleRange;t.arc(t1.x,t1.y,r,i.min,i.max,!1)}var Y4=12,X4=360,Z4=0,Q4=class{draw(e){J4(e)}getSidesCount(){return Y4}particleInit(e,t){let n=t.shapeData?.angle??{max:X4,min:Z4};t.circleRange=p1(n)?{min:k1(n.min),max:k1(n.max)}:{min:Z4,max:k1(n)}}};async function $4(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`circle`],()=>Promise.resolve(new Q4))})}var e3;(function(e){e[e.r=1]=`r`,e[e.g=2]=`g`,e[e.b=3]=`b`,e[e.a=4]=`a`})(e3||={});var t3=/^#?([a-f\d])([a-f\d])([a-f\d])([a-f\d])?$/i,n3=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})?$/i,r3=16,i3=255,a3=class{accepts(e){return e.startsWith(`#`)}handleColor(e){return this.#e(e.value)}handleRangeColor(e){return this.#e(e.value)}parseString(e){return this.#e(e)}#e(e){if(typeof e!=`string`||!this.accepts(e))return;let t=e.replace(t3,(e,t,n,r,i)=>t+t+n+n+r+r+(i===void 0?``:i+i)),n=n3.exec(t);return n?{a:n[e3.a]?Number.parseInt(n[e3.a],r3)/i3:1,b:Number.parseInt(n[e3.b]??`0`,r3),g:Number.parseInt(n[e3.g]??`0`,r3),r:Number.parseInt(n[e3.r]??`0`,r3)}:void 0}};async function o3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addColorManager(`hex`,new a3)})}var s3;(function(e){e[e.h=1]=`h`,e[e.s=2]=`s`,e[e.l=3]=`l`,e[e.a=5]=`a`})(s3||={});var c3=/hsla?\(\s*(\d+)\s*[\s,]\s*(\d+)%\s*[\s,]\s*(\d+)%\s*([\s,]\s*(0|1|0?\.\d+|(\d{1,3})%)\s*)?\)/i,l3=class{accepts(e){return e.startsWith(`hsl`)}handleColor(e){let t=e.value.hsl??e.value;if(`h`in t&&`s`in t&&`l`in t)return qv(t)}handleRangeColor(e){let t=e.value.hsl??e.value;if(`h`in t&&`s`in t&&`l`in t)return qv({h:Z(t.h),l:Z(t.l),s:Z(t.s)})}parseString(e){if(!this.accepts(e))return;let t=c3.exec(e);return t?Yv({a:t.length>4?N1(t[s3.a]):1,h:Number.parseInt(t[s3.h]??`0`,10),l:Number.parseInt(t[s3.l]??`0`,10),s:Number.parseInt(t[s3.s]??`0`,10)}):void 0}};async function u3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addColorManager(`hsl`,new l3)})}var d3=class{id=`move`;#e;constructor(e){this.#e=e}async getPlugin(e){let{MovePluginInstance:t}=await u0(async()=>{let{MovePluginInstance:e}=await import(`./MovePluginInstance-BJEff6UQ.js`);return{MovePluginInstance:e}},[]);return new t(this.#e,e)}loadOptions(){}needsPlugin(){return!0}};async function f3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{let t=e.pluginManager;t.initializers.pathGenerators??=new Map,t.addPathGenerator=(e,n)=>{t.initialized||(t.initializers.pathGenerators??=new Map,t.initializers.pathGenerators.set(e,n))},e.pluginManager.addPlugin(new d3(e.pluginManager))})}function p3(e,t,n,r,i){switch(t){case x0.max:n>=i&&e.destroy();break;case x0.min:n<=r&&e.destroy()}}function m3(e,t){let n=e.value,r=e.animation,i={delayTime:Z(r.delay)*e1,enable:r.enable,value:Z(e.value)*t,max:C1(n)*t,min:S1(n)*t,loops:0,maxLoops:Z(r.count),time:0};if(r.enable){switch(i.decay=1-Z(r.decay),r.mode){case g0.increase:i.status=w0.increasing;break;case g0.decrease:i.status=w0.decreasing;break;case g0.random:i.status=_1()>=.5?w0.increasing:w0.decreasing}let e=r.mode===g0.auto;switch(r.startValue){case C0.min:i.value=i.min,e&&(i.status=w0.increasing);break;case C0.max:i.value=i.max,e&&(i.status=w0.decreasing);break;case C0.random:default:i.value=x1(i),e&&(i.status=_1()>=.5?w0.increasing:w0.decreasing)}}return i.initialValue=i.value,i}function h3(e,t,n,r,i){if(e.destroyed||!t.enable||(t.maxLoops??0)>0&&(t.loops??0)>(t.maxLoops??0))return;let a=(t.velocity??0)*i.factor,o=t.min,s=t.max,c=t.decay??1;t.time??=0;let l=t.delayTime??0;if(!(l>0&&t.time<l&&(t.time+=i.value,t.time<l))){switch(t.status){case w0.increasing:t.value+=a;break;case w0.decreasing:t.value-=a}switch(t.velocity&&c!==1&&(t.velocity*=c),t.status){case w0.increasing:t.value>=s&&(n?t.status=w0.decreasing:t.value-=s,t.loops??=0,t.loops++);break;case w0.decreasing:t.value<=o&&(n?t.status=w0.increasing:t.value+=s,t.loops??=0,t.loops++)}p3(e,r,t.value,o,s),e.destroyed||(t.value=y1(t.value,o,s))}}var g3=class extends M0{destroy=x0.none;load(e){super.load(e),X(e)||Q(this,`destroy`,e.destroy)}},_3=class extends W0{animation=new g3;value=1;load(e){if(X(e))return;super.load(e);let t=e.animation;t!==void 0&&this.animation.load(t)}},v3=class{#e;constructor(e){this.#e=e}init(e){let t=e.options.opacity;if(!t)return;e.opacity=m3(t,1);let n=t.animation;n.enable&&(e.opacity.velocity=Z(n.speed)/100*this.#e.retina.reduceFactor,n.sync||(e.opacity.velocity*=_1()))}isEnabled(e){return!e.destroyed&&!e.spawning&&!!e.opacity&&e.opacity.enable&&((e.opacity.maxLoops??0)<=0||(e.opacity.maxLoops??0)>0&&(e.opacity.loops??0)<(e.opacity.maxLoops??0))}loadOptions(e,...t){O0(e,`opacity`,_3,...t)}reset(e){e.opacity&&(e.opacity.time=0,e.opacity.loops=0)}update(e,t){this.isEnabled(e)&&e.opacity&&e.options.opacity&&h3(e,e.opacity,!0,e.options.opacity.animation.destroy,t)}};async function y3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`opacity`,e=>Promise.resolve(new v3(e)))})}var b3=0,x3={[V1.left]:{axis:`x`,canvas:`width`,bounce:`horizontal`,negativeEdge:`right`,positiveEdge:`left`,negative:!0},[V1.right]:{axis:`x`,canvas:`width`,bounce:`horizontal`,negativeEdge:`right`,positiveEdge:`left`,negative:!1},[V1.top]:{axis:`y`,canvas:`height`,bounce:`vertical`,negativeEdge:`bottom`,positiveEdge:`top`,negative:!0},[V1.bottom]:{axis:`y`,canvas:`height`,bounce:`vertical`,negativeEdge:`bottom`,positiveEdge:`top`,negative:!1}};function S3(e){if(e.outMode!==y0.bounce&&e.outMode!==y0.split||!(e.direction in x3))return;let t=x3[e.direction],n=e.bounds,r=e.canvasSize[t.canvas],i=e.particle.position,a=e.particle.velocity[t.axis];if(t.negative&&n[t.negativeEdge]<b3?i[t.axis]=e.size+e.offset[t.axis]:!t.negative&&n[t.positiveEdge]>r&&(i[t.axis]=r-e.size-e.offset[t.axis]),e.outOfCanvas&&(t.negative&&a<0||!t.negative&&a>0))e.particle.velocity[t.axis]*=-Z(e.particle.options.bounce[t.bounce].value);else return;let o=e.offset[t.axis]+e.size;i[t.axis]=t.negative?o:r-o,e.outMode===y0.split&&e.particle.destroy()}var C3=class{modes;#e;#t;constructor(e){this.#e=e,this.modes=[y0.bounce,y0.split],this.#t=e.plugins.filter(e=>!!e.particleBounce)}update(e,t,n,r){if(!this.modes.includes(r))return;for(let r of this.#t)if(r.particleBounce?.(e,n,t))return;let i=e.getPosition(),a=e.offset,o=e.getRadius();S3({particle:e,outMode:r,direction:t,bounds:Y1(i,o),canvasSize:this.#e.canvas.size,offset:a,outOfCanvas:!e.isInsideCanvasForOutMode(r,t),size:o})}},w3=class{modes;constructor(e){this.modes=[y0.destroy]}update(e,t,n,r){if(this.modes.includes(r)){switch(e.outType){case S0.normal:case S0.outside:if(e.isInsideCanvasForOutMode(r,t))return;break;case S0.inside:{let t=e.position.x-e.moveCenter.x,n=e.position.y-e.moveCenter.y,{x:r,y:i}=e.velocity;if(r<0&&t>e.moveCenter.radius||i<0&&n>e.moveCenter.radius||r>=0&&t<-e.moveCenter.radius||i>=0&&n<-e.moveCenter.radius)return;break}}e.destroy(!0)}}},T3=class{modes;#e;constructor(e){this.#e=e,this.modes=[y0.none]}update(e,t,n,r){if(!this.modes.includes(r)||((e.options.move.distance.horizontal&&(t===V1.left||t===V1.right))??(e.options.move.distance.vertical&&(t===V1.top||t===V1.bottom))))return;let i=e.options.move.gravity,a=this.#e,o=a.canvas.size,s=e.getRadius();if(i.enable){let n=e.position;(!i.inverse&&n.y>o.height+s&&t===V1.bottom||i.inverse&&n.y<-s&&t===V1.top)&&e.destroy()}else{if(e.velocity.y>0&&e.position.y<=o.height+s||e.velocity.y<0&&e.position.y>=-s||e.velocity.x>0&&e.position.x<=o.width+s||e.velocity.x<0&&e.position.x>=-s)return;q1(e.position,a.canvas.size,t1,s,t)||e.destroy()}}},E3=s1.origin,D3=class{modes;#e;constructor(e){this.#e=e,this.modes=[y0.out]}update(e,t,n,r){if(!this.modes.includes(r))return;let i=this.#e;if(e.outType===S0.inside)this.#t(e,i);else{if(e.isInsideCanvasForOutMode(r,t))return;e.outType===S0.outside?this.#r(e):this.#n(e,i,t)}}#t(e,t){let{x:n,y:r}=e.velocity;E3.setTo(t1),E3.length=e.moveCenter.radius,E3.angle=e.velocity.angle+Math.PI,E3.addTo(e.moveCenter);let i=e.position.x-E3.x,a=e.position.y-E3.y;if(n<=0&&i>=0||r<=0&&a>=0||n>=0&&i<=0||r>=0&&a<=0)return;e.position.x=Math.floor(x1({min:0,max:t.canvas.size.width})),e.position.y=Math.floor(x1({min:0,max:t.canvas.size.height}));let o=e.position.x-e.moveCenter.x,s=e.position.y-e.moveCenter.y;e.direction=Math.atan2(-s,-o),e.velocity.angle=e.direction,e.justWarped=!0}#n(e,t,n){let r=e.options.move.warp,i=t.canvas.size,a=e.getRadius(),o={bottom:i.height+a+e.offset.y,left:-a-e.offset.x,right:i.width+a+e.offset.x,top:-a-e.offset.y},s=Y1(e.position,a);n===V1.right&&s.left>i.width+e.offset.x?(e.position.x=o.left,e.initialPosition.x=e.position.x,r||(e.position.y=_1()*i.height,e.initialPosition.y=e.position.y),e.justWarped=!0):n===V1.left&&s.right<-e.offset.x&&(e.position.x=o.right,e.initialPosition.x=e.position.x,r||(e.position.y=_1()*i.height,e.initialPosition.y=e.position.y),e.justWarped=!0),n===V1.bottom&&s.top>i.height+e.offset.y?(r||(e.position.x=_1()*i.width,e.initialPosition.x=e.position.x),e.position.y=o.top,e.initialPosition.y=e.position.y,e.justWarped=!0):n===V1.top&&s.bottom<-e.offset.y&&(r||(e.position.x=_1()*i.width,e.initialPosition.x=e.position.x),e.position.y=o.bottom,e.initialPosition.y=e.position.y,e.justWarped=!0)}#r(e){e.position.x=Math.floor(x1({min:-e.moveCenter.radius,max:e.moveCenter.radius}))+e.moveCenter.x,e.position.y=Math.floor(x1({min:-e.moveCenter.radius,max:e.moveCenter.radius}))+e.moveCenter.y;let t=e.position.x-e.moveCenter.x,n=e.position.y-e.moveCenter.y;e.moveCenter.radius&&(e.direction=Math.atan2(n,t),e.velocity.angle=e.direction),e.justWarped=!0}},O3=(e,t)=>e.default===t||e.bottom===t||e.left===t||e.right===t||e.top===t,k3=class{updaters;#e;constructor(e){this.#e=e,this.updaters=new Map}init(e){this.#t(e,y0.bounce,e=>new C3(e)),this.#t(e,y0.out,e=>new D3(e)),this.#t(e,y0.destroy,e=>new w3(e)),this.#t(e,y0.none,e=>new T3(e))}isEnabled(e){return!e.destroyed&&!e.spawning}update(e,t){let n=e.options.move.outModes;e.justWarped=!1,this.#n(e,t,n.bottom??n.default,V1.bottom),this.#n(e,t,n.left??n.default,V1.left),this.#n(e,t,n.right??n.default,V1.right),this.#n(e,t,n.top??n.default,V1.top)}#t(e,t,n){let r=e.options.move.outModes;!this.updaters.has(t)&&O3(r,t)&&this.updaters.set(t,n(this.#e))}#n(e,t,n,r){for(let i of this.updaters.values())i.update(e,r,t,n)}};async function A3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`outModes`,e=>Promise.resolve(new k3(e)))})}var j3=1,M3=class{#e;#t;constructor(e,t){this.#e=t,this.#t=e}init(e){let t=this.#e,n=e.options,r=e0(n.paint,e.id,n.reduceDuplicates);this.#n(r,e,t),this.#r(r,e,t)}isEnabled(e){let{fillAnimation:t,fillColor:n,strokeAnimation:r,strokeColor:i}=e,a=!!t&&(n?.h.value!==void 0&&n.h.enable||n?.s.value!==void 0&&n.s.enable||n?.l.value!==void 0&&n.l.enable),o=!!r&&(i?.h.value!==void 0&&i.h.enable||i?.s.value!==void 0&&i.s.enable||i?.l.value!==void 0&&i.l.enable);return!e.destroyed&&!e.spawning&&(a||o)}update(e,t){this.isEnabled(e)&&(ly(e.fillColor,t,this.#e.hdr),ly(e.strokeColor,t,this.#e.hdr))}#n(e,t,n){let r=e?.fill,i=e?.color??void 0;if(!r){t.fillEnabled=!1,t.fillAnimation=void 0,t.fillColor=void 0,t.fillOpacity=j3;return}let a=I0.create(i===void 0?void 0:I0.create(void 0,i),r.color);t.fillEnabled=r.enable,t.fillOpacity=Z(r.opacity),t.fillAnimation=a.animation;let o=Uv(this.#t,a);o&&(t.fillColor=oy(o,t.fillAnimation,n.retina.reduceFactor))}#r(e,t,n){let r=e?.stroke,i=e?.color??void 0;if(!r){t.strokeAnimation=void 0,t.strokeColor=void 0,t.strokeOpacity=j3,t.strokeWidth=0;return}let a=I0.create(i===void 0?void 0:I0.create(void 0,i),r.color);t.strokeWidth=Z(r.width)*n.retina.pixelRatio,t.strokeOpacity=Z(r.opacity??j3),t.strokeAnimation=a.animation;let o=Uv(this.#t,a)??t.getFillColor();o&&(t.strokeColor=oy(o,t.strokeAnimation,n.retina.reduceFactor))}};async function N3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`paint`,t=>Promise.resolve(new M3(e.pluginManager,t)))})}var P3;(function(e){e[e.r=1]=`r`,e[e.g=2]=`g`,e[e.b=3]=`b`,e[e.a=5]=`a`})(P3||={});var F3=/rgba?\(\s*(\d{1,3})\s*[\s,]\s*(\d{1,3})\s*[\s,]\s*(\d{1,3})\s*([\s,]\s*(0|1|0?\.\d+|(\d{1,3})%)\s*)?\)/i,I3=class{accepts(e){return e.startsWith(`rgb`)}handleColor(e){let t=e.value.rgb??e.value;if(`r`in t&&`g`in t&&`b`in t)return t}handleRangeColor(e){let t=e.value.rgb??e.value;if(`r`in t&&`g`in t&&`b`in t)return{r:Z(t.r),g:Z(t.g),b:Z(t.b)}}parseString(e){if(!this.accepts(e))return;let t=F3.exec(e);return t?{a:t.length>4?N1(t[P3.a]):1,b:parseInt(t[P3.b]??`0`,10),g:parseInt(t[P3.g]??`0`,10),r:parseInt(t[P3.r]??`0`,10)}:void 0}};async function L3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addColorManager(`rgb`,new I3)})}var R3=class extends M0{destroy=x0.none;load(e){super.load(e),X(e)||Q(this,`destroy`,e.destroy)}},z3=class extends W0{animation=new R3;value=3;load(e){if(super.load(e),X(e))return;let t=e.animation;t!==void 0&&this.animation.load(t)}},B3=0,V3=class{#e;constructor(e){this.#e=e}init(e){let t=this.#e,n=e.options.size;if(!n)return;let r=n.animation;r.enable&&(e.size.velocity=e.retina.sizeAnimationSpeed/100*t.retina.reduceFactor,r.sync||(e.size.velocity*=_1()))}isEnabled(e){return!e.destroyed&&!e.spawning&&e.size.enable&&((e.size.maxLoops??B3)<=B3||(e.size.maxLoops??B3)>B3&&(e.size.loops??B3)<(e.size.maxLoops??B3))}loadOptions(e,...t){O0(e,`size`,z3,...t)}preInit(e){let t=this.#e.retina.pixelRatio,n=e.options.size;n&&(e.size=m3(n,t),e.retina.sizeAnimationSpeed=Z(n.animation.speed)*t)}reset(e){e.size.time=0,e.size.loops=0}update(e,t){this.isEnabled(e)&&e.options.size&&h3(e,e.size,!0,e.options.size.animation.destroy,t)}};async function H3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`size`,e=>Promise.resolve(new V3(e)))})}async function U3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{await Promise.all([K4(e),o3(e),u3(e),L3(e),f3(e),$4(e),N3(e),y3(e),A3(e),H3(e)])})}var W3=new Map;W3.set(`ease-in-quad`,e=>e**2),W3.set(`ease-out-quad`,e=>1-(1-e)**2),W3.set(`ease-in-out-quad`,e=>e<.5?2*e**2:1-(-2*e+2)**2/2);async function G3(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{for(let[t,n]of W3)e.pluginManager.addEasing(t,n)})}var K3=[`emoji`];function q3(e,t){let{context:n,opacity:r}=e,i=n.globalAlpha,a=t.width,o=a*$_;n.globalAlpha=r,n.drawImage(t,-o,-o,a,a),n.globalAlpha=i}function J3(e,t,n){e.beginPath(),e.moveTo(t.x,t.y),e.lineTo(n.x,n.y),e.closePath()}async function Y3(e,t){try{await W1().fonts.load(`${t??`400`} 36px '${e??`Verdana`}'`)}catch{}}var X3=`"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,Z3=0,Q3=0,$3=class{#e=new Map;destroy(){for(let[e,t]of this.#e)t instanceof ImageBitmap&&t.close(),this.#e.delete(e)}draw(e){let t=e.particle.emojiDataKey;if(!t)return;let n=this.#e.get(t);n&&q3(e,n)}async init(e){let t=e.actualOptions.particles.shape;if(!K3.some(e=>G1(e,t.type)))return;let n=[Y3(X3)];$1(K3.map(e=>t.options[e])[Q3],e=>{e.font&&n.push(Y3(e.font))}),await Promise.all(n)}particleDestroy(e){e.emojiDataKey=void 0}particleInit(e,t){let n=t.shapeData;if(!n.value)return;let r=e0(n.value,t.randomIndexData);if(!r)return;let i=typeof r==`string`?{font:n.font??X3,padding:n.padding??Z3,value:r}:{font:X3,padding:Z3,...n,...r},a=i.font,o=i.value,s=`${o}_${a}`;if(this.#e.has(s)){t.emojiDataKey=s;return}let c=i.padding*2,l=C1(t.size.value),u=l+c,d=u*2,f=new OffscreenCanvas(d,d),p=f.getContext(`2d`,e.canvas.render.settings);if(!p)return;p.font=`400 ${(l*2).toString()}px ${a}`,p.textBaseline=`middle`,p.textAlign=`center`,p.fillText(o,u,u);let m=f instanceof HTMLCanvasElement?f:f.transferToImageBitmap();this.#e.set(s,m),t.emojiDataKey=s}};async function e6(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape(K3,()=>Promise.resolve(new $3))})}var t6=1,n6=s1.origin;function r6(e,t,n,r,i,a,o){let s=t.actualOptions.interactivity?.modes.attract;if(!s)return;let c=t.particles.grid.query(i,a);for(let t of c){let i=t.position.x-n.x,a=t.position.y-n.y,c=T1(i,a),l=s.speed*s.factor,u=y1(e.getEasing(s.easing)(1-c/r)*l,t6,s.maxSpeed);n6.x=c?i/c*u:l,n6.y=c?a/c*u:l,o?.(t),t.position.subFrom(n6)}}function i6(e,t,n,r,i){t.attract??={particles:[]};let{attract:a}=t;if(a.finish||(a.count??=0,a.count++,a.count===t.particles.count&&(a.finish=!0)),a.clicking){let a=n.mouse.clickPosition,o=t.retina.attractModeDistance;if(!o||o<0||!a)return;r6(e,t,a,o,new p0(a.x,a.y,o),e=>r(e),i)}else a.clicking===!1&&(a.particles=[])}function a6(e,t,n,r,i){let a=n.mouse.position,o=t.retina.attractModeDistance;!o||o<0||!a||r6(e,t,a,o,new p0(a.x,a.y,o),e=>r(e),i)}var o6=class{distance=200;duration=.4;easing=`ease-out-quad`;factor=1;maxSpeed=50;restore;speed=1;constructor(){this.restore={enable:!1,delay:0,speed:.08,follow:!0}}load(e){X(e)||(Q(this,`distance`,e.distance),Q(this,`duration`,e.duration),e.easing!==void 0&&(this.easing=e.easing),Q(this,`factor`,e.factor),e.maxSpeed!==void 0&&(this.maxSpeed=e.maxSpeed),Q(this,`speed`,e.speed),e.restore!==void 0&&(this.restore.enable=e.restore.enable??this.restore.enable,this.restore.delay=e.restore.delay??this.restore.delay,this.restore.speed=e.restore.speed??this.restore.speed,this.restore.follow=e.restore.follow??this.restore.follow))}},s6=`attract`,c6=0,l6=.001,u6=1,d6=.5,f6=class extends xy{handleClickMode;#e;#t;#n;#r;constructor(e,t){super(t),this.#n=e,this.#t=0,this.#e=new Set,this.#r=new Map,t.attract??={particles:[]},this.handleClickMode=(e,n)=>{let r=this.container.actualOptions.interactivity?.modes.attract;if(r&&e===s6){t.attract??={particles:[]},t.attract.clicking=!0,t.attract.count=0;for(let e of t.attract.particles)this.isEnabled(n,e)&&e.velocity.setTo(e.initialVelocity);t.attract.particles=[],t.attract.finish=!1,setTimeout(()=>{t.destroyed||(t.attract??={particles:[]},t.attract.clicking=!1)},r.duration*e1)}}}get maxDistance(){return this.#t}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.attract;t&&(this.#t=t.distance,e.retina.attractModeDistance=t.distance*e.retina.pixelRatio)}interact(e){this.#e.clear();let t=this.container.actualOptions,n=e.status===Dy,r=t.interactivity?.events;if(!r)return;let{enable:i,mode:a}=r.onHover,{enable:o,mode:s}=r.onClick;n&&i&&G1(s6,a)?a6(this.#n,this.container,e,t=>this.isEnabled(e,t),e=>{this.#a(e)}):o&&G1(s6,s)&&i6(this.#n,this.container,e,t=>this.isEnabled(e,t),e=>{this.#a(e)}),this.#i()}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if((!r.position||!i?.onHover.enable)&&(!r.clickPosition||!i?.onClick.enable))return!1;let a=i.onHover.mode,o=i.onClick.mode;return G1(s6,a)||G1(s6,o)}loadModeOptions(e,...t){O0(e,`attract`,o6,...t)}reset(){}#i(){let e=this.container.actualOptions.interactivity?.modes.attract?.restore;if(!e?.enable||!this.#r.size)return;let t=Date.now(),n=e.delay*e1,r=Math.max(l6,Math.min(u6,e.speed));for(let[i,a]of this.#r){if(this.#e.has(i))continue;if(i.destroyed){this.#r.delete(i);continue}let o=a.target;if(t-a.lastInteractionTime<n)continue;let s=o.x-i.position.x,c=o.y-i.position.y,l=o.z-i.position.z;if(e.follow&&i.options.move.enable){let{x:e,y:t,z:n}=i.velocity,r=e*e+t*t+n*n;if(r>c6){let i=(s*e+c*t+l*n)/r;s-=e*i,c-=t*i,l-=n*i}}i.position.x+=s*r,i.position.y+=c*r,i.position.z+=l*r,Math.abs(s)<=d6&&Math.abs(c)<=d6&&(i.position.x=o.x,i.position.y=o.y,i.position.z=o.z,this.#r.delete(i))}}#a(e){if(this.#e.add(e),!this.container.actualOptions.interactivity?.modes.attract?.restore?.enable)return;let t=Date.now(),n=this.#r.get(e);n||(n={target:e.position.copy(),lastInteractionTime:t},this.#r.set(e,n)),n.lastInteractionTime=t}};async function p6(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalAttract`,t=>Promise.resolve(new f6(e.pluginManager,t)))})}var m6=Math.PI*$_,h6=10;function g6(e,t,n,r,i){let a=e.particles.grid.query(r,i);for(let e of a)r instanceof p0?Q1(Z1(e),{position:t,radius:n,mass:n**2*m6,velocity:s1.origin,factor:s1.origin}):r instanceof m0&&x6(e,Y1(t,n))}function _6(e,t,n,r){let i=W1().querySelectorAll(t);i.length&&i.forEach(t=>{let i=t,a=e.retina.pixelRatio,o={x:(i.offsetLeft+i.offsetWidth*$_)*a,y:(i.offsetTop+i.offsetHeight*$_)*a},s=i.offsetWidth*$_*a,c=h6*a;r(o,s,n.type===fy.circle?new p0(o.x,o.y,s+c):new m0(i.offsetLeft*a-c,i.offsetTop*a-c,i.offsetWidth*a+c*2,i.offsetHeight*a+c*2))})}function v6(e,t,n,r){Fy(n,t,(t,n)=>{_6(e,t,n,(t,n,i)=>{g6(e,t,n,i,r)})})}function y6(e,t,n){let r=h6*e.retina.pixelRatio,i=t.mouse.position,a=e.retina.bounceModeDistance;!a||a<0||!i||g6(e,i,a,new p0(i.x,i.y,a+r),n)}function b6(e){let t={bounced:!1},{pSide:n,pOtherSide:r,rectSide:i,rectOtherSide:a,velocity:o,factor:s}=e;return r.min<a.min||r.min>a.max||r.max<a.min||r.max>a.max||(n.max>=i.min&&n.max<=(i.max+i.min)*.5&&o>0||n.min<=i.max&&n.min>(i.max+i.min)*.5&&o<0)&&(t.velocity=o*-s,t.bounced=!0),t}function x6(e,t){let n=Y1(e.getPosition(),e.getRadius()),r=e.options.bounce,i=b6({pSide:{min:n.left,max:n.right},pOtherSide:{min:n.top,max:n.bottom},rectSide:{min:t.left,max:t.right},rectOtherSide:{min:t.top,max:t.bottom},velocity:e.velocity.x,factor:Z(r.horizontal.value)});i.bounced&&(i.velocity!==void 0&&(e.velocity.x=i.velocity),i.position!==void 0&&(e.position.x=i.position));let a=b6({pSide:{min:n.top,max:n.bottom},pOtherSide:{min:n.left,max:n.right},rectSide:{min:t.top,max:t.bottom},rectOtherSide:{min:t.left,max:t.right},velocity:e.velocity.y,factor:Z(r.vertical.value)});a.bounced&&(a.velocity!==void 0&&(e.velocity.y=a.velocity),a.position!==void 0&&(e.position.y=a.position))}var S6=class{distance=200;load(e){X(e)||Q(this,`distance`,e.distance)}},C6=`bounce`,w6=class extends xy{#e;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.bounce;t&&(this.#e=t.distance,e.retina.bounceModeDistance=t.distance*e.retina.pixelRatio)}interact(e){let t=this.container.actualOptions.interactivity?.events,n=e.status===Dy;if(!t)return;let r=t.onHover.enable,i=t.onHover.mode,a=t.onDiv;n&&r&&G1(C6,i)?y6(this.container,e,t=>this.isEnabled(e,t)):v6(this.container,a,C6,t=>this.isEnabled(e,t))}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if(!i)return!1;let a=i.onDiv;return!!r.position&&i.onHover.enable&&G1(C6,i.onHover.mode)||Py(C6,a)}loadModeOptions(e,...t){O0(e,`bounce`,S6,...t)}reset(){}};async function T6(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalBounce`,e=>Promise.resolve(new w6(e)))})}var E6=class{color;distance=200;duration=.4;mix=!1;opacity;size;load(e){if(!X(e)){if(Q(this,`distance`,e.distance),Q(this,`duration`,e.duration),Q(this,`mix`,e.mix),T0(this,`opacity`,e.opacity),e.color!==void 0){let t=m1(this.color)?void 0:this.color;this.color=$1(e.color,e=>F0.create(t,e))}Q(this,`size`,e.size)}}},D6=class extends E6{selectors=[];load(e){super.load(e),X(e)||Q(this,`selectors`,e.selectors)}},O6=class extends E6{divs;load(e){super.load(e),X(e)||(this.divs=$1(e.divs,e=>{let t=new D6;return t.load(e),t}))}},k6=class{div;enabled=!1;fillColor;finalColor;id=`bubble`;inRange=!1;opacity;priority=100;radius;strokeColor},A6;(function(e){e.color=`color`,e.opacity=`opacity`,e.size=`size`})(A6||={});function j6(e,t,n,r){if(t>=n)return y1(e+(t-n)*r,e,t);if(t<n)return y1(e-(n-t)*r,t,e)}var M6=`bubble`,N6=0,P6=0,F6=1,I6=1,L6=0,R6=0,z6=class extends xy{handleClickMode;#e;#t=new WeakMap;#n;constructor(e,t){super(t),this.#n=e,this.#e=0,t.bubble??={},this.handleClickMode=e=>{e===M6&&(t.bubble??={},t.bubble.clicking=!0)}}get maxDistance(){return this.#e}clear(e,t,n){(!this.#t.get(e)?.inRange||n)&&(e.removeModifier(M6),this.#t.delete(e))}getOrCreateModifier(e){let t=this.#t.get(e);return t||(t=new k6,this.#t.set(e,t)),e.getModifier(t.id)!==t&&e.addModifier(t),t}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.bubble;t&&(this.#e=t.distance,e.retina.bubbleModeDistance=t.distance*e.retina.pixelRatio,t.size!==void 0&&(e.retina.bubbleModeSize=t.size*e.retina.pixelRatio))}interact(e,t){let n=this.container.actualOptions.interactivity?.events;if(!n)return;let r=n.onHover,i=n.onClick,a=r.enable,o=r.mode,s=i.enable,c=i.mode,l=n.onDiv;a&&G1(M6,o)?this.#i(e):s&&G1(M6,c)?this.#r(e):Fy(M6,l,(n,r)=>{this.#l(e,t,n,r)})}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if(!i)return!1;let{onClick:a,onDiv:o,onHover:s}=i,c=Py(M6,o);return c||s.enable&&r.position||a.enable&&r.clickPosition?G1(M6,s.mode)||G1(M6,a.mode)||c:!1}loadModeOptions(e,...t){O0(e,`bubble`,O6,...t)}reset(e,t){let n=this.#t.get(t);n&&(n.enabled=!1,n.inRange=!1)}#r(e){let t=this.container,n=t.actualOptions,r=e.mouse.clickPosition,i=n.interactivity?.modes.bubble;if(!i||!r)return;t.bubble??={};let a=t.retina.bubbleModeDistance;if(!a||a<N6)return;let o=a*a,s=t.particles.grid.queryCircle(r,a,t=>this.isEnabled(e,t)),{bubble:c}=t;for(let n of s){if(!c.clicking)continue;let a=this.getOrCreateModifier(n);a.enabled=!c.durationEnd,a.inRange=!c.durationEnd;let s=E1(n.getPosition(),r),l=(performance.now()-(e.mouse.clickTime??P6))/e1;l>i.duration&&(c.durationEnd=!0),l>i.duration*2&&(c.clicking=!1,c.durationEnd=!1);let u={bubbleObj:{optValue:t.retina.bubbleModeSize,value:a.radius},particlesObj:{optValue:n.size.max,value:n.size.value},type:A6.size};this.#c(n,s,l,u);let d={bubbleObj:{optValue:i.opacity,value:a.opacity},particlesObj:{optValue:n.opacity?.max??F6,value:n.opacity?.value??F6},type:A6.opacity};this.#c(n,s,l,d),!c.durationEnd&&s<=o?this.#a(n,Math.sqrt(s)):(a.fillColor=void 0,a.strokeColor=void 0)}}#i(e){let t=this.container,n=e.mouse.position,r=t.retina.bubbleModeDistance;if(!r||r<N6||!n)return;let i=t.particles.grid.queryCircle(n,r,t=>this.isEnabled(e,t));for(let t of i){let i=this.getOrCreateModifier(t);i.enabled=!0,i.inRange=!0;let a=D1(t.getPosition(),n),o=I6-a/r;a<=r?o>=R6&&e.status===`pointermove`&&(this.#s(t,o),this.#o(t,o),this.#a(t,o)):this.reset(e,t),e.status===`pointerleave`&&this.reset(e,t)}}#a(e,t,n){let r=this.container.actualOptions,i=n??r.interactivity?.modes.bubble,a=this.getOrCreateModifier(e);if(i){if(!a.finalColor){let e=i.color;if(!e)return;let t=e0(e);a.finalColor=Uv(this.#n,t)}if(a.finalColor){if(i.mix){a.fillColor=void 0,a.strokeColor=void 0;let n=e.getFillColor();if(n){let e=Wv(ry(n,a.finalColor,I6-t,t,this.container.hdr));a.fillColor=e,a.strokeColor=e}else a.fillColor=a.finalColor,a.strokeColor=a.finalColor}else a.fillColor=a.finalColor,a.strokeColor=a.finalColor}}}#o(e,t,n){let r=this.container.actualOptions,i=n?.opacity??r.interactivity?.modes.bubble?.opacity;if(!i)return;let a=j6(e.opacity?.value??F6,i,e.opacity?.max??F6,t);if(a!==void 0){let t=this.getOrCreateModifier(e);t.opacity=a}}#s(e,t,n){let r=this.container,i=n?.size?n.size*r.retina.pixelRatio:r.retina.bubbleModeSize;if(i===void 0)return;let a=j6(e.size.value,i,e.size.max,t);if(a!==void 0){let t=this.getOrCreateModifier(e);t.radius=a}}#c(e,t,n,r){let i=this.container,a=r.bubbleObj.optValue,o=i.actualOptions.interactivity?.modes.bubble;if(!o||a===void 0)return;let s=o.duration,c=i.retina.bubbleModeDistance,l=r.particlesObj.optValue,u=r.bubbleObj.value,d=r.particlesObj.value??L6,f=r.type;if(!c||c<N6||a===l)return;i.bubble??={};let p=this.getOrCreateModifier(e);if(i.bubble.durationEnd)u&&(f===A6.size&&(p.radius=void 0),f===A6.opacity&&(p.opacity=void 0));else if(t<=c*c){if((u??d)!==a){let e=d-n*(d-a)/s;f===A6.size&&(p.radius=e),f===A6.opacity&&(p.opacity=e)}}else f===A6.size&&(p.radius=void 0),f===A6.opacity&&(p.opacity=void 0)}#l(e,t,n,r){let i=this.container,a=W1().querySelectorAll(n),o=i.actualOptions.interactivity?.modes.bubble;o&&a.length&&a.forEach(n=>{let a=n,s=i.retina.pixelRatio,c={x:(a.offsetLeft+a.offsetWidth*$_)*s,y:(a.offsetTop+a.offsetHeight*$_)*s},l=a.offsetWidth*$_*s,u=r.type===fy.circle?new p0(c.x,c.y,l):new m0(a.offsetLeft*s,a.offsetTop*s,a.offsetWidth*s,a.offsetHeight*s),d=i.particles.grid.query(u,t=>this.isEnabled(e,t));for(let e of d){if(!u.contains(e.getPosition()))continue;let n=this.getOrCreateModifier(e);n.enabled=!0,n.inRange=!0;let r=Ly(o.divs,a);n.div&&n.div===a||(this.clear(e,t,!0),n=this.getOrCreateModifier(e),n.enabled=!0,n.inRange=!0,n.div=a),this.#s(e,1,r),this.#o(e,1,r),this.#a(e,1,r)}})}};async function B6(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalBubble`,t=>Promise.resolve(new z6(e.pluginManager,t)))})}var V6=class{opacity=.5;load(e){X(e)||T0(this,`opacity`,e.opacity)}},H6=class{distance=80;links=new V6;radius=60;load(e){X(e)||(Q(this,`distance`,e.distance),this.links.load(e.links),Q(this,`radius`,e.radius))}},U6=0,W6=1,G6=0;function K6(e,t,n,r,i){let a=Math.floor(r.getRadius()/n.getRadius()),o=n.getFillColor(),s=r.getFillColor();if(!o||!s)return;let c=n.getPosition(),l=r.getPosition(),u=ry(o,s,n.getRadius(),r.getRadius(),e.hdr),d=t.createLinearGradient(c.x,c.y,l.x,l.y);return d.addColorStop(U6,ny(o,e.hdr,i,e.peakNits,e.hdrMode)),d.addColorStop(y1(a,U6,W6),Zv(u,e.hdr,i,e.peakNits,e.hdrMode)),d.addColorStop(W6,ny(s,e.hdr,i,e.peakNits,e.hdrMode)),d}function q6(e,t,n,r,i){J3(e,r,i),e.lineWidth=t,e.strokeStyle=n,e.stroke()}function J6(e,t,n,r){let i=e.actualOptions.interactivity?.modes.connect;if(i)return K6(e,t,n,r,i.links.opacity)}function Y6(e,t,n){e.canvas.render.draw(r=>{let i=J6(e,r,t,n);if(!i)return;let a=t.getPosition(),o=n.getPosition();q6(r,t.retina.linksWidth??G6,i,a,o)})}var X6=`connect`,Z6=0,Q6=class extends xy{#e;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.connect;t&&(this.#e=t.distance,e.retina.connectModeDistance=t.distance*e.retina.pixelRatio,e.retina.connectModeRadius=t.radius*e.retina.pixelRatio)}interact(e){let t=this.container;if(t.actualOptions.interactivity?.events.onHover.enable&&e.status===`pointermove`){let n=e.mouse.position,{connectModeDistance:r,connectModeRadius:i}=t.retina;if(!r||r<Z6||!i||i<Z6||!n)return;let a=Math.abs(i),o=t.particles.grid.queryCircle(n,a,t=>this.isEnabled(e,t));o.forEach((e,n)=>{let i=e.getPosition();for(let a of o.slice(n+1)){let n=a.getPosition(),o=Math.abs(r),s=Math.abs(i.x-n.x),c=Math.abs(i.y-n.y);s<o&&c<o&&Y6(t,e,a)}})}}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return i?.onHover.enable&&r.position?G1(X6,i.onHover.mode):!1}loadModeOptions(e,...t){O0(e,`connect`,H6,...t)}reset(){}};async function $6(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalConnect`,e=>Promise.resolve(new Q6(e)))})}var eb=10;function tb(e,t){let n=e.particles.grid.query(t);for(let e of n)e.destroy()}function nb(e,t,n){let r=W1().querySelectorAll(t);r.length&&r.forEach(t=>{let r=t,i=e.retina.pixelRatio,a={x:(r.offsetLeft+r.offsetWidth*$_)*i,y:(r.offsetTop+r.offsetHeight*$_)*i},o=r.offsetWidth*$_*i,s=eb*i;tb(e,n.type===fy.circle?new p0(a.x,a.y,o+s):new m0(r.offsetLeft*i-s,r.offsetTop*i-s,r.offsetWidth*i+s*2,r.offsetHeight*i+s*2))})}function rb(e,t,n){Fy(n,t,(t,n)=>{nb(e,t,n)})}function ib(e,t){let n=eb*e.retina.pixelRatio,r=t.mouse.position,i=e.retina.destroyModeDistance;!i||i<0||!r||tb(e,new p0(r.x,r.y,i+n))}var ab=class{distance=200;load(e){X(e)||Q(this,`distance`,e.distance)}},ob=`destroy`,sb=class extends xy{#e;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.destroy;t&&(this.#e=t.distance,e.retina.destroyModeDistance=t.distance*e.retina.pixelRatio)}interact(e){let t=this.container.actualOptions.interactivity?.events,n=e.status===Dy;if(!t)return;let r=t.onHover.enable,i=t.onHover.mode,a=t.onDiv;n&&r&&G1(ob,i)?ib(this.container,e):rb(this.container,a,ob)}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if(!i)return!1;let a=i.onDiv;return!!r.position&&i.onHover.enable&&G1(ob,i.onHover.mode)||Py(ob,a)}loadModeOptions(e,...t){O0(e,`destroy`,ab,...t)}reset(){}};async function cb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalDestroy`,async e=>Promise.resolve(new sb(e)))})}var lb=class{blink=!1;color;consent=!1;opacity=1;load(e){X(e)||(Q(this,`blink`,e.blink),e.color!==void 0&&(this.color=F0.create(this.color,e.color)),Q(this,`consent`,e.consent),T0(this,`opacity`,e.opacity))}},ub=class{distance=100;links=new lb;load(e){X(e)||(Q(this,`distance`,e.distance),this.links.load(e.links))}},db=0;function fb(e,t,n,r,i,a,o=!1,s,c){J3(e,n,r),e.strokeStyle=Zv(i,o,a,s,c),e.lineWidth=t,e.stroke()}function pb(e,t,n,r,i){e.canvas.render.draw(a=>{let o=t.getPosition();fb(a,t.retina.linksWidth??db,o,i,n,r,e.hdr,e.peakNits,e.hdrMode)})}var mb=`grab`,hb=0,gb=0,_b=class extends xy{#e;#t;constructor(e,t){super(t),this.#t=e,this.#e=0}get maxDistance(){return this.#e}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.grab;t&&(this.#e=t.distance,e.retina.grabModeDistance=t.distance*e.retina.pixelRatio)}interact(e){let t=this.container,n=t.actualOptions.interactivity;if(!n?.modes.grab||!n.events.onHover.enable||e.status!==`pointermove`)return;let r=e.mouse.position;if(!r)return;let i=t.retina.grabModeDistance;if(!i||i<hb)return;let a=t.particles.grid.queryCircle(r,i,t=>this.isEnabled(e,t));for(let e of a){let a=D1(e.getPosition(),r);if(a>i)continue;let o=n.modes.grab.links,s=o.opacity,c=s-a*s/i;if(c<=gb)continue;let l=o.color??e.options.links?.color;if(!t.particles.grabLineColor&&l){let e=n.modes.grab.links;t.particles.grabLineColor=ay(this.#t,l,e.blink,e.consent)}let u=iy(e,void 0,t.particles.grabLineColor,t.hdr);u&&pb(t,e,u,c,r)}}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return!!i?.onHover.enable&&!!r.position&&G1(mb,i.onHover.mode)}loadModeOptions(e,...t){O0(e,`grab`,ub,...t)}reset(){}};async function vb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalGrab`,t=>Promise.resolve(new _b(e.pluginManager,t)))})}var yb=class{force=2;smooth=10;load(e){X(e)||(Q(this,`force`,e.force),Q(this,`smooth`,e.smooth))}},bb=`parallax`,xb=class extends xy{maxDistance=0;constructor(e){super(e)}clear(){}init(){}interact(e){for(let t of this.container.particles.filter(t=>this.isEnabled(e,t)))this.#e(e,t)}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return!!i?.onHover.enable&&!!r.position&&G1(bb,i.onHover.mode)}loadModeOptions(e,...t){O0(e,`parallax`,yb,...t)}reset(){}#e(e,t){if(!this.isEnabled(e,t))return;let n=this.container,r=n.actualOptions.interactivity?.modes.parallax;if(!r)return;let i=r.force,a=e.mouse.position;if(!a)return;let o=n.canvas.size,s={x:o.width*$_,y:o.height*$_},c=r.smooth,l=t.getRadius()/i,u={x:(a.x-s.x)*l,y:(a.y-s.y)*l},{offset:d}=t;d.x+=(u.x-d.x)/c,d.y+=(u.y-d.y)/c}};async function Sb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalParallax`,e=>Promise.resolve(new xb(e)))})}var Cb=`pause`,wb=class extends xy{handleClickMode;maxDistance=0;constructor(e){super(e),this.handleClickMode=e=>{if(e!==Cb)return;let t=this.container;t.animationStatus?t.pause():t.play()}}clear(){}init(){}interact(){}isEnabled(e,t){let n=this.container.actualOptions,r=(t?.interactivity??n.interactivity)?.events;return!!r&&G1(Cb,r.onClick.mode)}reset(){}};async function Tb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalPause`,e=>Promise.resolve(new wb(e)))})}var Eb=class{default=!0;groups=[];particles;quantity=4;load(e){X(e)||(Q(this,`default`,e.default),e.groups!==void 0&&(this.groups=e.groups.map(e=>e)),this.groups.length||(this.default=!0),T0(this,`quantity`,e.quantity),this.particles=$1(e.particles,e=>X1({},e)))}},Db=`push`,Ob=0,kb=class extends xy{handleClickMode;maxDistance=0;constructor(e){super(e),this.handleClickMode=(e,t)=>{if(e!==Db)return;let n=this.container,r=n.actualOptions.interactivity?.modes.push;if(!r)return;let i=Z(r.quantity);if(i<=Ob)return;let a=K1([void 0,...r.groups]),o=X1(a===void 0?void 0:n.actualOptions.particles.groups[a],e0(r.particles));n.particles.push(i,t.mouse.position,o,a)}}clear(){}init(){}interact(){}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;return!!i&&r.clicking&&r.inside&&!!r.position&&G1(Db,i.onClick.mode)}loadModeOptions(e,...t){O0(e,`push`,Eb,...t)}reset(){}};async function Ab(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalPush`,e=>Promise.resolve(new kb(e)))})}var jb=class{quantity=2;load(e){X(e)||T0(this,`quantity`,e.quantity)}},Mb=`remove`,Nb=class extends xy{handleClickMode;maxDistance=0;constructor(e){super(e),this.handleClickMode=e=>{let t=this.container,n=t.actualOptions;if(!n.interactivity?.modes.remove||e!==Mb)return;let r=Z(n.interactivity.modes.remove.quantity);for(let e=0;e<r;e++)t.particles.get(e)?.destroy()}}clear(){}init(){}interact(){}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;return!!i&&r.clicking&&r.inside&&!!r.position&&G1(Mb,i.onClick.mode)}loadModeOptions(e,...t){O0(e,`remove`,jb,...t)}reset(){}};async function Pb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalRemove`,e=>Promise.resolve(new Nb(e)))})}var Fb=class{distance=200;duration=.4;easing=`ease-out-quad`;factor=100;maxSpeed=50;restore;speed=1;constructor(){this.restore={enable:!1,delay:0,speed:.08,follow:!0}}load(e){X(e)||(Q(this,`distance`,e.distance),Q(this,`duration`,e.duration),Q(this,`easing`,e.easing),Q(this,`factor`,e.factor),Q(this,`speed`,e.speed),Q(this,`maxSpeed`,e.maxSpeed),e.restore!==void 0&&(this.restore.enable=e.restore.enable??this.restore.enable,this.restore.delay=e.restore.delay??this.restore.delay,this.restore.speed=e.restore.speed??this.restore.speed,this.restore.follow=e.restore.follow??this.restore.follow))}},Ib=class extends Fb{selectors=[];load(e){super.load(e),X(e)||Q(this,`selectors`,e.selectors)}},Lb=class extends Fb{divs;load(e){super.load(e),X(e)||(this.divs=$1(e.divs,e=>{let t=new Ib;return t.load(e),t}))}},Rb=`repulse`,zb=0,Bb=6,Vb=3,Hb=0,Ub=1,Wb=.001,Gb=1,Kb=.5,qb=class extends xy{handleClickMode;#e;#t;#n;#r;#i;#a;constructor(e,t){super(t),this.#i=e,this.#n=0,this.#r=s1.origin,this.#t=new Set,this.#e=s1.origin,this.#a=new Map,t.repulse??={particles:[]},this.handleClickMode=(e,n)=>{let r=this.container.actualOptions.interactivity?.modes.repulse;if(!r||e!==Rb)return;t.repulse??={particles:[]};let i=t.repulse;i.clicking=!0,i.count=0;for(let e of t.repulse.particles)this.isEnabled(n,e)&&e.velocity.setTo(e.initialVelocity);i.particles=[],i.finish=!1,setTimeout(()=>{t.destroyed||(i.clicking=!1)},r.duration*e1)}}get maxDistance(){return this.#n}clear(){}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.repulse;t&&(this.#n=t.distance,e.retina.repulseModeDistance=t.distance*e.retina.pixelRatio)}interact(e){this.#t.clear();let t=this.container.actualOptions,n=e.status===Dy,r=t.interactivity?.events;if(!r)return;let i=r.onHover,a=i.enable,o=i.mode,s=r.onClick,c=s.enable,l=s.mode,u=r.onDiv;n&&a&&G1(Rb,o)?this.#s(e):c&&G1(Rb,l)?this.#o(e):Fy(Rb,u,(t,n)=>{this.#u(e,t,n)}),this.#l()}isEnabled(e,t){let n=this.container.actualOptions,r=e.mouse,i=(t?.interactivity??n.interactivity)?.events;if(!i)return!1;let a=i.onDiv,o=i.onHover,s=i.onClick,c=Py(Rb,a);if(!(c||o.enable&&r.position||s.enable&&r.clickPosition))return!1;let l=o.mode,u=s.mode;return G1(Rb,l)||G1(Rb,u)||c}loadModeOptions(e,...t){O0(e,`repulse`,Lb,...t)}reset(){}#o(e){let t=this.container,n=t.actualOptions.interactivity?.modes.repulse;if(!n)return;let r=t.repulse??{particles:[]};if(r.finish||(r.count??=0,r.count++,r.count===t.particles.count&&(r.finish=!0)),r.clicking){let i=t.retina.repulseModeDistance;if(!i||i<zb)return;let a=(i/Bb)**+Vb,o=e.mouse.clickPosition;if(o===void 0)return;let s=t.particles.grid.queryCircle(o,a,t=>this.isEnabled(e,t)),c=a*n.speed;for(let e of s){let t=e.position.x-o.x,n=e.position.y-o.y,i=t*t+n*n;if(i<=a){this.#d(e),r.particles.push(e);let a=i>zb?1/Math.sqrt(i):Hb,o=i>zb?c/i:Hb;this.#e.x=t*a*o,this.#e.y=n*a*o,e.velocity.setTo(this.#e)}}}else if(r.clicking===!1){for(let e of r.particles)e.velocity.setTo(e.initialVelocity);r.particles=[]}}#s(e){let t=this.container,n=e.mouse.position,r=t.retina.repulseModeDistance;!r||r<0||!n||this.#c(e,n,r,new p0(n.x,n.y,r))}#c(e,t,n,r,i){let a=this.container,o=a.particles.grid.query(r,t=>this.isEnabled(e,t)),s=a.actualOptions.interactivity?.modes.repulse;if(!s)return;let{easing:c,speed:l,factor:u,maxSpeed:d}=s,f=this.#i.getEasing(c),p=(i?.speed??l)*u;for(let e of o){let r=e.position.x-t.x,i=e.position.y-t.y,a=T1(r,i),o=y1(f(Ub-a/n)*p,Hb,d);this.#r.x=a?r/a*o:p,this.#r.y=a?i/a*o:p,this.#d(e),e.position.addTo(this.#r)}}#l(){let e=this.container.actualOptions.interactivity?.modes.repulse?.restore;if(!e?.enable||!this.#a.size)return;let t=Date.now(),n=e.delay*e1,r=Math.max(Wb,Math.min(Gb,e.speed));for(let[i,a]of this.#a){if(this.#t.has(i))continue;if(i.destroyed){this.#a.delete(i);continue}let o=a.target;if(t-a.lastInteractionTime<n)continue;e.follow&&i.options.move.enable&&(o.x+=i.velocity.x,o.y+=i.velocity.y,o.z+=i.velocity.z);let s=o.x-i.position.x,c=o.y-i.position.y,l=o.z-i.position.z;i.position.x+=s*r,i.position.y+=c*r,i.position.z+=l*r,Math.abs(s)<=Kb&&Math.abs(c)<=Kb&&(i.position.x=o.x,i.position.y=o.y,i.position.z=o.z,this.#a.delete(i))}}#u(e,t,n){let r=this.container,i=r.actualOptions.interactivity?.modes.repulse;if(!i)return;let a=W1().querySelectorAll(t);a.length&&a.forEach(t=>{let a=t,o=r.retina.pixelRatio,s={x:(a.offsetLeft+a.offsetWidth*$_)*o,y:(a.offsetTop+a.offsetHeight*$_)*o},c=a.offsetWidth*$_*o,l=n.type===fy.circle?new p0(s.x,s.y,c):new m0(a.offsetLeft*o,a.offsetTop*o,a.offsetWidth*o,a.offsetHeight*o),u=Ly(i.divs,a);this.#c(e,s,c,l,u)})}#d(e){this.#t.add(e);let t=this.container.actualOptions.interactivity?.modes.repulse?.restore;if(!t?.enable)return;let n=Date.now(),r=this.#a.get(e);r||(r={target:e.position.copy(),lastInteractionTime:n},this.#a.set(e,r)),r.lastInteractionTime=n,t.follow&&e.options.move.enable&&(r.target.x+=e.velocity.x,r.target.y+=e.velocity.y,r.target.z+=e.velocity.z)}};async function Jb(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e);let t=e.pluginManager;t.addInteractor?.(`externalRepulse`,e=>Promise.resolve(new qb(t,e)))})}var Yb=class{factor=3;radius=200;load(e){X(e)||(Q(this,`factor`,e.factor),Q(this,`radius`,e.radius))}},Xb=class{enabled=!1;id=`slow`;priority=100;speedFactor=1},Zb=`slow`,Qb=class extends xy{#e;#t=new WeakMap;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(e,t,n){(!this.#t.get(e)?.enabled||n)&&(e.removeModifier(Zb),this.#t.delete(e))}getOrCreateModifier(e){let t=this.#t.get(e);return t||(t=new Xb,this.#t.set(e,t)),e.getModifier(t.id)!==t&&e.addModifier(t),t}init(){let e=this.container,t=e.actualOptions.interactivity?.modes.slow;t&&(this.#e=t.radius,e.retina.slowModeRadius=t.radius*e.retina.pixelRatio)}interact(){}isEnabled(e,t){let n=this.container,r=e.mouse,i=(t?.interactivity??n.actualOptions.interactivity)?.events;return!!i?.onHover.enable&&!!r.position&&G1(Zb,i.onHover.mode)}loadModeOptions(e,...t){O0(e,`slow`,Yb,...t)}reset(e,t){let n=this.#t.get(t);n&&(n.enabled=!1);let r=this.container,i=r.actualOptions,a=e.mouse.position,o=r.retina.slowModeRadius,s=i.interactivity?.modes.slow;if(!s||!o||o<0||!a)return;let c=D1(a,t.getPosition()),l=c/o,u=s.factor;if(c>o)return;let d=this.getOrCreateModifier(t);d.enabled=!0,d.speedFactor=l/u}};async function $b(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`externalSlow`,e=>Promise.resolve(new Qb(e)))})}var e8=[`image`,`images`],t8=0,n8=1,r8=/(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d.]+%?\))|currentcolor/gi;function i8(e,t,n,r=!1,i,a){let{svgData:o}=e;if(!o)return``;let s=ny(t,r,n,i,a);if(o.includes(`fill`))return o.replaceAll(r8,()=>s);let c=o.indexOf(`>`);return`${o.substring(t8,c)} fill="${s}"${o.substring(c)}`}async function a8(e){return new Promise(t=>{e.loading=!0;let n=new Image;e.element=n,n.addEventListener(`load`,()=>{e.loading=!1,t()}),n.addEventListener(`error`,()=>{e.element=void 0,e.error=!0,e.loading=!1,Y_().error(`Error loading image: ${e.source}`),t()}),n.src=e.source})}async function o8(e){if(e.type!==`svg`){await a8(e);return}e.loading=!0;let t=await fetch(e.source);t.ok?e.svgData=await t.text():(Y_().error(`Image not found`),e.error=!0),e.loading=!1}function s8(e,t,n,r,i=!1,a,o){let s=i8(e,n,r.opacity?.value??n8,i,a,o),c={color:n,data:{...e,svgData:s},loaded:!1,ratio:t.width/t.height,replaceColor:t.replaceColor,source:t.src};return new Promise(t=>{let n=new Blob([s],{type:`image/svg+xml`}),r=URL.createObjectURL(n),i=new Image;i.addEventListener(`load`,()=>{c.loaded=!0,c.element=i,t(c),URL.revokeObjectURL(r)});let a=async()=>{URL.revokeObjectURL(r);let n={...e,error:!1,loading:!0};await a8(n),c.loaded=!0,c.element=n.element,t(c)};i.addEventListener(`error`,()=>void a()),i.src=r})}var c8={imageCollectionNotFound:`TSP-2001`,imageSourceNotFound:`TSP-2002`,imageNotFound:`TSP-2003`,imageShapeNotInitialized:`TSP-2004`},l8=12,u8=class{#e;#t;constructor(e,t){this.#t=e,this.#e=t}draw(e){let{context:t,radius:n,particle:r,opacity:i}=e,a=r.image,o=a?.element;if(a){if(t.globalAlpha=i,o){let e=a.ratio,r={x:-n,y:-n},i=n*2;t.drawImage(o,r.x,r.y,i,i/e)}t.globalAlpha=1}}getSidesCount(){return l8}async init(e){let t=e.actualOptions;if(!t.preload||!this.#t.loadImage)return;let n=[];for(let r of t.preload)n.push(this.#t.loadImage(e,r));await Promise.all(n)}loadShape(e){let t=this.#e;if(!e.shape||!e8.includes(e.shape))return;let n=e.shapeData;n&&((this.#t.getImages?.(t))?.find(e=>e.name===n.name||e.source===n.src)||this.#n(t,n).then(()=>{this.loadShape(e)}))}particleInit(e,t){if(t.shape!==`image`&&t.shape!==`images`)return;let n=this.#t.getImages?.(e),r=t.shapeData;if(!r)return;let i=t.getFillColor(),a=n?.find(e=>e.name===r.name||e.source===r.src);if(!a)return;let o=r.replaceColor;a.loading?setTimeout(()=>{this.particleInit(e,t)}):(async()=>{let n;n=a.svgData&&i?await s8(a,r,i,t,e.hdr,e.peakNits,e.hdrMode):{color:i,data:a,element:a.element,loaded:!0,ratio:r.width&&r.height?r.width/r.height:a.ratio??1,replaceColor:o,source:r.src},n.ratio||(n.ratio=1);let s=r.close??t.shapeClose,c={image:n,close:s};t.image=c.image,t.shapeClose=c.close})()}#n=async(e,t)=>{if(!this.#t.loadImage)throw Error(B1(c8.imageShapeNotInitialized));await this.#t.loadImage(e,{name:t.name,replaceColor:t.replaceColor,src:t.src})}},d8=class{height;name;replaceColor;src=``;width;load(e){X(e)||(Q(this,`height`,e.height),Q(this,`name`,e.name),Q(this,`replaceColor`,e.replaceColor),Q(this,`src`,e.src),Q(this,`width`,e.width))}},f8=class{id=`image-preloader`;#e;constructor(e){this.#e=e}async getPlugin(e){let{ImagePreloaderInstance:t}=await u0(async()=>{let{ImagePreloaderInstance:e}=await import(`./ImagePreloaderInstance-DWJFmF-D.js`);return{ImagePreloaderInstance:e}},[]);return new t(this.#e,e)}loadOptions(e,t,n){if(!n?.preload)return;t.preload??=[];let r=t.preload;for(let e of n.preload){let t=r.find(t=>t.name===e.name||t.src===e.src);if(t)t.load(e);else{let t=new d8;t.load(e),r.push(t)}}}needsPlugin(){return!0}},p8=3;function m8(e){e.getImages??=t=>{e.images??=new Map;let n=e.images.get(t);return n||(n=[],e.images.set(t,n)),n},e.loadImage??=async(t,n)=>{if(!e.getImages)throw Error(B1(c8.imageCollectionNotFound));if(!n.name&&!n.src)throw Error(B1(c8.imageSourceNotFound));e.images??=new Map;let r=e.getImages(t);if(!r.some(e=>e.name===n.name||e.source===n.src))try{let i={name:n.name??n.src,source:n.src,type:n.src.substring(n.src.length-p8),error:!1,loading:!0,replaceColor:n.replaceColor,ratio:n.width&&n.height?n.width/n.height:void 0};r.push(i),e.images.set(t,r);let a;a=n.replaceColor?o8:a8,await a(i)}catch{throw Error(B1(c8.imageNotFound,n.name??n.src))}}}async function h8(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{m8(e),e.pluginManager.addPlugin(new f8(e)),e.pluginManager.addShape(e8,t=>Promise.resolve(new u8(e,t)))})}var g8=class extends H0{sync=!1;load(e){X(e)||(super.load(e),Q(this,`sync`,e.sync))}},_8=class extends H0{sync=!1;load(e){X(e)||(super.load(e),Q(this,`sync`,e.sync))}},v8=class{count=0;delay=new g8;duration=new _8;load(e){X(e)||(Q(this,`count`,e.count),this.delay.load(e.delay),this.duration.load(e.duration))}},y8=0,b8=-1,x8=0,S8=0;function C8(e,t,n){if(!e.life)return;let r=e.life,i=!1;if(e.spawning){if(r.delayTime+=t.value,r.delayTime>=e.life.delay)i=!0,e.spawning=!1,r.delayTime=y8,r.time=y8;else return}if(r.duration===b8||(i?r.time=y8:r.time+=t.value,r.time<r.duration))return;if(r.time=y8,e.life.count>x8&&e.life.count--,e.life.count===x8){e.destroy();return}let a=w1(S8,n.width),o=w1(S8,n.height);e.position.x=x1(a),e.position.y=x1(o),e.spawning=!0,r.delayTime=y8,r.time=y8,e.reset();let s=e.options.life;s&&(r.delay=Z(s.delay.value)*e1,r.duration=Z(s.duration.value)*e1)}var w8=0,T8=1,E8=-1,D8=class{#e;constructor(e){this.#e=e}init(e){let t=this.#e,n=e.options.life;if(!n)return;let r=n.delay.sync?T8:_1(),i=n.duration.sync?T8:_1();e.life={delay:t.retina.reduceFactor?Z(n.delay.value)*r/t.retina.reduceFactor*e1:w8,delayTime:w8,duration:t.retina.reduceFactor?Z(n.duration.value)*i/t.retina.reduceFactor*e1:w8,time:w8,count:n.count},e.life.duration<=w8&&(e.life.duration=E8),e.life.count<=w8&&(e.life.count=E8),e.spawning=e.life.delay>w8}isEnabled(e){return!e.destroyed}loadOptions(e,...t){O0(e,`life`,v8,...t)}update(e,t){this.isEnabled(e)&&e.life&&C8(e,t,this.#e.canvas.size)}};async function O8(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`life`,e=>Promise.resolve(new D8(e)))})}function k8(e){let{context:t,particle:n,radius:r}=e,i=n.shapeData;t.moveTo(-r,0),t.lineTo(r,0),t.lineCap=i?.cap??`butt`}var A8=1,j8=class{draw(e){k8(e)}getSidesCount(){return A8}};async function M8(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`line`],()=>Promise.resolve(new j8))})}var N8=class{distance=200;enable=!1;rotate;constructor(){this.rotate={x:3e3,y:3e3}}load(e){if(!X(e)&&(T0(this,`distance`,e.distance),Q(this,`enable`,e.enable),e.rotate)){let t=e.rotate.x;t!==void 0&&(this.rotate.x=t);let n=e.rotate.y;n!==void 0&&(this.rotate.y=n)}}},P8=1e3,F8=1,I8=class extends Sy{#e;constructor(e){super(e),this.#e=0}get maxDistance(){return this.#e}clear(){}init(){}interact(e){if(!e.options.attract?.enable)return;let t=this.container;if(X(e.attractDistance)){let n=Z(e.options.attract.distance);n>this.#e&&(this.#e=n),e.attractDistance=n*t.retina.pixelRatio}let n=e.attractDistance,r=e.getPosition(),i=t.particles.grid.queryCircle(r,n);for(let t of i){if(e===t||!t.options.attract?.enable||t.destroyed||t.spawning)continue;let n=t.getPosition(),i=r.x-n.x,a=r.y-n.y,o=e.options.attract.rotate,s=i/(o.x*P8),c=a/(o.y*P8),l=t.size.value/e.size.value,u=F8/l;e.velocity.x-=s*l,e.velocity.y-=c*l,t.velocity.x+=s*u,t.velocity.y+=c*u}}isEnabled(e){return e.options.attract?.enable??!1}loadParticlesOptions(e,...t){O0(e,`attract`,N8,...t)}reset(){}};async function L8(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addInteractor?.(`particlesAttract`,e=>Promise.resolve(new I8(e)))})}var R8;(function(e){e.absorb=`absorb`,e.bounce=`bounce`,e.destroy=`destroy`,e.fluid=`fluid`})(R8||={});var z8=class{speed=2;load(e){X(e)||Q(this,`speed`,e.speed)}},B8=class{maxForce=2.5;maxNeighbors=64;nearStiffness=.5;radius=30;restDensity=3;stiffness=.5;load(e){X(e)||(T0(this,`maxForce`,e.maxForce),Q(this,`maxNeighbors`,e.maxNeighbors),T0(this,`nearStiffness`,e.nearStiffness),T0(this,`radius`,e.radius),T0(this,`restDensity`,e.restDensity),T0(this,`stiffness`,e.stiffness))}},V8=class{enable=!0;retries=0;load(e){X(e)||(Q(this,`enable`,e.enable),Q(this,`retries`,e.retries))}},H8=class{absorb=new z8;bounce=new Q0;enable=!1;fluid=new B8;maxSpeed=50;mode=R8.bounce;overlap=new V8;load(e){X(e)||(this.absorb.load(e.absorb),this.bounce.load(e.bounce),Q(this,`enable`,e.enable),this.fluid.load(e.fluid),T0(this,`maxSpeed`,e.maxSpeed),Q(this,`mode`,e.mode),this.overlap.load(e.overlap))}},U8=.15,W8=.1,G8=5,K8=$_,q8=1e-4,J8=3,Y8=3;function X8(e,t,n,r){e.x<t?e.x+=(t-e.x)*K8:e.x>n&&(e.x-=(e.x-n)*K8),e.y<t?e.y+=(t-e.y)*K8:e.y>r&&(e.y-=(e.y-r)*K8)}function Z8(e,t,n,r){e.x<t?e.x=t:e.x>n&&(e.x=n),e.y<t?e.y=t:e.y>r&&(e.y=r)}var Q8=class{#e=s1.origin;#t;#n=0;#r=[];#i;#a=0;constructor(){this.#t=e=>{let t=this.#i,n=e;if(!t||this.#r.length>=this.#n||n===t||n.destroyed||n.spawning||!n.options.collisions?.enable||n.options.collisions.mode!==R8.fluid)return!1;let r=t.getRadius();return Math.abs(Math.round(this.#a)-Math.round(n.getPosition().z))<=r+n.getRadius()}}separateOverlaps(e,t,n,r,i){let a=this.#r,o=e.position;o.setTo(t);for(let t=0;t<Y8;t++)for(let t of a)this.#c(e,t);n!==void 0&&r!==void 0&&i!==void 0&&Z8(o,n,r,i)}solve(e,t){let n=t.options.collisions;if(!n)return;let r=n.fluid,i=e.retina.pixelRatio,a=Z(r.radius)*i,o=a*Math.abs(a),s=Z(r.stiffness),c=Z(r.nearStiffness),l=Z(r.restDensity),u=Z(r.maxForce),d=r.maxNeighbors,f=t.getRadius(),p=t.position,m=e.canvas.size,h=m.width>0&&m.height>0,g=h?f*U8:0,_=m.width-g,v=m.height-g,y=this.#r;this.#i=t,this.#n=d,this.#a=t.getPosition().z,this.#l(e,t,a,d);for(let e=0;e<J8;e++){let e=t.getPosition(),n=0,r=0;for(let t of y){let i=1-D1(e,t.getPosition())/a,o=i*i;n+=o,r+=o*i}let i=(n-l)*s*$_,d=r*c*$_;h&&X8(p,g,_,v);for(let n of y){let r=n.getPosition(),s=r.x-e.x,c=r.y-e.y,l=s*s+c*c;if(l>o)continue;let m=Math.sqrt(l),h=1-m/a,g=y1(i+d*h,-u,u),_=f+n.getRadius(),v=Math.max(h*g*$_,_-m);if(m>q8){let e=1/m;this.#e.x=s*e*v,this.#e.y=c*e*v}else this.#e.x=(t.id+n.id)%2==0?1:-1,this.#e.y=0,this.#e.multTo(v);p.x-=this.#e.x,p.y-=this.#e.y}}this.#l(e,t,a,d),h&&Z8(p,g,_,v),this.separateOverlaps(t,p,h?g:void 0,_,v),this.#s(t),h&&this.#o(t,g,_,v)}#o(e,t,n,r){let i=e.position,a=e.velocity;(i.x<=t||i.x>=n)&&(a.x=0),(i.y<=t||i.y>=r)&&(a.y=0)}#s(e){let t=this.#r,n=e.position,r=e.velocity,i=0;for(let a of t){let t=a.getPosition(),o=n.x-t.x,s=n.y-t.y,c=o*o+s*s,l=e.getRadius()+a.getRadius();if(!(c>=l*l||c<=q8)&&!(++i<G8)){r.x*=W8,r.y*=W8;return}}}#c(e,t){let n=e.position,r=t.position,i=n.x-r.x,a=n.y-r.y,o=i*i+a*a,s=e.getRadius()+t.getRadius();if(!(o>=s*s)){if(o>q8){let e=Math.sqrt(o),t=1/e,r=s-e;n.x+=i*t*r,n.y+=a*t*r}else{let r=(e.id+t.id)%2==0?1:-1;n.x+=r*s}}}#l(e,t,n,r){this.#r.length=0,n<=0||r<=0||e.particles.grid.queryCircle(t.getPosition(),n,this.#t,this.#r)}},$8=0;function ex(e,t,n,r,i,a){if(!e.options.collisions||!n.options.collisions)return;let o=y1(e.options.collisions.absorb.speed*i.factor,$8,r);e.size.value=Math.sqrt(t*t+o*o),n.size.value-=o,n.size.value<=a&&(n.size.value=0,n.destroy())}function tx(e,t,n,r){let i=e.getRadius(),a=t.getRadius();!i&&a?e.destroy():i&&!a?t.destroy():i&&a&&(i>=a?ex(e,i,t,a,n,r):ex(t,a,e,i,n,r))}var nx=1e-6,rx=1e-4,ix=1,ax=e=>{if(!e.options.collisions)return;e.collisionMaxSpeed??=Z(e.options.collisions.maxSpeed);let t=e.collisionMaxSpeed;e.velocity.getLengthSq()>t*Math.abs(t)&&(e.velocity.length=t)};function ox(e,t){let n=e.getMass(),r=t.getMass(),i=n*e.velocity.getLengthSq()+r*t.velocity.getLengthSq();Q1(Z1(e),Z1(t));let a=e.velocity.getLengthSq(),o=t.velocity.getLengthSq(),s=n*a+r*o;if(s>i*nx){let n=Math.sqrt(i/s);Math.abs(n-ix)>rx&&(e.velocity.length=Math.sqrt(a)*n,t.velocity.length=Math.sqrt(o)*n)}ax(e),ax(t)}function sx(e,t){!e.unbreakable&&!t.unbreakable&&ox(e,t);let n=e.getRadius(),r=t.getRadius();!n&&r?e.destroy():n&&!r?t.destroy():n&&r&&(e.getRadius()>=t.getRadius()?t:e).destroy()}function cx(e,t,n,r){if(e.options.collisions&&t.options.collisions)switch(e.options.collisions.mode){case R8.absorb:tx(e,t,n,r);break;case R8.bounce:ox(e,t);break;case R8.destroy:sx(e,t);break;case R8.fluid:}}var lx=class extends Sy{#e;#t;constructor(e){super(e),this.#e=new Q8,this.#t=0}get maxDistance(){return this.#t}clear(){}init(){}interact(e,t,n){if(e.destroyed||e.spawning)return;let r=e.options.collisions;if(!r?.enable)return;if(r.mode===R8.fluid){let t=Z(r.fluid.radius);t>this.#t&&(this.#t=t),this.#e.solve(this.container,e);return}let i=this.container,a=e.getPosition(),o=e.getRadius(),s=i.particles.grid.queryCircle(a,o*2);for(let t of s){if(e===t||!t.options.collisions?.enable||r.mode!==t.options.collisions.mode||t.destroyed||t.spawning)continue;let s=t.getPosition(),c=t.getRadius();if(o<c||o===c&&e.id>t.id)continue;let l=o+c;l<0||Math.abs(Math.round(a.z)-Math.round(s.z))>l||E1(a,s)>l*l||cx(e,t,n,i.retina.pixelRatio)}}isEnabled(e){return!!e.options.collisions?.enable}loadParticlesOptions(e,...t){O0(e,`collisions`,H8,...t)}reset(e,t){}},ux=class{id=`overlap`;async getPlugin(e){let{OverlapPluginInstance:t}=await u0(async()=>{let{OverlapPluginInstance:e}=await import(`./OverlapPluginInstance-D6Cy2zto.js`);return{OverlapPluginInstance:e}},[]);return new t(e)}loadOptions(){}needsPlugin(){return!0}};async function dx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{zy(e),e.pluginManager.addPlugin(new ux),e.pluginManager.addInteractor?.(`particlesCollisions`,e=>Promise.resolve(new lx(e)))})}var fx=class extends p0{#e;constructor(e,t,n,r){super(e,t,n),this.#e=r}contains(e){let t=this.position,n=e.x-t.x,r=e.y-t.y,i=n*n,a=r*r,o=this.radius*this.radius;if(i+a<=o)return!0;let{width:s,height:c}=this.#e,l=e.x-s-t.x,u=e.x+s-t.x,d=e.y-c-t.y,f=e.y+c-t.y;return Math.min(i,l*l,u*u)+Math.min(a,d*d,f*f)<=o}intersects(e){if(super.intersects(e))return!0;let{width:t,height:n}=this.#e,r=e.position,i=[{x:-t,y:0},{x:t,y:0},{x:0,y:-n},{x:0,y:n},{x:-t,y:-n},{x:t,y:n},{x:-t,y:n},{x:t,y:-n}];for(let t of i){let n={x:r.x+t.x,y:r.y+t.y},i;if(e instanceof p0)i=new p0(n.x,n.y,e.radius);else{let t=e;i=new m0(n.x,n.y,t.size.width,t.size.height)}if(super.intersects(i))return!0}return!1}query(e){let{x:t,y:n}=this.position,{width:r,height:i}=this.#e,a=this.radius,o=t-a<=t1.x,s=t+a>=r,c=n-a<=t1.y,l=n+a>=i;if(!o&&!s&&!c&&!l)return e.query(this);let u=[t1.x],d=[t1.y];o&&u.push(r),s&&u.push(-r),c&&d.push(i),l&&d.push(-i);let f=new Set;for(let r of u)for(let i of d)for(let o of e.queryCircle({x:t+r,y:n+i},a))f.add(o);return[...f]}},px=class{blur=5;color=new F0;enable=!1;constructor(){this.color.value=`#000`}load(e){X(e)||(Q(this,`blur`,e.blur),this.color=F0.create(this.color,e.color),Q(this,`enable`,e.enable))}},mx=class{color;enable=!1;frequency=1;opacity;load(e){X(e)||(e.color!==void 0&&(this.color=F0.create(this.color,e.color)),Q(this,`enable`,e.enable),Q(this,`frequency`,e.frequency),Q(this,`opacity`,e.opacity))}},hx=class{blink=!1;color=new F0;consent=!1;distance=100;enable=!1;frequency=1;id;opacity=1;shadow=new px;triangles=new mx;warp=!1;width=1;constructor(){this.color.value=`#fff`}load(e){X(e)||(Q(this,`id`,e.id),Q(this,`blink`,e.blink),this.color=F0.create(this.color,e.color),Q(this,`consent`,e.consent),Q(this,`distance`,e.distance),Q(this,`enable`,e.enable),Q(this,`frequency`,e.frequency),Q(this,`opacity`,e.opacity),this.shadow.load(e.shadow),this.triangles.load(e.triangles),Q(this,`width`,e.width),Q(this,`warp`,e.warp))}},gx=1,_x=0;function vx(e,t,n){let r=Math.abs(e),i=Math.abs(t),a=Math.min(r,n.width-r),o=Math.min(i,n.height-i);return a*a+o*o}var yx=class extends Sy{#e;#t;constructor(e,t){super(t),this.#t=e,this.#e=0}get maxDistance(){return this.#e}clear(){}init(){this.container.particles.linksColor=void 0,this.container.particles.linksColors=new Map}interact(e){if(!e.options.links)return;e.links=[],e.linksDistance&&e.linksDistance>this.#e&&(this.#e=e.linksDistance);let t=e.getPosition(),n=this.container,r=n.canvas.size;if(t.x<t1.x||t.y<t1.y||t.x>r.width||t.y>r.height)return;let i=e.options.links,a=i.opacity,o=e.retina.linksDistance??_x,s=o*Math.abs(o),c=i.warp,l=c?new fx(t.x,t.y,o,r).query(n.particles.grid):n.particles.grid.queryCircle(t,o);for(let n of l){let l=n.options.links;if(e===n||!l?.enable||i.id!==l.id||n.spawning||n.destroyed||!n.links||e.links.some(e=>e.destination===n)||n.links.some(t=>t.destination===e))continue;let u=n.getPosition();if(u.x<t1.x||u.y<t1.y||u.x>r.width||u.y>r.height)continue;let d=t.x-u.x,f=t.y-u.y,p=d*d+f*f,m=c&&l.warp?vx(d,f,r):p,h=Math.min(p,m);if(h>s)continue;let g=(gx-Math.sqrt(h)/o)*a;this.#r(e),e.links.push({destination:n,opacity:g,color:this.#n(e,n),isWarped:m<p})}}isEnabled(e){return!!e.options.links?.enable}loadParticlesOptions(e,...t){O0(e,`links`,hx,...t)}reset(){}#n(e,t){let n=this.container,r=e.options.links;return r?iy(e,t,r.id===void 0?n.particles.linksColor:n.particles.linksColors.get(r.id),n.hdr):void 0}#r(e){if(!e.options.links)return;let t=this.container,n=e.options.links,r=n.id===void 0?t.particles.linksColor:t.particles.linksColors.get(n.id);r||(r=ay(this.#t,n.color,n.blink,n.consent),n.id===void 0?t.particles.linksColor=r:t.particles.linksColors.set(n.id,r))}},bx=class{id=`links`;#e;constructor(e){this.#e=e}async getPlugin(e){let{LinkInstance:t}=await u0(async()=>{let{LinkInstance:e}=await import(`./LinkInstance-BCJNHZ80.js`);return{LinkInstance:e}},[]);return new t(this.#e,e)}loadOptions(){}needsPlugin(){return!0}};async function xx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{let t=e.pluginManager;zy(e),t.addPlugin(new bx(t)),t.addInteractor?.(`particlesLinks`,e=>Promise.resolve(new yx(t,e)))})}var Sx=new Map,Cx=0;function wx(e){let t=Sx.get(e);if(t)return t;let n=r1/e,r=!!(e%2),i=(-Math.PI+(r?Cx:n))*$_,a=[];for(let t=0;t<e;t++){let e=i+t*n;a[t]={x:Math.cos(e),y:Math.sin(e)}}return Sx.set(e,a),a}function Tx(e,t){let{context:n,radius:r}=e,i=wx(t.count.numerator/t.count.denominator);n.beginPath();for(let e=0;e<i.length;e++){let t=i[e];if(!t)continue;let a=t.x*r,o=t.y*r;e?n.lineTo(a,o):n.moveTo(a,o)}n.closePath()}var Ex=5,Dx=class{draw(e){let{particle:t,radius:n}=e;Tx(e,this.getSidesData(t,n))}getSidesCount(e){let t=e.shapeData;return Math.round(Z(t?.sides??Ex))}},Ox=2.66,kx=3,Ax=class extends Dx{getSidesData(e,t){let{sides:n}=e;return{count:{denominator:1,numerator:n},length:t*Ox/(n/kx)}}},jx=3,Mx=2.66,Nx=3,Px=class extends Dx{getSidesCount(){return jx}getSidesData(e,t){return{count:{denominator:1,numerator:jx},length:t*Mx/(jx/Nx)}}};async function Fx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`polygon`],()=>Promise.resolve(new Ax))})}async function Ix(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`triangle`],()=>Promise.resolve(new Px))})}async function Lx(e){e.checkVersion(`4.6.0`),await Promise.all([Fx(e),Ix(e)])}var Rx=class{decay=0;enable=!1;speed=0;sync=!1;load(e){X(e)||(Q(this,`enable`,e.enable),T0(this,`speed`,e.speed),T0(this,`decay`,e.decay),Q(this,`sync`,e.sync))}},zx=class extends H0{animation=new Rx;direction=h0.clockwise;path=!1;load(e){X(e)||(super.load(e),Q(this,`direction`,e.direction),this.animation.load(e.animation),Q(this,`path`,e.path))}},Bx=360,Vx=class{#e;constructor(e){this.#e=e}init(e){let t=e.options.rotate;if(!t)return;e.rotate={enable:t.animation.enable,value:k1(Z(t.value)),min:0,max:r1},e.pathRotation=t.path;let n=t.direction;switch(n===h0.random&&(n=Math.floor(_1()*2)>0?h0.counterClockwise:h0.clockwise),n){case h0.counterClockwise:case`counterClockwise`:e.rotate.status=w0.decreasing;break;case h0.clockwise:e.rotate.status=w0.increasing}let r=t.animation;r.enable&&(e.rotate.decay=1-Z(r.decay),e.rotate.velocity=Z(r.speed)/Bx*this.#e.retina.reduceFactor,r.sync||(e.rotate.velocity*=_1())),e.rotation=e.rotate.value}isEnabled(e){let t=e.options.rotate;return t?!e.destroyed&&!e.spawning&&(!!t.value||t.animation.enable||t.path):!1}loadOptions(e,...t){O0(e,`rotate`,zx,...t)}update(e,t){this.isEnabled(e)&&(e.isRotating=!!e.rotate,e.rotate&&(h3(e,e.rotate,!1,x0.none,t),e.rotation=e.rotate.value))}};async function Hx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`rotate`,e=>Promise.resolve(new Vx(e)))})}function Ux(e){let{context:t,radius:n}=e,r=n*Math.SQRT1_2,i=r*2;t.rect(-r,-r,i,i)}var Wx=4,Gx=class{draw(e){Ux(e)}getSidesCount(){return Wx}};async function Kx(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`edge`,`square`],()=>Promise.resolve(new Gx))})}var qx=2,Jx={x:0,y:0};function Yx(e){let{context:t,particle:n,radius:r}=e,i=n.sides,a=n.starInset??qx;t.moveTo(Jx.x,Jx.y-r);for(let e=0;e<i;e++)t.rotate(Math.PI/i),t.lineTo(Jx.x,Jx.y-r*a),t.rotate(Math.PI/i),t.lineTo(Jx.x,Jx.y-r)}var Xx=2,Zx=5,Qx=class{draw(e){Yx(e)}getSidesCount(e){let t=e.shapeData;return Math.round(Z(t?.sides??Zx))}particleInit(e,t){t.starInset=Z(t.shapeData?.inset??Xx)}};async function $x(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape([`star`],()=>Promise.resolve(new Qx))})}async function e5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{await Promise.all([U3(e),(async e=>{await Ry(e),await Promise.all([Sb(e),p6(e),T6(e),B6(e),$6(e),cb(e),vb(e),Tb(e),Ab(e),Pb(e),Jb(e),$b(e),L8(e),dx(e),xx(e)])})(e),G3(e),e6(e),h8(e),M8(e),Lx(e),Kx(e),$x(e),O8(e),N3(e),Hx(e)])})}var t5=[`text`,`character`,`char`,`multiline-text`],n5=0,r5=0;function i5(e){let{context:t,particle:n,fill:r,stroke:i,radius:a,opacity:o}=e,s=n.shapeData;if(!s)return;let c=s.value;if(n.textLines??=e0(c,n.randomIndexData)?.split(`
`)??[],n.maxTextLength??=n.textLines.length?Math.max(...n.textLines.map(e=>e.length)):n.textLines[n5]?.length??r5,!n.textLines.length||!n.maxTextLength)return;let l=n.textLines,u=s.style??``,d=s.weight??`400`,f=s.font??`Verdana`,p=Math.round(a)*2/(l.length*n.maxTextLength);t.font=`${u} ${d} ${p.toString()}px "${f}"`;let m=t.globalAlpha;t.globalAlpha=o;for(let e=0;e<l.length;e++){let n=l[e];n&&a5(t,n,p,e,r,i)}t.globalAlpha=m}function a5(e,t,n,r,i,a){let o={x:-(t.length*n*$_),y:n*$_+r*n};i&&e.fillText(t,o.x,o.y),a&&e.strokeText(t,o.x,o.y)}var o5=0,s5=0,c5=class{draw(e){i5(e)}async init(e){let t=e.actualOptions;if(t5.find(e=>G1(e,t.particles.shape.type))){let e=t5.map(e=>t.particles.shape.options[e]).find(e=>!!e),n=[];$1(e,e=>{n.push(Y3(e.font,e.weight))}),await Promise.all(n)}}particleInit(e,t){if(!t.shape||!t5.includes(t.shape))return;let n=t.shapeData;if(n===void 0)return;let r=n.value;r&&(t.textLines=e0(r,t.randomIndexData)?.split(`
`)??[],t.maxTextLength=t.textLines.length?Math.max(...t.textLines.map(e=>e.length)):t.textLines[o5]?.length??s5)}};async function l5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addShape(t5,()=>Promise.resolve(new c5))})}var u5;(function(e){e.clockwise=`clockwise`,e.counterClockwise=`counter-clockwise`,e.random=`random`})(u5||={});var d5=class{decay=0;enable=!1;speed=0;sync=!1;load(e){X(e)||(Q(this,`enable`,e.enable),T0(this,`speed`,e.speed),T0(this,`decay`,e.decay),Q(this,`sync`,e.sync))}},f5=class extends H0{animation=new d5;direction=u5.clockwise;enable=!1;load(e){super.load(e),X(e)||(this.animation.load(e.animation),Q(this,`direction`,e.direction),Q(this,`enable`,e.enable))}},p5=360,m5=class{#e;constructor(e){this.#e=e}getTransformValues(e){let t=e.tilt?.enable&&e.tilt;return{b:t?Math.cos(t.value)*t.cosDirection:void 0,c:t?Math.sin(t.value)*t.sinDirection:void 0}}init(e){let t=e.options.tilt;if(!t)return;e.tilt={enable:t.enable,value:k1(Z(t.value)),sinDirection:_1()>=.5?1:-1,cosDirection:_1()>=.5?1:-1,min:0,max:r1};let n=t.direction;switch(n===u5.random&&(n=Math.floor(_1()*2)>0?u5.counterClockwise:u5.clockwise),n){case u5.counterClockwise:case`counterClockwise`:e.tilt.status=w0.decreasing;break;case u5.clockwise:e.tilt.status=w0.increasing}let r=e.options.tilt?.animation;r?.enable&&(e.tilt.decay=1-Z(r.decay),e.tilt.velocity=Z(r.speed)/p5*this.#e.retina.reduceFactor,r.sync||(e.tilt.velocity*=_1()))}isEnabled(e){let t=e.options.tilt?.animation;return!e.destroyed&&!e.spawning&&!!t?.enable}loadOptions(e,...t){O0(e,`tilt`,f5,...t)}update(e,t){this.isEnabled(e)&&e.tilt&&h3(e,e.tilt,!1,x0.none,t)}};async function h5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`tilt`,e=>Promise.resolve(new m5(e)))})}var g5=class{color;enable=!1;frequency=.05;opacity=1;load(e){X(e)||(e.color!==void 0&&(this.color=F0.create(this.color,e.color)),Q(this,`enable`,e.enable),Q(this,`frequency`,e.frequency),T0(this,`opacity`,e.opacity))}},_5=class{enable=!1;fillColor;frequency=.05;opacity=1;strokeColor;load(e){X(e)||(e.fillColor!==void 0&&(this.fillColor=F0.create(this.fillColor,e.fillColor)),e.strokeColor!==void 0&&(this.strokeColor=F0.create(this.strokeColor,e.strokeColor)),Q(this,`enable`,e.enable),Q(this,`frequency`,e.frequency),T0(this,`opacity`,e.opacity))}},v5=class{links=new g5;particles=new _5;load(e){X(e)||(this.links.load(e.links),this.particles.load(e.particles))}},y5=class{#e;#t;constructor(e,t){this.#t=e,this.#e=t}getColorStyles(e,t,n,r){let i=e.options,a=this.#e,o=i.twinkle;if(!o)return{};let s=o.particles,c=s.enable&&_1()<s.frequency,l=e.options.zIndex,u=(1-e.zIndexFactor)**l.opacityRate,d=c?Z(s.opacity)*u:r,f=Uv(this.#t,s.fillColor),p=Uv(this.#t,s.strokeColor),m=()=>{if(f)return ny(f,a.hdr,d,a.peakNits,a.hdrMode)},h=()=>{if(p)return ny(p,a.hdr,d,a.peakNits,a.hdrMode)},g=m(),_=h(),v={},y=c&&(!!g||!!_);return v.fill=y?g:void 0,v.stroke=y?_:void 0,v}init(){}isEnabled(e){let t=e.options.twinkle;return t?t.particles.enable:!1}loadOptions(e,...t){O0(e,`twinkle`,v5,...t)}update(){}};async function b5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`twinkle`,t=>Promise.resolve(new y5(e.pluginManager,t)))})}var x5=class{angle=50;move=10;load(e){X(e)||(T0(this,`angle`,e.angle),T0(this,`move`,e.move))}},S5=class{distance=5;enable=!1;speed=new x5;load(e){if(!X(e)&&(T0(this,`distance`,e.distance),Q(this,`enable`,e.enable),e.speed!==void 0)){if(u1(e.speed))this.speed.load({angle:e.speed});else{let t=e.speed;`min`in t?this.speed.load({angle:t}):this.speed.load(e.speed)}}}},C5=0,w5=60;function T5(e,t,n){let{wobble:r}=t.options,{wobble:i}=t;if(!r?.enable||!i)return;let a=e.retina.reduceFactor,o=i.angleSpeed*n.factor*a,s=i.moveSpeed*n.factor*a*(t.retina.wobbleDistance??C5)/(e1/w5),c=r1,{position:l}=t;i.angle+=o,i.angle>c&&(i.angle-=c),l.x+=s*Math.cos(i.angle),l.y+=s*Math.abs(Math.sin(i.angle))}var E5=360,D5=10,O5=0,k5=class{#e;constructor(e){this.#e=e}init(e){let t=e.options.wobble;e.wobble=t?.enable?{angle:_1()*r1,angleSpeed:Z(t.speed.angle)/E5,moveSpeed:Z(t.speed.move)/D5}:{angle:0,angleSpeed:0,moveSpeed:0},e.retina.wobbleDistance=Z(t?.distance??O5)*this.#e.retina.pixelRatio}isEnabled(e){return!e.destroyed&&!e.spawning&&!!e.options.wobble?.enable}loadOptions(e,...t){O0(e,`wobble`,S5,...t)}update(e,t){this.isEnabled(e)&&T5(this.#e,e,t)}};async function A5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(e=>{e.pluginManager.addParticleUpdater(`wobble`,e=>Promise.resolve(new k5(e)))})}async function j5(e){e.checkVersion(`4.6.0`),await e.pluginManager.register(async e=>{let t=async e=>{await t4(e),await Promise.all([i4(e),d4(e)])};await Promise.all([(async e=>{await e5(e),await Promise.all([T4(e),P4(e),n2(e),t(e)])})(e),M2(e),H4(e),h5(e),b5(e),A5(e),l5(e)])})}var M5=null;function N5(){return M5||(M5=globalThis.tsParticles||globalThis.__tsParticlesInternals?.engine?.tsParticles,M5)}async function P5(){let e=N5();await j5(e),document.getElementById(`tsparticles`)&&e.init({id:`tsparticles`,background:{color:`transparent`},fullScreen:{enable:!1},particles:{number:{value:80,density:{enable:!0,area:800}},color:{value:[`#60e0ff`,`#977aff`,`#4af2cc`,`#ff6b9d`]},shape:{type:`circle`},opacity:{value:{min:.1,max:.5},animation:{enable:!0,speed:.3,sync:!1}},size:{value:{min:1,max:4},animation:{enable:!0,speed:2,sync:!1}},links:{enable:!0,distance:120,color:`#60e0ff`,opacity:.15,width:1},move:{enable:!0,speed:.5,direction:`none`,random:!0,straight:!1,outModes:{default:`bounce`}}},interactivity:{events:{onHover:{enable:!0,mode:`grab`},onClick:{enable:!0,mode:`push`}},modes:{grab:{distance:180,links:{opacity:.4}},push:{quantity:4}}},detectRetina:!0})}function F5(){let e=N5().dom()[0];if(e)for(let t=0;t<30;t++)e.addParticle({position:{x:50,y:50},velocity:{x:(Math.random()-.5)*10,y:(Math.random()-.5)*10},size:{value:6},life:{duration:1.5},color:{value:[`#ff6b9d`,`#ffd700`,`#60e0ff`]}})}Pi.registerPlugin($s);function I5(){Pi.defaults({ease:`power3.out`}),Pi.config({nullTargetWarn:!1}),Pi.timeline({defaults:{duration:1.2,ease:`expo.out`}}).from(`.hero-copy > .tag`,{y:30,opacity:0},.1).from(`.hero-copy > h1`,{y:40,opacity:0},.15).from(`.hero-copy > p`,{y:30,opacity:0},.2).from(`.hero-actions .btn`,{y:30,opacity:0,stagger:.08},.25).from(`.hero-meta > *`,{y:20,opacity:0,stagger:.06},.3).from(`.hero-feature-row span`,{y:20,opacity:0,stagger:.04},.35).from(`.hero-rocket`,{scale:.8,opacity:0,rotation:-5},.2).from(`.starfield`,{opacity:0},0,`<`),Pi.utils.toArray(`section.content-section`).forEach((e,t)=>{let n=e.querySelector(`.section-heading`),r=e.querySelectorAll(`:scope > *:not(.section-heading)`);n&&Pi.from(n.querySelectorAll(`.eyebrow, h2, .section-sub`),{scrollTrigger:{trigger:e,start:`top 80%`},y:30,opacity:0,stagger:.08,duration:.9,ease:`power3.out`}),Pi.from(r,{scrollTrigger:{trigger:e,start:`top 75%`},y:40,opacity:0,stagger:.1,duration:1,ease:`power3.out`})}),Pi.from(`.sim-view`,{scrollTrigger:{trigger:`.sim-layout`,start:`top 85%`},y:60,opacity:0,duration:1.2,ease:`expo.out`}),Pi.to(`.hero-rocket`,{y:`±=20`,x:`±=10`,rotation:`±=3`,duration:4,ease:`sine.inOut`,repeat:-1,yoyo:!0}),Pi.from(`.ticker-item`,{scrollTrigger:{trigger:`.ticker`,start:`top 90%`},x:-50,opacity:0,stagger:.05,duration:.8,ease:`power3.out`})}var L5=new class{constructor(){this.ctx=null,this.enabled=!0,this.volume=.65,this.sounds={},this.init()}init(){document.addEventListener(`click`,()=>this.ensureContext(),{once:!0}),document.addEventListener(`keydown`,()=>this.ensureContext(),{once:!0})}ensureContext(){this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext),this.createSounds())}createSounds(){this.ctx&&(this.sounds.launch=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain(),n=this.ctx.createBiquadFilter();e.type=`sawtooth`,e.frequency.setValueAtTime(80,this.ctx.currentTime),e.frequency.exponentialRampToValueAtTime(220,this.ctx.currentTime+.15),e.frequency.exponentialRampToValueAtTime(60,this.ctx.currentTime+.8),n.type=`lowpass`,n.frequency.setValueAtTime(800,this.ctx.currentTime),n.frequency.exponentialRampToValueAtTime(200,this.ctx.currentTime+.8),t.gain.setValueAtTime(0,this.ctx.currentTime),t.gain.linearRampToValueAtTime(.3*this.volume,this.ctx.currentTime+.02),t.gain.exponentialRampToValueAtTime(.01,this.ctx.currentTime+1.2),e.connect(n).connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+1.3)},this.sounds.fly=()=>{let e=this.ctx.createBufferSource(),t=this.ctx.createBuffer(1,this.ctx.sampleRate*.5,this.ctx.sampleRate),n=t.getChannelData(0);for(let e=0;e<t.length;e++)n[e]=(Math.random()*2-1)*Math.exp(-e/(this.ctx.sampleRate*.1));e.buffer=t;let r=this.ctx.createGain(),i=this.ctx.createBiquadFilter();i.type=`bandpass`,i.frequency.setValueAtTime(1200,this.ctx.currentTime),i.Q.value=2,r.gain.setValueAtTime(.15*this.volume,this.ctx.currentTime),r.gain.exponentialRampToValueAtTime(.01,this.ctx.currentTime+.5),e.connect(i).connect(r).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.6)},this.sounds.impact=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain(),n=this.ctx.createBiquadFilter();e.type=`sine`,e.frequency.setValueAtTime(180,this.ctx.currentTime),e.frequency.exponentialRampToValueAtTime(40,this.ctx.currentTime+.3),n.type=`lowpass`,n.frequency.setValueAtTime(300,this.ctx.currentTime),t.gain.setValueAtTime(.4*this.volume,this.ctx.currentTime),t.gain.exponentialRampToValueAtTime(.01,this.ctx.currentTime+.4),e.connect(n).connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.5)},this.sounds.click=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain();e.type=`square`,e.frequency.setValueAtTime(1200,this.ctx.currentTime),e.frequency.exponentialRampToValueAtTime(800,this.ctx.currentTime+.05),t.gain.setValueAtTime(.08*this.volume,this.ctx.currentTime),t.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.08),e.connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.1)},this.sounds.hover=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain();e.type=`sine`,e.frequency.setValueAtTime(800,this.ctx.currentTime),e.frequency.exponentialRampToValueAtTime(1e3,this.ctx.currentTime+.05),t.gain.setValueAtTime(.04*this.volume,this.ctx.currentTime),t.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.06),e.connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.08)},this.sounds.slide=()=>{let e=this.ctx.createOscillator(),t=this.ctx.createGain();e.type=`triangle`,e.frequency.setValueAtTime(600,this.ctx.currentTime),t.gain.setValueAtTime(.03*this.volume,this.ctx.currentTime),t.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.04),e.connect(t).connect(this.ctx.destination),e.start(),e.stop(this.ctx.currentTime+.05)},this.sounds.success=()=>{[523.25,659.25,783.99,1046.5].forEach((e,t)=>{let n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`sine`,n.frequency.value=e,r.gain.setValueAtTime(0,this.ctx.currentTime+t*.08),r.gain.linearRampToValueAtTime(.12*this.volume,this.ctx.currentTime+t*.08+.02),r.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+t*.08+.3),n.connect(r).connect(this.ctx.destination),n.start(this.ctx.currentTime+t*.08),n.stop(this.ctx.currentTime+t*.08+.4)})})}play(e){if(this.enabled&&this.ctx&&this.sounds[e]){this.ctx.state===`suspended`&&this.ctx.resume();try{this.sounds[e]()}catch(e){console.warn(`Audio playback failed:`,e)}}}setEnabled(e){this.enabled=e;let t=document.getElementById(`soundToggle`),n=document.getElementById(`soundIcon`),r=document.getElementById(`soundLabel`);t&&t.setAttribute(`aria-pressed`,e),n&&(n.textContent=e?`🔊`:`🔇`),r&&(r.textContent=e?`Sonido activado`:`Sonido desactivado`)}setVolume(e){this.volume=Math.max(0,Math.min(1,e/100))}};function R5(){let e=document.getElementById(`soundToggle`),t=document.getElementById(`soundVolume`);e&&e.addEventListener(`click`,()=>{L5.setEnabled(!L5.enabled)}),t&&(t.addEventListener(`input`,()=>{L5.setVolume(t.value)}),L5.setVolume(t.value))}var z5={history:`vectorlab_history_v1`,achievements:`vectorlab_achievements_v1`,stats:`vectorlab_stats_v1`,preferences:`vectorlab_preferences_v1`,sharedExperiments:`vectorlab_shared_v1`},B5=[{id:`first_launch`,name:`Primer despegue`,desc:`Lanza tu primer proyectil`,icon:`🚀`,condition:e=>e.launches>=1},{id:`explorer`,name:`Explorador interestelar`,desc:`Prueba las 3 gravedades (Tierra, Marte, Luna)`,icon:`🪐`,condition:e=>e.planetsVisited?.size>=3},{id:`height_master`,name:`Maestro de la altura`,desc:`Alcanza más de 200m de altura máxima`,icon:`📏`,condition:e=>e.maxHeight>=200},{id:`range_master`,name:`Arquero cósmico`,desc:`Logra un alcance superior a 500m`,icon:`🏹`,condition:e=>e.maxRange>=500},{id:`time_master`,name:`Guardian del tiempo`,desc:`Vuelo de más de 15 segundos`,icon:`⏱`,condition:e=>e.maxTime>=15},{id:`precision`,name:`Cirujano de la física`,desc:`Usa ajustes directos 5 veces`,icon:`🎯`,condition:e=>e.directAdjustments>=5},{id:`speed_demon`,name:`Demonio de la velocidad`,desc:`Lanza a más de 100 m/s`,icon:`⚡`,condition:e=>e.maxVelocity>=100},{id:`night_owl`,name:`Búho nocturno`,desc:`Simula en modo oscuro`,icon:`🌙`,condition:e=>e.darkModeUsed},{id:`light_bearer`,name:`Portador de luz`,desc:`Simula en modo claro`,icon:`☀️`,condition:e=>e.lightModeUsed},{id:`persistent`,name:`Científico persistente`,desc:`Realiza 20 lanzamientos`,icon:`🔬`,condition:e=>e.launches>=20},{id:`sharer`,name:`Compartidor de conocimiento`,desc:`Comparte un experimento`,icon:`🔗`,condition:e=>e.sharedCount>=1},{id:`collector`,name:`Coleccionista de trayectorias`,desc:`Guarda 10 experimentos en el historial`,icon:`📚`,condition:e=>e.historyCount>=10}];function V5(){return{history:[],achievements:{},stats:{launches:0,planetsVisited:new Set,maxHeight:0,maxRange:0,maxTime:0,maxVelocity:0,directAdjustments:0,darkModeUsed:!1,lightModeUsed:!1,sharedCount:0,historyCount:0,firstVisit:Date.now(),lastVisit:Date.now()},preferences:{soundEnabled:!0,soundVolume:.65,theme:`dark`,reducedMotion:!1,autoSave:!0,showHints:!0}}}function H5(){try{let e=JSON.parse(localStorage.getItem(z5.history)||`[]`),t=JSON.parse(localStorage.getItem(z5.achievements)||`{}`),n=JSON.parse(localStorage.getItem(z5.stats)||`{}`),r=JSON.parse(localStorage.getItem(z5.preferences)||`{}`);n.planetsVisited&&Array.isArray(n.planetsVisited)?n.planetsVisited=new Set(n.planetsVisited):n.planetsVisited||=new Set;let i=V5();return{history:e,achievements:{...i.achievements,...t},stats:{...i.stats,...n},preferences:{...i.preferences,...r}}}catch(e){return console.warn(`Failed to load connected state:`,e),V5()}}function U5(e){try{let t={...e,stats:{...e.stats,planetsVisited:Array.from(e.stats.planetsVisited||[])}};localStorage.setItem(z5.history,JSON.stringify(t.history)),localStorage.setItem(z5.achievements,JSON.stringify(t.achievements)),localStorage.setItem(z5.stats,JSON.stringify(t.stats)),localStorage.setItem(z5.preferences,JSON.stringify(t.preferences))}catch(e){console.warn(`Failed to save connected state:`,e)}}var $=H5(),W5=new Set;function G5(e){return W5.add(e),()=>W5.delete(e)}function K5(){W5.forEach(e=>e($)),U5($)}function q5(e){let t={id:crypto.randomUUID(),timestamp:Date.now(),...e};$.history.unshift(t),$.history.length>50&&($.history=$.history.slice(0,50)),$.stats.historyCount=$.history.length,$.stats.lastVisit=Date.now(),K5(),e7()}function J5(){return[...$.history]}function Y5(e){$.history=$.history.filter(t=>t.id!==e),$.stats.historyCount=$.history.length,K5()}function X5(){$.history=[],$.stats.historyCount=0,K5()}function Z5(e){return $.history.find(t=>t.id===e)}function Q5(){return B5.map(e=>({...e,unlocked:!!$.achievements[e.id],unlockedAt:$.achievements[e.id]?.unlockedAt||null}))}function $5(){return Object.keys($.achievements).length}function e7(){B5.forEach(e=>{!$.achievements[e.id]&&e.condition($.stats)&&t7(e.id)})}function t7(e){$.achievements[e]={unlockedAt:Date.now()};let t=B5.find(t=>t.id===e);t&&(n7(t),L5.play(`success`)),K5()}function n7(e){let t=document.createElement(`div`);t.className=`achievement-toast`,t.innerHTML=`
    <div class="achievement-icon">${e.icon}</div>
    <div class="achievement-info">
      <div class="achievement-label">¡Logro desbloqueado!</div>
      <div class="achievement-name">${e.name}</div>
      <div class="achievement-desc">${e.desc}</div>
    </div>
  `,document.body.appendChild(t),Pi.fromTo(t,{x:400,opacity:0},{x:0,opacity:1,duration:.5,ease:`back.out(1.7)`}),setTimeout(()=>{Pi.to(t,{x:400,opacity:0,duration:.3,ease:`power2.in`,onComplete:()=>t.remove()})},5e3)}function r7(){return{...$.stats,planetsVisited:Array.from($.stats.planetsVisited||[])}}function i7(e){$.stats.launches++,$.stats.maxHeight=Math.max($.stats.maxHeight,e.maxHeight||0),$.stats.maxRange=Math.max($.stats.maxRange,e.range||0),$.stats.maxTime=Math.max($.stats.maxTime,e.flightTime||0),$.stats.maxVelocity=Math.max($.stats.maxVelocity,e.velocity||0),$.stats.lastVisit=Date.now(),K5(),e7()}function a7(e){let t={9.81:`earth`,3.71:`mars`,1.62:`moon`};t[e]&&($.stats.planetsVisited.add(t[e]),K5(),e7())}function o7(){$.stats.directAdjustments++,K5(),e7()}function s7(e){e===`dark`&&($.stats.darkModeUsed=!0),e===`light`&&($.stats.lightModeUsed=!0),K5(),e7()}function c7(){$.stats.sharedCount++,K5(),e7()}function l7(){return{...$.preferences}}function u7(e,t){e in $.preferences&&($.preferences[e]=t,K5())}function d7(e){let t=new URLSearchParams;t.set(`v`,e.velocity.toString()),t.set(`a`,e.angle.toString()),t.set(`g`,e.gravity.toString()),t.set(`t`,Date.now().toString(36));let n=`${window.location.origin}${window.location.pathname}?${t.toString()}`,r=JSON.parse(localStorage.getItem(z5.sharedExperiments)||`[]`);return r.unshift({url:n,experiment:e,createdAt:Date.now()}),r.length>20&&r.pop(),localStorage.setItem(z5.sharedExperiments,JSON.stringify(r)),c7(),n}function f7(){let e=new URLSearchParams(window.location.search);return!e.has(`v`)||!e.has(`a`)||!e.has(`g`)?null:{velocity:parseFloat(e.get(`v`)),angle:parseFloat(e.get(`a`)),gravity:parseFloat(e.get(`g`))}}function p7(){return JSON.parse(localStorage.getItem(z5.sharedExperiments)||`[]`)}var m7=[{id:`try_mars`,trigger:e=>e.launches>=3&&!e.planetsVisited?.has(`mars`),message:`¿Sabes qué pasa en Marte? La gravedad es 3.71 m/s². ¡Prueba el botón 🔴!`,target:`.preset[data-gravity="3.71"]`,once:!0},{id:`try_direct_height`,trigger:e=>e.launches>=5&&e.directAdjustments===0,message:`¿Quieres una altura exacta? Usa "Altura máxima deseada" — la velocidad se calcula sola.`,target:`#targetHeight`,once:!0},{id:`try_sound`,trigger:e=>e.launches>=2&&$.preferences.soundEnabled,message:`Escucha el despegue 🚀, el vuelo 💨 y el impacto 💥. Cada lanzamiento tiene su banda sonora.`,target:`#soundToggle`,once:!0},{id:`try_share`,trigger:e=>e.launches>=10&&e.sharedCount===0,message:`¿Lograste una trayectoria épica? Compártela con un enlace único.`,target:`#launchBtn`,once:!0},{id:`try_theme`,trigger:e=>e.launches>=5&&!e.lightModeUsed&&!e.darkModeUsed,message:`Prueba el modo claro ☀️ — el botón de tema está en la navegación superior.`,target:`#themeToggle`,once:!0}],h7=null;function g7(){if($.preferences.showHints){for(let e of m7)if(!$.achievements[`hint_${e.id}`]&&e.trigger($.stats)){_7(e),$.achievements[`hint_${e.id}`]={shownAt:Date.now()},K5();break}}}function _7(e){h7&&h7.remove();let t=document.querySelector(e.target);if(!t)return;h7=document.createElement(`div`),h7.className=`contextual-hint`,h7.innerHTML=`
    <div class="hint-content">
      <span class="hint-icon">💡</span>
      <p>${e.message}</p>
    </div>
    <button class="hint-dismiss" aria-label="Descartar">✕</button>
  `,document.body.appendChild(h7);let n=t.getBoundingClientRect();h7.style.cssText=`
    top: ${n.bottom+12}px;
    left: ${n.left+n.width/2}px;
    transform: translateX(-50%);
  `,Pi.fromTo(h7,{opacity:0,y:-10},{opacity:1,y:0,duration:.4,ease:`back.out(1.7)`}),L5.play(`slide`),h7.querySelector(`.hint-dismiss`).addEventListener(`click`,()=>{Pi.to(h7,{opacity:0,y:-10,duration:.2,onComplete:()=>h7.remove()}),h7=null}),setTimeout(()=>{h7&&Pi.to(h7,{opacity:0,y:-10,duration:.3,onComplete:()=>{h7.remove(),h7=null}})},1e4)}function v7(){$.preferences.showHints=!1,K5(),h7&&=(h7.remove(),null)}var y7=[`🚀 Alguien en Madrid acaba de lanzar a 120 m/s`,`🔴 Marte fue visitado hace 2 minutos`,`📏 Nuevo récord: 847m de alcance`,`🌙 La Luna es popular hoy — 12 visitas`,`⚡ Velocidad récord: 118 m/s`,`🎯 Alguien usó ajustes directos por primera vez`,`🔗 Se compartió un experimento nuevo`,`🌙 Modo oscuro activado por 5 usuarios`,`☀️ Modo claro elegido por 3 exploradores`],b7=null;function x7(){b7=document.createElement(`div`),b7.className=`presence-indicator`,b7.innerHTML=`
    <div class="presence-dot" aria-hidden="true"></div>
    <span class="presence-text">Conectado al laboratorio</span>
    <button class="presence-toggle" aria-label="Ocultar actividad">✕</button>
  `,document.body.appendChild(b7),b7.querySelector(`.presence-toggle`).addEventListener(`click`,()=>{b7.classList.add(`hidden`),$.preferences.showPresence=!1,K5()}),setInterval(()=>{$.preferences.showPresence&&S7()},45e3),setTimeout(()=>{$.preferences.showPresence&&S7()},1e4)}function S7(){if(!b7||b7.classList.contains(`hidden`))return;let e=y7[Math.floor(Math.random()*y7.length)],t=b7.querySelector(`.presence-text`);t.textContent=e,b7.classList.add(`active`),setTimeout(()=>{b7.classList.remove(`active`),t.textContent=`Conectado al laboratorio`},5e3)}function C7(){w7();let e=f7();e&&T7(e),x7(),setTimeout(g7,3e3),setInterval(g7,3e4),console.log(`%c🔗 CONNECTED EXPERIENCE ACTIVO`,`font-size:14px;color:#4af2cc;font-weight:bold`),console.log(`Historial: ${$.history.length} | Logros: ${$5()}/${B5.length} | Lanzamientos: ${$.stats.launches}`)}function w7(){let e=$.preferences;e.theme&&(document.documentElement.setAttribute(`data-theme`,e.theme),s7(e.theme)),window.__BRUTAL_CORE__&&window.__BRUTAL_CORE__.audioEngine&&(window.__BRUTAL_CORE__.audioEngine.setEnabled(e.soundEnabled),window.__BRUTAL_CORE__.audioEngine.setVolume(e.soundVolume)),e.reducedMotion&&document.documentElement.classList.add(`reduce-motion`)}function T7(e){let t=document.getElementById(`velocity`),n=document.getElementById(`angle`),r=document.getElementById(`gravity`);t&&(t.value=e.velocity),n&&(n.value=e.angle),r&&(r.value=e.gravity),[t,n,r].forEach(e=>{e&&e.dispatchEvent(new Event(`input`,{bubbles:!0}))}),document.querySelectorAll(`.preset`).forEach(t=>{t.setAttribute(`aria-pressed`,t.dataset.gravity==e.gravity)}),E7(e)}function E7(e){let t=document.createElement(`div`);t.className=`shared-experiment-toast`,t.innerHTML=`
    <span class="toast-icon">🔗</span>
    <span>Experimento cargado desde enlace compartido: ${e.velocity}m/s, ${e.angle}°, ${e.gravity}m/s²</span>
    <button class="toast-dismiss" aria-label="Cerrar">✕</button>
  `,document.body.appendChild(t),Pi.fromTo(t,{y:-100,opacity:0},{y:0,opacity:1,duration:.5,ease:`back.out(1.7)`}),t.querySelector(`.toast-dismiss`).addEventListener(`click`,()=>{Pi.to(t,{y:-100,opacity:0,duration:.3,onComplete:()=>t.remove()})}),setTimeout(()=>{t.parentNode&&Pi.to(t,{y:-100,opacity:0,duration:.3,onComplete:()=>t.remove()})},6e3)}var D7=9.81,O7=0;function k7(){let e=document.querySelector(`.graph-wrap`),t=setInterval(()=>{let n=document.getElementById(`launchBtn`),r=document.getElementById(`trajectoryCanvas`),i=document.getElementById(`velocity`),a=document.getElementById(`angle`),o=document.getElementById(`gravity`),s=document.getElementById(`targetHeight`),c=document.getElementById(`targetTime`);if(n&&r){clearInterval(t),o&&(o.addEventListener(`input`,()=>{let e=parseFloat(o.value);e!==D7&&(a7(e),D7=e)}),D7=parseFloat(o.value)),s&&s.addEventListener(`input`,()=>o7()),c&&c.addEventListener(`input`,()=>o7()),n.addEventListener(`click`,()=>{n.textContent.includes(`Lanzar`)||n.textContent.includes(`Continuar`)?(O7++,window.dispatchEvent(new CustomEvent(`sim-launch`)),F5(),e?.classList.add(`is-active`),L5.play(`launch`),Pi.to(`.hero-art`,{x:`±=8`,y:`±=4`,duration:.15,repeat:3,yoyo:!0,ease:`rough({strength: 1, points: 10, taper: "out", randomize: true})`}),setTimeout(()=>L5.play(`fly`),300)):e?.classList.remove(`is-active`)});let r=window.resetAnimation;r&&(window.resetAnimation=function(...t){r.apply(this,t),e?.classList.remove(`is-active`),L5.play(`impact`),setTimeout(()=>{let e=e=>parseFloat((e||`0`).replace(`,`,`.`)),t=i?parseFloat(i.value):0,n=a?parseFloat(a.value):0,r=o?parseFloat(o.value):9.81,s=e(document.getElementById(`rangeResult`)?.textContent),c=e(document.getElementById(`heightResult`)?.textContent),l=e(document.getElementById(`timeResult`)?.textContent);i7({velocity:t,maxHeight:c,range:s,flightTime:l}),q5({velocity:t,angle:n,gravity:r,range:s,maxHeight:c,flightTime:l,timestamp:Date.now()})},100)});let l=0,u=window.render;u&&(window.render=function(...e){u.apply(this,e);let t=e=>parseFloat((e||`0`).replace(`,`,`.`)),n=t(document.getElementById(`liveTime`)?.textContent)/t(document.getElementById(`timeResult`)?.textContent);!isNaN(n)&&n>0&&(window.dispatchEvent(new CustomEvent(`sim-progress`,{detail:{progress:n}})),l<1&&n>=1&&L5.play(`success`),l=n)})}},100)}function A7(){document.querySelectorAll(`.btn`).forEach(e=>{e.addEventListener(`mousedown`,()=>Pi.to(e,{scale:.96,duration:.1})),e.addEventListener(`mouseup`,()=>{Pi.to(e,{scale:1,duration:.2,ease:`back.out(3)`}),L5.play(`click`)}),e.addEventListener(`mouseleave`,()=>Pi.to(e,{scale:1,duration:.2})),e.addEventListener(`mouseenter`,()=>L5.play(`hover`))});let e=null;document.querySelectorAll(`.how-card, .result-card, .member-card`).forEach(t=>{t.addEventListener(`mousemove`,e=>{let n=t.getBoundingClientRect(),r=(e.clientX-n.left)/n.width-.5,i=(e.clientY-n.top)/n.height-.5;Pi.to(t,{rotationY:r*8,rotationX:-i*8,transformPerspective:1e3,duration:.3,ease:`power2.out`})}),t.addEventListener(`mouseenter`,()=>{e||=(L5.play(`hover`),setTimeout(()=>e=null,300))}),t.addEventListener(`mouseleave`,()=>Pi.to(t,{rotationY:0,rotationX:0,duration:.5,ease:`elastic.out(1, 0.5)`}))}),document.querySelectorAll(`input[type="range"]`).forEach(e=>{e.addEventListener(`input`,()=>{e.querySelector(`::-webkit-slider-thumb`),Pi.to(e,{boxShadow:`0 0 20px #60e0ff66`,duration:.1}),clearTimeout(e._glowTimeout),e._glowTimeout=setTimeout(()=>Pi.to(e,{boxShadow:`none`,duration:.5}),300),e._slideSoundTimeout||=(L5.play(`slide`),setTimeout(()=>e._slideSoundTimeout=null,100))})}),document.querySelectorAll(`.nav-links a`).forEach(e=>{e.style.position=`relative`,e.style.overflow=`hidden`;let t=document.createElement(`span`);t.style.cssText=`
      position:absolute; bottom:0; left:0; width:100%; height:2px;
      background:linear-gradient(90deg,#60e0ff,#977aff);
      transform:scaleX(0); transform-origin:right;
      transition:transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    `,e.appendChild(t),e.addEventListener(`mouseenter`,()=>{t.style.transformOrigin=`left`,t.style.transform=`scaleX(1)`,L5.play(`hover`)}),e.addEventListener(`mouseleave`,()=>{t.style.transformOrigin=`right`,t.style.transform=`scaleX(0)`})})}function j7(){if(window.matchMedia(`(pointer: coarse)`).matches)return;let e=document.createElement(`div`);e.className=`brutal-cursor`,e.style.cssText=`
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
  `,e.appendChild(t);let n=0,r=0,i=0,a=0;document.addEventListener(`mousemove`,e=>{n=e.clientX,r=e.clientY});function o(){i+=(n-i)*.2,a+=(r-a)*.2,e.style.left=i+`px`,e.style.top=a+`px`,requestAnimationFrame(o)}o(),document.querySelectorAll(`a, button, .btn, input[type="range"], .preset, .sim-view, .how-card, .result-card, .member-card`).forEach(n=>{n.addEventListener(`mouseenter`,()=>{e.style.width=`56px`,e.style.height=`56px`,e.style.borderColor=`#977aff`,e.style.background=`rgba(151, 122, 255, 0.1)`,t.style.transform=`scale(1.5)`}),n.addEventListener(`mouseleave`,()=>{e.style.width=`32px`,e.style.height=`32px`,e.style.borderColor=`#60e0ff`,e.style.background=`transparent`,t.style.transform=`scale(1)`})})}function M7(e){let t=document.querySelector(`.hero`),n=document.querySelector(`.hero-rocket`),r=document.querySelector(`.starfield`);t&&n&&e.on(`scroll`,({scroll:e})=>{let i=t.getBoundingClientRect();if(i.bottom<0)return;let a=1-i.top/(i.height+window.innerHeight),o=Math.max(0,Math.min(1,a));Pi.set(n,{y:`+=${o*40}`,rotation:o*5,scale:1-o*.15}),r&&Pi.set(r,{y:o*100});let s=t.querySelector(`.hero-copy`);s&&Pi.set(s,{opacity:1-o*.6,y:o*30})})}function N7(e){let t=document.createElement(`div`);t.style.cssText=`
    position:fixed;top:0;left:0;height:3px;z-index:9999;
    background:linear-gradient(90deg,#60e0ff,#977aff,#4af2cc);
    transform-origin:left;transform:scaleX(0);
    box-shadow:0 0 20px #60e0ff,0 0 40px #977aff;
    pointer-events:none;
  `,document.body.appendChild(t),e.on(`scroll`,({scroll:e,limit:n})=>{let r=n>0?e/n:0;t.style.transform=`scaleX(${r})`})}function P7(){window.matchMedia(`(pointer: coarse)`).matches||document.querySelectorAll(`.btn, .preset, .graph-fit-btn`).forEach(e=>{let t=null;e.addEventListener(`mousemove`,n=>{t||=e.getBoundingClientRect();let r=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2;Pi.to(e,{x:r*.3,y:i*.3,duration:.3,ease:`power2.out`})}),e.addEventListener(`mouseleave`,()=>{t=null,Pi.to(e,{x:0,y:0,duration:.5,ease:`elastic.out(1, 0.5)`})})})}function F7(){let e=document.getElementById(`themeToggle`);if(!e)return;let t=localStorage.getItem(`theme`),n=window.matchMedia(`(prefers-color-scheme: dark)`).matches,r=t||(n?`dark`:`light`);document.documentElement.setAttribute(`data-theme`,r),e.setAttribute(`aria-pressed`,r===`dark`),s7(r),e.addEventListener(`click`,()=>{let t=document.documentElement.getAttribute(`data-theme`)===`dark`?`light`:`dark`;document.documentElement.setAttribute(`data-theme`,t),localStorage.setItem(`theme`,t),e.setAttribute(`aria-pressed`,t===`dark`),s7(t),window.dispatchEvent(new CustomEvent(`theme-change`,{detail:{theme:t}}))}),window.matchMedia(`(prefers-color-scheme: dark)`).addEventListener(`change`,t=>{if(!localStorage.getItem(`theme`)){let n=t.matches?`dark`:`light`;document.documentElement.setAttribute(`data-theme`,n),e.setAttribute(`aria-pressed`,n===`dark`),s7(n)}})}function I7(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}var L7=`vectorlab_onboarding_v1`,R7=`vectorlab_onboarding_completed`,z7=[{id:`welcome`,title:`Bienvenido a VECTOR LAB`,body:`Un laboratorio donde la física cobra vida. Ajusta variables, lanza proyectiles y descubre la matemática detrás de cada trayectoria.`,target:null,position:`center`,action:null,skipable:!0},{id:`controls`,title:`Tu panel de control`,body:`Aquí defines el experimento: velocidad, ángulo y gravedad. Mueve los sliders y verás cómo reacciona la simulación en tiempo real.`,target:`#simControls`,position:`right`,action:`highlight`,skipable:!1},{id:`direct-controls`,title:`Ajustes directos — ¡Magia pura!`,body:`¿Quieres que el proyectil alcance exactamente 100m de altura? Escribe el valor y la velocidad se calcula sola. Física inversa al instante.`,target:`.direct-controls`,position:`left`,action:`highlight`,skipable:!1},{id:`presets`,title:`Viaja a otros mundos`,body:`Tierra, Marte, Luna. Un click y la gravedad cambia. Observa cómo la misma velocidad produce trayectorias radicalmente distintas.`,target:`.presets`,position:`bottom`,action:`pulse`,skipable:!1},{id:`launch`,title:`El momento de verdad`,body:`Pulsa "Lanzar proyectil". Verás el cohete despegar, escucharás el despegue y la trayectoria se dibujará frente a tus ojos.`,target:`#launchBtn`,position:`top`,action:`pulse`,skipable:!1},{id:`results`,title:`Resultados que importan`,body:`Alcance, altura máxima, tiempo de vuelo. Cada número tiene su fórmula. Toca la tarjeta para ver el detalle.`,target:`.results-grid`,position:`top`,action:`highlight`,skipable:!0},{id:`sound`,title:`Física que se escucha`,body:`Despegue, vuelo, impacto. Cada evento tiene su sonido. Puedes silenciar o ajustar el volumen cuando quieras.`,target:`.sound-row`,position:`left`,action:`highlight`,skipable:!0},{id:`complete`,title:`¡Ya eres parte del laboratorio!`,body:`Tu progreso se guarda automáticamente. Vuelve cuando quieras: tus experimentos, logros e historial te esperan.`,target:null,position:`center`,action:`celebrate`,skipable:!0}],B7=0,V7=null,H7=null,U7=null,W7=!1;function G7(){V7=document.createElement(`div`),V7.className=`onboarding-overlay`,V7.innerHTML=`
    <div class="onboarding-spotlight"></div>
    <div class="onboarding-tooltip" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <button class="onboarding-skip" aria-label="Saltar guía">✕</button>
      <div class="onboarding-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${z7.length}" aria-valuenow="0">
        <div class="onboarding-progress-bar"></div>
      </div>
      <div class="onboarding-content">
        <h3 id="onboarding-title"></h3>
        <p id="onboarding-body"></p>
      </div>
      <div class="onboarding-actions">
        <button class="btn btn-ghost onboarding-prev" disabled>Anterior</button>
        <button class="btn btn-primary onboarding-next">Siguiente</button>
      </div>
    </div>
  `,document.body.appendChild(V7),H7=V7.querySelector(`.onboarding-spotlight`),U7=V7.querySelector(`.onboarding-tooltip`),V7.querySelector(`.onboarding-skip`).addEventListener(`click`,e9),V7.querySelector(`.onboarding-next`).addEventListener(`click`,Q7),V7.querySelector(`.onboarding-prev`).addEventListener(`click`,$7),document.addEventListener(`keydown`,K7)}function K7(e){W7&&(e.key===`Escape`&&e9(),(e.key===`ArrowRight`||e.key===`Enter`)&&Q7(),e.key===`ArrowLeft`&&$7())}function q7(e){if(e<0||e>=z7.length)return;B7=e;let t=z7[e];V7.querySelector(`.onboarding-progress`).setAttribute(`aria-valuenow`,e+1),V7.querySelector(`.onboarding-progress-bar`).style.width=`${(e+1)/z7.length*100}%`,V7.querySelector(`#onboarding-title`).textContent=t.title,V7.querySelector(`#onboarding-body`).textContent=t.body;let n=V7.querySelector(`.onboarding-prev`),r=V7.querySelector(`.onboarding-next`);n.disabled=e===0,r.textContent=e===z7.length-1?`Comenzar`:`Siguiente`,J7(t),Y7(t),X7(t),Pi.fromTo(U7,{opacity:0,y:20,scale:.95},{opacity:1,y:0,scale:1,duration:.4,ease:`power2.out`}),L5.play(`click`)}function J7(e){if(!e.target){U7.style.cssText=`top: 50%; left: 50%; transform: translate(-50%, -50%); max-width: 420px;`;return}let t=document.querySelector(e.target);if(!t){U7.style.cssText=`top: 50%; left: 50%; transform: translate(-50%, -50%); max-width: 420px;`;return}let n=t.getBoundingClientRect(),r,i;switch(e.position){case`top`:r=n.top-U7.offsetHeight-20,i=n.left+n.width/2-U7.offsetWidth/2;break;case`bottom`:r=n.bottom+20,i=n.left+n.width/2-U7.offsetWidth/2;break;case`left`:r=n.top+n.height/2-U7.offsetHeight/2,i=n.left-U7.offsetWidth-20;break;case`right`:r=n.top+n.height/2-U7.offsetHeight/2,i=n.right+20;break;default:r=n.top-U7.offsetHeight-20,i=n.left+n.width/2-U7.offsetWidth/2}r=Math.max(20,Math.min(r,window.innerHeight-U7.offsetHeight-20)),i=Math.max(20,Math.min(i,window.innerWidth-U7.offsetWidth-20)),U7.style.cssText=`top: ${r}px; left: ${i}px; transform: none; max-width: 420px;`}function Y7(e){if(!e.target){H7.style.opacity=`0`,H7.style.pointerEvents=`none`;return}let t=document.querySelector(e.target);if(!t){H7.style.opacity=`0`;return}let n=t.getBoundingClientRect();H7.style.cssText=`
    opacity: 1;
    pointer-events: none;
    top: ${n.top-8}px;
    left: ${n.left-8}px;
    width: ${n.width+16}px;
    height: ${n.height+16}px;
    border-radius: ${getComputedStyle(t).borderRadius||`12px`};
  `}function X7(e){let t=e.target?document.querySelector(e.target):null;if(document.querySelectorAll(`.onboarding-highlight, .onboarding-pulse`).forEach(e=>{e.classList.remove(`onboarding-highlight`,`onboarding-pulse`)}),t&&e.action)switch(e.action){case`highlight`:t.classList.add(`onboarding-highlight`);break;case`pulse`:t.classList.add(`onboarding-pulse`);break;case`celebrate`:Z7()}}function Z7(){window.__BRUTAL_CORE__&&window.__BRUTAL_CORE__.triggerLaunchParticles&&window.__BRUTAL_CORE__.triggerLaunchParticles(),L5.play(`success`)}function Q7(){B7<z7.length-1?q7(B7+1):t9()}function $7(){B7>0&&q7(B7-1)}function e9(){t9(!0)}function t9(e=!1){W7=!1,localStorage.setItem(R7,`true`),localStorage.setItem(L7,JSON.stringify({completed:!0,skipped:e,date:Date.now()})),document.querySelectorAll(`.onboarding-highlight, .onboarding-pulse`).forEach(e=>{e.classList.remove(`onboarding-highlight`,`onboarding-pulse`)}),Pi.to(V7,{opacity:0,duration:.3,ease:`power2.in`,onComplete:()=>{V7.remove(),document.removeEventListener(`keydown`,K7),e||n9()}})}function n9(){let e=document.createElement(`div`);e.className=`onboarding-welcome-back`,e.innerHTML=`
    <span class="welcome-icon">👋</span>
    <span>¡Bienvenido de nuevo! Tu laboratorio te espera.</span>
  `,document.body.appendChild(e),Pi.fromTo(e,{y:100,opacity:0},{y:0,opacity:1,duration:.5,ease:`back.out(1.7)`}),L5.play(`slide`),setTimeout(()=>{Pi.to(e,{y:100,opacity:0,duration:.3,ease:`power2.in`,onComplete:()=>e.remove()})},4e3)}function r9(){if(localStorage.getItem(R7)){setTimeout(n9,1500);return}let e=localStorage.getItem(L7);if(e){let t=JSON.parse(e);if(Date.now()-t.date>6048e5)localStorage.removeItem(L7);else{setTimeout(n9,1500);return}}setTimeout(()=>{G7(),W7=!0,q7(0)},1e3)}var i9=!1,a9=`history`,o9=document.getElementById(`dashboardPanel`),s9=document.getElementById(`dashboardToggle`),c9=document.getElementById(`dashboardClose`),l9=o9?.querySelector(`.dashboard-backdrop`),u9=o9?.querySelectorAll(`.dashboard-tab`),d9=o9?.querySelectorAll(`.dashboard-panel-content`),f9=document.getElementById(`historyList`),p9=document.getElementById(`historyCount`),m9=document.getElementById(`achievementsCount`),h9=document.getElementById(`achievementsGrid`),g9=document.getElementById(`progressFill`),_9=document.getElementById(`progressText`),v9=document.getElementById(`statsGrid`),y9=document.getElementById(`clearHistory`),b9=document.getElementById(`shareBtn`);function x9(){o9&&s9&&(s9.addEventListener(`click`,S9),c9?.addEventListener(`click`,w9),l9?.addEventListener(`click`,w9),u9?.forEach(e=>{e.addEventListener(`click`,()=>T9(e.dataset.tab))}),y9?.addEventListener(`click`,D9),b9?.addEventListener(`click`,O9),document.addEventListener(`keydown`,E9),G5(A9),A9())}function S9(){i9?w9():C9()}function C9(){i9=!0,o9.hidden=!1,s9.setAttribute(`aria-pressed`,`true`),document.body.style.overflow=`hidden`,Pi.fromTo(o9.querySelector(`.dashboard-content`),{opacity:0,y:30,scale:.97},{opacity:1,y:0,scale:1,duration:.4,ease:`cubic-bezier(0.16, 1, 0.3, 1)`}),Pi.fromTo(l9,{opacity:0},{opacity:1,duration:.3}),L5.play(`slide`),A9()}function w9(){i9=!1,s9.setAttribute(`aria-pressed`,`false`),document.body.style.overflow=``,Pi.to(o9.querySelector(`.dashboard-content`),{opacity:0,y:30,scale:.97,duration:.25,ease:`power2.in`,onComplete:()=>{o9.hidden=!0}}),Pi.to(l9,{opacity:0,duration:.2})}function T9(e){a9!==e&&(a9=e,u9?.forEach(t=>{let n=t.dataset.tab===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-selected`,n)}),d9?.forEach(t=>{let n=t.id===`panel-${e}`;t.classList.toggle(`active`,n),t.hidden=!n}),L5.play(`click`),A9())}function E9(e){if(i9){if(e.key===`Escape`)w9();else if(e.key===`ArrowRight`||e.key===`ArrowLeft`){let t=[`history`,`achievements`,`stats`],n=t.indexOf(a9)+(e.key===`ArrowRight`?1:-1);n<0&&(n=t.length-1),n>=t.length&&(n=0),T9(t[n])}}}function D9(){confirm(`¿Eliminar todo el historial? Esta acción no se puede deshacer.`)&&(X5(),L5.play(`click`))}function O9(){let e=d7({velocity:parseFloat(document.getElementById(`velocity`)?.value||50),angle:parseFloat(document.getElementById(`angle`)?.value||45),gravity:parseFloat(document.getElementById(`gravity`)?.value||9.81)});navigator.clipboard.writeText(e).then(()=>{k9()}).catch(()=>{prompt(`Copia este enlace:`,e)}),L5.play(`click`)}function k9(){let e=b9.innerHTML;b9.innerHTML=`
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
    <span class="btn-text">¡Copiado!</span>
  `,b9.style.borderColor=`var(--teal)`,setTimeout(()=>{b9.innerHTML=e,b9.style.borderColor=``},2e3)}function A9(){M9(),P9(),F9(),j9()}function j9(){let e=J5(),t=$5(),n=e.length+t;p9&&(p9.textContent=e.length),m9&&(m9.textContent=`${t}/12`);let r=s9?.querySelector(`.dashboard-badge`);r&&(r.textContent=n>99?`99+`:n,r.hidden=n===0)}function M9(){if(!f9)return;let e=J5();e.length===0?f9.innerHTML=`
      <div class="history-empty">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>
        <p>Tu historial está vacío</p>
        <span>Lanza tu primer proyectil para verlo aquí</span>
      </div>
    `:(f9.innerHTML=e.map(e=>`
    <div class="history-item" data-id="${e.id}" role="listitem">
      <div class="history-main">
        <div class="history-meta">
          <span><strong>${e.velocity}</strong> m/s</span>
          <span><strong>${e.angle}</strong>°</span>
          <span>${I9(e.gravity)}</span>
          <span>${L9(e.timestamp)}</span>
        </div>
      </div>
      <div class="history-results">
        <span><strong>${e.range?.toFixed(2)||`--`}</strong> m</span>
        <span><strong>${e.maxHeight?.toFixed(2)||`--`}</strong> m</span>
        <span><strong>${e.flightTime?.toFixed(2)||`--`}</strong> s</span>
      </div>
      <div class="history-actions">
        <button class="history-btn load-btn" title="Cargar experimento" aria-label="Cargar este experimento">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        </button>
        <button class="history-btn delete-btn" title="Eliminar" aria-label="Eliminar del historial">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
      </div>
    </div>
  `).join(``),f9.querySelectorAll(`.load-btn`).forEach((t,n)=>{t.addEventListener(`click`,()=>N9(e[n]))}),f9.querySelectorAll(`.delete-btn`).forEach((t,n)=>{t.addEventListener(`click`,()=>Y5(e[n].id))}))}function N9(e){let t=document.getElementById(`velocity`),n=document.getElementById(`angle`),r=document.getElementById(`gravity`);t&&(t.value=e.velocity),n&&(n.value=e.angle),r&&(r.value=e.gravity),[t,n,r].forEach(e=>{e&&e.dispatchEvent(new Event(`input`,{bubbles:!0}))}),document.querySelectorAll(`.preset`).forEach(t=>{t.setAttribute(`aria-pressed`,t.dataset.gravity==e.gravity)}),w9(),L5.play(`success`),R9(`Experimento cargado: ${e.velocity}m/s, ${e.angle}°, ${e.gravity}m/s²`)}function P9(){if(!h9||!g9||!_9)return;let e=Q5(),t=$5(),n=e.length;g9.style.width=`${t/n*100}%`,_9.textContent=`${t} de ${n} logros`,h9.innerHTML=e.map(e=>`
    <div class="achievement-card ${e.unlocked?``:`locked`}" role="listitem">
      <div class="achievement-icon">${e.icon}</div>
      <div class="achievement-info">
        <div class="achievement-name">${e.name}</div>
        <div class="achievement-desc">${e.desc}</div>
        ${e.unlocked?`<div class="achievement-date">Desbloqueado: ${L9(e.unlockedAt)}</div>`:``}
      </div>
    </div>
  `).join(``)}function F9(){if(!v9)return;let e=r7(),t=l7();v9.innerHTML=[{icon:`🚀`,label:`Lanzamientos`,value:e.launches},{icon:`📏`,label:`Altura máx.`,value:e.maxHeight.toFixed(1)+` m`},{icon:`🏹`,label:`Alcance máx.`,value:e.maxRange.toFixed(1)+` m`},{icon:`⏱`,label:`Tiempo máx.`,value:e.maxTime.toFixed(1)+` s`},{icon:`⚡`,label:`Velocidad máx.`,value:e.maxVelocity.toFixed(1)+` m/s`},{icon:`🎯`,label:`Ajustes directos`,value:e.directAdjustments},{icon:`🪐`,label:`Mundos visitados`,value:e.planetsVisited?.length||0},{icon:`📚`,label:`En historial`,value:e.historyCount},{icon:`🔗`,label:`Compartidos`,value:e.sharedCount},{icon:t.theme===`dark`?`🌙`:`☀️`,label:`Tema actual`,value:t.theme===`dark`?`Oscuro`:`Claro`},{icon:`🔊`,label:`Sonido`,value:t.soundEnabled?`Activado`:`Silenciado`},{icon:`👁`,label:`Visitas`,value:Math.floor((Date.now()-e.firstVisit)/864e5)+1+` días`}].map(e=>`
    <div class="stat-card">
      <div class="stat-icon">${e.icon}</div>
      <div class="stat-value">${e.value}</div>
      <div class="stat-label">${e.label}</div>
    </div>
  `).join(``)}function I9(e){return{9.81:`🌍 Tierra`,3.71:`🔴 Marte`,1.62:`🌙 Luna`}[e]||`${e} m/s²`}function L9(e){return e?new Date(e).toLocaleDateString(`es-ES`,{day:`2-digit`,month:`2-digit`,hour:`2-digit`,minute:`2-digit`}):`--`}function R9(e){let t=document.createElement(`div`);t.className=`shared-experiment-toast`,t.style.top=`80px`,t.innerHTML=`
    <span class="toast-icon">✓</span>
    <span>${e}</span>
  `,document.body.appendChild(t),Pi.fromTo(t,{opacity:0,y:-20},{opacity:1,y:0,duration:.4,ease:`back.out(1.7)`}),setTimeout(()=>{Pi.to(t,{opacity:0,y:-20,duration:.3,onComplete:()=>t.remove()})},4e3)}Pi.registerPlugin($s);var z9=new v({duration:1.4,easing:e=>1-(1-e)**4,smooth:!0,smoothTouch:!1,lerp:.08});function B9(e){z9.raf(e),requestAnimationFrame(B9)}requestAnimationFrame(B9),z9.on(`scroll`,$s.update),Pi.ticker.add(e=>z9.raf(e*1e3)),Pi.ticker.lagSmoothing(0),(async function(){F7(),I7()?document.documentElement.classList.add(`reduce-motion`):(new z_,V_(I7),new H_,await P5(),I5(),A7(),j7(),M7(z9),N7(z9),P7(),R5(),k7(),C7(),x9(),r9(),console.log(`%c🚀 BRUTAL CORE ACTIVO`,`font-size:16px;color:#60e0ff;font-weight:bold`),console.log(`%cThree.js + tsParticles + Lenis + GSAP + Web Audio`,`color:#977aff`))})(),window.__BRUTAL_CORE__={audioEngine:L5,lenis:z9,gsap:Pi,ScrollTrigger:$s,triggerLaunchParticles:F5,connected:{addToHistory:q5,getHistory:J5,removeFromHistory:Y5,clearHistory:X5,loadExperiment:Z5,getAchievements:Q5,getUnlockedCount:$5,getStats:r7,recordLaunch:i7,recordPlanetVisit:a7,recordDirectAdjustment:o7,recordThemeChange:s7,recordShare:c7,getPreferences:l7,setPreference:u7,createShareUrl:d7,parseShareUrl:f7,getSharedExperiments:p7,checkHints:g7,dismissAllHints:v7}};export{e0 as A,_1 as B,h0 as C,r0 as D,$1 as E,j1 as F,s1 as G,x1 as H,M1 as I,$_ as J,Z_ as K,y1 as L,W1 as M,H1 as N,n0 as O,B1 as P,D1 as R,I0 as S,X1 as T,m1 as U,Z as V,u1 as W,t1 as X,e1 as Y,Q_ as Z,ny as _,wy as a,Vv as b,Ty as c,Ay as d,Oy as f,iy as g,gy as h,Cy as i,t0 as j,q1 as k,jy as l,vy as m,L2 as n,Ey as o,by as p,r1 as q,qy as r,Dy as s,z2 as t,ky as u,Zv as v,u0 as w,X0 as x,Uv as y,E1 as z};