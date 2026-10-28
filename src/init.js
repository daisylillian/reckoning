function boot(){
  buildItems();buildIndex();
  $("#tabs").innerHTML=tabsHTML(false);
  $("#menu").innerHTML=menuHTML();
  $("#bell").innerHTML=art("bell");
  applySettings();
  /* the curtain rises once per visit (the look decides what that means; calm motion skips it) */
  try{if(!sessionStorage.getItem("rk-curtain")){sessionStorage.setItem("rk-curtain","1");R.dataset.curtain="rising";setTimeout(()=>{R.dataset.curtain="up"},S.calm?0:1600)}else R.dataset.curtain="up"}catch(e){R.dataset.curtain="up"}
  render(false);
  V.booted=true;
  eggTime();eggPhone();
}
boot();
})();
