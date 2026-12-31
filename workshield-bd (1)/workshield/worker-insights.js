/* WorkShield BD | Worker home. Works independently of dashboard-charts.js. */
(() => {
  if (customElements.get('ws-worker-month')) return;
  const css = `
  :host{display:block;margin:0 0 18px;color:#142d39;font:inherit;line-height:1.5}
  *{box-sizing:border-box}
  h2,h3,p{margin:0}
  h2{font-size:19px}h3{font-size:17px}
  header,.flex,.legend,.pair,.nav{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  header,.flex,.pair{justify-content:space-between}
  header{margin:18px 0 12px}
  a{font-size:13px;color:#066649;font-weight:700;text-underline-offset:3px}
  button{cursor:pointer;font:inherit;color:inherit;background:none;border:0;padding:0}
  button:disabled{cursor:default;opacity:.47}
  button:focus-visible{outline:3px solid #007456;outline-offset:2px}
  .nav{background:white;padding:4px;border:1px solid #dbe6e7;border-radius:12px;gap:5px}
  .nav button{height:34px;min-width:36px;border-radius:8px;font-size:21px}
  .nav button:hover:enabled{background:#e0f3eb}.nav b{min-width:125px;text-align:center;font-size:14px}
  .layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
  section{background:#fff;border:1px solid #dfe8eb;border-radius:18px;padding:clamp(14px,2vw,22px);min-width:0}
  .wide{grid-column:1/-1}
  .sub,output,.legend{font-size:13px;color:#49616c}
  .sub{margin-top:8px}
  .ring{width:158px;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;margin:19px auto}
  .hole{width:78%;height:78%;background:white;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:50%;font-size:12px;color:#49616c}
  .hole b{color:#103a37;font-size:18px;text-align:center;max-width:95%;overflow-wrap:anywhere}
  .pair{padding:10px 0;border-top:1px solid #edf1f3;font-size:14px}
  .legend{margin:11px 0;gap:6px 14px}
  .key{display:inline-flex;align-items:center;gap:6px}
  i{display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--ink)}
  .days,.weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}
  .weekdays{margin:16px 0 6px;color:#546976;text-align:center;font-size:12px}
  .days button{position:relative;background:#f1f5f7;min-height:35px;border-radius:8px;font-size:14px;font-variant-numeric:tabular-nums}
  .days .approved{background:#cff3e3;color:#045538}
  .days .pending{background:#fef0c7;color:#804303}
  .days .rejected{background:#ffe1e3;color:#9b1c32}
  .days .ot:after{content:"";position:absolute;right:4px;top:4px;background:#2853b7;border-radius:50%;width:5px;height:5px}
  .days button[aria-pressed=true]{box-shadow:inset 0 0 0 2px #113c49;font-weight:800}
  .days button:hover:enabled{box-shadow:inset 0 0 0 2px #047857}
  output{display:block;background:#f2f7f6;padding:10px 12px;border-radius:10px;min-height:40px}
  .bars{display:grid;grid-template-columns:repeat(var(--groups),minmax(0,1fr));gap:6px;padding:10px 0 12px}
  .bars button{padding:6px 2px;font-size:12px;border-radius:9px;font-weight:600}
  .bars button:hover,.bars [aria-pressed=true]{background:#edf6f3}
  .plot{display:flex;align-items:flex-end;justify-content:center;gap:5px;height:130px;border-bottom:1px solid #cbdad8;margin-bottom:7px;background:repeating-linear-gradient(to top,transparent 0 31px,#eaf0ef 31px 32px)}
  .plot span{display:block;width:min(28%,32px);border-radius:5px 5px 0 0}
  .values{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 9px;margin-top:3px}
  .values b:first-child{color:#046548}.values b:last-child{color:#264fac}
  @media(max-width:850px){.layout{grid-template-columns:1fr}}
  @media(max-width:480px){.days,.weekdays{gap:3px}.bars{gap:2px}.bars button{font-size:11px}.values{flex-direction:column}.plot{height:108px}.nav{width:100%;justify-content:space-between}}
  `;
  const green='#07835f', blue='#315bbd';
  const pad=x=>String(x).padStart(2,'0');
  function monthData(id,ym){
    const [year,month]=ym.split('-').map(Number);
    const first=new Date(year,month-1,1,12), size=new Date(year,month,0).getDate();
    const days=Array.from({length:size},(_,i)=>({day:i+1,date:ym+'-'+pad(i+1),hours:0,ot:0,flags:new Set(),has:false}));
    for(const [rows,ot] of [[db.attendance||[],false],[db.ot||[],true]]){
      for(const r of rows){
        if(r.workerId!==id||!r.date?.startsWith(ym+'-'))continue;
        const d=days[Number(r.date.slice(8))-1];
        if(!d||r.date!==d.date)continue;
        if(!ot)d.flags.add(r.status);
        if(r.status!=='approved'||r.hours==null||!Number.isFinite(+r.hours)||+r.hours<0)continue;
        if(ot)d.ot+=Number(r.hours);
        else {d.hours+=Number(r.hours);d.has=true}
      }
    }
    const buckets=[];
    for(const d of days){
      d.reg=d.has?Math.max(0,d.hours-d.ot):null;
      d.status=['pending','rejected','approved'].find(v=>d.flags.has(v))||'none';
      const k=Math.floor((d.day-1)/7);
      const w=buckets[k]??={start:d.day,reg:0,ot:0,has:false};
      w.end=d.day; w.ot+=d.ot;w.reg+=d.reg??0;w.has ||= d.has;
    }
    return {days,buckets,first};
  }
  class WorkerMonth extends HTMLElement{
    constructor(){super();this.attachShadow({mode:'open'})}
    connectedCallback(){this.ym=todayStr().slice(0,7);this.paint()}
    paint(){
      const root=this.shadowRoot;
      root.replaceChildren();
      const u=state.user;
      if(!u||u.role!=='worker'||!u.id)return;
      const today=todayStr(),ym=this.ym;
      const bn=state.lang==='bn',lang=bn?'bn-BD':'en-GB',t=(a,b)=>bn?a:b;
      const n=x=>Number(x).toLocaleString(lang,{maximumFractionDigits:2});
      const cash=x=>'৳'+n(x);
      const {days,buckets,first}=monthData(u.id,ym);
      const add=(p,tag,txt,klass)=>{
        const el=document.createElement(tag);
        if(klass)el.className=klass;
        if(txt!=null)el.textContent=txt;
        if(tag==='button')el.type='button';
        p.append(el);return el;
      };
      const box=(p,c)=>add(p,'div',null,c);
      const key=(p,color,label)=>{
        const el=add(p,'span',null,'key');
        add(el,'i').style.setProperty('--ink',color);
        add(el,'span',label);
      };
      const card=(title,route,link,cls)=>{
        const el=add(grid,'section',null,cls),head=box(el,'flex');
        add(head,'h3',title);add(head,'a',link+' →').href='#/'+route;
        return el;
      };
      const choose=(p,el,out,text)=>{
        p.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed','false');
        el.setAttribute('aria-pressed','true');out.textContent=text;
      };
      add(root,'style',css);
      const header=add(root,'header');
      add(header,'h2',t('মাসের হিসাব','Monthly overview'));
      const nav=box(header,'nav');
      const prev=add(nav,'button','‹');
      const label=add(nav,'b',first.toLocaleDateString(lang,{month:'long',year:'numeric'}));
      label.setAttribute('aria-live','polite');
      const next=add(nav,'button','›');
      next.disabled=ym>=today.slice(0,7);
      [prev,next].forEach((b,i)=>{
        b.setAttribute('aria-label',i?t('পরের মাস','Next month'):t('আগের মাস','Previous month'));
        b.onclick=()=>{
          first.setMonth(first.getMonth()+(i?1:-1));
          this.ym=first.getFullYear()+'-'+pad(first.getMonth()+1);
          this.paint();
          const buttons=root.querySelectorAll('.nav button');
          const target=buttons[i]?.disabled?buttons[0]:buttons[i];
          target?.focus({preventScroll:true});
        };
      });
      const grid=box(root,'layout');
      const pay=card(t('মজুরির হিসাব','Salary breakdown'),'wages',t('মজুরি','Wages'));
      const c=calcWage(u.id,ym);
      const valid=c.hasAg&&[c.base,c.otPay,c.total].every(v=>Number.isFinite(v)&&v>=0);
      const ring=box(pay,'ring');
      const pct=valid&&c.total>0?100*c.base/c.total:0;
      ring.style.background=valid&&c.total>0?'conic-gradient('+green+' '+pct+'%, '+blue+' 0)':'#e5eeed';
      const hole=box(ring,'hole');
      add(hole,'span',t('আনুমানিক','Estimated'));
      add(hole,'b',valid?cash(c.total):'—');
      for(const [name,value,color] of [[t('মূল মজুরি','Base pay'),c.base,green],[t('ওভারটাইম','Overtime pay'),c.otPay,blue]]){
        const row=box(pay,'pair');key(row,color,name);
        add(row,'b',valid?cash(value)+(c.total?' · '+n(value*100/c.total)+'%':''):'—');
      }
      add(pay,'p',valid?t('বর্তমান চুক্তি ও অনুমোদিত রেকর্ড অনুযায়ী। ভাতা ও কর্তন বাদে।','Based on the active agreement and approved records, before allowances and deductions.'):t('চুক্তি বা মজুরির তথ্য অসম্পূর্ণ।','Agreement or wage details unavailable.'),'sub');
      const cal=card(t('কাজের ক্যালেন্ডার','Work calendar'),'attendance',t('হাজিরা','Attendance'));
      const names={approved:t('অনুমোদিত','Approved'),pending:t('অপেক্ষমাণ','Pending'),rejected:t('বাতিল','Rejected'),none:t('রেকর্ড নেই','No record')};
      const wd=box(cal,'weekdays');
      for(const s of (bn?['রবি','সোম','মঙ্গল','বুধ','বৃহ','শুক্র','শনি']:['Su','Mo','Tu','We','Th','Fr','Sa']))add(wd,'span',s);
      const cells=box(cal,'days');
      for(let i=0;i<first.getDay();i++)add(cells,'span');
      const legend=box(cal,'legend');
      for(const [k,col] of Object.entries({approved:'#44b389',pending:'#e7ac34',rejected:'#eb7183',none:'#dce5eb'}))key(legend,col,names[k]);
      key(legend,blue,t('অনুমোদিত ওটি','Approved OT'));
      const info=add(cal,'output');
      const hour=t(' ঘণ্টা',' h'),reg=t('নিয়মিত (আনুমানিক)','Regular (est.)'),ot=t('ওভারটাইম','Overtime');
      const dayNow=days.find(d=>d.date===today)||days.slice().reverse().find(d=>d.flags.size||d.ot)||days[0];
      for(const d of days){
        const b=add(cells,'button',n(d.day),d.status+(d.ot?' ot':''));
        b.disabled=d.date>today;
        const status=Object.keys(names).filter(k=>d.flags.has(k)).map(k=>names[k]).join(', ')||names.none;
        const text=n(d.day)+' · '+status+(d.has?' · '+t('হাজিরা','Attendance')+' '+n(d.hours)+hour:'')+(d.ot?' · '+ot+' '+n(d.ot)+hour:'');
        b.setAttribute('aria-label',text);b.setAttribute('aria-pressed','false');
        b.onclick=()=>choose(cells,b,info,text);
        if(d===dayNow)b.onclick();
      }
      const bars=card(t('নিয়মিত কাজ ও ওভারটাইম','Regular hours vs overtime'),'overtime',t('ওটির তথ্য','OT records'),'wide');
      const keys=box(bars,'legend');key(keys,green,reg);key(keys,blue,ot);
      const chart=box(bars,'bars');chart.style.setProperty('--groups',buckets.length);
      const out=add(bars,'output',t('বিস্তারিত দেখতে তারিখের পরিসর বাছুন।','Select a date range for details.'));
      const max=Math.max(1,...buckets.flatMap(w=>[w.reg,w.ot]));
      for(const w of buckets){
        const range=n(w.start)+(w.start===w.end?'':'–'+n(w.end));
        const b=add(chart,'button'),plot=box(b,'plot');
        const vals=[w.has?w.reg:null,w.ot||w.has?w.ot:null];
        const texts=vals.map(v=>v===null?'—':n(v));
        vals.forEach((v,i)=>{const bar=add(plot,'span');bar.style.height=100*(v||0)/max+'%';bar.style.background=i?blue:green});
        add(b,'span',range);
        const figures=box(b,'values');texts.forEach(v=>add(figures,'b',v));
        const text=range+' · '+reg+' '+texts[0]+hour+' · '+ot+' '+texts[1]+hour;
        b.setAttribute('aria-label',text);b.setAttribute('aria-pressed','false');
        b.onclick=()=>choose(chart,b,out,text);
      }
      add(bars,'p',t('প্রতি দিনের অনুমোদিত হাজিরা থেকে অনুমোদিত ওটি বিয়োগ করে নিয়মিত ঘণ্টা দেখানো হয়েছে। ওটি আলাদা শিফটে হলে এই অনুমান কম হতে পারে। — মানে তথ্য নেই।','Regular hours subtract approved OT from approved attendance each day, floored at zero. Separate OT shifts can understate this estimate. A dash means no data.'),'sub');
      if(state.cloudMode)add(bars,'p',t('শুধু লোড হওয়া ক্লাউড রেকর্ড দেখানো হচ্ছে।','Only loaded cloud records are included.'),'sub');
    }
  }
  customElements.define('ws-worker-month',WorkerMonth);
})();