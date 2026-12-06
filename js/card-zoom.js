"use strict";/* ================================================================
   Homepage project cards: on desktop, a click zooms the card toward
   the viewer while the page fades out, then the project page opens
   and fades in (see the page-enter flag set in _header.pug).
   ================================================================ */(function(){function a(){g&&(g.classList.remove("is-launching"),g.style.transform="",g=null),f&&f.classList.remove("is-visible"),h&&h.classList.remove("is-zoom-host"),document.documentElement.classList.remove("is-card-launching")}// Fetch the project page as soon as the pointer or focus reaches a card, so it is ready to
// paint the moment the zoom hands over.
function b(a){if(!i.has(a)){i.add(a);var b=document.createElement("link");b.rel="prefetch",b.href=a,document.head.appendChild(b)}}var c=window.matchMedia("(hover: hover) and (min-width: 992px)"),d=window.matchMedia("(prefers-reduced-motion: reduce)"),f=null,g=null,h=null,i=new Set;// Navigate once the card fills the screen and has washed to the page colour: the browser
// holds that plain frame until the next page paints, and that page fades in from it.
// Coming back with the Back button can restore this page from the cache mid-zoom.
document.querySelectorAll("a.project-flip").forEach(function(a){a.addEventListener("pointerenter",function(){c.matches&&b(a.href)}),a.addEventListener("focus",function(){return b(a.href)}),a.addEventListener("click",function(i){var e=Math.max;// Let new-tab / new-window clicks, touch screens and reduced motion behave normally.
if(!(0!==i.button||i.metaKey||i.ctrlKey||i.shiftKey||i.altKey)&&!(!c.matches||d.matches||g)){i.preventDefault(),h=a.closest(".content")||document.body,f||(f=document.createElement("div"),f.className="card-zoom-veil"),h.appendChild(f),h.classList.add("is-zoom-host");// Move the card to the middle of the screen and grow it until it covers the whole
// viewport (with a little spare, so no edge or rounded corner shows).
var j=a.getBoundingClientRect(),k=window.innerWidth/2-(j.left+j.width/2),l=window.innerHeight/2-(j.top+j.height/2),m=1.08*e(window.innerWidth/j.width,window.innerHeight/j.height);g=a,document.documentElement.classList.add("is-card-launching"),a.classList.add("is-launching"),void a.offsetWidth,a.style.transform="translate(".concat(k,"px, ").concat(l,"px) scale(").concat(m,")"),f.classList.add("is-visible");try{sessionStorage.setItem("pageEnter","1")}catch(a){}var n=a.href;b(n),setTimeout(function(){window.location.href=n},560)}})}),window.addEventListener("pageshow",a)})();
