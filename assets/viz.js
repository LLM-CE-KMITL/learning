/* shared helpers for the advanced/ pages */
var $=function(i){return document.getElementById(i)};
function f(x,d){return x.toFixed(d)}
function sn(v,d){return (v<0?'\u2212':'')+Math.abs(v).toFixed(d)}
var sg=sn;
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gauss(r){var u=1-r(),v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
