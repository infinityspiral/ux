"use strict";/* ================================================================
   Homepage hero: it snows on the city until Chris shows up. At the top
   of the page the avatar and Hello card make their entrance while the
   snow stops and the sky clears. Scrolling down sends them away and the
   snow comes back; returning to the top plays the entrance again.

   The snow is drawn on a canvas between the background image and the
   card: three depths of flakes that sway as they drift down. They fall
   too slowly to land before the sky clears, so they melt in the air. It
   pauses while the hero is off screen. With reduced motion the card
   stays put and the snow is a still picture. The overcast tint and the
   .is-away styles are in the SCSS (_elements-logo--priority.scss and
   _animations.scss).
   ================================================================ */(function(){var a=Math.max,b=Math.min,c=Math.PI,d=Math.round;// Every flake has a random rank from 0 to 1 and shows only while the snow is above it,
// so the snow thins out and builds up flake by flake.
function e(a){return a.rank<(F*t-v)/(t-v)}function f(){A=s.map(function(a){for(var b,f=[],g=d(x*z/a.per),h=0;h<g;h++)// 0 is melted, 1 is full size.
b={x:Math.random()*x,y:Math.random()*z,vary:.7+.6*Math.random(),phase:2*(Math.random()*c),rank:Math.random()},b.size=e(b)?1:0,f.push(b);return f})}function g(c){s.forEach(function(d,f){// Far enough outside the hero that wrapping around is never seen.
var g=d.sway+2*d.radius;A[f].forEach(function(f){var h=c/v;f.size=e(f)?b(f.size+h,1):a(f.size-h,0);var i=d.speed*f.vary*c;f.phase+=1.4*c*f.vary,f.y+=i,f.x+=i*r,f.x<-g&&(f.x+=x+2*g),f.y>z+g&&(f.y=-g,f.x=Math.random()*x)})})}function h(){// Eases between the sunny image (0) and overcast (1).
p.style.setProperty("--overcast",(F*F*(3-2*F)).toFixed(3)),o.clearRect(0,0,x,z),s.forEach(function(a,b){o.beginPath(),A[b].forEach(function(b){var d=Math.sin;if(b.size){var e=b.x+d(b.phase)*a.sway,f=a.radius*b.vary*b.size;o.moveTo(e+f,b.y),o.arc(e,b.y,f,0,2*c)}}),o.fillStyle="rgba(255, 255, 255, ".concat(a.alpha,")"),o.fill()})}function i(c){// A long gap (tab in the background) counts as one short step. The first frame can be stamped
// slightly before update() ran, so never step backwards.
var d=a(0,b((c-E)/1e3,.1));E=c,F=C?b(F+d/u,1):a(F-d/t,0),g(d),h(),(C||0<F||A.some(function(a){return a.some(function(a){return a.size})}))&&(D=window.requestAnimationFrame(i))}function j(){window.cancelAnimationFrame(D);x&&z&&(w.matches?(F=1,f(),h()):B?(E=window.performance.now(),D=window.requestAnimationFrame(i)):C&&(F=1,f(),h()))}function k(){C=!0,p.classList.add("is-away"),j()}function l(){// Dropping the animations for one layout pass makes them play from the start.
C=!1,p.classList.add("is-reset"),p.classList.remove("is-away"),p.getBoundingClientRect(),p.classList.remove("is-reset"),j()}function m(){if(z){var b=window.pageYOffset;if(w.matches)C&&l();else if(C)8>=b&&l();else{// On short screens the card stays until it has been scrolled fully into view.
var c=q.getBoundingClientRect().bottom+b-window.innerHeight;b>a(24,c)&&k()}}}var n=document.querySelector(".hero-snow"),o=n&&n.getContext&&n.getContext("2d");if(o&&"ResizeObserver"in window&&"IntersectionObserver"in window){// Sideways drift per pixel fallen.
// Far to near. speed, radius and sway are in px, per is hero area (px²) per flake.
// Time for the snow to stop and the sky to clear, and for both to come back.
// Time for one flake to melt or appear.
// Scroll positions (px) that count as leaving and as being back at the top.
// 1 is full snow under a dark sky, 0 is clear and sunny.
var p=n.parentNode,q=p.querySelector(".hero-intro"),r=-.2,s=[{speed:40,radius:1.5,sway:6,alpha:.75,per:1e3},{speed:70,radius:2.1,sway:12,alpha:.85,per:2100},{speed:110,radius:3.4,sway:20,alpha:.95,per:7e3}],t=7.5,u=1.5,v=.9,w=window.matchMedia("(prefers-reduced-motion: reduce)"),x=0,z=0,A=[],B=!1,C=!1,D=0,E=0,F=1;new window.ResizeObserver(function(){var a=b(window.devicePixelRatio||1,2);x=n.clientWidth,z=n.clientHeight,n.width=d(x*a),n.height=d(z*a),o.setTransform(a,0,0,a,0,0),f(),j(),m()}).observe(n),new window.IntersectionObserver(function(a){B=a[a.length-1].isIntersecting,j()}).observe(n),window.addEventListener("scroll",m,{passive:!0}),w.addEventListener&&w.addEventListener("change",function(){m(),j()})}})();