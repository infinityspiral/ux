"use strict";/* ================================================================
   Homepage hero: the city has bad weather until Chris shows up. At the
   top of the page the avatar and Hello card make their entrance while
   the weather stops and the sky clears. Scrolling down sends them away
   and the sky darkens again; returning to the top plays the entrance
   again. Rain and snow take turns each time the sky darkens, also from
   one visit to the next.

   Both are drawn on one canvas between the background image and the
   card. It pauses while the hero is off screen. With reduced motion the
   card stays put and the weather is a still picture. The overcast tint
   and the .is-away styles are in the SCSS (_elements-logo--priority.scss
   and _animations.scss).
   ================================================================ */(function(){var a=Math.PI,b=Math.max,c=Math.min,d=Math.round;// Every drop or flake has a random rank from 0 to 1 and falls only while the weather is above it,
// so it thins out and builds up bit by bit. endS is how long the last ones need to finish.
function e(a,b,c){return a===D&&b.rank<(C*t-c)/(t-c)}// One item per `per` px² of area.
function f(a,b,c){for(var e,f=[],g=d(a/b),h=0;h<g;h++)e=c(),e.rank=Math.random(),f.push(e);return f}// Rain: slanted streaks at three depths, plus small rings where drops land on the streets.
// Starts with rain, then takes turns. The last one is saved so page loads take turns too.
function g(){var a=D&&D.name;try{a=a||window.localStorage.getItem("heroWeather")}catch(a){}D="rain"===a?F:E,r.setAttribute("data-weather",D.name);try{window.localStorage.setItem("heroWeather",D.name)}catch(a){}}function h(){G.forEach(function(a){return a.fill()})}function i(){// Eases between the sunny image (0) and overcast (1).
r.style.setProperty("--overcast",(C*C*(3-2*C)).toFixed(3)),q.clearRect(0,0,w,x),G.forEach(function(a){a.isActive()&&a.draw()})}function j(a){// A long gap (tab in the background) counts as one short step. The first frame can be stamped
// slightly before update() ran, so never step backwards.
var d=b(0,c((a-B)/1e3,.1));B=a,C=z?c(C+d/u,1):b(C-d/t,0),G.forEach(function(a){(a===D||a.isActive())&&a.move(d)}),i(),(z||0<C||G.some(function(a){return a.isActive()}))&&(A=window.requestAnimationFrame(j))}function k(){C=1,h(),i()}function l(){window.cancelAnimationFrame(A);w&&x&&(v.matches?k():y?(B=window.performance.now(),A=window.requestAnimationFrame(j)):z&&k())}function m(){z=!0,g(),r.classList.add("is-away"),l()}function n(){// Dropping the animations for one layout pass makes them play from the start.
z=!1,r.classList.add("is-reset"),r.classList.remove("is-away"),r.getBoundingClientRect(),r.classList.remove("is-reset"),l()}function o(){if(x){var a=window.pageYOffset;if(v.matches)z&&n();else if(z)8>=a&&n();else{// On short screens the card stays until it has been scrolled fully into view.
var c=s.getBoundingClientRect().bottom+a-window.innerHeight;a>b(24,c)&&m()}}}var p=document.querySelector(".hero-weather"),q=p&&p.getContext&&p.getContext("2d");if(q&&"ResizeObserver"in window&&"IntersectionObserver"in window){// Time for the weather to stop and the sky to clear, and for both to come back.
// Scroll positions (px) that count as leaving and as being back at the top.
// 1 is full weather under a dark sky, 0 is clear and sunny.
// The kind of weather now, rain or snow. The other one may still be finishing.
// Snow: three depths of flakes that sway as they drift down. They fall too slowly to land before
// the sky clears, so they melt in the air.
var r=p.parentNode,s=r.querySelector(".hero-intro"),t=4.5,u=1.5,v=window.matchMedia("(prefers-reduced-motion: reduce)"),w=0,x=0,y=!1,z=!1,A=0,B=0,C=1,D=null,E=function(){function b(a){return a.x=Math.random()*w,a.y=x*(j+Math.random()*(1-j)),a}function d(a){return a.on}// Sideways drift per pixel fallen.
var g=-.16,h=[{speed:620,length:14,width:1,alpha:.45,per:2400},{speed:900,length:24,width:1.3,alpha:.55,per:4500},{speed:1250,length:40,width:1.8,alpha:.6,per:13e3}],i=.4,j=.52,k=1.4,l=[],m=[],n={name:"rain",fill:function(){l=h.map(function(a){return f(w*x,a.per,function(){return{x:Math.random()*w,y:Math.random()*(x+a.length),vary:.8+.4*Math.random()}})}),m=f(w*x*(1-j),8000,function(){return b({age:Math.random()*i})}),l.concat([m]).forEach(function(a){return a.forEach(function(a){a.on=e(n,a,k)})})},move:function move(a){h.forEach(function(b,c){l[c].forEach(function(c){if(c.on){var d=b.speed*c.vary*a;if(c.y+=d,c.x+=d*g,0>c.x&&(c.x+=w),c.y-b.length*c.vary<=x)return}c.on=e(n,c,k),c.y=0,c.x=Math.random()*w})}),m.forEach(function(c){c.age+=a,c.on&&c.age<=i||(c.on=e(n,c,k),b(c).age=0)})},draw:function(){q.lineCap="round",h.forEach(function(a,b){q.beginPath(),l[b].forEach(function(b){if(b.on){var c=a.length*b.vary;q.moveTo(b.x,b.y),q.lineTo(b.x-c*g,b.y-c)}}),q.lineWidth=a.width,q.strokeStyle="rgba(226, 238, 250, ".concat(a.alpha,")"),q.stroke()}),q.lineWidth=1,m.forEach(function(b){if(b.on){// Rings lower in the picture are closer, so they are larger.
var d=c(b.age/i,1),e=(1+5*d)*(.5+b.y/x);q.beginPath(),q.ellipse(b.x,b.y,e,.4*e,0,0,2*a),q.strokeStyle="rgba(226, 238, 250, ".concat(.7*(1-d),")"),q.stroke()}})},isActive:function isActive(){return m.some(d)||l.some(function(a){return a.some(d)})}};// Far to near. speed and length are in px.
// Streets and river start about halfway down the image.
// The last drops need this long to reach the ground.
return n}(),F=function(){// Sideways drift per pixel fallen.
var d=[{speed:40,radius:1.5,sway:6,alpha:.75,per:1e3},{speed:70,radius:2.1,sway:12,alpha:.85,per:2100},{speed:110,radius:3.4,sway:20,alpha:.95,per:7e3}],g=.9,h=[],i={name:"snow",fill:function(){h=d.map(function(b){return f(w*x,b.per,function(){return{x:Math.random()*w,y:Math.random()*x,vary:.7+.6*Math.random(),phase:2*(Math.random()*a)}})}),h.forEach(function(a){return a.forEach(function(a){a.size=e(i,a,g)?1:0})})},move:function move(a){var f=a/g;d.forEach(function(d,j){// Far enough outside the hero that wrapping around is never seen.
var k=d.sway+2*d.radius;h[j].forEach(function(h){h.size=e(i,h,g)?c(h.size+f,1):b(h.size-f,0);var j=d.speed*h.vary*a;h.phase+=1.4*a*h.vary,h.y+=j,h.x+=j*-.2,h.x<-k&&(h.x+=w+2*k),h.y>x+k&&(h.y=-k,h.x=Math.random()*w)})})},draw:function(){d.forEach(function(b,c){q.beginPath(),h[c].forEach(function(c){var d=Math.sin;if(c.size){var e=c.x+d(c.phase)*b.sway,f=b.radius*c.vary*c.size;q.moveTo(e+f,c.y),q.arc(e,c.y,f,0,2*a)}}),q.fillStyle="rgba(255, 255, 255, ".concat(b.alpha,")"),q.fill()})},isActive:function isActive(){return h.some(function(a){return a.some(function(a){return a.size})})}};// Far to near. speed, radius and sway are in px.
// Time for one flake to melt or appear.
return i}(),G=[E,F];g(),new window.ResizeObserver(function(){var a=c(window.devicePixelRatio||1,2);w=p.clientWidth,x=p.clientHeight,p.width=d(w*a),p.height=d(x*a),q.setTransform(a,0,0,a,0,0),h(),l(),o()}).observe(p),new window.IntersectionObserver(function(a){y=a[a.length-1].isIntersecting,l()}).observe(p),window.addEventListener("scroll",o,{passive:!0}),v.addEventListener&&v.addEventListener("change",function(){o(),l()})}})();
//# sourceMappingURL=hero-weather.js.map