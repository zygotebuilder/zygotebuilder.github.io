/* build-guard.js — runs first. Every release has a build id. Scripts are loaded with that id (so a browser never mixes old and new
   files), and when a saved game was made by a different build its temporary state (open scenes, visits, half-finished moves) is cleared
   while all progress is kept. */
(()=>{const BUILD="2026-12-18d";window.DS_BUILD=BUILD;
try{const K="dreamscape_panchabhuta_v1",prev=localStorage.getItem("ds_build");
 if(prev!==BUILD){const raw=localStorage.getItem(K);if(raw){const s=JSON.parse(raw);s.view="system";s.visit=null;if(s.cont&&typeof s.cont!=="object")delete s.cont;if(s.guru&&!Array.isArray(s.guru.proj))s.guru.proj=[];if(s.archProj&&!Array.isArray(s.archProj.pend))s.archProj.pend=[];s.build=BUILD;localStorage.setItem(K,JSON.stringify(s))}localStorage.setItem("ds_build",BUILD)}}catch(e){}
})();
