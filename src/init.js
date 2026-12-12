function boot(){
  buildItems();buildIndex();
  $("#tabs").innerHTML=tabsHTML(false);
  $("#menu").innerHTML=menuHTML();
  $("#bell").innerHTML=art("bell");
  applySettings();
  /* the page opens with the curtain already up, as the sister sites open at once (Daisy, 12 Dec 2026: Reckoning seemed slower and faded in); the curtain still rises for Curtain call */
  R.dataset.curtain="up";
  render(false);
  V.booted=true;
  eggTime();eggPhone();
}
boot();
})();
