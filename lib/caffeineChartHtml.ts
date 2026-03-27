// Full caffeine tracker HTML, ported from caffeine_mg_full_day_v3.html
// Self-contained — all controls and chart live inside the WebView.

export const CAFFEINE_CHART_HTML = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">
<style>
:root {
  --color-text-primary: #e8e8e8;
  --color-text-secondary: #888;
  --color-text-tertiary: #555;
  --color-background-primary: #111;
  --color-background-secondary: #1c1c1e;
  --color-border-secondary: rgba(255,255,255,0.12);
  --border-radius-md: 8px;
  --color-background-info: rgba(59,130,246,0.15);
  --color-text-info: #60a5fa;
  --color-background-success: rgba(34,197,94,0.15);
  --color-text-success: #4ade80;
  --color-background-warning: rgba(234,179,8,0.15);
  --color-text-warning: #facc15;
  --color-text-danger: #f87171;
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--color-background-primary);color:var(--color-text-primary);font-family:-apple-system,sans-serif;padding:12px 14px 24px}
.lbl{font-size:12px;color:var(--color-text-secondary);margin-bottom:3px}
.row{display:flex;align-items:center;gap:8px}
.row input[type=range]{flex:1}
.vv{font-size:12px;font-weight:500;min-width:52px;text-align:right;color:var(--color-text-primary)}
.cbtn{font-size:12px;padding:5px 12px;border:0.5px solid var(--color-border-secondary);border-radius:var(--border-radius-md);background:transparent;color:var(--color-text-secondary);cursor:pointer}
.cbtn:hover{background:var(--color-background-secondary)}
.crow{display:flex;align-items:center;gap:6px;padding:6px 10px;background:var(--color-background-secondary);border-radius:var(--border-radius-md);margin-bottom:5px}
.crow input[type=range]{flex:1}
.sg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:14px}
.sc{background:var(--color-background-secondary);border-radius:var(--border-radius-md);padding:8px 10px}
.sl{font-size:10px;color:var(--color-text-secondary)}
.sv{font-size:15px;font-weight:500;margin-top:2px;color:var(--color-text-primary)}
.leg{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:10px}
.li{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--color-text-secondary)}
.lb{width:20px;height:3px;border-radius:1px;display:inline-block;flex-shrink:0}
.mbadge{display:inline-block;font-size:10px;padding:2px 7px;border-radius:var(--border-radius-md);margin-left:4px;font-weight:500}
.dsel{font-size:11px;padding:2px 5px;border:0.5px solid var(--color-border-secondary);border-radius:4px;background:var(--color-background-primary);color:var(--color-text-primary);max-width:160px}
.custmg{width:52px;font-size:11px;padding:2px 5px;border:0.5px solid var(--color-border-secondary);border-radius:4px;background:var(--color-background-primary);color:var(--color-text-primary)}
input[type=range]{accent-color:#aa3bff}
select,input[type=number]{color-scheme:dark}
</style>
</head>
<body>
<div style="padding:4px 0">
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;margin-bottom:10px">
    <div>
      <div class="lbl">Wake time</div>
      <div class="row"><input type="range" id="sw" min="4" max="11" value="7" step="0.5" oninput="upd()"><span class="vv" id="vw">07:00</span></div>
    </div>
    <div>
      <div class="lbl">Bedtime</div>
      <div class="row"><input type="range" id="sb" min="20" max="27" value="23" step="0.5" oninput="upd()"><span class="vv" id="vb">23:00</span></div>
    </div>
    <div>
      <div class="lbl">Half-life <span class="mbadge" id="mlbl" style="background:var(--color-background-info);color:var(--color-text-info)">average</span></div>
      <div class="row">
        <span style="font-size:10px;color:var(--color-text-tertiary)">3h</span>
        <input type="range" id="sh" min="3" max="9" value="5.5" step="0.5" oninput="upd()" style="flex:1">
        <span class="vv" id="vh">5.5h</span>
        <span style="font-size:10px;color:var(--color-text-tertiary)">9h</span>
      </div>
    </div>
    <div>
      <div style="display:flex;gap:12px;margin-bottom:5px">
        <label style="display:flex;align-items:center;gap:5px;font-size:12px;color:var(--color-text-secondary);cursor:pointer"><input type="checkbox" id="cthc" onchange="upd()"> Cannabis</label>
        <label style="display:flex;align-items:center;gap:5px;font-size:12px;color:var(--color-text-secondary);cursor:pointer"><input type="checkbox" id="cchol" onchange="upd()" checked> Cholesterol</label>
      </div>
      <div id="thcrow" class="row" style="opacity:.35;pointer-events:none">
        <span style="font-size:11px;color:var(--color-text-secondary);white-space:nowrap">THC at</span>
        <input type="range" id="st" min="14" max="26" value="20" step="0.5" style="flex:1" oninput="upd()">
        <span class="vv" id="vt">20:00</span>
      </div>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
    <span style="font-size:12px;color:var(--color-text-secondary)">Caffeine doses <span id="ncup" style="font-size:11px;color:var(--color-text-tertiary)">(2/5)</span></span>
    <div style="display:flex;gap:6px"><button class="cbtn" onclick="addC()">+ Add</button><button class="cbtn" onclick="remC()">− Remove</button></div>
  </div>
  <div id="clist" style="margin-bottom:12px"></div>
  <div class="sg">
    <div class="sc"><div class="sl">Peak caffeine</div><div class="sv" id="speak" style="color:#EF9F27">—</div></div>
    <div class="sc"><div class="sl">At bedtime</div><div class="sv" id="sbed">—</div></div>
    <div class="sc"><div class="sl">Energy crash</div><div class="sv" id="scrash">—</div></div>
    <div class="sc"><div class="sl">Sleep impact</div><div class="sv" id="squal">—</div></div>
  </div>
  <div style="position:relative;height:260px;margin-bottom:8px"><canvas id="mc"></canvas></div>
  <div class="leg">
    <span class="li"><span class="lb" style="background:#378ADD"></span>Alertness (%)</span>
    <span class="li"><span class="lb" style="background:#E24B4A"></span>Adenosine (%)</span>
    <span class="li"><span class="lb" style="background:#EF9F27"></span>Caffeine mg →</span>
    <span class="li"><span class="lb" style="background:#1D9E75"></span>Cortisol (%)</span>
    <span class="li" id="lchl"><span class="lb" style="background:#085041"></span>Cholesterol (%)</span>
    <span class="li" id="lthc" style="display:none"><span class="lb" style="background:#7F77DD"></span>THC (%)</span>
  </div>
  <div id="ibox" style="padding:10px 14px;background:var(--color-background-secondary);border-radius:var(--border-radius-md);font-size:12px;color:var(--color-text-secondary);line-height:1.65"></div>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js"><\/script>
<script>
const DT={esp:{l:'Espresso',mg:65},dbl:{l:'Double espresso',mg:130},flt:{l:'Filter / drip',mg:95},lat:{l:'Latte / flat white',mg:65},enr:{l:'Energy drink',mg:160},mat:{l:'Matcha',mg:70},tea:{l:'Black tea',mg:47},cus:{l:'Custom mg',mg:100}};
const f24=h=>{h=((h%24)+24)%24;return String(Math.floor(h)).padStart(2,'0')+':'+String(Math.round((h%1)*60)).padStart(2,'0')};
const ST=0.25;
let cups=[{t:8,type:'flt',mg:95},{t:13,type:'esp',mg:65}],myChart,SZ={idx:99,n:100};

function renderCups(){
  const el=document.getElementById('clist');el.innerHTML='';
  cups.forEach((c,i)=>{
    const sel=Object.entries(DT).map(([k,v])=>\`<option value="\${k}"\${c.type===k?' selected':''}>\${v.l} — \${v.mg}mg</option>\`).join('');
    const d=document.createElement('div');d.className='crow';
    d.innerHTML=\`<span style="font-size:11px;color:var(--color-text-secondary);white-space:nowrap;min-width:38px">Cup \${i+1}</span>
      <select class="dsel" onchange="cups[\${i}].type=this.value;cups[\${i}].mg=DT[this.value].mg;document.getElementById('cmg\${i}').style.display=this.value==='cus'?'inline-block':'none';upd()">\${sel}</select>
      <input type="number" id="cmg\${i}" class="custmg" value="\${c.mg}" min="1" max="600" style="display:\${c.type==='cus'?'inline-block':'none'}" oninput="cups[\${i}].mg=Math.max(1,+this.value||1);upd()">
      <input type="range" min="4" max="23" value="\${c.t}" step="0.5" style="flex:1" oninput="cups[\${i}].t=parseFloat(this.value);document.getElementById('ct\${i}').textContent=f24(this.value);upd()">
      <span id="ct\${i}" style="font-size:12px;font-weight:500;min-width:46px;text-align:right;color:var(--color-text-primary)">\${f24(c.t)}</span>\`;
    el.appendChild(d);
  });
  document.getElementById('ncup').textContent=\`(\${cups.length}/5)\`;
}

function addC(){if(cups.length>=5)return;cups.push({t:Math.min((cups[cups.length-1]?.t||8)+3,22),type:'esp',mg:65});renderCups();upd();}
function remC(){if(cups.length<=1)return;cups.pop();renderCups();upd();}

function getData(){
  const wake=+document.getElementById('sw').value,bed=+document.getElementById('sb').value,hl=+document.getElementById('sh').value;
  const thcOn=document.getElementById('cthc').checked,thcT=+document.getElementById('st').value;
  const k=Math.log(2)/hl,tS=wake-0.5,tE=Math.min(32,bed+6);
  const times=[],aden=[],cmg=[],cort=[],chol=[],thc=[],energy=[];
  let maxC=0;
  for(let t=tS;t<=tE;t+=ST){
    times.push(f24(t));
    const slp=t>=bed,awH=slp?bed-wake:Math.max(0,t-wake);
    const a=slp?Math.max(0.02,Math.min(0.08+(bed-wake)*0.055,1)*Math.exp(-0.35*(t-bed))):Math.min(0.08+awH*0.055,1);
    aden.push(Math.round(a*100));
    let cm=0;for(const c of cups)if(t>=c.t)cm+=c.mg*Math.exp(-k*(t-c.t));
    if(cm>maxC)maxC=cm;cmg.push(Math.round(cm));
    const blk=cm/(cm+200),sw2=Math.max(0,t-wake);
    let cv=slp?(0.04+0.32*Math.pow((t-bed)/Math.max(1,wake+24-bed),2)):(sw2<0.5?sw2/0.5*0.92:0.92*Math.exp(-0.2*(sw2-0.5)));
    let cb=0;for(const c of cups)if(t>=c.t)cb+=0.28*(c.mg/95)*Math.exp(-1.6*(t-c.t));
    cv=Math.min(1,cv+cb);cort.push(Math.round(cv*100));
    const tw=t%24;let cholV=Math.max(0,Math.min(1,0.5+0.45*Math.cos(2*Math.PI*(tw-2.5)/24)));
    let cb2=0;for(const c of cups)if(t>=c.t)cb2+=0.14*(c.mg/95)*Math.exp(-1.8*(t-c.t));
    chol.push(Math.round(Math.min(1,cholV+cb2)*100));
    let tv=0;if(thcOn&&t>=thcT)tv=Math.min(1,0.9*(1-Math.exp(-3*(t-thcT)))*Math.exp(-Math.log(2)/2.5*(t-thcT)));
    thc.push(Math.round(tv*100));
    const aFelt=a*(1-blk*0.85),ts2=tv*0.5;
    let e=Math.round((cv*0.12+(1-aFelt*0.88)+((thcOn&&t>=thcT&&t<thcT+1)?tv*0.12:0)-ts2)*58+18);
    if(slp)e=Math.round(e*0.18);energy.push(Math.max(5,Math.min(100,e)));
  }
  SZ={idx:Math.round((bed-tS)/ST),n:times.length};
  let bedMg=0;for(const c of cups)if(bed>=c.t)bedMg+=c.mg*Math.exp(-k*(bed-c.t));
  const lastCT=cups.length?Math.max(...cups.map(c=>c.t)):wake;
  let crashT='—',minE=999;
  for(let i=0;i<times.length;i++){const t=tS+i*ST;if(t>=lastCT+2.5&&t<bed-0.5&&energy[i]<minE){minE=energy[i];crashT=times[i];}}
  return{times,aden,cmg,cort,chol,thc,energy,bedMg:Math.round(bedMg),peakMg:Math.round(maxC),crashT,maxC};
}

function upd(){
  const wake=+document.getElementById('sw').value,bed=+document.getElementById('sb').value,hl=+document.getElementById('sh').value;
  document.getElementById('vw').textContent=f24(wake);
  document.getElementById('vb').textContent=f24(bed%24);
  document.getElementById('vh').textContent=hl+'h';
  const ml=document.getElementById('mlbl');
  if(hl<=4.5){ml.textContent='fast metaboliser';ml.style.background='var(--color-background-success)';ml.style.color='var(--color-text-success)';}
  else if(hl<=6.5){ml.textContent='average';ml.style.background='var(--color-background-info)';ml.style.color='var(--color-text-info)';}
  else{ml.textContent='slow metaboliser';ml.style.background='var(--color-background-warning)';ml.style.color='var(--color-text-warning)';}
  const thcOn=document.getElementById('cthc').checked;
  document.getElementById('vt').textContent=f24(+document.getElementById('st').value%24);
  const tr=document.getElementById('thcrow');tr.style.opacity=thcOn?'1':'0.35';tr.style.pointerEvents=thcOn?'auto':'none';
  const cholOn=document.getElementById('cchol').checked;
  document.getElementById('lchl').style.display=cholOn?'flex':'none';
  document.getElementById('lthc').style.display=thcOn?'flex':'none';
  const d=getData();
  const mgMax=Math.max(500,Math.ceil(d.maxC/100)*100+100);
  myChart.data.labels=d.times;
  myChart.data.datasets[0].data=d.energy;myChart.data.datasets[1].data=d.aden;
  myChart.data.datasets[2].data=d.cmg;myChart.data.datasets[3].data=d.cort;
  myChart.data.datasets[4].data=d.chol;myChart.data.datasets[4].hidden=!cholOn;
  myChart.data.datasets[5].data=d.thc;myChart.data.datasets[5].hidden=!thcOn;
  myChart.data.datasets[6].data=Array(d.times.length).fill(400);
  myChart.data.datasets[7].data=Array(d.times.length).fill(100);
  myChart.options.scales.ymg.max=mgMax;myChart.update('none');
  const qi=d.bedMg<60?'Good':d.bedMg<130?'Fair':'Poor';
  const qc={Good:'var(--color-text-success)',Fair:'var(--color-text-warning)',Poor:'var(--color-text-danger)'};
  document.getElementById('speak').textContent=d.peakMg+'mg';
  document.getElementById('sbed').textContent=d.bedMg+'mg';
  document.getElementById('scrash').textContent=d.crashT;
  const qe=document.getElementById('squal');qe.textContent=qi;qe.style.color=qc[qi];
  const metStr=hl<=4.5?'Fast metaboliser (CYP1A2 fast allele): caffeine clears quickly, low overnight risk.':hl<=6.5?'Average metaboliser (~5.5h half-life): afternoon coffee is moderately risky.':'Slow metaboliser: caffeine accumulates overnight even from a morning dose.';
  let info=metStr+' Peak today: '+d.peakMg+'mg. ';
  if(d.bedMg>200)info+='⚠ '+d.bedMg+'mg active at bedtime — severe sleep disruption expected. ';
  else if(d.bedMg>100)info+=d.bedMg+'mg at bedtime will suppress deep sleep and fragment REM. ';
  else if(d.bedMg>40)info+=d.bedMg+'mg at bedtime may shorten total sleep time. ';
  info+='Dashed lines on right axis: 400mg = FDA daily safety limit; 100mg = sleep disruption threshold. Cholesterol synthesis peaks nocturnally (02:30); each coffee transiently spikes it via cortisol activating HMGR.';
  document.getElementById('ibox').textContent=info;
}

const szPlugin={id:'szp',beforeDraw(chart){
  const{ctx,chartArea:ca}=chart;if(!ca)return;
  const frac=Math.min(Math.max(SZ.idx/(SZ.n-1),0),1);
  const x=ca.left+frac*(ca.right-ca.left);
  ctx.save();ctx.fillStyle='rgba(80,80,130,0.18)';
  ctx.fillRect(x,ca.top,ca.right-x,ca.bottom-ca.top);
  if(ca.right-x>40){ctx.font='11px sans-serif';ctx.fillStyle='rgba(160,160,220,0.5)';ctx.fillText('sleep',x+5,ca.top+14);}
  ctx.restore();
}};
Chart.register(szPlugin);

const d0=getData();
const mgMax0=Math.max(500,Math.ceil(d0.maxC/100)*100+100);
myChart=new Chart(document.getElementById('mc'),{
  type:'line',
  data:{labels:d0.times,datasets:[
    {label:'Alertness',data:d0.energy,borderColor:'#378ADD',backgroundColor:'rgba(55,138,221,0.07)',fill:true,tension:0.4,borderWidth:2.5,pointRadius:0,yAxisID:'y'},
    {label:'Adenosine',data:d0.aden,borderColor:'#E24B4A',fill:false,tension:0.3,borderWidth:2,borderDash:[6,4],pointRadius:0,yAxisID:'y'},
    {label:'Caffeine (mg)',data:d0.cmg,borderColor:'#EF9F27',fill:false,tension:0.4,borderWidth:2.5,pointRadius:0,yAxisID:'ymg'},
    {label:'Cortisol',data:d0.cort,borderColor:'#1D9E75',fill:false,tension:0.4,borderWidth:2,pointRadius:0,yAxisID:'y'},
    {label:'Cholesterol',data:d0.chol,borderColor:'#085041',fill:false,tension:0.4,borderWidth:1.5,borderDash:[3,3],pointRadius:0,yAxisID:'y'},
    {label:'THC',data:d0.thc,borderColor:'#7F77DD',fill:false,tension:0.4,borderWidth:2,pointRadius:0,hidden:true,yAxisID:'y'},
    {label:'FDA limit',data:Array(d0.times.length).fill(400),borderColor:'rgba(226,75,74,0.2)',fill:false,borderWidth:1,borderDash:[5,4],pointRadius:0,yAxisID:'ymg'},
    {label:'Sleep threshold',data:Array(d0.times.length).fill(100),borderColor:'rgba(239,159,39,0.2)',fill:false,borderWidth:1,borderDash:[5,4],pointRadius:0,yAxisID:'ymg'}
  ]},
  options:{responsive:true,maintainAspectRatio:false,
    scales:{
      x:{ticks:{autoSkip:true,maxTicksLimit:13,maxRotation:0,font:{size:11},color:'#888'},grid:{color:'rgba(128,128,128,0.08)'},border:{display:false}},
      y:{min:0,max:100,position:'left',ticks:{callback:v=>v+'%',maxTicksLimit:5,font:{size:11},color:'#888'},grid:{color:'rgba(128,128,128,0.08)'},border:{display:false}},
      ymg:{min:0,max:mgMax0,position:'right',ticks:{callback:v=>v+'mg',maxTicksLimit:5,font:{size:11},color:'rgba(239,159,39,0.8)'},grid:{display:false},border:{display:false}}
    },
    plugins:{legend:{display:false},tooltip:{mode:'index',intersect:false,filter:i=>!i.dataset.hidden&&i.dataset.label!=='FDA limit'&&i.dataset.label!=='Sleep threshold',callbacks:{label:c=>c.dataset.yAxisID==='ymg'?c.dataset.label+': '+c.raw+'mg':c.dataset.label+': '+c.raw+'%'}}}
  }
});
renderCups();upd();
<\/script>
</body>
</html>`;
