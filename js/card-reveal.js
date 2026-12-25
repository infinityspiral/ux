"use strict";/* ================================================================
   Homepage project cards: dealt onto the page like playing cards. As
   cards scroll into view they fly in one after another from a deck
   just above the middle of the screen, spin into place, and turn over
   to their front. Plays once per card. Desktop only: on phones and
   tablets, without JS or with reduced motion the cards simply sit on
   their front side.
   ================================================================ */(function(){function a(a){// Measured at the moment of the deal, so scrolling while cards wait doesn't move the deck.
var b=a.getBoundingClientRect(),c=document.documentElement.clientWidth/2-(b.left+b.width/2),d=-b.bottom-40,e=-1>c?-50:1<c?50:24;// Cards bound for the left spin one way, cards for the right the other.
a.animate([{transform:"translate(".concat(c,"px, ").concat(d,"px) rotate(").concat(e,"deg) scale(1.08)"),easing:"cubic-bezier(0.15, 0.7, 0.3, 1)"},{transform:"translate(0, 0) rotate(".concat(-e/20,"deg) scale(1.02)"),offset:.8,easing:"ease-out"},{transform:"none"}],{duration:600})}function b(b){// Queue behind any card still waiting its turn, so rows that arrive together stay in order.
var c=Date.now(),d=Math.max(c,f);f=d+130,setTimeout(function(){// Keyboard focus may already have shown this card.
b.classList.contains("is-waiting")&&(a(b),b.classList.add("is-dealing"),b.classList.remove("is-waiting"),setTimeout(function(){return b.classList.remove("is-dealing")},750))},d-c)}var c=window.matchMedia("(hover: hover) and (min-width: 992px)"),d=window.matchMedia("(prefers-reduced-motion: reduce)");// Fly-in plus the end of the turn (0.25s delay + 0.5s) in _elements-logo--priority.scss.
// Same desktop test as card-zoom.js.
if(c.matches&&!d.matches&&"IntersectionObserver"in window&&Element.prototype.animate){var e=Array.prototype.slice.call(document.querySelectorAll("a.project-flip")),f=0,g=new window.IntersectionObserver(function(a){a.filter(function(a){return a.isIntersecting}).sort(function(c,a){return e.indexOf(c.target)-e.indexOf(a.target)}).forEach(function(a){g.unobserve(a.target),b(a.target)})},{threshold:.4});e.forEach(function(a){a.classList.add("is-waiting"),g.observe(a),a.addEventListener("focus",function(){g.unobserve(a),a.classList.remove("is-waiting")})})}})();
