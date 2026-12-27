"use strict";/* ================================================================
   Homepage hero: it rains on the city until Chris shows up. At the top
   of the page the avatar and Hello card make their entrance while the
   rain stops and the sky clears. Scrolling down sends them away and the
   rain comes back; returning to the top plays the entrance again.

   The rain is drawn on a canvas between the background image and the
   card: three depths of slanted streaks, plus small rings where drops
   land on the streets. It pauses while the hero is off screen. With
   reduced motion the card stays put and the rain is a still picture.
   The overcast tint and the .is-away styles are in the SCSS
   (_elements-logo--priority.scss and _animations.scss).
   ================================================================ */(function(){var a=Math.max,b=Math.min,c=Math.round;// Every drop and splash has a random rank from 0 to 1 and falls only while the rain is above it,
// so the rain thins out and builds up drop by drop.
function d(a){return a.rank<(J*x-z)/(x-z)}function e(a){return a.x=Math.random()*B,a.y=C*(w+Math.random()*(1-w)),a}function f(a,b){for(var c,e=[],f=0;f<a;f++)c=b(),c.rank=Math.random(),c.on=d(c),e.push(c);return e}function g(){D=u.map(function(a){return f(c(B*C/a.per),function(){return{x:Math.random()*B,y:Math.random()*(C+a.length),vary:.8+.4*Math.random()}})}),E=f(c(B*C*(1-w)/8000),function(){return e({age:Math.random()*v})})}function h(a){u.forEach(function(b,c){D[c].forEach(function(c){if(c.on){var e=b.speed*c.vary*a;if(c.y+=e,c.x+=e*t,0>c.x&&(c.x+=B),c.y-b.length*c.vary<=C)return}c.on=d(c),c.y=0,c.x=Math.random()*B})}),E.forEach(function(b){b.age+=a;b.on&&b.age<=v||(b.on=d(b),e(b).age=0)})}function i(){// Eases between the sunny image (0) and overcast (1).
r.style.setProperty("--overcast",(J*J*(3-2*J)).toFixed(3)),q.clearRect(0,0,B,C),q.lineCap="round",u.forEach(function(a,b){q.beginPath(),D[b].forEach(function(b){if(b.on){var c=a.length*b.vary;q.moveTo(b.x,b.y),q.lineTo(b.x-c*t,b.y-c)}}),q.lineWidth=a.width,q.strokeStyle="rgba(226, 238, 250, ".concat(a.alpha,")"),q.stroke()}),q.lineWidth=1,E.forEach(function(a){var c=Math.PI;if(a.on){// Rings lower in the picture are closer, so they are larger.
var d=b(a.age/v,1),e=(1+5*d)*(.5+a.y/C);q.beginPath(),q.ellipse(a.x,a.y,e,.4*e,0,0,2*c),q.strokeStyle="rgba(226, 238, 250, ".concat(.7*(1-d),")"),q.stroke()}})}function j(a){return a.on}function k(c){// A long gap (tab in the background) counts as one short step. The first frame can be stamped
// slightly before update() ran, so never step backwards.
var d=a(0,b((c-I)/1e3,.1));I=c,J=G?b(J+d/y,1):a(J-d/x,0),h(d),i(),(G||0<J||E.some(j)||D.some(function(a){return a.some(j)}))&&(H=window.requestAnimationFrame(k))}function l(){window.cancelAnimationFrame(H);B&&C&&(A.matches?(J=1,g(),i()):F?(I=window.performance.now(),H=window.requestAnimationFrame(k)):G&&(J=1,g(),i()))}function m(){G=!0,r.classList.add("is-away"),l()}function n(){// Dropping the animations for one layout pass makes them play from the start.
G=!1,r.classList.add("is-reset"),r.classList.remove("is-away"),r.getBoundingClientRect(),r.classList.remove("is-reset"),l()}function o(){if(C){var b=window.pageYOffset;if(A.matches)G&&n();else if(G)8>=b&&n();else{// On short screens the card stays until it has been scrolled fully into view.
var c=s.getBoundingClientRect().bottom+b-window.innerHeight;b>a(24,c)&&m()}}}var p=document.querySelector(".hero-rain"),q=p&&p.getContext&&p.getContext("2d");if(q&&"ResizeObserver"in window&&"IntersectionObserver"in window){// Sideways drift per pixel fallen.
// Far to near. speed and length are in px, per is hero area (px²) per drop.
// Streets and river start about halfway down the image.
// Time for the rain to stop and the sky to clear, and for both to come back.
// The last drops need this long to reach the ground, so new ones stop that much earlier.
// Scroll positions (px) that count as leaving and as being back at the top.
// 1 is full rain under a dark sky, 0 is dry and sunny.
var r=p.parentNode,s=r.querySelector(".hero-intro"),t=-.16,u=[{speed:620,length:14,width:1,alpha:.45,per:2400},{speed:900,length:24,width:1.3,alpha:.55,per:4500},{speed:1250,length:40,width:1.8,alpha:.6,per:13e3}],v=.4,w=.52,x=7.5,y=1.5,z=1.4,A=window.matchMedia("(prefers-reduced-motion: reduce)"),B=0,C=0,D=[],E=[],F=!1,G=!1,H=0,I=0,J=1;new window.ResizeObserver(function(){var a=b(window.devicePixelRatio||1,2);B=p.clientWidth,C=p.clientHeight,p.width=c(B*a),p.height=c(C*a),q.setTransform(a,0,0,a,0,0),g(),l(),o()}).observe(p),new window.IntersectionObserver(function(a){F=a[a.length-1].isIntersecting,l()}).observe(p),window.addEventListener("scroll",o,{passive:!0}),A.addEventListener&&A.addEventListener("change",function(){o(),l()})}})();