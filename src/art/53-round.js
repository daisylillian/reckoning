/* For the Christmas-round tools: the two listeners of Heard twice, and the coins and the tea tin of Eva's week.
   The pictures follow the lit plates (46-plates.js); the figures are the printed ones (30-prints.js). */
(()=>{
 if(typeof ART==="undefined"||!ART.lit||!ART.prints)return;
 const {P,R,C,E,L,G,plate,lampAt}=ART.lit,A=ART.prints,W=360,H=190;
 const ink=s=>s.replace(/class="xk/g,'class="qk').replace(/class="xp/g,'class="qp').replace(/class="xr/g,'class="qr').replace(/class="xg/g,'class="qg').replace(/class="sp"/g,'class="f-sp"').replace(/class="sk1"/g,'class="f-sk"').replace(/class="sg/g,'class="f-sg').replace(/class="hk"/g,'class="qa"').replace(/class="sr"/g,'class="f-sr"');
 const fig=(b,x,y,s,flip)=>G(`translate(${x} ${y}) scale(${flip?-s:s} ${s})`,ink(b));
 const lit=b=>`<g class="lt" style="--i:0">${b}</g>`;
 const glass=(x,y)=>P("qr",`M${x-5} ${y-20}H${x+5}Q${x+5} ${y-10} ${x} ${y-9}Q${x-5} ${y-10} ${x-5} ${y-20}Z`)+R("qk",x-.7,y-10,1.4,8)+R("qk",x-5,y-2.4,10,2.4);
 const ear=ART.ear={};
 /* 1912: at the table, under the pink shade */
 ear[1912]=plate(W,H,"st-scene st-ear",P("qa","M12 12H348V150H12Z")+[40,76,284,320].map(x=>L("qa1",`M${x} 14V150`,.8)).join("")+C("qgl an-gl",180,70,84)+lit(P("qg","M166 40H194L262 130H98Z",' opacity=".55"')),
  lampAt(180,40,1.1)
  +R("qk",34,40,44,56)+R("qp",39,45,34,46)+P("qk","M56 52C61 52 62 59 60 62C66 64 67 72 67 78H45C45 72 46 64 52 62C50 59 51 52 56 52Z")
  +fig(A.gent({w:1.2,bald:1,arm:"glass"}),250,186,1.18,1)+fig(A.lady({train:1}),112,186,1.12)+fig(A.gent({}),64,190,1.12)+fig(A.lady({young:1}),302,190,1.1,1)
  +P("qp","M20 128H340V138H20Z")+P("qk","M12 136H348V178H12Z")+L("qsp",[...Array(16)].map((_,i)=>`M${30+i*20} 140V176`).join(""),.7)
  +[96,150,206,262].map(x=>glass(x,130)).join("")+R("qk",172,112,16,16)+P("qr","M172 118H188V128H172Z")+R("qk",176,104,8,8));
 /* 1946: the back of the stalls, and a small lit room at the far end */
 const head=(x,y,s,k)=>G(`translate(${x} ${y}) scale(${s})`,P("qk","M-24 40Q-24 14 -8 10V2H8V10Q24 14 24 40Z")+E("qk",0,-8,11,13.5)
  +(k===1?P("qk","M-17-12H17V-15H11Q12-27 0-27T-11-15H-17Z"):k===2?P("qk","M-12-8Q-16 6 -11 8L-7 0ZM12-8Q16 6 11 8L7 0Z")+E("qk",0,-15,13,9):k===3?P("qk","M-12-14L10-20L13-13L-11-9Z"):""));
 ear[1946]=plate(W,H,"st-scene st-ear",P("qk","M12 12H348V178H12Z",' opacity=".9"')+C("qgl an-gl",180,66,74)+lit(R("qg",104,26,152,78)),
  P("qr","M96 20H264V34Q250 42 236 34Q222 42 208 34Q194 42 180 34Q166 42 152 34Q138 42 124 34Q110 42 96 34ZM96 34H112Q116 70 106 106H96ZM264 34H248Q244 70 254 106H264Z")
  +G("translate(180 44) scale(.42)",L("qs","M0-24V-16",2)+P("qr","M-10-16H10L22 6H-22Z")+P("qk","M-22 5H22V8H-22Z"))
  +fig(A.gent({w:1.2,bald:1,arm:"glass"}),204,102,.44,1)+fig(A.lady({train:1}),146,102,.44)+fig(A.gent({}),228,102,.42,1)+R("qk",158,86,38,3)+R("qk",162,88,3,14)+R("qk",190,88,3,14)
  +R("qk",92,102,176,7)+R("qk",88,16,184,6)
  +[[70,112,.62,0],[112,113,.6,2],[152,112,.6,1],[194,113,.6,0],[236,112,.62,2],[280,113,.62,3]].map(a=>head(...a)).join("")+R("qp",12,133,336,1.2)
  +[[44,148,.95,2],[102,150,.98,3],[162,149,.95,0],[220,150,1,2],[282,148,.97,1],[332,150,.95,0]].map(a=>head(...a)).join(""));
 /* the coins of the day, largest first; the tin they go into */
 const COIN=[[30,"2/6",25,"s"],[24,"2/-",23,"s"],[12,"1/-",19,"s"],[6,"6d",15.5,"s"],[3,"3d",13,"s"],[1,"1d",25,"b"]];
 ART.coins=d=>{const out=[];let n=Math.max(0,Math.round(d));
  /* a wage came in shillings and half-crowns, so a few big coins and then change */
  for(const [v,t,r,m] of COIN){let k=0;while(n>=v&&k<(v===30?6:v===24?3:v===12?99:9)){out.push([t,r,m]);n-=v;k++}}
  return out.map(([t,r,m],i)=>`<svg class="coin coin-${m}" viewBox="-27 -27 54 54" style="width:${r*2}px;--i:${i}" aria-hidden="true" focusable="false"><circle r="26" class="cn-e"/><circle r="22" class="cn-r"/><text y="6">${t}</text></svg>`).join("")};
 ART.tin=f=>`<svg class="st tin" viewBox="0 0 120 130" aria-hidden="true" focusable="false"><g filter="url(#st-p)">${E("qk",60,40,46,13)}${E("qgl",60,40,40,9.6)}<clipPath id="tin-c"><path d="M20 40H100V116H20Z"/></clipPath><g clip-path="url(#tin-c)">${f>0?E("qg",60,41+(1-Math.min(1,f))*3,34,7):""}</g>${P("qk","M14 41Q60 64 106 41V112Q60 134 14 112Z")}${P("qp","M26 64Q60 78 94 64V96Q60 110 26 96Z")}${P("qr","M32 71Q60 81 88 71V76Q60 86 32 76Z")}${L("qs","M36 86Q60 94 84 86M42 93Q60 99 78 93",1.6)}</g></svg>`;
})();
