/* A SMALL PICTURE FOR EACH EXAM QUESTION: who or what it asks about, on the same stage as the act pictures (65-beats.js). Used by Past
   questions, Model answers and anywhere a question stands by itself. ART.ask(id, text) draws the set picture for a past question, or puts
   one together from the names in the text. 120 by 92, floor line at 64, feet at about 86. Eva is never drawn: she is the empty chair. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.figIn)return;
 const {NS,P,R,L,S,at}=ART.kit,F=ART.figIn;
 const room=(light,x,w)=>`<g class="bts ${light}">${R("stn-wall",x,0,w,64)}${R("stn-dado",x,50,w,14)}${R("qk",x,49.4,w,1)}${R("stn-floor",x,64,w,28)}${R("qk",x,63.4,w,1.4)}</g>`;
 const svg=b=>`<svg ${NS} class="st asks" viewBox="0 0 120 92" aria-hidden="true" focusable="false">${b}</svg>`;
 const sc=(light,b)=>svg(room(light,0,120)+b);
 /* the same person before and after: rose light on one side, hard light on the other */
 const turn=id=>svg(room("pink",0,60)+room("hard",60,60)+R("qk",59.2,0,1.6,92)+F(id,31,87,.7)+F(id,89,87,.7,1));
 const pool=x=>P("stn-glow",`M${x-14} 0H${x+14}L${x+34} 92H${x-34}Z`);
 const PIC={
  "spec-01":()=>turn("sheila"),
  "spec-02":()=>sc("hard",pool(60)+F("birling",24,86,.68)+F("sybil",60,87,.66)+F("eric",96,86,.66,1)+L("qsr","M24 48Q42 60 60 48T96 48",2.2)),
  "2017-01":()=>sc("hard",pool(44)+F("sybil",44,88,.76)+at(90,62,.44,S.gavel())),
  "2017-02":()=>sc("hard",pool(42)+F("inspector",42,88,.74)+at(92,58,.62,S.signpost())),
  "2018-01":()=>turn("eric"),
  "2018-02":()=>sc("hard",R("qk",12,74,46,18)+F("birling",35,75,.64)+F("edna",90,88,.64,1)),
  "2019-01":()=>sc("pink",F("birling",42,88,.76)+at(90,64,.56,S.coins())),
  "2019-02":()=>sc("hard",pool(38)+F("sheila",38,88,.74)+F("inspector",88,87,.7,1)),
  "2020-01":()=>sc("pink",F("birling",38,88,.76)+at(88,48,.72,S.house())),
  "2020-02":()=>sc("hard",F("birling",24,87,.7)+F("gerald",60,88,.72)+F("eric",96,87,.68,1)),
  "2021-01":()=>sc("hard",pool(82)+F("gerald",36,88,.76)+at(84,62,.62,S.chair())),
  "2021-02":()=>sc("hard",F("sybil",22,87,.64)+at(60,36,.66,S.scales())+F("edna",98,87,.62,1)),
  "2022-01":()=>sc("hard",pool(38)+F("eric",38,88,.74)+F("inspector",88,87,.7,1)),
  "2022-02":()=>sc("hard",pool(86)+at(34,42,.74,S.factory())+at(86,62,.66,S.chair())),
  "2023-01":()=>sc("pink",F("sybil",24,87,.7)+F("sheila",60,88,.7)+F("edna",96,87,.66,1)),
  "2023-02":()=>sc("hard",R("qk",59.4,64,1.2,28)+F("birling",16,86,.62)+F("sybil",42,87,.6)+F("sheila",79,87,.6)+F("eric",105,86,.6,1)),
  "2024-01":()=>sc("pink",F("sybil",40,88,.76)+at(90,44,.62,S.hat())),
  "2024-02":()=>sc("turn",at(84,40,.86,S.sun())+F("inspector",44,88,.76)),
  "2025-01":()=>sc("hard",F("gerald",26,88,.74)+at(60,40,.52,S.ring())+F("sheila",94,88,.7,1)),
  "2025-02":()=>sc("hard",pool(40)+F("inspector",42,89,.82)+F("birling",92,82,.52,1)),
  "2026-a":()=>sc("pink",F("birling",42,88,.76)+at(90,54,.56,S.decanter())),
  "2026-b":()=>sc("hard",F("sybil",30,88,.74)+at(62,66,.4,S.spool())+F("sheila",92,88,.7,1))};
 const NAMED=[["sybil",/Mrs Birling/],["birling",/Mr Birling/],["sheila",/Sheila/],["gerald",/Gerald/],["eric",/Eric/],["inspector",/Inspector(?! Calls)/]];
 ART.ask=(id,text)=>{if(PIC[id])return PIC[id]();const t=String(text||""),who=NAMED.filter(n=>n[1].test(t)).map(n=>n[0]).slice(0,2),eva=/\bEva\b/.test(t);
  if(!who.length)return eva?sc("hard",pool(60)+at(60,62,.7,S.chair())):"";
  if(eva)return sc("hard",pool(86)+F(who[0],36,88,.74)+at(86,62,.62,S.chair()));
  return who[1]?sc("hard",F(who[0],32,88,.74)+F(who[1],88,88,.72,1)):sc("hard",pool(60)+F(who[0],60,88,.78))};
})();
