"use strict";/* ================================================================
   Homepage project cards: each card waits on its screenshot side and
   turns over to its front, one after another, as it scrolls into view.
   Plays once per card. Without JS or with reduced motion the cards
   simply sit on their front side.
   ================================================================ */(function(){function a(a){// Queue behind any card still waiting its turn, so rows that arrive together stay in order.
var b=Date.now(),c=Math.max(b,d);d=c+140,setTimeout(function(){a.classList.add("is-dealing"),a.classList.remove("is-waiting"),setTimeout(function(){return a.classList.remove("is-dealing")},700)},c-b)}var b=window.matchMedia("(prefers-reduced-motion: reduce)");// Matches the .is-dealing transition in _elements-logo--priority.scss.
if(!b.matches&&"IntersectionObserver"in window){var c=Array.prototype.slice.call(document.querySelectorAll("a.project-flip")),d=0,e=new window.IntersectionObserver(function(b){b.filter(function(a){return a.isIntersecting}).sort(function(d,a){return c.indexOf(d.target)-c.indexOf(a.target)}).forEach(function(b){e.unobserve(b.target),a(b.target)})},{threshold:.4});c.forEach(function(a){a.classList.add("is-waiting"),e.observe(a)})}})();
