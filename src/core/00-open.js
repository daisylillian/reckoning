(function(){
"use strict";
document.documentElement.lang="en-GB";
/* inside a claude.ai artifact the frame cannot print, so Print buttons hide there */
try{if(window.self!==window.top)document.documentElement.setAttribute("data-framed","")}catch(e){document.documentElement.setAttribute("data-framed","")}
/* Reckoning: one IIFE split into pieces (src/manifest.txt). Content files declare plain consts; no import/export. */
/* storage helpers: every write goes through lsSet, so a failed write is counted (swFail, savedwork-version.js) */
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true}catch(e){if(typeof swFail==="function")swFail(e);return false}}
