/* ================= SAVED WORK · VERSION ================= */
/* Saved work lives in localStorage under rk-, rk3- … rk9- keys (map: docs/HANDOFF.md, "Storage").
   rk-ver records the shape of that data: 1 is the first shape, and a missing rk-ver means 1.
   When a key changes shape, raise SW_VER and add a step to BOTH swMigrate (this device) and swMigrateData
   (an imported file). This piece runs early, before any feature reads its keys at start-up.
   swFail counts storage writes that fail (lsSet calls it); savedwork.js shows the warning. */
const SW_VER=1;
function swMigrate(from){
 /* from < SW_VER. Add steps here, oldest first, e.g. if(from<2){ … }. None yet. */
}
function swMigrateData(F,from){
 /* F: {key: string} from an imported file whose data has shape `from` (< SW_VER). Return it in the current shape. None yet. */
 return F;
}
function swFail(e){swFail.n=(swFail.n||0)+1;if(!swFail.e)swFail.e=(e&&e.name)||"Error";
 if(e&&(e.name==="QuotaExceededError"||e.name==="NS_ERROR_DOM_QUOTA_REACHED"||e.code===22||e.code===1014))swFail.q=1;   /* storage is full, whatever a small test write says */if(swFail.on)try{swFail.on()}catch(_){}}
{const v=+lsGet("rk-ver")||1;
 if(v<SW_VER){try{swMigrate(v)}catch(e){console.warn("swMigrate",e)}}
 if(v<=SW_VER&&lsGet("rk-ver")!==String(SW_VER))lsSet("rk-ver",String(SW_VER))}
