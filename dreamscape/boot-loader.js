/* boot-loader.js — the ONE place that decides which files make up the game and which build they belong to.
   - Reads build.json (always fetched fresh) so every script, style, model and manifest is requested with the same ?v=, never a mix of old and new.
   - When the build changes, clears leftover browser caches and service workers, and resets temporary state (open scenes, visits) while keeping all progress.
   - To release: change the number in build.json (or run: node tools/bump-build.mjs). To add a script: add its name to FILES below. index.html and tester.html never change. */
(function(){"use strict";
var BUILD="dev";
try{var x=new XMLHttpRequest();x.open("GET","build.json?"+Date.now(),false);x.setRequestHeader("Cache-Control","no-cache");x.send();if(x.status===200||(x.status===0&&x.responseText))BUILD=String(JSON.parse(x.responseText).build||BUILD)}catch(e){BUILD=String(Date.now())}
window.DS_BUILD=BUILD;
try{var K="dreamscape_panchabhuta_v1",prev=localStorage.getItem("ds_build");
 if(prev!==BUILD){var raw=localStorage.getItem(K);if(raw){var s=JSON.parse(raw);s.view="system";s.visit=null;if(s.cont&&typeof s.cont!=="object")delete s.cont;if(s.guru&&!Array.isArray(s.guru.proj))s.guru.proj=[];if(s.archProj&&!Array.isArray(s.archProj.pend))s.archProj.pend=[];s.build=BUILD;localStorage.setItem(K,JSON.stringify(s))}
  localStorage.setItem("ds_build",BUILD);
  if(window.caches&&caches.keys)caches.keys().then(function(k){k.forEach(function(n){caches.delete(n)})});
  if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations)navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(g){g.unregister()})})}}catch(e){}
var FILES=["game.js", "extras.js", "story.js", "agency.js", "tamasi.js", "city.js", "endgame.js", "diplomacy.js", "guide.js", "realm.js", "physics.js", "economy.js", "waterways.js", "orbit.js", "maps.js", "resist.js", "moons.js", "lore.js", "ui.js", "capital.js", "facilities.js", "voice.js", "vehicles.js", "governance.js", "interiors-moons-charter.js", "guidance-architect.js", "Gurukul.js", "gurukul-lectures.js", "gurukul-library.js", "city-architect.js", "roads-highways.js", "traffic-signals.js", "street-life.js", "sensor-doors.js", "world-maps.js", "asset-loader.js", "model-placer.js", "voice-pack.js", "walk-surfaces.js", "walk-collision.js", "smooth-performance.js"];
document.write('<link rel="stylesheet" href="style.css?v='+BUILD+'">');
window.DS_BOOT={files:FILES,loadGame:function(){
 var w=function(src){document.write('<script src="'+src+'?v='+BUILD+'"><\/script>')};
 w("three.min.js");
 document.write('<script>window.THREE||document.write(\'<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\\/script>\')<\/script>');
 FILES.forEach(w)}};
})();
