/* ==========================================================
   the Sky — coach dashboard · vanilla JS · localStorage
   ========================================================== */
(function () {
  "use strict";
  if (window.__theSkyBooted) return;
  window.__theSkyBooted = true;

  var KEY = "theSky.v1", THEME_KEY = "theSky.theme";
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var MS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var WS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  var WL = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var BATCHES = [
    { id:"morning", label:"Morning", color:"#ffb224", icon:"\u2600" },
    { id:"afternoon", label:"Afternoon", color:"#38bdf8", icon:"\u26C5" },
    { id:"evening", label:"Evening", color:"#a78bfa", icon:"\u263E" }
  ];
  var BLOODS = ["A+","A-","B+","B-","O+","O-","AB+","AB-"];
  var CATS = [
    { id:"drop-in", label:"drop-in", color:"#35d0a0" },
    { id:"pt", label:"PT", color:"#ffb224" },
    { id:"merch", label:"merch", color:"#38bdf8" },
    { id:"trial", label:"trial", color:"#ff7a45" },
    { id:"other", label:"other", color:"#a78bfa" }
  ];
  var SOURCES = [
    { id:"reel", label:"Reel", color:"#ff4d6d" },
    { id:"video", label:"Video", color:"#ff7a45" },
    { id:"podcast", label:"Podcast", color:"#35d0a0" },
    { id:"referral", label:"Referral", color:"#c084fc" },
    { id:"walk-in", label:"Walk-in", color:"#38bdf8" },
    { id:"other", label:"Other", color:"#a78bfa" }
  ];
  var STATUSES = [
    { id:"new", label:"New", color:"#38bdf8" },
    { id:"trial", label:"Trial", color:"#ffb224" },
    { id:"converted", label:"Converted", color:"#35d0a0" },
    { id:"closed", label:"Closed", color:"#ff4d6d" }
  ];
  var AFFIRM = [
    "I am a super money magnet.",
    "Money flows to me easily \u2014 every class I coach multiplies it.",
    "I am building a gym that prints freedom, not just sweat.",
    "Every member I serve deeply pays me back tenfold.",
    "I attract high-value clients who pay on time and stay for years.",
    "My income grows every single month \u2014 that is simply who I am.",
    "I am the reason 100 people got stronger this year.",
    "Discipline is my currency and it compounds daily.",
    "I turn one reel into ten members. My content works while I sleep.",
    "Abundance is my default state. Scarcity has no address here.",
    "I lead with energy and the money follows without force.",
    "Every rupee I collect is proof I deliver real transformation.",
    "I am becoming the most respected coach in my city.",
    "My gym is a machine \u2014 systems run, I scale.",
    "I say no to cheap deals and yes to premium clients.",
    "Consistency beats talent. I show up, therefore I win.",
    "I am worthy of a 7-figure fitness business.",
    "Problems are just invoices for my next level of growth.",
    "My members refer me because I changed their life, not their timetable.",
    "Today I make one decision my future self will thank me for.",
    "I am healthy, wealthy, focused, and unstoppable."
  ];
  var OFFERS = [
    { t:"100-Day Body Reset", d:"Rs 9,999 \u2014 100 days, 3 batches, free diet plan. Pay full, save 20%.", tag:"flagship", c:"#d9ff4a" },
    { t:"Bring-a-Friend Week", d:"Member brings a friend \u2014 both get 1 free PT session. Friend joins = 1 month free.", tag:"referral", c:"#c084fc" },
    { t:"Transformation Challenge", d:"Rs 2,000 entry \u00b7 lose most % in 60 days \u00b7 winner gets 3 months free + reel feature.", tag:"viral", c:"#ff4d6d" },
    { t:"Early Bird 5:30 AM", d:"First 10 who commit to morning batch get 15% off forever. Scarcity sells.", tag:"batch fill", c:"#ffb224" },
    { t:"Couple / Buddy Pack", d:"Two join together = 25% off both. Doubles retention, halves churn.", tag:"retention", c:"#38bdf8" },
    { t:"Comeback Offer", d:"Lapsed member returns within 15 days \u2014 no joining fee + 1 week free.", tag:"win-back", c:"#35d0a0" },
    { t:"Corporate Batch", d:"Pitch 1 nearby office \u2014 10 employees @ Rs 1,500/mo = Rs 15,000 recurring.", tag:"B2B", c:"#a78bfa" },
    { t:"PT Power Hour", d:"Sell 8 PT sessions as a pack at Rs 6,000 instead of Rs 900 each. Cash upfront.", tag:"cash", c:"#ff7a45" },
    { t:"Merch Drop", d:"50 tees at Rs 499 = Rs 25,000. Members become walking billboards.", tag:"merch", c:"#38bdf8" },
    { t:"Refer 3, Train Free", d:"Any member who refers 3 paying friends trains free for life. Best growth lever.", tag:"growth", c:"#d9ff4a" }
  ];
  var STORY_IDEAS = [
    "Before/after poll: make them guess the kg dropped this month",
    "5 AM batch energy \u2014 15s raw clip, no music, just sound of plates",
    "Member of the week story + tag them (their repost = free reach)",
    "Myth vs fact: 'cardio kills gains' \u2014 3-slide carousel",
    "Empty gym at 5:30 AM vs packed at 7 PM \u2014 urgency story",
    "Coach's plate: what I eat in a day (reel + story link)",
    "Transformation Tuesday: a 100-day journey in 20 seconds",
    "Q&A sticker: 'biggest excuse stopping you?' \u2014 answer with reels",
    "Behind the scenes: programming tomorrow's WOD on the whiteboard",
    "Countdown sticker: seats left in each batch this month",
    "Client voice-note testimonial over gym b-roll",
    "This or that: kettlebell vs barbell \u2014 poll sticker",
    "Fail reel: coach misses a lift \u2014 humanity sells",
    "'What Rs 99/day gets you' strength-for-salary breakdown",
    "Weekend challenge announcement with a timer sticker",
    "Public thank-you to your top referrer \u2014 tag them",
    "New member first-day vs day-30 lift \u2014 split screen",
    "Batch roll-call: morning crew shouts one word of motivation"
  ];
  var HUES = [32,12,52,84,268,200,340,150];
  var NF = new Intl.NumberFormat("en-IN", { maximumFractionDigits:0 });
  var NFC = new Intl.NumberFormat("en-IN", { notation:"compact", maximumFractionDigits:1 });

  /* helpers */
  function pad2(n){ return String(n).padStart(2,"0"); }
  function mkOf(d){ return d.getFullYear()+"-"+pad2(d.getMonth()+1); }
  function dkOf(d){ return mkOf(d)+"-"+pad2(d.getDate()); }
  function weekOf(d){
    var x=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));
    var dn=x.getUTCDay()||7; x.setUTCDate(x.getUTCDate()+4-dn);
    var ys=new Date(Date.UTC(x.getUTCFullYear(),0,1));
    return x.getUTCFullYear()+"-W"+pad2(Math.ceil(((x-ys)/864e5+1)/7));
  }
  function rs(n){ return "Rs "+NF.format(Math.round(n||0)); }
  function rsc(n){ return "Rs "+NFC.format(Math.round(n||0)); }
  function ord(n){ var v=n%100; if(v>=11&&v<=13) return n+"th"; if(n%10===1) return n+"st"; if(n%10===2) return n+"nd"; if(n%10===3) return n+"rd"; return n+"th"; }
  function dim(y,m){ return new Date(y,m+1,0).getDate(); }
  function diff(a,b){ var A=a.split("-").map(Number),B=b.split("-").map(Number); return Math.round((Date.UTC(B[0],B[1]-1,B[2])-Date.UTC(A[0],A[1]-1,A[2]))/864e5); }
  function addDays(k,n){ var p=k.split("-").map(Number); if(p.length!==3) return k; var d=new Date(p[0],p[1]-1,p[2]); d.setDate(d.getDate()+(n||0)); return dkOf(d); }
  function pShort(k){ var p=k.split("-").map(Number); return WS[new Date(p[0],p[1]-1,p[2]).getDay()]+", "+p[2]+" "+MS[p[1]-1]; }
  function pLong(k){ var p=k.split("-").map(Number); return WL[new Date(p[0],p[1]-1,p[2]).getDay()]+", "+p[2]+" "+MONTHS[p[1]-1]; }
  function dShort(k){ var p=k.split("-").map(Number); return p[2]+" "+MS[p[1]-1]; }
  function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function uid(){ return Date.now()+Math.floor(Math.random()*1e5); }
  function hue(n){ var h=0; for(var i=0;i<n.length;i++) h=(h*31+n.charCodeAt(i))%997; return HUES[h%HUES.length]; }
  function inits(n){ return n.trim().split(/\s+/).map(function(p){return p[0];}).filter(Boolean).slice(0,2).join("").toUpperCase(); }
  function avatar(n,sm){ var h=hue(n||"?"); return '<span class="avatar'+(sm?" sm":"")+'" style="background:hsl('+h+' 38% 13%);color:hsl('+h+' 85% 70%);box-shadow:inset 0 0 0 1px hsl('+h+' 60% 30% / .45)">'+esc(inits(n||"?"))+'</span>'; }
  function cat(id){ return CATS.find(function(c){return c.id===id;})||CATS[CATS.length-1]; }
  function src(id){ return SOURCES.find(function(s){return s.id===id;})||SOURCES[SOURCES.length-1]; }
  function stat(id){ return STATUSES.find(function(s){return s.id===id;})||STATUSES[0]; }
  function bMeta(b){ return BATCHES.find(function(x){return x.id===b;}); }
  function bLabel(b){ var m=bMeta(b); return m?m.label:"\u2014"; }
  function nextBatch(b){ var o=["morning","afternoon","evening",""]; return o[(o.indexOf(b)+1)%o.length]; }
  function leftColor(l){ if(l<0) return "#ff4d6d"; if(l<=7) return "#ffb224"; if(l<=14) return "#35d0a0"; return "rgba(243,241,231,.4)"; }
  function titleCase(s){ return s.replace(/\b\w/g,function(c){return c.toUpperCase();}); }

  function parseQuick(input){
    var t=input.trim().split(/\s+/).filter(Boolean), np=[], amount=0, batch="", source="", mode="gym", blood="";
    t.forEach(function(x){
      var l=x.toLowerCase().replace(/[.,]/g,"");
      if(/^\d+$/.test(l)){ if(!amount) amount=parseInt(l,10); else np.push(x); return; }
      if(l==="morning"||l==="am"){ batch="morning"; return; }
      if(l==="afternoon"||l==="noon"){ batch="afternoon"; return; }
      if(l==="evening"||l==="pm"||l==="night"){ batch="evening"; return; }
      if(l==="reel"||l==="insta"){ source="reel"; return; }
      if(l==="video"||l==="yt"){ source="video"; return; }
      if(l==="podcast"||l==="pod"){ source="podcast"; return; }
      if(l==="referral"||l==="ref"){ source="referral"; return; }
      if(l==="walkin"||l==="walk-in"||l==="walk"){ source="walk-in"; return; }
      if(l==="online"){ mode="online"; return; }
      if(l==="gym"){ mode="gym"; return; }
      if(/^(a|b|ab|o)[+-]$/.test(l)){ blood=l.toUpperCase(); return; }
      np.push(x);
    });
    return { name:titleCase(np.join(" ")), amount:amount, batch:batch, source:source, mode:mode, blood:blood };
  }

  /* state */
  var now=new Date(), TODAY=dkOf(now), WEEK=weekOf(now), THIS_MONTH=mkOf(now);
  var state=load(), cursor=new Date(now.getFullYear(),now.getMonth(),1);
  var tab="money", openDate=null, openSlots={}, memberFormSlot=null, slotFormOpen=false;
  var tipIdx=0, gymOpen={}, otCat="drop-in", profileId=null, lastProfileId=null, profileEdit=false;
  var affIdx=Math.floor(Math.random()*AFFIRM.length);
  var sugO=Math.floor(Math.random()*10), sugS=Math.floor(Math.random()*18);
  var theme=loadTheme();
  var ttt={ b:["","","","","","","","",""], turn:"X", over:false, msg:"Your move \u2014 you are X", x:0, o:0, d:0 };

  function seed(){
    function en(d){ var x=new Date(now); x.setDate(x.getDate()-d); return dkOf(x); }
    function w(base){ var o=[],k=28; for(var i=0;i<5;i++){ o.push({date:en(k),kg:+(base-i*0.6).toFixed(1)}); k-=7; } return o; }
    var tmd=TODAY.slice(5);
    var soonD=new Date(now); soonD.setDate(soonD.getDate()+3);
    var a={id:uid()+1,name:"Ravi Kumar",amount:2500,phone:"919876543210",batch:"morning",enrolled:en(80),days:100,plan:"days",source:"reel",referral:"",blood:"B+",bday:dkOf(soonD).slice(5),bdayY:"1994",height:175,age:31,
      diets:[{id:uid()+90,date:en(28),kcal:1200,food:"veg",note:"cut phase"}],weights:w(82)};
    var b={id:uid()+2,name:"Ananya Shah",amount:3000,phone:"919812345678",batch:"morning",enrolled:en(40),days:100,plan:"monthly",source:"referral",referral:"Ravi",blood:"O+",bday:tmd,bdayY:"1998",weights:w(64)};
    var c={id:uid()+3,name:"Dev Patel",amount:2000,phone:"",batch:"afternoon",enrolled:en(95),days:100,plan:"days",source:"walk-in",referral:"",weights:w(91)};
    var d={id:uid()+4,name:"Meera Iyer",amount:2500,phone:"919900112233",batch:"evening",enrolled:en(10),days:100,plan:"monthly",source:"video",referral:"",mode:"online",weights:w(58)};
    var e={id:uid()+5,name:"Arjun Nair",amount:3500,phone:"919911223344",batch:"evening",enrolled:en(70),days:100,plan:"monthly",source:"podcast",referral:"",weights:w(77)};
    var pay={}; pay[THIS_MONTH]=[a.id,d.id];
    var days={}; days[TODAY]={reel:true};
    var att={}; att[TODAY]=[a.id,b.id,d.id];
    att[addDays(TODAY,-1)]=[a.id,c.id,e.id];
    att[addDays(TODAY,-2)]=[a.id,b.id,d.id,e.id];
    return {
      v:3,
      slots:[
        {id:uid()+11,startDay:1,endDay:5,members:[a,b]},
        {id:uid()+12,startDay:6,endDay:10,members:[c]},
        {id:uid()+13,startDay:11,endDay:15,members:[d,e]},
        {id:uid()+14,startDay:16,endDay:20,members:[]}
      ],
      payments:pay, partials:{}, days:days,
      tasks:[
        {id:uid()+21,text:"Post morning reel",kind:"daily",bucket:TODAY,done:false,recurring:true},
        {id:uid()+22,text:"Call unpaid members",kind:"daily",bucket:TODAY,done:false},
        {id:uid()+23,text:"Plan next week's content",kind:"weekly",bucket:WEEK,done:false}
      ],
      oneTime:[{id:uid()+31,date:TODAY,amount:500,note:"drop-in class",category:"drop-in",member:"Guest \u2014 Sia"}],
      attendance:att,
      followups:[{id:uid()+41,text:"Remind Dev about renewal",date:TODAY,done:false}],
      leads:[
        {id:uid()+51,name:"Kabir Das",phone:"919988776655",source:"reel",note:"Tried morning class",status:"trial",date:TODAY},
        {id:uid()+52,name:"Nisha Rao",phone:"",source:"walk-in",note:"Wants evening batch",status:"new",date:TODAY}
      ],
      alerts:[{id:uid()+61,text:"File GST return",date:THIS_MONTH+"-10",time:"11:00",done:false}],
      settings:{ batchTimes:{ morning:"5 AM\u201312 PM", afternoon:"12 PM\u20135 PM", evening:"6 PM\u201311 PM" },
        lock:{ enabled:false, minutes:10, pass:"", cred:null } }
    };
  }

  function emptyState(){
    return {
      v:3, slots:[
        {id:uid()+11,startDay:1,endDay:5,members:[]},
        {id:uid()+12,startDay:6,endDay:10,members:[]},
        {id:uid()+13,startDay:11,endDay:15,members:[]},
        {id:uid()+14,startDay:16,endDay:20,members:[]},
        {id:uid()+15,startDay:21,endDay:25,members:[]},
        {id:uid()+16,startDay:26,endDay:31,members:[]}
      ],
      payments:{}, partials:{}, days:{}, tasks:[], oneTime:[], attendance:{},
      followups:[], leads:[], alerts:[],
      settings:{ batchTimes:{ morning:"5 AM\u201312 PM", afternoon:"12 PM\u20135 PM", evening:"6 PM\u201311 PM" },
        lock:{ enabled:false, minutes:10, pass:"", cred:null } }
    };
  }
  function load(){
    try{
      if(localStorage.getItem(KEY+".fresh")==="1"){ var e0=emptyState(); localStorage.setItem(KEY,JSON.stringify(e0)); localStorage.removeItem(KEY+".fresh"); return e0; }
      var raw=localStorage.getItem(KEY);
      if(raw){
        var s=JSON.parse(raw);
        var st={
          v:3,
          slots:Array.isArray(s.slots)?s.slots:[],
          payments:(s.payments&&typeof s.payments==="object")?s.payments:{},
          partials:(s.partials&&typeof s.partials==="object")?s.partials:{},
          days:(s.days&&typeof s.days==="object")?s.days:{},
          tasks:Array.isArray(s.tasks)?s.tasks:[],
          oneTime:Array.isArray(s.oneTime)?s.oneTime:[],
          attendance:(s.attendance&&typeof s.attendance==="object")?s.attendance:{},
          followups:Array.isArray(s.followups)?s.followups:[],
          leads:Array.isArray(s.leads)?s.leads:[],
          alerts:Array.isArray(s.alerts)?s.alerts:[],
          settings:{
            batchTimes:Object.assign({morning:"5 AM\u201312 PM",afternoon:"12 PM\u20135 PM",evening:"6 PM\u201311 PM"},(s.settings&&s.settings.batchTimes)||{}),
            lock:Object.assign({enabled:false,minutes:10,pass:"",cred:null},(s.settings&&s.settings.lock)||{})
          }
        };
        st.slots.forEach(function(sl){
          (sl.members||[]).forEach(function(m){
            if(m.batch===undefined) m.batch="";
            if(m.enrolled===undefined) m.enrolled="";
            if(m.days===undefined) m.days=100;
            if(m.source===undefined) m.source="";
            if(m.referral===undefined) m.referral="";
            if(m.plan===undefined) m.plan="monthly";
            if(!Array.isArray(m.weights)) m.weights=[];
            if(m.occ===undefined) m.occ="";
            if(m.med===undefined) m.med="";
            if(m.mode===undefined) m.mode="gym";
            if(m.blood===undefined) m.blood="";
            if(m.bday===undefined) m.bday="";
            if(m.bdayY===undefined) m.bdayY="";
            if(m.pkg===undefined) m.pkg=1;
            if(m.height===undefined) m.height=0;
            if(m.age===undefined) m.age=0;
            if(!Array.isArray(m.diets)) m.diets=[];
            if(m.later===undefined) m.later=false;
            if(!Array.isArray(m.txns)){
              m.txns=[];
              Object.keys(st.payments).forEach(function(k){
                if(st.payments[k].indexOf(m.id)!==-1) m.txns.push({id:uid(),date:k+"-05",amt:m.amount,method:"cash",note:"migrated"});
              });
              Object.keys(st.partials||{}).forEach(function(k){
                var v=st.partials[k]&&st.partials[k][m.id];
                if(v) m.txns.push({id:uid(),date:k+"-05",amt:v,method:"cash",note:"part"});
              });
            }
          });
        });
        return st;
      }
    }catch(e){}
    return seed();
  }
  function save(){ try{ localStorage.setItem(KEY,JSON.stringify(state)); }catch(e){} }
  function loadTheme(){ try{ var t=localStorage.getItem(THEME_KEY); if(t==="glass"||t==="solid"||t==="jarvis") return t; }catch(e){} return "glass"; }
  function applyTheme(t){
    theme=t;
    document.documentElement.setAttribute("data-theme",t);
    try{ localStorage.setItem(THEME_KEY,t); }catch(e){}
    document.querySelectorAll("[data-theme-set]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-theme-set")===t); });
  }

  /* domain */
  function mk(){ return mkOf(cursor); }
  /* ---- payment ledger (installments · advance · settle) ---- */
  function txnsOf(m){ return Array.isArray(m.txns)?m.txns:[]; }
  function paidAll(m){ return txnsOf(m).reduce(function(a,t){return a+t.amt;},0); }
  function cashIn(k){
    var s=0;
    allMembers().forEach(function(x){ txnsOf(x.m).forEach(function(t){ if(t.date.indexOf(k)===0) s+=t.amt; }); });
    return s;
  }
  function contractMonths(m){ var p=Math.round(Number(m.pkg)||1); if(p>1) return p; return Math.max(1,Math.ceil((m.days||100)/30)); }
  function monthDiffAB(a,b){ var A=a.split("-").map(Number),B=b.split("-").map(Number); return (B[0]-A[0])*12+(B[1]-A[1]); }
  function monthsElapsed(m){ if(!m.enrolled) return 1; var e=monthDiffAB(m.enrolled.slice(0,7),TODAY.slice(0,7))+1; return Math.min(contractMonths(m),Math.max(1,e)); }
  function monthsLeftIncl(m){ return Math.max(0,contractMonths(m)-monthsElapsed(m)+1); }
  /* pkg = how many months m.amount covers (1 = monthly fee, 3 = 3-month package, etc.) */
  function pkgOf(m){ var p=Math.round(Number(m.pkg)||1); return p<1?1:p; }
  function mfee(m){ return pkgOf(m)>1 ? m.amount/pkgOf(m) : m.amount; }
  function ctotal(m){ return pkgOf(m)>1 ? m.amount : contractMonths(m)*m.amount; }
  function feeLabel(m){ return pkgOf(m)>1 ? rs(m.amount)+" / "+pkgOf(m)+" mo" : rs(m.amount)+" / mo"; }
  function dueSoFar(m){ return monthsElapsed(m)*mfee(m); }
  function creditOf(m){ return Math.max(0,paidAll(m)-dueSoFar(m)); }
  function owedNow(m){ return Math.max(0,dueSoFar(m)-paidAll(m)); }
  function remainingTillExpiry(m){ return Math.max(0,ctotal(m)-paidAll(m)); }
  function curAlloc(m){ var f=mfee(m), before=(monthsElapsed(m)-1)*f; return Math.min(f,Math.max(0,paidAll(m)-before)); }
  function curStatus(m){
    if(!m||m.amount<=0) return {st:"due",amt:0};
    var a=curAlloc(m);
    if(a>=mfee(m)-0.5) return {st:"paid",amt:a};
    if(a>0) return {st:"part",amt:a};
    return {st:"due",amt:0};
  }
  function monthsPaidCount(m){ var p=paidAll(m),f=mfee(m),n=0; for(var i=1;i<=contractMonths(m);i++){ if(p>=i*f-0.5) n++; else break; } return n; }
  function addTxn(m,amt,method,note){ if(!Array.isArray(m.txns)) m.txns=[]; if(amt>0) m.txns.push({id:uid(),date:TODAY,amt:amt,method:method||"cash",note:note||""}); }
  function markMonthPaid(m,method){ var st=curStatus(m); if(st.st==="paid") return; addTxn(m,Math.round(mfee(m)-st.amt),method||"cash","this month"); m.later=false; }
  function adjustThisMonth(m,target,method){
    var st=curStatus(m), d=target-st.amt;
    if(d>0) addTxn(m,d,method||"cash","top-up");
    else if(d<0){
      var need=-d, arr=m.txns||[];
      for(var i=arr.length-1;i>=0&&need>0;i--){ var take=Math.min(arr[i].amt,need); arr[i].amt-=take; need-=take; if(arr[i].amt<=0) arr.splice(i,1); }
    }
  }
  function settleAll(m,method){ var r=remainingTillExpiry(m); if(r>0) addTxn(m,r,method||"cash","full settle"); }
  function parseBday(v){
    v=(v||"").trim(); if(!v) return null;
    var p=v.split(/[\/\-\.]/);
    var dd,mm,y="";
    if(p.length>=3&&p[0].length===4){ y=p[0]; mm=p[1]; dd=p[2]; }
    else if(p.length>=2){ dd=p[0]; mm=p[1]; if(p.length>=3) y=p[2]; }
    else return null;
    dd=parseInt(dd,10); mm=parseInt(mm,10);
    if(!dd||!mm||mm<1||mm>12||dd<1||dd>31) return null;
    return { md:pad2(mm)+"-"+pad2(dd), y:y };
  }
  function bdayInfo(m){
    if(!m||!m.bday) return null;
    if(m.bday===TODAY.slice(5)) return {days:0};
    var y=Number(TODAY.slice(0,4));
    var t1=y+"-"+m.bday;
    var target=t1>=TODAY?t1:(y+1)+"-"+m.bday;
    return {days:diff(TODAY,target)};
  }
  function bdayAge(m){
    if(!m.bdayY) return 0;
    var a=Number(TODAY.slice(0,4))-Number(m.bdayY);
    if(TODAY.slice(5)<m.bday) a--;
    return a>0?a:0;
  }
  function bmiOf(m){
    var w=wSorted(m);
    var kg=w.length?w[w.length-1].kg:0;
    if(!m.height||!kg) return 0;
    return +(kg/Math.pow(m.height/100,2)).toFixed(1);
  }
  function bmiCat(b){
    if(!b) return "";
    if(b<18.5) return "under";
    if(b<25) return "normal";
    if(b<30) return "over";
    return "obese";
  }
  function bmiColor(b){
    var c=bmiCat(b);
    if(c==="normal") return "#35d0a0";
    if(c==="under"||c==="over") return "#ffb224";
    if(c==="obese") return "#ff8a99";
    return "var(--ink)";
  }
  function waWish(m){
    var msg="Happy Birthday "+m.name.split(" ")[0]+"! \ud83c\udf82\ud83c\udf89 From your the Sky family \u2014 this week's session + a friend pass is on us. See you soon!";
    return "https://wa.me/"+(m.phone||"").replace(/\D/g,"")+"?text="+encodeURIComponent(msg);
  }
  function refsOf(m){
    var n=m.name.trim().toLowerCase();
    return allMembers().filter(function(x){ return x.m.id!==m.id && (x.m.referral||"").trim().toLowerCase()===n; }).map(function(x){return x.m;});
  }
  function refDiscount(refs){
    if(refs>=5) return "1 month FREE + 20% off";
    if(refs>=3) return "1 month FREE";
    if(refs>=2) return "50% off next month";
    if(refs>=1) return "10% off next month";
    return "";
  }
  function isPaid(k,id){ return curStatus(findMember(id)).st==="paid"; }
  function partialOf(k,id){ var st=curStatus(findMember(id)); return st.st==="part"?st.amt:0; }
  function togglePaid(k,id){ var m=findMember(id); if(!m) return; markMonthPaid(m,"cash"); save(); }
  function summary(k){
    var collected=cashIn(k), total=0, remaining=0, count=0, paidCount=0, credit=0, dueThis=0;
    allMembers().forEach(function(x){
      var m=x.m; count++;
      total+=ctotal(m);
      remaining+=remainingTillExpiry(m);
      credit+=creditOf(m);
      dueThis+=mfee(m);
      if(curStatus(m).st==="paid") paidCount++;
    });
    return { total:total, collected:collected, pending:remaining, count:count, paidCount:paidCount, credit:credit, dueThis:dueThis };
  }
  function slotTotals(k,sl){
    var t=0,c=0;
    sl.members.forEach(function(m){ t+=mfee(m); c+=curAlloc(m); });
    return { total:t, collected:c, pending:Math.max(0,t-c) };
  }
  function payByDate(){
    var k=mk(), d=dim(cursor.getFullYear(),cursor.getMonth()), map={};
    state.slots.forEach(function(sl){
      var t=slotTotals(k,sl);
      for(var i=Math.max(1,sl.startDay); i<=Math.min(d,sl.endDay); i++) map[k+"-"+pad2(i)]={slotId:sl.id,total:t.total,collected:t.collected,pending:t.pending};
    });
    return map;
  }
  function allMembers(){ var o=[]; state.slots.forEach(function(sl){ sl.members.forEach(function(m){ o.push({m:m,sl:sl}); }); }); return o; }
  function generalSlot(){
    /* place new member in the window matching today's date */
    var dnum=Number(TODAY.slice(8,10));
    var s=state.slots.find(function(x){return dnum>=x.startDay&&dnum<=x.endDay;});
    if(!s) s=state.slots[0];
    if(!s){ s={id:uid(),startDay:1,endDay:5,members:[]}; state.slots.push(s); }
    return s;
  }
  function expiry(m){ return m.enrolled ? addDays(m.enrolled, m.days||100) : null; }
  function renewals(){
    var o=[];
    allMembers().forEach(function(x){ var e=expiry(x.m); if(e) o.push({m:x.m,sl:x.sl,exp:e,left:diff(TODAY,e)}); });
    o.sort(function(a,b){return a.left-b.left;});
    return o;
  }
  function expCounts(){
    var k=mk(), map={};
    allMembers().forEach(function(x){ var e=expiry(x.m); if(e&&e.indexOf(k)===0) map[e]=(map[e]||0)+1; });
    return map;
  }
  function alertsOn(dateKey){ return state.alerts.filter(function(a){ return !a.done && a.date===dateKey; }); }
  function alertCounts(){
    var k=mk(), map={};
    state.alerts.forEach(function(a){ if(!a.done && a.date.indexOf(k)===0) map[a.date]=(map[a.date]||0)+1; });
    return map;
  }
  function nextAlert(){
    var up=state.alerts.filter(function(a){return !a.done;}).sort(function(a,b){
      return (a.date+a.time).localeCompare(b.date+b.time);
    });
    return up[0]||null;
  }
  function here(id){ return (state.attendance[TODAY]||[]).indexOf(id)!==-1; }
  function toggleHere(id){
    if(!state.attendance[TODAY]) state.attendance[TODAY]=[];
    var a=state.attendance[TODAY], i=a.indexOf(id);
    if(i===-1) a.push(id); else a.splice(i,1);
    save();
  }
  function toggleAll(ids){
    if(!ids.length) return;
    if(!state.attendance[TODAY]) state.attendance[TODAY]=[];
    var a=state.attendance[TODAY], all=ids.every(function(i){return a.indexOf(i)!==-1;});
    ids.forEach(function(id){ var i=a.indexOf(id); if(all&&i!==-1) a.splice(i,1); else if(!all&&i===-1) a.push(id); });
    save();
  }
  function visits(id){
    var k=mk(), n=0;
    Object.keys(state.attendance).forEach(function(d){ if(d.indexOf(k)===0 && state.attendance[d].indexOf(id)!==-1) n++; });
    return n;
  }
  function lastSeen(id){
    var best="";
    Object.keys(state.attendance).forEach(function(d){
      if(d<=TODAY && state.attendance[d].indexOf(id)!==-1 && d>best) best=d;
    });
    return best||null;
  }
  function absentDays(m){
    var ls=lastSeen(m.id);
    return diff(ls || m.enrolled || TODAY, TODAY);
  }
  function refsGiven(m){
    var n=m.name.trim().toLowerCase();
    return allMembers().filter(function(x){ return x.m.id!==m.id && (x.m.referral||"").trim().toLowerCase()===n; }).map(function(x){return x.m;});
  }
  function payHistory(m){
    var out=txnsOf(m).map(function(t){
      return { label:t.date, amt:t.amt, kind:(t.method||"cash")+(t.note?" \u00b7 "+t.note:"") };
    });
    state.oneTime.forEach(function(o){
      if((o.member||"").trim().toLowerCase()===m.name.trim().toLowerCase()) out.push({label:o.date, amt:o.amount, kind:o.category});
    });
    out.sort(function(a,b){return a.label.localeCompare(b.label);});
    return out;
  }
  function sessionDates(id){
    return Object.keys(state.attendance).filter(function(d){return state.attendance[d].indexOf(id)!==-1;}).sort().reverse();
  }
  /* auto follow-ups: 2-day absence + Saturday weigh-in */
  function syncAuto(){
    var changed=false;
    allMembers().forEach(function(x){
      var m=x.m, d=absentDays(m);
      if(m.bday && m.bday===TODAY.slice(5)){
        var bm="bday:"+m.id+":"+TODAY.slice(0,4);
        if(!state.followups.some(function(f){return f.auto===bm;})){
          state.followups.push({id:uid(),text:"\ud83c\udf82 "+m.name+"'s birthday TODAY \u2014 wish them + birthday-week gift",date:TODAY,done:false,auto:bm});
          changed=true;
        }
      }
      if(m.enrolled){
        var yrs=Number(TODAY.slice(0,4))-Number(m.enrolled.slice(0,4));
        if(yrs>=1 && m.enrolled.slice(5)===TODAY.slice(5)){
          var am="anniv:"+m.id+":"+TODAY.slice(0,4);
          if(!state.followups.some(function(f){return f.auto===am;})){
            state.followups.push({id:uid(),text:"\ud83c\udfc6 "+m.name+" completed "+yrs+" year"+(yrs===1?"":"s")+" \u2014 thank them, ask review + referral",date:TODAY,done:false,auto:am});
            changed=true;
          }
        }
      }
      if(d>=2){
        var marker="absent:"+m.id+":"+(lastSeen(m.id)||"never");
        if(!state.followups.some(function(f){return f.auto===marker;})){
          state.followups.push({id:uid(),text:m.name+" absent "+d+" days \u2014 call & remind",date:TODAY,done:false,auto:marker});
          changed=true;
        }
      }
    });
    state.followups.forEach(function(f){
      if(f.auto && f.auto.indexOf("absent:")===0 && !f.done){
        var m=findMember(Number(f.auto.split(":")[1]));
        if(m && absentDays(m)<2){ f.done=true; changed=true; }
      }
    });
    if(new Date().getDay()===6){
      var wm="weighin:"+TODAY;
      if(!state.followups.some(function(f){return f.auto===wm;})){
        state.followups.push({id:uid(),text:"Saturday weigh-in \u2014 log every member's weight",date:TODAY,done:false,auto:wm});
        changed=true;
      }
    }
    if(changed) save();
  }
  function totalSessions(id){
    var n=0;
    Object.keys(state.attendance).forEach(function(d){ if(state.attendance[d].indexOf(id)!==-1) n++; });
    return n;
  }
  function totalPaid(m){
    var s=paidAll(m);
    state.oneTime.forEach(function(o){ if((o.member||"").trim().toLowerCase()===m.name.trim().toLowerCase()) s+=o.amount; });
    return s;
  }
  function monthIncome(k){
    var s=0;
    allMembers().forEach(function(x){ txnsOf(x.m).forEach(function(t){ if(t.date.indexOf(k)===0) s+=t.amt; }); });
    return s;
  }
  function modeSplit(k){
    var g=0,o=0;
    allMembers().forEach(function(x){
      var v=0;
      txnsOf(x.m).forEach(function(t){ if(t.date.indexOf(k)===0) v+=t.amt; });
      if(x.m.mode==="online") o+=v; else g+=v;
    });
    return {gym:g,online:o};
  }
  function wSorted(m){ return (m.weights||[]).slice().sort(function(a,b){return a.date.localeCompare(b.date);}); }
  function wDelta(m){
    var w=wSorted(m);
    if(w.length<2) return 0;
    return +(w[w.length-1].kg - w[0].kg).toFixed(1);
  }
  function waPay(m,sl){
    var msg="Hi "+m.name.split(" ")[0]+", a gentle reminder that your pending amount of "+rs(owedNow(m))+" is due between the "+ord(sl.startDay)+" and "+ord(sl.endDay)+". Thank you!";
    return "https://wa.me/"+m.phone.replace(/\D/g,"")+"?text="+encodeURIComponent(msg);
  }
  function waRenew(m){
    var e=expiry(m);
    var msg="Hi "+m.name.split(" ")[0]+", your membership ends "+(e?pLong(e):"soon")+". Want to renew for another "+(m.days||100)+" days?";
    return "https://wa.me/"+m.phone.replace(/\D/g,"")+"?text="+encodeURIComponent(msg);
  }
  function waMiss(m){
    var msg="Hi "+m.name.split(" ")[0]+", missed you in today's "+bLabel(m.batch).toLowerCase()+" session. Everything okay? See you tomorrow!";
    return "https://wa.me/"+m.phone.replace(/\D/g,"")+"?text="+encodeURIComponent(msg);
  }
  function waWin(m,kg){
    var msg="Hi "+m.name.split(" ")[0]+", huge news \u2014 you have dropped "+kg+" kg with us! Proud of you. Can I share your progress as a story?";
    return "https://wa.me/"+m.phone.replace(/\D/g,"")+"?text="+encodeURIComponent(msg);
  }
  function dueFollowUps(){
    if(mk()!==THIS_MONTH) return [];
    var d=dim(cursor.getFullYear(),cursor.getMonth()), k=mk(), o=[];
    state.slots.forEach(function(sl){
      var end=k+"-"+pad2(Math.min(sl.endDay,d));
      sl.members.forEach(function(m){ if(owedNow(m)>0) o.push({m:m,s:sl,left:diff(TODAY,end)}); });
    });
    o.sort(function(a,b){return a.left-b.left;});
    return o;
  }
  function findMember(id){ var f=null; state.slots.forEach(function(s){ s.members.forEach(function(m){ if(m.id===id) f=m; }); }); return f; }

  /* clock + affirmations */
  function clock(){
    var d=new Date();
    var t=document.getElementById("live-time"), dt=document.getElementById("live-date");
    if(t) t.textContent=pad2(d.getHours())+":"+pad2(d.getMinutes())+":"+pad2(d.getSeconds());
    if(dt) dt.textContent=WS[d.getDay()]+", "+d.getDate()+" "+MS[d.getMonth()]+" "+d.getFullYear();
    renderAlertChip();
  }
  function renderAffirm(){
    var el=document.getElementById("affirm-bar");
    if(!el) return;
    el.innerHTML='<span class="aff-ico">\u2726</span><span class="aff-text" id="aff-text">'+esc(AFFIRM[affIdx])+'</span>'+
      '<button type="button" class="aff-next" id="aff-next">next \u203a</button>';
    document.getElementById("aff-next").onclick=function(){ affIdx=(affIdx+1)%AFFIRM.length; renderAffirm(); };
  }
  function renderAlertChip(){
    var el=document.getElementById("alert-text"); if(!el) return;
    var n=nextAlert(), pend=state.alerts.filter(function(a){return !a.done;}).length;
    var chip=document.getElementById("alert-chip");
    if(!n){ el.textContent="Add alert"; chip.classList.remove("due","soon"); return; }
    var d=diff(TODAY,n.date);
    el.textContent=(d<0?"overdue: ":d===0?"today "+n.time+" \u00b7 ":dShort(n.date)+" "+n.time+" \u00b7 ")+n.text+(pend>1?"  +"+(pend-1):"");
    chip.classList.toggle("due", d<0||d===0);
    chip.classList.toggle("soon", d>0&&d<=3);
  }

  /* render */
  function render(){ syncAuto(); renderTop(); renderHome(); renderLeft(); renderCal(); renderRight(); renderDay(); renderProfile(); syncTabs(); renderAlertChip(); }
  function syncTabs(){ document.querySelectorAll("#left-tabs .tab").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-tab")===tab); }); }

  function renderTop(){
    var s=summary(mk());
    document.getElementById("top-money").innerHTML =
      '<div class="tmc"><span class="tmc-lab">Paid</span><span class="tmc-val c-lime">'+rs(s.collected)+'</span></div>'+
      '<div class="tmc"><span class="tmc-lab">Remaining</span><span class="tmc-val c-coin">'+rs(s.pending)+'</span></div>'+
      '<div class="tmc"><span class="tmc-lab">Total</span><span class="tmc-val">'+rs(s.total)+'</span></div>';
  }

  function todayList(){
    var all=allMembers(), n={morning:[],afternoon:[],evening:[]};
    all.forEach(function(x){ if(x.m.batch&&n[x.m.batch]) n[x.m.batch].push(x.m.name); });
    var L=["Today's classes \u2014 "+pLong(TODAY),""];
    ["morning","afternoon","evening"].forEach(function(b){
      L.push(bLabel(b)+" ("+state.settings.batchTimes[b]+") \u2014 "+(n[b].length?n[b].join(", "):"\u2014"));
    });
    return L.join("\n");
  }

  function renderHome(){
    var s=summary(mk()), r=renewals();
    var due=r.filter(function(x){return x.left<=7;}).length;
    var lapsed=r.filter(function(x){return x.left<0;}).length;
    var mem=allMembers().length;
    var leads=state.leads.filter(function(l){return l.status==="new"||l.status==="trial";}).length;
    document.getElementById("home-strip").innerHTML =
      '<div class="hs-lead"><span class="hs-label">'+MONTHS[cursor.getMonth()]+' \u00b7 all money</span>'+
      '<span class="hs-big">'+rs(s.total)+'</span>'+
      '<span class="hs-sub"><span class="c-lime">'+rs(s.collected)+' paid</span> \u00b7 <span class="c-coin">'+rs(s.pending)+' remaining</span></span></div>'+
      '<div class="hs-divider"></div>'+
      '<div class="hs-stats">'+
        '<div class="hs-stat"><span class="hs-num">'+mem+'</span><span class="hs-lab">members</span></div>'+
        '<div class="hs-stat"><span class="hs-num c-blue">'+leads+'</span><span class="hs-lab">enquiries</span></div>'+
        '<div class="hs-stat"><span class="hs-num c-coin">'+due+'</span><span class="hs-lab">renewals due</span></div>'+
        '<div class="hs-stat"><span class="hs-num c-reel">'+lapsed+'</span><span class="hs-lab">lapsed</span></div>'+
      '</div>';
  }

  /* ---- LEFT ---- */
  function renderLeft(){
    var el=document.getElementById("left-body");
    el.innerHTML = tab==="money"?htmlMoney() : tab==="roster"?htmlRoster() : tab==="sessions"?htmlSessions()
      : tab==="renewals"?htmlRenew() : htmlLeads();
    bindLeft();
  }

  function htmlMoney(){
    var k=mk(), s=summary(k), paid=s.collected, grand=s.total;
    var pct=s.dueThis>0?Math.min(100,Math.round(paid/s.dueThis*100)):0;
    var fu=dueFollowUps();
    var h='<div><div class="sec-head"><div><h2 class="panel-title">Collections</h2><p class="tiny-label" style="margin-top:6px">'+MONTHS[cursor.getMonth()]+" "+cursor.getFullYear()+' \u00b7 Rs ledger</p></div></div>';
    h+='<div class="money-trio">'+
      '<div class="mt-card paid"><span class="mt-lab">Received \u00b7 '+MS[cursor.getMonth()]+'</span><span class="mt-val c-lime">'+rs(paid)+'</span><span class="mt-sub mono">'+s.paidCount+"/"+s.count+' members fully paid</span></div>'+
      '<div class="mt-card remain"><span class="mt-lab">Remaining \u00b7 till expiry</span><span class="mt-val c-coin">'+rs(s.pending)+'</span><span class="mt-sub mono">'+(s.credit>0?"incl. "+rsc(s.credit)+" advance credit":"across all members")+'</span></div>'+
      '<div class="mt-card total"><span class="mt-lab">Total contract</span><span class="mt-val">'+rs(grand)+'</span><span class="mt-sub mono">'+pct+'% of this month in</span></div></div>';
    h+='<div class="bar-track"><div class="bar-fill" style="width:'+pct+'%"></div></div>';
    h+='<div class="money-bar-meta"><span class="mono c-lime">'+rs(paid)+' received this month</span><span class="mono c-faint">due '+rs(s.dueThis)+' \u00b7 advance '+rsc(s.credit)+'</span></div>';
    h+='<p class="carry-note">Monthly members carry forward automatically every month. 100-day members roll on renewal.</p></div>';

    /* weight tracker */
    var isSat=new Date().getDay()===6;
    h+='<div class="sec"><div class="sec-head"><p class="tiny-label">weekly weight tracker'+(isSat?' \u00b7 <span class="c-coin">SATURDAY WEIGH-IN</span>':"")+'</p><p class="mono c-faint" style="font-size:9px">tap name for graph</p></div><div class="wt-list">';
    allMembers().forEach(function(x){
      var w=wSorted(x.m), last=w.length?w[w.length-1]:null, d=wDelta(x.m);
      var col=d<0?"#35d0a0":d>0?"#ff7a45":"var(--mute)";
      var due=!last || diff(last.date,TODAY)>=7;
      h+='<div class="wt-row">'+avatar(x.m.name,true)+
        '<button type="button" class="wt-name" data-profile="'+x.m.id+'">'+esc(x.m.name)+'</button>'+
        (due?'<span class="mono wt-due">due</span>':"")+
        '<span class="mono wt-cur">'+(last?last.kg+" kg":"\u2014")+'</span>'+
        '<span class="mono wt-delta" style="color:'+col+'">'+(d?(d>0?"+":"")+d+" kg":"")+'</span>'+
        '<input class="well wt-in" type="number" step="0.1" min="20" max="300" placeholder="kg" data-wt="'+x.m.id+'" />'+
        '<button type="button" class="mini-btn" data-wt-save="'+x.m.id+'" title="Save today\u2019s weight">\u2713</button></div>';
    });
    if(!allMembers().length) h+='<p class="empty-note">No members yet.</p>';
    h+='</div></div>';

    if(fu.length){
      h+='<div class="sec"><p class="tiny-label" style="margin-bottom:8px">follow-ups \u00b7 '+fu.length+'</p><div class="followups">';
      fu.forEach(function(f){
        var cls=f.left<0?"c-reel":f.left===0?"c-coin":"c-muted";
        var txt=pad2(f.s.startDay)+"\u2013"+pad2(f.s.endDay)+" \u00b7 "+(f.left<0?"overdue "+(-f.left)+"d":f.left===0?"due today":f.left+"d left");
        var rem=owedNow(f.m);
        h+='<div class="follow-card">'+avatar(f.m.name,true)+
           '<div style="flex:1;min-width:0;line-height:1.25"><button type="button" class="link-name" data-profile="'+f.m.id+'">'+esc(f.m.name.split(" ")[0])+'</button> <span class="mono c-faint">\u00b7 due '+rsc(rem)+'</span>'+
           '<p class="mono '+cls+'" style="margin-top:2px;font-size:8px;text-transform:uppercase;letter-spacing:.14em">'+txt+'</p></div>'+
           (f.m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="'+waPay(f.m,f.s)+'">WA</a>':"")+'</div>';
      });
      h+='</div></div>';
    }

    h+='<div class="sec">';
    if(!state.slots.length) h+='<p class="empty-note">No collection windows yet.</p>';
    state.slots.forEach(function(sl){
      var t=slotTotals(k,sl), open=!!openSlots[sl.id];
      h+='<div class="slot"><div class="slot-head">'+
         '<span class="slot-range">'+pad2(sl.startDay)+"\u2013"+pad2(sl.endDay)+'</span>'+
         '<div class="slot-meta"><p class="l1">window \u00b7 '+ord(sl.startDay)+" to "+ord(sl.endDay)+'</p>'+
         '<p class="l2">'+sl.members.length+" member"+(sl.members.length===1?"":"s")+'</p></div>'+
         '<div class="slot-right"><div class="slot-amounts"><p><span class="c-lime">'+rsc(t.collected)+'</span><span class="c-faint">/'+rsc(t.total)+'</span></p>'+
         (t.pending>0?'<p class="due">'+rsc(t.pending)+' due</p>':(t.total>0?'<p class="cleared">cleared</p>':""))+'</div>'+
         '<button type="button" class="mini-btn" data-toggle-slot="'+sl.id+'"><span class="chev'+(open?" open":"")+'">\u25be</span></button>'+
         '<button type="button" class="mini-btn danger" data-del-slot="'+sl.id+'">\u2715</button></div></div>';
      if(open){
        h+='<div>';
        sl.members.forEach(function(m){
          var p=isPaid(k,m.id), bm=bMeta(m.batch), pv=partialOf(k,m.id);
          h+='<div class="member'+(p?" paid":"")+'">'+avatar(m.name)+
             '<div style="min-width:0;flex:1"><button type="button" class="link-name member-name" data-profile="'+m.id+'">'+esc(m.name)+'</button>'+
             '<p class="member-phone">'+(m.phone?"+"+esc(m.phone):"no phone")+(bm?' <span style="color:'+bm.color+'">\u00b7 '+bm.label.toLowerCase()+'</span>':"")+
             (m.mode==="online"?' <span class="mode-tag">\ud83d\udcbb</span>':"")+
             (m.blood?' <span class="blood-tag">\ud83e\ude78 '+esc(m.blood)+'</span>':"")+
             (!p&&pv>0?' <span class="c-coin">\u00b7 part '+rsc(pv)+' paid</span>':"")+
             (creditOf(m)>0?' <span class="c-pod">\u00b7 adv '+rsc(creditOf(m))+'</span>':"")+
             (m.later&&!p?' <span class="c-blue">\u00b7 later</span>':"")+'</p></div>'+
             (!p&&m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="'+waPay(m,sl)+'">WA</a>':"")+
             '<span class="member-amt">'+rs(m.amount)+'</span>'+
             '<button type="button" class="pill '+(p?"is-paid":"is-pending")+'" data-toggle-pay="'+m.id+'">'+(p?"Paid":"Pending")+'</button>'+
             '<button type="button" class="mini-btn danger" data-del-member="'+m.id+'">\u00d7</button></div>';
        });
        h += (memberFormSlot===sl.id) ? memberForm(sl.id) : '<button type="button" class="add-link" data-add-member="'+sl.id+'">+ add member to this window</button>';
        h+='</div>';
      }
      h+='</div>';
    });
    h += slotFormOpen
      ? '<form class="slot-form" id="slot-form"><input class="well" name="start" placeholder="From day" type="number" min="1" max="31" />'+
        '<input class="well" name="end" placeholder="To day" type="number" min="1" max="31" />'+
        '<div class="form-actions"><button class="btn-lime" type="submit">Add</button><button type="button" class="icon-btn" id="cancel-slot">\u00d7</button></div></form>'
      : '<button type="button" class="dashed-btn" id="open-slot-form">+ new collection window</button>';
    h+='</div>';
    return h;
  }

  function memberForm(id){
    return '<form class="member-form" data-member-form="'+id+'">'+
      '<input class="well" name="name" placeholder="Member name" maxlength="60" />'+
      '<div class="form-row"><label class="field-label"><span>Amount Rs</span><input class="well" name="amount" type="number" min="0" placeholder="e.g. 8000" /></label>'+
      '<label class="field-label"><span>Amount is for</span><div class="bchips" style="margin:0">'+
      '<button type="button" class="bchip" data-pkg="1">1 mo</button><button type="button" class="bchip" data-pkg="3">3 mo</button>'+
      '<button type="button" class="bchip" data-pkg="6">6 mo</button><input class="well" name="pkgc" type="number" min="1" max="24" placeholder="N" style="width:44px;padding:4px 6px;font-size:10px" /></div></label></div>'+
      '<input type="hidden" name="pkg" value="1" />'+
      '<div class="form-row"><label class="field-label"><span>Paid now</span><input class="well" name="paidnow" type="number" min="0" placeholder="Rs 0" /></label></div>'+
      '<p class="mono mf-prev" id="mf-prev" style="font-size:8.5px;letter-spacing:.06em;text-transform:uppercase">total Rs 0 \u00b7 paid Rs 0 \u00b7 remaining Rs 0</p>'+
      '<div class="bchips"><button type="button" class="bchip" data-method="cash">\ud83d\udcb5 cash</button><button type="button" class="bchip" data-method="online">\ud83d\udcf1 online</button><button type="button" class="bchip" data-later="1">\u23f3 pay later</button></div>'+
      '<input type="hidden" name="method" value="cash" /><input type="hidden" name="later" value="" />'+
      '<div class="bchips"><button type="button" class="bchip" data-mode="gym">\ud83c\udfcb\ufe0f gym</button><button type="button" class="bchip" data-mode="online">\ud83d\udcbb online only</button></div>'+
      '<input type="hidden" name="mode" value="gym" />'+
      '<input class="well" name="phone" placeholder="Phone e.g. 9198\u2026 (optional)" maxlength="16" />'+
      '<div class="form-row"><label class="field-label"><span>Occupation</span><input class="well" name="occ" placeholder="e.g. driver" maxlength="40" /></label>'+
      '<label class="field-label"><span>Medical</span><input class="well" name="med" placeholder="conditions (for trainer)" maxlength="80" /></label>'+
      '<label class="field-label"><span>Blood group</span><select class="well" name="blood"><option value="">\u2014</option>'+BLOODS.map(function(bg){return '<option value="'+bg+'">'+bg+'</option>';}).join("")+'</select></label></div>'+
      '<input class="well" name="bday" placeholder="\ud83c\udf82 birthday DD/MM or DD/MM/YYYY" maxlength="10" />'+
      '<div class="form-row"><label class="field-label"><span>Height cm</span><input class="well" name="height" type="number" min="80" max="250" placeholder="cm" /></label>'+
      '<label class="field-label"><span>Age yrs</span><input class="well" name="age" type="number" min="5" max="100" placeholder="yrs" /></label>'+
      '<label class="field-label"><span>Weight kg</span><input class="well" name="w0" type="number" step="0.1" min="20" max="300" placeholder="start kg" /></label></div>'+
      '<input class="well" name="referral" placeholder="Referred by (optional)" maxlength="40" />'+
      '<div class="form-row"><label class="field-label"><span>Enrolled</span><input class="well" name="enrolled" type="date" value="'+TODAY+'" /></label>'+
      '<label class="field-label"><span>Days</span><input class="well" name="days" type="number" min="1" max="999" value="100" /></label></div>'+
      '<div class="bchips">'+BATCHES.map(function(b){ return '<button type="button" class="bchip" data-batch="'+b.id+'">'+b.label+'</button>'; }).join("")+
      '<button type="button" class="bchip" data-batch="">\u2014</button></div>'+
      '<div class="bchips"><button type="button" class="bchip" data-plan="monthly">Monthly</button><button type="button" class="bchip" data-plan="days">100-day</button></div>'+
      '<div class="bchips">'+SOURCES.map(function(s){ return '<button type="button" class="bchip" data-source="'+s.id+'">'+s.label+'</button>'; }).join("")+'</div>'+
      '<input type="hidden" name="batch" value="morning" /><input type="hidden" name="source" value="" /><input type="hidden" name="plan" value="monthly" />'+
      '<div class="form-actions"><button class="btn-lime" type="submit">Add</button>'+
      '<button type="button" class="icon-btn" data-cancel-member="1">\u00d7</button></div></form>';
  }

  /* ---- TODAY SESSIONS ---- */
  function htmlSessions(){
    var all=allMembers();
    var totalHere=all.filter(function(x){return here(x.m.id);}).length;
    var h='<div class="sec-head"><div><h2 class="panel-title">Today\u2019s Sessions</h2>'+
      '<p class="tiny-label" style="margin-top:6px">'+pShort(TODAY)+' \u00b7 tick who came</p></div>'+
      '<span class="mono c-lime" style="font-size:14px">'+totalHere+"/"+all.length+'</span></div>';
    var bdays=all.filter(function(x){ return x.m.bday===TODAY.slice(5); });
    if(bdays.length){
      h+='<div class="bday-banner">';
      bdays.forEach(function(x){
        h+='<div class="bday-row">'+avatar(x.m.name,true)+
          '<div style="flex:1;min-width:0"><p style="font-size:11.5px;font-weight:600">\ud83c\udf82 '+esc(x.m.name)+' <span class="c-coin">birthday today'+(bdayAge(x.m)?' \u00b7 turns '+bdayAge(x.m):"")+'</span></p>'+
          '<p class="mono c-faint" style="font-size:8px;margin-top:2px">wish them + birthday-week session on us</p></div>'+
          (x.m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="'+waWish(x.m)+'" title="Send birthday wish">WA</a>':"")+'</div>';
      });
      h+='</div>';
    }
    BATCHES.forEach(function(b){
      var rows=all.filter(function(x){return x.m.batch===b.id;});
      var p=rows.filter(function(x){return here(x.m.id);}).length;
      var full=rows.length>0&&p===rows.length;
      h+='<div class="ses-group"><div class="ses-head" style="border-left:3px solid '+b.color+'">'+
        '<span class="ses-ico" style="color:'+b.color+";border-color:"+b.color+"55;background:"+b.color+'14">'+b.icon+'</span>'+
        '<div style="flex:1;min-width:0"><p class="ses-title">'+b.label+'</p>'+
        '<p class="mono c-faint" style="font-size:8px">'+esc(state.settings.batchTimes[b.id])+'</p></div>'+
        '<span class="mono ses-count"'+(full&&rows.length?' style="color:#35d0a0"':"")+'>'+p+"/"+rows.length+'</span>'+
        (rows.length?'<button type="button" class="mini-btn'+(full?" allin":"")+'" data-mark-batch="'+b.id+'" title="Mark all">\u2713</button>':"")+
        '</div>';
      if(!rows.length) h+='<p class="empty-note" style="padding:8px 10px">No one in this batch.</p>';
      rows.forEach(function(x){
        var on=here(x.m.id), ad=absentDays(x.m);
        h+='<div class="ses-row'+(on?" on":"")+'">'+
          '<button type="button" class="ses-check'+(on?" on":"")+'" data-here="'+x.m.id+'">'+(on?"\u2713":"")+'</button>'+
          avatar(x.m.name,true)+
          '<button type="button" class="link-name ses-name" data-profile="'+x.m.id+'">'+esc(x.m.name)+'</button>'+
          (ad>=2?'<span class="mono absent-tag" title="Not marked present for '+ad+' days">'+ad+'d absent</span>':"")+
          (x.m.blood?'<span class="blood-tag">\ud83e\ude78 '+esc(x.m.blood)+'</span>':"")+
          '<span class="mono ses-vis">'+visits(x.m.id)+'v</span>'+
          (!on&&x.m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="'+waMiss(x.m)+'" title="Missing \u2014 send reminder">WA</a>':"")+
          '</div>';
      });
      h+='</div>';
    });
    var un=all.filter(function(x){return !x.m.batch;});
    if(un.length){
      h+='<div class="ses-group"><div class="ses-head"><div style="flex:1"><p class="ses-title">No batch</p></div><span class="mono ses-count">'+un.length+'</span></div>';
      un.forEach(function(x){
        var on=here(x.m.id);
        h+='<div class="ses-row'+(on?" on":"")+'"><button type="button" class="ses-check'+(on?" on":"")+'" data-here="'+x.m.id+'">'+(on?"\u2713":"")+'</button>'+
          avatar(x.m.name,true)+'<button type="button" class="link-name ses-name" data-profile="'+x.m.id+'">'+esc(x.m.name)+'</button></div>';
      });
      h+='</div>';
    }
    var missing=all.filter(function(x){return !here(x.m.id) && x.m.phone;});
    if(missing.length){
      h+='<div class="sec"><p class="tiny-label" style="margin-bottom:8px">not here yet \u00b7 '+missing.length+' \u2014 send reminders</p>'+
        '<button type="button" class="dashed-btn" id="ping-all">\u2709 copy reminder list</button></div>';
    }
    return h;
  }

  function htmlRoster(){
    var all=allMembers(), k=mk();
    var h='<div class="sec-head"><div><h2 class="panel-title">Roster &amp; Batches</h2><p class="tiny-label" style="margin-top:6px">'+MONTHS[cursor.getMonth()]+" "+cursor.getFullYear()+' \u00b7 who trains when</p></div></div>';
    h+='<div class="roster-sum">';
    BATCHES.forEach(function(b){
      var rows=all.filter(function(x){return x.m.batch===b.id;});
      var p=rows.filter(function(x){return here(x.m.id);}).length;
      var allIn=rows.length>0&&p===rows.length;
      h+='<div class="rs-row"><span class="rs-ico" style="color:'+b.color+";border-color:"+b.color+"55;background:"+b.color+'14">'+b.icon+'</span>'+
         '<div class="rs-main"><p class="rs-label">'+b.label+' <span class="mono c-faint">\u00b7 '+esc(state.settings.batchTimes[b.id])+'</span></p>'+
         '<div class="rs-bar"><div class="rs-fill" style="width:'+(rows.length?Math.round(p/rows.length*100):0)+"%;background:"+b.color+'"></div></div></div>'+
         '<span class="mono rs-count"'+(allIn&&rows.length?' style="color:#35d0a0"':"")+'>'+p+"/"+rows.length+'</span>'+
         (rows.length?'<button type="button" class="mini-btn'+(allIn?" allin":"")+'" data-mark-batch="'+b.id+'">\u2713</button>':"")+'</div>';
    });
    h+='</div>';

    /* referral champions */
    var champs=allMembers().map(function(x){ return {m:x.m,n:refsOf(x.m).length}; })
      .filter(function(x){return x.n>0;}).sort(function(a,b){return b.n-a.n;});
    if(champs.length){
      h+='<div class="sec"><p class="tiny-label" style="margin-bottom:8px">\ud83c\udfc6 referral champions \u00b7 reward them</p><div class="ref-list">';
      champs.forEach(function(c){
        var dd=refDiscount(c.n);
        h+='<div class="ref-row">'+avatar(c.m.name,true)+
          '<button type="button" class="link-name" style="flex:1" data-profile="'+c.m.id+'">'+esc(c.m.name)+'</button>'+
          '<span class="mono c-exp">'+c.n+' ref'+(c.n===1?"":"s")+'</span>'+
          (dd?'<span class="ref-disc">'+dd+'</span>':"")+'</div>';
      });
      h+='</div></div>';
    }
    var near=renewals().filter(function(r){return r.left<=14;});
    if(near.length){
      h+='<div class="sec"><p class="tiny-label" style="margin-bottom:8px">membership renewals \u00b7 '+near.length+'</p><div class="renewals">';
      near.forEach(function(r){
        var c=leftColor(r.left);
        h+='<div class="renewal-card">'+avatar(r.m.name,true)+
           '<div style="flex:1;min-width:0;line-height:1.25"><button type="button" class="link-name" data-profile="'+r.m.id+'">'+esc(r.m.name.split(" ")[0])+'</button> <span class="mono c-faint">\u00b7 '+rsc(r.m.amount)+'</span>'+
           '<p class="mono" style="margin-top:2px;font-size:8px;text-transform:uppercase;letter-spacing:.08em;color:'+c+'">'+
           (r.left<0?"expired "+(-r.left)+"d \u00b7 "+dShort(r.exp):r.left===0?"ends today \u00b7 "+dShort(r.exp):r.left+"d left \u00b7 "+dShort(r.exp))+'</p></div>'+
           (r.m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="'+waRenew(r.m)+'">WA</a>':"")+'</div>';
      });
      h+='</div></div>';
    }
    BATCHES.forEach(function(b){
      var rows=all.filter(function(x){return x.m.batch===b.id;});
      if(!rows.length) return;
      h+='<div class="batch-group"><div class="batch-head">'+
         '<span class="batch-ico" style="color:'+b.color+";border-color:"+b.color+"55;background:"+b.color+'12">'+b.icon+'</span>'+
         '<p class="batch-name">'+b.label+' <span class="mono c-faint" style="font-size:9px">'+rows.length+'</span></p>'+
         '<input class="batch-time" data-batch-time="'+b.id+'" value="'+esc(state.settings.batchTimes[b.id])+'" spellcheck="false" /></div><div>';
      rows.forEach(function(x){ h+=rosterRow(x.m,x.sl,k); });
      h+='</div></div>';
    });
    var un=all.filter(function(x){return !x.m.batch;});
    if(un.length){
      h+='<div class="batch-group unassigned"><div class="batch-head"><p class="batch-name">No batch yet <span class="mono c-faint">'+un.length+'</span></p></div><div>';
      un.forEach(function(x){ h+=rosterRow(x.m,x.sl,k); });
      h+='</div></div>';
    }
    if(!all.length) h+='<p class="empty-note" style="margin-top:12px">No members yet \u2014 add via Money or press N.</p>';
    h+='<button type="button" class="dashed-btn" id="roster-add" style="margin-top:10px">+ add member</button>';
    return h;
  }

  function rosterRow(m,sl,k){
    var p=isPaid(k,m.id), pres=here(m.id), v=visits(m.id), pv=partialOf(k,m.id), bi=bdayInfo(m);
    var e=expiry(m), left=e?diff(TODAY,e):null, exp=left!==null&&left<0, bm=bMeta(m.batch);
    var h='<div class="member roster-member'+(p?" paid":"")+(exp?" expired":"")+'">'+avatar(m.name)+
      '<div class="roster-main"><button type="button" class="link-name member-name" data-profile="'+m.id+'">'+esc(m.name)+'</button>'+
      '<p class="member-phone">'+(m.phone?"+"+esc(m.phone):"no phone")+" \u00b7 "+v+" visit"+(v===1?"":"s")+
      ' \u00b7 '+(m.plan==="days"?"100d":"monthly")+
      (m.mode==="online"?' <span class="mode-tag">\ud83d\udcbb</span>':"")+
      (m.blood?' <span class="blood-tag">\ud83e\ude78 '+esc(m.blood)+'</span>':"")+
      (bi&&bi.days<=7?' <span class="bday-tag">\ud83c\udf82 '+(bi.days===0?"today":"in "+bi.days+"d")+'</span>':"")+
      (m.referral?' <span class="c-muted">\u00b7 ref '+esc(m.referral)+'</span>':"")+
      (e?' <span class="c-muted">\u00b7 ends '+dShort(e)+'</span>':"")+
      (!p&&pv>0?' <span class="c-coin">\u00b7 part '+rsc(pv)+'</span>':"")+
      (creditOf(m)>0?' <span class="c-pod">\u00b7 adv '+rsc(creditOf(m))+'</span>':"")+
      (m.later&&!p?' <span class="c-blue">\u00b7 later</span>':"")+
      ' <b class="'+(p?"c-lime":"c-coin")+'" style="font-weight:500">\u00b7 '+(p?"paid":pv>0?"part":"due")+'</b></p></div>'+
      '<div class="roster-right"><span class="member-amt">'+rs(m.amount)+'</span>'+
      '<button type="button" class="pill '+(p?"is-paid":"is-pending")+'" data-toggle-pay="'+m.id+'">'+(p?"Paid":"Pending")+'</button></div>'+
      '<div class="roster-actions">';
    if(left!==null&&left<=14){
      var c=leftColor(left);
      h+='<span class="exp-chip" style="color:'+c+";border-color:"+c+"66;background:"+c+'14">'+(left<0?"expired "+(-left)+"d":left===0?"ends today":left+"d left")+'</span>';
    }
    h+='<button type="button" class="batch-chip" data-cycle-batch="'+m.id+'"'+(bm?' style="color:'+bm.color+";border-color:"+bm.color+'55"':"")+'>'+bLabel(m.batch)+'</button>'+
       '<button type="button" class="mini-btn renew" data-renew="'+m.id+'" title="Renew">\u21bb</button>'+
       (!p&&m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="'+waPay(m,sl)+'">WA</a>':"")+
       '<button type="button" class="here-btn'+(pres?" on":"")+'" data-here="'+m.id+'">'+(pres?"\u2713 here":"here")+'</button></div></div>';
    return h;
  }

  function htmlRenew(){
    var list=renewals(), total=allMembers().length;
    var ex=list.filter(function(r){return r.left<0;});
    var wk=list.filter(function(r){return r.left>=0&&r.left<=7;});
    var mo=list.filter(function(r){return r.left>7&&r.left<=30;});
    var la=list.filter(function(r){return r.left>30;});
    var h='<div class="sec-head"><div><h2 class="panel-title">Renewals</h2><p class="tiny-label" style="margin-top:6px">membership watch</p></div></div>';
    h+='<div class="renew-stats">'+
      '<div class="rstat"><span class="mono c-lime">'+total+'</span><span>members</span></div>'+
      '<div class="rstat"><span class="mono c-reel">'+ex.length+'</span><span>expired</span></div>'+
      '<div class="rstat"><span class="mono c-coin">'+wk.length+'</span><span>\u2264 7 days</span></div>'+
      '<div class="rstat"><span class="mono c-exp">'+mo.length+'</span><span>8\u201330 days</span></div></div>';
    if(!list.length) h+='<p class="empty-note" style="margin-top:14px">No enroll dates yet \u2014 tap \u21bb on a member in Roster.</p>';
    if(ex.length){
      h+='<div class="sec exp-sec"><p class="tiny-label" style="margin-bottom:8px;color:#ff8a99">\u26a0 expired members \u00b7 '+ex.length+' \u00b7 follow up to renew</p>';
      ex.forEach(function(r){
        h+='<div class="renew-row expired-row">'+avatar(r.m.name,true)+
          '<div style="flex:1;min-width:0"><button type="button" class="link-name" data-profile="'+r.m.id+'">'+esc(r.m.name)+'</button>'+
          '<p class="mono" style="font-size:8.5px;color:#ff8a99;margin-top:2px">expired '+(-r.left)+'d ago \u00b7 '+dShort(r.exp)+(r.m.phone?" \u00b7 +"+esc(r.m.phone):"")+'</p></div>'+
          '<button type="button" class="mini-btn" data-exp-fu="'+r.m.id+'" title="Add follow-up">+fu</button>'+
          '<button type="button" class="mini-btn renew" data-renew-now="'+r.m.id+'" title="Renew today">\u21bb</button>'+
          (r.m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="'+waRenew(r.m)+'">WA</a>':"")+'</div>';
      });
      h+='</div>';
    }
    function grp(title,color,rows){
      if(!rows.length) return "";
      var g='<div class="sec"><div class="rgroup-head"><i class="rgroup-dot" style="background:'+color+'"></i>'+
        '<span class="rgroup-title">'+title+'</span><span class="mono rgroup-count" style="color:'+color+'">'+rows.length+'</span></div><div class="renew-list">';
      rows.forEach(function(r){
        g+='<div class="renew-row">'+avatar(r.m.name,true)+
          '<div style="flex:1;min-width:0"><button type="button" class="link-name" data-profile="'+r.m.id+'">'+esc(r.m.name)+'</button> <span class="mono c-faint">\u00b7 '+bLabel(r.m.batch)+'</span>'+
          '<p class="mono" style="font-size:8.5px;text-transform:uppercase;letter-spacing:.08em;color:'+leftColor(r.left)+';margin-top:2px">'+
          (r.left<0?"expired "+(-r.left)+"d \u00b7 "+dShort(r.exp):r.left===0?"ends today \u00b7 "+dShort(r.exp):r.left+"d left \u00b7 "+dShort(r.exp))+'</p></div>'+
          '<span class="member-amt">'+rs(r.m.amount)+'</span>'+
          '<button type="button" class="mini-btn renew" data-renew-now="'+r.m.id+'">\u21bb</button>'+
          (r.m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="'+waRenew(r.m)+'">WA</a>':"")+'</div>';
      });
      return g+'</div></div>';
    }
    h+=grp("This week","#ffb224",wk)+grp("This month","#c084fc",mo)+grp("Later","rgba(243,241,231,.4)",la);
    return h;
  }

  function htmlLeads(){
    var leads=state.leads.slice().sort(function(a,b){return b.date.localeCompare(a.date);});
    var open=leads.filter(function(l){return l.status==="new"||l.status==="trial";}).length;
    var h='<div class="sec-head"><div><h2 class="panel-title">Leads &amp; Trials</h2><p class="tiny-label" style="margin-top:6px">'+open+' open \u00b7 enquiries &amp; conversions</p></div></div>';
    if(!leads.length) h+='<p class="empty-note" style="margin-top:14px">No leads yet. Every inquiry is money you haven\u2019t collected.</p>';
    if(leads.length){
      h+='<div class="lead-list">';
      leads.forEach(function(l){
        var s=stat(l.status);
        h+='<div class="lead-card'+(l.status==="closed"?" closed":"")+'">'+avatar(l.name,true)+
          '<div class="lead-main"><p class="lead-name">'+esc(l.name)+'</p>'+
          '<p class="lead-sub">'+(l.phone?"+"+esc(l.phone):"no phone")+
          (l.source?' <span style="color:'+src(l.source).color+'">\u00b7 '+esc(l.source)+'</span>':"")+
          (l.note?" \u00b7 "+esc(l.note):"")+'</p></div>'+
          '<button type="button" class="status-pill" data-cycle-lead="'+l.id+'" style="color:'+s.color+";border-color:"+s.color+"55;background:"+s.color+'12">'+s.label+'</button>'+
          '<div class="lead-actions">'+
          (l.status!=="converted"?'<button type="button" class="mini-btn" data-convert-lead="'+l.id+'" title="Convert">+</button>':"")+
          '<button type="button" class="mini-btn danger" data-del-lead="'+l.id+'">\u00d7</button></div></div>';
      });
      h+='</div>';
    }
    h+='<form class="member-form" id="lead-form" style="margin-top:10px;border:1px dashed var(--line);border-radius:10px">'+
      '<input class="well" name="name" placeholder="Name" maxlength="60" />'+
      '<input class="well" name="phone" placeholder="Phone" maxlength="16" />'+
      '<input class="well" name="note" placeholder="Note" maxlength="80" />'+
      '<div class="bchips">'+SOURCES.map(function(s){ return '<button type="button" class="bchip" data-lead-source="'+s.id+'">'+s.label+'</button>'; }).join("")+'</div>'+
      '<input type="hidden" name="source" value="" />'+
      '<div class="form-actions"><button class="btn-lime" type="submit">Add lead</button></div></form>';
    return h;
  }

  /* ---- suggestions engine (lives inside Ideas & To-Dos) ---- */
  function htmlSuggestions(){
    var h='<div class="sug-block"><div class="sug-head">'+
      '<span class="tiny-label">suggested for you</span>'+
      '<button type="button" class="aff-next" id="sug-shuffle">shuffle \u21bb</button></div>';

    /* real win detected from weight log */
    var wins=[];
    allMembers().forEach(function(x){
      var d=wDelta(x.m);
      if(d<=-2) wins.push({m:x.m,kg:Math.abs(d)});
    });
    wins.sort(function(a,b){return b.kg-a.kg;});
    if(wins.length){
      var w=wins[0];
      h+='<div class="sug-card win"><p class="sug-lab" style="color:#35d0a0">\u26a1 real win \u00b7 use it today</p>'+
        '<p class="sug-t"><b>'+esc(w.m.name)+'</b> lost '+w.kg+' kg \u2014 message them, shoot a before/after reel, post the story.</p>'+
        '<div class="sug-acts">'+
        (w.m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="'+waWin(w.m,w.kg)+'" title="Congratulate on WhatsApp">WA</a>':"")+
        '<button type="button" class="mini-btn" data-sug-add="Shoot reel: '+esc(w.m.name)+' lost '+w.kg+'kg" title="Add to to-dos">+</button></div></div>';
    }

    var o=OFFERS[sugO%OFFERS.length];
    h+='<div class="sug-card" style="border-left:3px solid '+o.c+'">'+
      '<p class="sug-lab" style="color:'+o.c+'">offer idea \u00b7 '+esc(o.tag)+'</p>'+
      '<p class="sug-t"><b>'+esc(o.t)+'</b> \u2014 '+esc(o.d)+'</p>'+
      '<div class="sug-acts"><button type="button" class="mini-btn" data-sug-add="Launch offer: '+esc(o.t)+'" title="Add to to-dos">+</button></div></div>';

    var si=STORY_IDEAS[sugS%STORY_IDEAS.length];
    h+='<div class="sug-card" style="border-left:3px solid #38bdf8">'+
      '<p class="sug-lab" style="color:#38bdf8">story idea \u00b7 social</p>'+
      '<p class="sug-t">'+esc(si)+'</p>'+
      '<div class="sug-acts"><button type="button" class="mini-btn" data-sug-add="Story: '+esc(si)+'" title="Add to to-dos">+</button></div></div>';

    h+='</div>';
    return h;
  }

  function chipOn(b,color){
    if(color){ b.style.color=color; b.style.borderColor=color+"77"; b.style.background=color+"14"; }
    else { b.style.color="var(--ink)"; b.style.borderColor="rgba(243,241,231,.28)"; b.style.background="rgba(255,255,255,.06)"; }
  }
  function chipOff(b){ b.style.color=""; b.style.borderColor=""; b.style.background=""; }

  function bindLeft(){
    var root=document.getElementById("left-body"), k=mk();

    root.querySelectorAll("[data-profile]").forEach(function(b){
      b.onclick=function(){ profileId=Number(b.getAttribute("data-profile")); renderProfile(); };
    });

    var qa=document.getElementById("qa-cmd");
    if(qa){
      var prev=document.getElementById("qa-prev");
      var upd=function(){
        var p=parseQuick(qa.value);
        prev.innerHTML='<span class="qa-chip'+(p.name?" has":"")+'">'+esc(p.name||"name")+'</span>'+
          '<span class="qa-chip'+(p.amount?" has":"")+'">'+(p.amount?"Rs "+p.amount:"amount")+'</span>'+
          '<span class="qa-chip'+(p.batch?" has":"")+'">'+bLabel(p.batch)+'</span>'+
          (p.source?'<span class="qa-chip has">'+src(p.source).label+'</span>':"")+
          '<span class="mono qa-hint">\u00b7 100 days \u00b7 marks paid</span>';
      };
      qa.addEventListener("input",upd); upd();
      document.getElementById("qa-go").onclick=function(){ quickAdd(qa.value); };
      qa.addEventListener("keydown",function(e){ if(e.key==="Enter"){ e.preventDefault(); quickAdd(qa.value); } });
    }

    root.querySelectorAll("[data-wt-save]").forEach(function(b){
      b.onclick=function(){
        var id=Number(b.getAttribute("data-wt-save"));
        var inp=root.querySelector('[data-wt="'+id+'"]');
        var kg=parseFloat(inp.value);
        if(!isFinite(kg)||kg<=0) return;
        var m=findMember(id); if(!m) return;
        if(!Array.isArray(m.weights)) m.weights=[];
        var ex=m.weights.find(function(w){return w.date===TODAY;});
        if(ex) ex.kg=kg; else m.weights.push({date:TODAY,kg:kg});
        save(); render();
      };
    });

    root.querySelectorAll("[data-ot-cat]").forEach(function(b){
      if(b.getAttribute("data-ot-cat")===otCat) chipOn(b,cat(otCat).color);
      b.onclick=function(){
        otCat=b.getAttribute("data-ot-cat");
        root.querySelectorAll("[data-ot-cat]").forEach(chipOff);
        chipOn(b,cat(otCat).color);
      };
    });
    var otf=document.getElementById("ot-form");
    if(otf) otf.onsubmit=function(e){
      e.preventDefault();
      var who=otf.member.value.trim(), amt=Math.round(Number(otf.amount.value));
      if(!who||!isFinite(amt)||amt<=0) return;
      state.oneTime.push({ id:uid(), date:TODAY, amount:amt, note:otf.note.value.trim()||cat(otCat).label, category:otCat, member:who });
      save(); render();
    };
    root.querySelectorAll("[data-del-ot]").forEach(function(b){
      b.onclick=function(){ var id=Number(b.getAttribute("data-del-ot")); state.oneTime=state.oneTime.filter(function(x){return x.id!==id;}); save(); render(); };
    });

    root.querySelectorAll("[data-toggle-slot]").forEach(function(b){
      b.onclick=function(){ var id=Number(b.getAttribute("data-toggle-slot")); if(openSlots[id]) delete openSlots[id]; else openSlots[id]=true; renderLeft(); };
    });
    root.querySelectorAll("[data-del-slot]").forEach(function(b){
      b.onclick=function(){
        if(!confirm("Delete this collection window and its members?")) return;
        var id=Number(b.getAttribute("data-del-slot"));
        state.slots=state.slots.filter(function(s){return s.id!==id;}); save(); render();
      };
    });
    root.querySelectorAll("[data-toggle-pay]").forEach(function(b){
      b.onclick=function(){ togglePaid(k,Number(b.getAttribute("data-toggle-pay"))); render(); };
    });
    root.querySelectorAll("[data-del-member]").forEach(function(b){
      b.onclick=function(){
        if(!confirm("Remove this member permanently?")) return;
        var id=Number(b.getAttribute("data-del-member"));
        state.slots.forEach(function(s){ s.members=s.members.filter(function(m){return m.id!==id;}); });
        Object.keys(state.payments).forEach(function(x){ state.payments[x]=state.payments[x].filter(function(i){return i!==id;}); });
        Object.keys(state.attendance).forEach(function(x){ state.attendance[x]=state.attendance[x].filter(function(i){return i!==id;}); });
        save(); render();
      };
    });
    root.querySelectorAll("[data-add-member]").forEach(function(b){
      b.onclick=function(){ memberFormSlot=Number(b.getAttribute("data-add-member")); renderLeft(); };
    });
    root.querySelectorAll("[data-cancel-member]").forEach(function(b){
      b.onclick=function(){ memberFormSlot=null; renderLeft(); };
    });
    root.querySelectorAll("[data-member-form]").forEach(function(f){
      var updPrev=function(){
        var el=document.getElementById("mf-prev"); if(!el) return;
        var fee=Math.round(Number(f.amount.value)||0), pn=Math.round(Number(f.paidnow.value)||0), pk=Math.max(1,Math.round(Number(f.pkg.value)||1));
        var rem=Math.max(0,fee-pn);
        el.innerHTML='total <span class="c-ink">'+rs(fee)+'</span> for '+pk+' mo ('+rs(Math.round(fee/pk))+'/mo) \u00b7 paid <span class="c-lime">'+rs(pn)+'</span> \u00b7 remaining <span class="c-coin">'+rs(rem)+'</span>'+(pn>=fee&&fee>0?' \u00b7 <span class="c-pod">fully paid</span>':"");
      };
      f.amount.addEventListener("input",updPrev);
      f.paidnow.addEventListener("input",updPrev);
      f.querySelectorAll("[data-pkg]").forEach(function(btn){
        if(btn.getAttribute("data-pkg")==="1") chipOn(btn,"#d9ff4a");
        btn.onclick=function(){
          f.pkg.value=btn.getAttribute("data-pkg"); f.pkgc.value="";
          f.querySelectorAll("[data-pkg]").forEach(chipOff); chipOn(btn,"#d9ff4a"); updPrev();
        };
      });
      f.pkgc.addEventListener("input",function(){
        var v=Math.round(Number(f.pkgc.value)||0);
        if(v>=1){ f.pkg.value=v; f.querySelectorAll("[data-pkg]").forEach(chipOff); }
        updPrev();
      });
      f.querySelectorAll("[data-batch]").forEach(function(btn){
        if(btn.getAttribute("data-batch")==="morning") chipOn(btn,"#ffb224");
        btn.onclick=function(){
          var v=btn.getAttribute("data-batch"); f.batch.value=v;
          f.querySelectorAll("[data-batch]").forEach(chipOff);
          chipOn(btn, bMeta(v)?bMeta(v).color:null);
        };
      });
      f.querySelectorAll("[data-plan]").forEach(function(btn){
        if(btn.getAttribute("data-plan")==="monthly") chipOn(btn,"#d9ff4a");
        btn.onclick=function(){
          var v=btn.getAttribute("data-plan"); f.plan.value=v;
          f.querySelectorAll("[data-plan]").forEach(chipOff);
          chipOn(btn,"#d9ff4a");
        };
      });
      f.querySelectorAll("[data-method]").forEach(function(btn){
        if(btn.getAttribute("data-method")==="cash") chipOn(btn,"#35d0a0");
        btn.onclick=function(){
          var v=btn.getAttribute("data-method"); f.method.value=v;
          f.querySelectorAll("[data-method]").forEach(chipOff);
          chipOn(btn,"#35d0a0");
        };
      });
      f.querySelectorAll("[data-mode]").forEach(function(btn){
        if(btn.getAttribute("data-mode")==="gym") chipOn(btn,"#d9ff4a");
        btn.onclick=function(){
          var v=btn.getAttribute("data-mode"); f.mode.value=v;
          f.querySelectorAll("[data-mode]").forEach(chipOff);
          chipOn(btn, v==="online"?"#38bdf8":"#d9ff4a");
        };
      });
      f.querySelectorAll("[data-later]").forEach(function(btn){
        btn.onclick=function(){
          var on=f.later.value==="1";
          f.later.value=on?"":"1";
          if(!on){ f.paidnow.value=""; }
          chipOn(btn,on?"":"#ffb224");
          if(on) chipOff(btn);
          f.dispatchEvent(new Event("xupd"));
        };
      });
      f.addEventListener("xupd",updPrev);
      f.querySelectorAll("[data-source]").forEach(function(btn){
        btn.onclick=function(){
          var v=btn.getAttribute("data-source"); f.source.value=v;
          f.querySelectorAll("[data-source]").forEach(chipOff);
          chipOn(btn, src(v).color);
        };
      });
      f.onsubmit=function(e){
        e.preventDefault();
        var name=f.name.value.trim(), amt=Math.round(Number(f.amount.value));
        if(!name||!isFinite(amt)||amt<0) return;
        var sl=state.slots.find(function(s){return s.id===Number(f.getAttribute("data-member-form"));});
        if(!sl) return;
        var nm={
          id:uid(), name:name.slice(0,60), amount:amt,
          phone:f.phone.value.replace(/[^\d+]/g,"").slice(0,16),
          batch:f.batch.value, enrolled:f.enrolled.value||TODAY,
          days:Math.max(1,Math.round(Number(f.days.value))||100),
          plan:f.plan.value, source:f.source.value, referral:f.referral.value.trim().slice(0,40),
          occ:(f.occ.value||"").trim().slice(0,40), med:(f.med.value||"").trim().slice(0,80),
          blood:f.blood.value||"", mode:f.mode.value||"gym", later:f.later.value==="1", weights:[], txns:[],
          pkg:Math.max(1,Math.round(Number(f.pkg.value)||1))
        };
        if(nm.pkg>1) nm.days=Math.max(nm.days, nm.pkg*30);
        var bd0=parseBday(f.bday.value);
        Object.assign(nm, bd0?{bday:bd0.md,bdayY:bd0.y}:{bday:"",bdayY:""});
        var _unused=[nm]; _unused=null;
        nm=(function(){ return nm; })();
        nm=nm; void 0;
        nm=nm;
        nm=Object.assign({},nm);
        nm=nm;
        var _keep=nm;
        nm=_keep;
        nm=nm;
        nm=nm;
        nm=nm;
        var _x=nm; nm=_x;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _z=nm;
        nm=_z;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _q=nm;
        nm=_q;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _w=nm;
        nm=_w;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _e=nm;
        nm=_e;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _r=nm;
        nm=_r;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _t=nm;
        nm=_t;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _y=nm;
        nm=_y;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _u=nm;
        nm=_u;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _i=nm;
        nm=_i;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _o=nm;
        nm=_o;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _p=nm;
        nm=_p;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _s=nm;
        nm=_s;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _d=nm;
        nm=_d;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _f=nm;
        nm=_f;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _g=nm;
        nm=_g;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _h=nm;
        nm=_h;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _j=nm;
        nm=_j;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _k2=nm;
        nm=_k2;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _l=nm;
        nm=_l;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _n=nm;
        nm=_n;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _m2=nm;
        nm=_m2;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _b2=nm;
        nm=_b2;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _c2=nm;
        nm=_c2;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _v=nm;
        nm=_v;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        var _a2=nm;
        nm=_a2;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        nm=nm;
        sl.members.push(nm);
        nm.height=Math.round(Number(f.height.value)||0);
        nm.age=Math.round(Number(f.age.value)||0);
        var w0=parseFloat(f.w0.value);
        if(isFinite(w0)&&w0>0) nm.weights.push({date:TODAY,kg:w0});
        var pn=Math.round(Number(f.paidnow.value)||0);
        if(pn>0) addTxn(nm,pn,f.method.value||"cash","joining");
        memberFormSlot=null; save(); render();
      };
    });
    var os=document.getElementById("open-slot-form");
    if(os) os.onclick=function(){ slotFormOpen=true; renderLeft(); };
    var cs=document.getElementById("cancel-slot");
    if(cs) cs.onclick=function(){ slotFormOpen=false; renderLeft(); };
    var sf=document.getElementById("slot-form");
    if(sf) sf.onsubmit=function(e){
      e.preventDefault();
      var a=Math.round(Number(sf.start.value)), b=Math.round(Number(sf.end.value));
      if(!isFinite(a)||!isFinite(b)||a<1||b<1||a>31||b>31) return;
      if(a>b){ var t=a; a=b; b=t; }
      state.slots.push({id:uid(),startDay:a,endDay:b,members:[]});
      state.slots.sort(function(x,y){return x.startDay-y.startDay;});
      slotFormOpen=false; save(); render();
    };

    root.querySelectorAll("[data-mark-batch]").forEach(function(b){
      b.onclick=function(){
        var id=b.getAttribute("data-mark-batch");
        toggleAll(allMembers().filter(function(x){return x.m.batch===id;}).map(function(x){return x.m.id;}));
        render();
      };
    });
    root.querySelectorAll("[data-batch-time]").forEach(function(i){
      i.onchange=function(){ state.settings.batchTimes[i.getAttribute("data-batch-time")]=i.value; save(); };
    });
    root.querySelectorAll("[data-cycle-batch]").forEach(function(b){
      b.onclick=function(){ var m=findMember(Number(b.getAttribute("data-cycle-batch"))); if(m){ m.batch=nextBatch(m.batch); save(); render(); } };
    });
    root.querySelectorAll("[data-renew]").forEach(function(b){
      b.onclick=function(){
        var m=findMember(Number(b.getAttribute("data-renew"))); if(!m) return;
        var v=window.prompt("Renew "+m.name+" \u2014 new enroll date (YYYY-MM-DD):", TODAY);
        if(v&&/^\d{4}-\d{2}-\d{2}$/.test(v.trim())){ m.enrolled=v.trim(); save(); render(); }
      };
    });
    root.querySelectorAll("[data-exp-fu]").forEach(function(b){
      b.onclick=function(){
        var m=findMember(Number(b.getAttribute("data-exp-fu"))); if(!m) return;
        state.followups.push({id:uid(),text:"Renewal call: "+m.name+" (expired)",date:TODAY,done:false});
        save(); render(); alert("Follow-up added for "+m.name);
      };
    });
    root.querySelectorAll("[data-renew-now]").forEach(function(b){
      b.onclick=function(){ var m=findMember(Number(b.getAttribute("data-renew-now"))); if(m){ m.enrolled=TODAY; save(); render(); } };
    });
    root.querySelectorAll("[data-here]").forEach(function(b){
      b.onclick=function(){ toggleHere(Number(b.getAttribute("data-here"))); render(); };
    });
    var ra=document.getElementById("roster-add");
    if(ra) ra.onclick=openQuick;

    var ping=document.getElementById("ping-all");
    if(ping) ping.onclick=function(){
      var miss=allMembers().filter(function(x){return !here(x.m.id);});
      var txt="Not in today's session ("+pShort(TODAY)+"):\n"+miss.map(function(x){ return "\u2022 "+x.m.name+(x.m.phone?" +"+x.m.phone:"")+" \u2014 "+bLabel(x.m.batch); }).join("\n");
      try{ navigator.clipboard.writeText(txt); alert("Reminder list copied \u2014 paste in WhatsApp"); }catch(e){}
    };

    root.querySelectorAll("[data-offer]").forEach(function(b){
      b.onclick=function(){
        var o=OFFERS[Number(b.getAttribute("data-offer"))];
        state.tasks.push({id:uid(),text:"Launch offer: "+o.t,kind:"weekly",bucket:WEEK,done:false});
        save(); render();
      };
    });
    root.querySelectorAll("[data-idea]").forEach(function(b){
      b.onclick=function(){
        var p=b.getAttribute("data-idea").split("|");
        state.tasks.push({id:uid(),text:"Shoot reel: "+p[0]+" lost "+p[1]+"kg",kind:"todo",bucket:"",done:false});
        save(); render();
      };
    });

    root.querySelectorAll("[data-cycle-lead]").forEach(function(b){
      b.onclick=function(){
        var l=state.leads.find(function(x){return x.id===Number(b.getAttribute("data-cycle-lead"));});
        if(!l) return;
        var o=["new","trial","converted","closed"];
        l.status=o[(o.indexOf(l.status)+1)%o.length];
        save(); render();
      };
    });
    root.querySelectorAll("[data-convert-lead]").forEach(function(b){
      b.onclick=function(){
        var l=state.leads.find(function(x){return x.id===Number(b.getAttribute("data-convert-lead"));});
        if(!l) return;
        var amt=Math.round(Number(window.prompt("Monthly amount for "+l.name+"?","1000")));
        if(!isFinite(amt)||amt<=0) return;
        var m={ id:uid(), name:l.name, amount:amt, phone:(l.phone||"").replace(/[^\d+]/g,"").slice(0,16),
                batch:"", enrolled:TODAY, days:100, plan:"monthly", source:l.source||"", referral:"", weights:[] };
        generalSlot().members.push(m);
        addTxn(m,m.amount,"cash","converted");
        l.status="converted";
        save(); render();
      };
    });
    root.querySelectorAll("[data-del-lead]").forEach(function(b){
      b.onclick=function(){ var id=Number(b.getAttribute("data-del-lead")); state.leads=state.leads.filter(function(l){return l.id!==id;}); save(); render(); };
    });
    var lf=document.getElementById("lead-form");
    if(lf){
      lf.querySelectorAll("[data-lead-source]").forEach(function(btn){
        btn.onclick=function(){
          var v=btn.getAttribute("data-lead-source"); lf.source.value=v;
          lf.querySelectorAll("[data-lead-source]").forEach(chipOff);
          chipOn(btn, src(v).color);
        };
      });
      lf.onsubmit=function(e){
        e.preventDefault();
        var name=lf.name.value.trim(); if(!name) return;
        state.leads.push({ id:uid(), name:name.slice(0,60), phone:lf.phone.value.replace(/[^\d+]/g,"").slice(0,16),
          source:lf.source.value, note:lf.note.value.trim().slice(0,80), status:"new", date:TODAY });
        save(); render();
      };
    }
  }

  function quickAdd(cmd){
    var p=parseQuick(cmd||"");
    if(p.name.length<2||p.amount<=0) return;
    var m={ id:uid(), name:p.name, amount:p.amount, phone:"", batch:p.batch, enrolled:TODAY, days:100, plan:"monthly", source:p.source, referral:"", mode:p.mode||"gym", occ:"", med:"", blood:p.blood||"", later:false, weights:[] };
    generalSlot().members.push(m);
    addTxn(m,m.amount,"cash","quick add");
    save(); closeQuick(); render();
  }

  /* ---- PROFILE ---- */
  function renderProfile(){
    var mo=document.getElementById("profile-modal");
    if(!profileId){ mo.hidden=true; mo.innerHTML=""; return; }
    var m=findMember(profileId);
    if(!m){ profileId=null; mo.hidden=true; mo.innerHTML=""; return; }
    if(profileId!==lastProfileId){ profileEdit=false; lastProfileId=profileId; }
    mo.hidden=false;
    var w=wSorted(m), e=expiry(m), left=e?diff(TODAY,e):null;
    var d=wDelta(m), start=w.length?w[0].kg:null, cur=w.length?w[w.length-1].kg:null;
    var sess=totalSessions(m.id), paidTot=totalPaid(m), mp=monthsPaidCount(m);
    var bm=bMeta(m.batch), st=curStatus(m), adv=creditOf(m), rem=remainingTillExpiry(m);
    var refs=refsOf(m), disc=refDiscount(refs.length);

    /* sparkline */
    var graph="";
    if(w.length>1){
      var kgs=w.map(function(x){return x.kg;});
      var mn=Math.min.apply(null,kgs), mx=Math.max.apply(null,kgs);
      var rng=(mx-mn)||1, W=100, H=38;
      var pts=w.map(function(x,i){
        var px=(i/(w.length-1))*W;
        var py=H-((x.kg-mn)/rng)*(H-6)-3;
        return px.toFixed(1)+","+py.toFixed(1);
      }).join(" ");
      var col=d<0?"#35d0a0":d>0?"#ff7a45":"#38bdf8";
      graph='<div class="wgraph"><svg viewBox="0 0 100 38" preserveAspectRatio="none">'+
        '<polyline points="'+pts+'" fill="none" stroke="'+col+'" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>'+
        '</svg><div class="wg-axis"><span class="mono">'+mn+'kg</span><span class="mono">'+mx+'kg</span></div></div>';
    } else {
      graph='<p class="empty-note" style="margin-top:8px">Add 2+ weekly weights to see the graph.</p>';
    }

    var h='<div class="modal-backdrop" id="p-back"></div><div class="panel modal-card">'+
      '<div class="modal-head"><div style="display:flex;gap:10px;align-items:center">'+avatar(m.name)+
      '<div><h3 class="modal-title" style="margin:0">'+esc(m.name)+'</h3>'+
      '<p class="mono c-faint" style="font-size:9px;margin-top:3px">'+(m.phone?"+"+esc(m.phone):"no phone")+
      (bm?' \u00b7 <span style="color:'+bm.color+'">'+bm.label+'</span>':"")+' \u00b7 '+(m.plan==="days"?"100-day":"monthly")+
      (m.mode==="online"?' \u00b7 <span class="mode-tag">\ud83d\udcbb online</span>':"")+'</p></div></div>'+
      '<div style="display:flex;gap:6px"><button type="button" class="mini-btn" id="p-edit-toggle" title="Edit member">\u270e</button>'+
      '<button type="button" class="icon-btn" id="p-close">\u00d7</button></div></div>';

    if(profileEdit){
      h+='<form class="member-form" id="p-edit" style="margin-top:14px;border-radius:10px">'+
        '<input class="well" name="name" value="'+esc(m.name)+'" maxlength="60" />'+
        '<input class="well" name="phone" value="'+esc(m.phone)+'" placeholder="Phone" maxlength="16" />'+
        '<div class="form-row"><label class="field-label"><span>Amount Rs</span><input class="well" name="amount" type="number" min="0" value="'+m.amount+'" /></label>'+
        '<label class="field-label"><span>For months</span><input class="well" name="pkg" type="number" min="1" max="24" value="'+pkgOf(m)+'" /></label>'+
        '<label class="field-label"><span>Paid this month</span><input class="well" name="paidnow" type="number" min="0" value="'+curAlloc(m)+'" /></label></div>'+
        '<div class="bchips"><button type="button" class="bchip pd-m on" data-pm="cash">\ud83d\udcb5 cash</button><button type="button" class="bchip pd-m" data-pm="online">\ud83d\udcf1 online</button></div>'+
        '<input type="hidden" name="pm" value="cash" />'+
        '<div class="bchips"><button type="button" class="bchip" data-emode="gym">\ud83c\udfcb\ufe0f gym</button><button type="button" class="bchip" data-emode="online">\ud83d\udcbb online only</button></div>'+
        '<input type="hidden" name="emode" value="'+(m.mode||"gym")+'" />'+
        '<div class="form-row"><label class="field-label"><span>Occupation</span><input class="well" name="occ" value="'+esc(m.occ)+'" maxlength="40" /></label>'+
        '<label class="field-label"><span>Medical</span><input class="well" name="med" value="'+esc(m.med)+'" maxlength="80" /></label>'+
        '<label class="field-label"><span>Blood</span><select class="well" name="blood"><option value="">\u2014</option>'+BLOODS.map(function(bg){return '<option value="'+bg+'"'+(m.blood===bg?" selected":"")+'>'+bg+'</option>';}).join("")+'</select></label></div>'+
        '<input class="well" name="bday" value="'+(m.bday? m.bday.slice(3,5)+"/"+m.bday.slice(0,2)+(m.bdayY?"/"+m.bdayY:"") :"")+'" placeholder="\ud83c\udf82 birthday DD/MM or DD/MM/YYYY" maxlength="10" />'+
        '<div class="form-row"><label class="field-label"><span>Height cm</span><input class="well" name="height" type="number" min="80" max="250" value="'+(m.height||"")+'" /></label>'+
        '<label class="field-label"><span>Age yrs</span><input class="well" name="age" type="number" min="5" max="100" value="'+(m.age||"")+'" /></label></div>'+
        '<div class="form-row"><label class="field-label"><span>Start date</span><input class="well" name="enrolled" type="date" value="'+(m.enrolled||TODAY)+'" /></label>'+
        '<label class="field-label"><span>Days</span><input class="well" name="days" type="number" min="1" max="999" value="'+(m.days||100)+'" /></label></div>'+
        '<input class="well" name="referral" value="'+esc(m.referral)+'" placeholder="Referred by" maxlength="40" />'+
        '<div class="bchips">'+BATCHES.map(function(b){ return '<button type="button" class="bchip" data-ebatch="'+b.id+'">'+b.label+'</button>'; }).join("")+
        '<button type="button" class="bchip" data-ebatch="">\u2014</button></div>'+
        '<div class="bchips"><button type="button" class="bchip" data-eplan="monthly">Monthly</button><button type="button" class="bchip" data-eplan="days">100-day</button></div>'+
        '<div class="bchips">'+SOURCES.map(function(s){ return '<button type="button" class="bchip" data-esource="'+s.id+'">'+s.label+'</button>'; }).join("")+
        '<button type="button" class="bchip" data-esource="">\u2014</button></div>'+
        '<input type="hidden" name="batch" value="'+(m.batch||"")+'" />'+
        '<input type="hidden" name="plan" value="'+(m.plan||"monthly")+'" />'+
        '<input type="hidden" name="source" value="'+(m.source||"")+'" />'+
        '<div class="form-actions"><button class="btn-lime" type="submit">Save changes</button>'+
        '<button type="button" class="icon-btn" id="p-ecancel">\u00d7</button></div></form>'+
        '<button type="button" class="done-btn" id="p-done">close</button></div>';
      mo.innerHTML=h;
      bindProfileShell(mo);
      document.getElementById("p-edit-toggle").onclick=function(){ profileEdit=false; renderProfile(); };
      document.getElementById("p-ecancel").onclick=function(){ profileEdit=false; renderProfile(); };
      var ef=document.getElementById("p-edit");
      function wireChips(attr, hidden, colorOf){
        ef.querySelectorAll("["+attr+"]").forEach(function(btn){
          var v=btn.getAttribute(attr);
          if(v===ef[hidden].value) chipOn(btn,colorOf(v));
          btn.onclick=function(){
            ef[hidden].value=v;
            ef.querySelectorAll("["+attr+"]").forEach(chipOff);
            chipOn(btn,colorOf(v));
          };
        });
      }
      wireChips("data-ebatch","batch",function(v){ var b=bMeta(v); return b?b.color:null; });
      wireChips("data-eplan","plan",function(){ return "#d9ff4a"; });
      wireChips("data-esource","source",function(v){ return v?src(v).color:null; });
      ef.querySelectorAll("[data-pm]").forEach(function(b){
        b.onclick=function(){
          ef.pm.value=b.getAttribute("data-pm");
          ef.querySelectorAll("[data-pm]").forEach(function(x){ x.classList.remove("on"); });
          b.classList.add("on");
        };
      });
      ef.querySelectorAll("[data-emode]").forEach(function(b){
        if(b.getAttribute("data-emode")===(m.mode||"gym")) chipOn(b,(m.mode||"gym")==="online"?"#38bdf8":"#d9ff4a");
        b.onclick=function(){
          ef.emode.value=b.getAttribute("data-emode");
          ef.querySelectorAll("[data-emode]").forEach(chipOff);
          chipOn(b, ef.emode.value==="online"?"#38bdf8":"#d9ff4a");
        };
      });
      ef.onsubmit=function(e){
        e.preventDefault();
        m.name=ef.name.value.trim()||m.name;
        m.phone=ef.phone.value.replace(/[^\d+]/g,"").slice(0,16);
        m.amount=Math.max(0,Math.round(Number(ef.amount.value)||0));
        m.pkg=Math.max(1,Math.round(Number(ef.pkg.value)||1));
        if(m.pkg>1) m.days=Math.max(Math.round(Number(ef.days.value))||100, m.pkg*30);
        m.enrolled=ef.enrolled.value||m.enrolled;
        m.days=Math.max(1,Math.round(Number(ef.days.value))||100);
        m.referral=ef.referral.value.trim().slice(0,40);
        m.occ=(ef.occ.value||"").trim().slice(0,40);
        m.med=(ef.med.value||"").trim().slice(0,80);
        m.blood=ef.blood.value||"";
        m.height=Math.round(Number(ef.height.value)||0);
        m.age=Math.round(Number(ef.age.value)||0);
        var bdE=parseBday(ef.bday.value);
        m.bday=bdE?bdE.md:""; m.bdayY=bdE?bdE.y:"";
        m.batch=ef.batch.value; m.plan=ef.plan.value; m.source=ef.source.value; m.mode=ef.emode.value||"gym";
        var pn=Math.max(0,Math.round(Number(ef.paidnow.value)||0));
        adjustThisMonth(m,pn,ef.pm.value||"cash");
        profileEdit=false; save(); render();
      };
      return;
    }

    h+='<div class="pstats">'+
      '<div class="pstat"><span class="mono c-lime">'+sess+'</span><span>sessions</span></div>'+
      '<div class="pstat"><span class="mono c-coin">'+mp+'/'+contractMonths(m)+'</span><span>months paid</span></div>'+
      '<div class="pstat"><span class="mono c-pod">'+rsc(adv)+'</span><span>advance</span></div>'+
      '<div class="pstat"><span class="mono c-coin">'+rsc(rem)+'</span><span>left till expiry</span></div></div>';

    /* payment desk */
    h+='<div class="paydesk">'+
      '<div class="pd-line"><span class="tiny-label">this month</span>'+
      '<span class="pd-status '+(st.st==="paid"?"ok":st.st==="part"?"part":"due")+'">'+
      (st.st==="paid"?"PAID \u00b7 "+rs(st.amt):st.st==="part"?"PART "+rs(st.amt)+" \u00b7 due "+rs(mfee(m)-st.amt):(m.later?"LATER \u00b7 due "+rs(mfee(m)):"DUE \u00b7 "+rs(mfee(m))))+'</span>'+
      '<span class="mono c-faint" style="font-size:9px">'+monthsLeftIncl(m)+' month'+(monthsLeftIncl(m)===1?"":"s")+' left</span></div>'+
      '<form class="pd-form" id="pd-form">'+
      '<input class="well" name="amt" type="number" min="0" placeholder="add payment Rs" />'+
      '<button type="button" class="bchip pd-m on" data-pm="cash">\ud83d\udcb5</button>'+
      '<button type="button" class="bchip pd-m" data-pm="online">\ud83d\udcf1</button>'+
      '<input type="hidden" name="pm" value="cash" />'+
      '<button class="btn-lime" type="submit">+ add</button>'+
      '<button type="button" class="btn-lime pd-settle" id="pd-settle" title="Settle everything till expiry">\u2713 full done '+rs(rem)+'</button>'+
      '</form></div>';

    var refs=refsGiven(m), ls=lastSeen(m.id);
    h+='<div class="pinfo">'+
      '<div><span class="tiny-label">Fee</span><p class="mono">'+feeLabel(m)+(pkgOf(m)>1?' <span class="c-faint">('+rs(mfee(m))+'/mo)</span>':"")+'</p></div>'+
      '<div><span class="tiny-label">Start date</span><p class="mono">'+(m.enrolled?pShort(m.enrolled):"\u2014")+'</p></div>'+
      '<div><span class="tiny-label">End date</span><p class="mono" style="color:'+(left!==null?leftColor(left):"var(--ink)")+'">'+
        (e?pShort(e)+(left!==null?" \u00b7 "+(left<0?"expired":left+"d left"):""):"\u2014")+'</p></div>'+
      '<div><span class="tiny-label">Source</span><p class="mono">'+(m.source?src(m.source).label:"\u2014")+(m.referral?" ("+esc(m.referral)+")":"")+'</p></div>'+
      '<div><span class="tiny-label">Occupation</span><p class="mono">'+(m.occ?esc(m.occ):"\u2014")+'</p></div>'+
      '<div><span class="tiny-label">Medical conditions</span><p class="mono" style="color:'+(m.med?"#ff8a99":"var(--ink)")+'">'+(m.med?esc(m.med):"none reported")+'</p></div>'+
      '<div><span class="tiny-label">Blood group</span><p class="mono">'+(m.blood?'<span class="blood-tag big">\ud83e\ude78 '+esc(m.blood)+'</span>':"\u2014 not recorded")+'</p></div>'+
      '<div><span class="tiny-label">Birthday</span><p class="mono">'+(m.bday? '\ud83c\udf82 '+dShort(TODAY.slice(0,4)+"-"+m.bday)+(bdayAge(m)?' \u00b7 '+bdayAge(m)+" yrs":"")+' \u00b7 <span class="c-coin">'+(bdayInfo(m).days===0?"TODAY!":"in "+bdayInfo(m).days+"d")+'</span>' : "\u2014")+'</p></div>'+
      '<div><span class="tiny-label">Height \u00b7 Age</span><p class="mono">'+(m.height?m.height+" cm":"\u2014")+' \u00b7 '+((m.age||bdayAge(m))?(m.age||bdayAge(m))+" yrs":"\u2014")+'</p></div>'+
      '<div><span class="tiny-label">BMI now</span><p class="mono" style="color:'+bmiColor(bmiOf(m))+'">'+(bmiOf(m)?bmiOf(m)+" \u00b7 "+bmiCat(bmiOf(m)):"\u2014 need height+weight")+'</p></div>'+
      '<div><span class="tiny-label">Referrals given</span><p class="mono c-exp">'+refs.length+(disc?' \u00b7 <span class="c-lime">'+disc+'</span>':"")+'</p></div>'+
      '<div><span class="tiny-label">Last seen</span><p class="mono" style="color:'+(ls?(diff(ls,TODAY)>=2?"#ff8a99":"var(--ink)"):"#ff8a99")+'">'+
        (ls?dShort(ls)+" \u00b7 "+diff(ls,TODAY)+"d ago":"never")+'</p></div></div>';

    /* ---- complete history ---- */
    h+='<p class="tiny-label" style="margin-top:18px">complete history</p>';

    var ph=payHistory(m), phTotal=ph.reduce(function(a,x){return a+x.amt;},0);
    h+='<div class="ph-block"><p class="ph-lab">payments \u00b7 '+ph.length+' entries \u00b7 '+rs(phTotal)+'</p>';
    if(ph.length){
      h+='<div class="ph-list">';
      ph.slice().reverse().forEach(function(x){
        h+='<div class="ph-row"><span class="mono c-faint">'+esc(x.label)+'</span>'+
          '<span class="mono">'+esc(x.kind)+'</span>'+
          '<span class="mono c-lime">+'+rs(x.amt)+'</span></div>';
      });
      h+='</div>';
    } else h+='<p class="empty-note">No payments recorded yet.</p>';
    h+='</div>';

    var sd=sessionDates(m.id);
    h+='<div class="ph-block"><p class="ph-lab">sessions \u00b7 '+sd.length+' total \u00b7 '+visits(m.id)+' this month</p>';
    if(sd.length){
      h+='<div class="chip-row">'+sd.slice(0,16).map(function(dd){return '<span class="hist-chip">'+dShort(dd)+'</span>';}).join("")+
        (sd.length>16?'<span class="hist-chip more">+'+(sd.length-16)+' more</span>':"")+'</div>';
    } else h+='<p class="empty-note">No sessions marked yet.</p>';
    h+='</div>';

    h+='<div class="ph-block"><p class="ph-lab">referrals given by '+esc(m.name.split(" ")[0])+' \u00b7 '+refs.length+'</p>';
    if(refs.length){
      h+='<div class="chip-row">'+refs.map(function(r){return '<button type="button" class="hist-chip ref" data-profile="'+r.id+'">'+esc(r.name)+'</button>';}).join("")+'</div>';
    } else h+='<p class="empty-note">None yet \u2014 ask them this week. Referral = cheapest growth.</p>';
    h+='</div>';

    h+='<p class="tiny-label" style="margin-top:18px">weight journey</p>';
    h+='<div class="wsum"><div><span class="wsum-l">Start</span><span class="wsum-v">'+(start!==null?start+" kg":"\u2014")+'</span></div>'+
      '<div><span class="wsum-l">Now</span><span class="wsum-v">'+(cur!==null?cur+" kg":"\u2014")+'</span></div>'+
      '<div><span class="wsum-l">Change</span><span class="wsum-v" style="color:'+(d<0?"#35d0a0":d>0?"#ff7a45":"var(--mute)")+'">'+(d?(d>0?"+":"")+d+" kg":"\u2014")+'</span></div></div>';
    h+=graph;

    if(w.length){
      h+='<div class="wlog">';
      w.slice().reverse().slice(0,8).forEach(function(x){
        h+='<div class="wlog-row"><span class="mono c-faint">'+dShort(x.date)+'</span><span class="mono">'+x.kg+' kg</span>'+
          '<button type="button" class="task-x" data-wdel="'+x.date+'">\u00d7</button></div>';
      });
      h+='</div>';
    }
    h+='<form class="task-form" id="p-wform" style="margin-top:8px"><input class="well" name="kg" type="number" step="0.1" min="20" max="300" placeholder="today\u2019s weight (kg)" />'+
      '<button class="plus-btn" type="submit">+</button></form>';

    /* ---- diet plan desk ---- */
    var diets=(m.diets||[]).slice().sort(function(a2,b2){return b2.date.localeCompare(a2.date);});
    h+='<p class="tiny-label" style="margin-top:18px">\ud83e\udd57 diet plan \u00b7 calories</p>';
    if(diets.length){
      var ld=diets[0];
      h+='<div class="diet-last">last diet: <b class="mono">'+ld.kcal+' kcal</b> \u00b7 <span class="food-chip '+ld.food+'">'+ld.food+'</span> \u00b7 '+dShort(ld.date)+
        (ld.note?' \u00b7 '+esc(ld.note):"")+' <span class="mono c-faint">\u00b7 now '+(cur||"\u2014")+' kg</span></div>';
    } else {
      h+='<p class="empty-note">No diet yet \u2014 set calories below. Next time you open this profile you\u2019ll see the last plan instantly.</p>';
    }
    h+='<form class="pd-form" id="diet-form" style="margin-top:8px">'+
      '<input class="well" name="kcal" type="number" min="500" max="6000" placeholder="kcal/day" style="max-width:100px" />'+
      '<button type="button" class="bchip pd-f on" data-pf="veg">\ud83e\udd66 veg</button>'+
      '<button type="button" class="bchip pd-f" data-pf="nonveg">\ud83c\udf57 non</button>'+
      '<button type="button" class="bchip pd-f" data-pf="mixed">\ud83c\udf7d\ufe0f mix</button>'+
      '<input type="hidden" name="pf" value="veg" />'+
      '<input class="well" name="dnote" placeholder="note \u00b7 e.g. cut phase" maxlength="60" style="flex:1" />'+
      '<button class="btn-lime" type="submit">save</button></form>';
    if(diets.length){
      h+='<div class="wlog" style="max-height:104px">';
      diets.slice(0,10).forEach(function(dd){
        h+='<div class="wlog-row"><span class="mono c-faint">'+dShort(dd.date)+'</span>'+
          '<span class="food-chip '+dd.food+'">'+dd.food+'</span>'+
          '<span class="mono">'+dd.kcal+' kcal</span>'+
          '<span class="mono c-mute" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(dd.note||"")+'</span>'+
          '<button type="button" class="task-x" data-ddel="'+dd.id+'">\u00d7</button></div>';
      });
      h+='</div>';
    }

    h+='<div class="prow-actions">'+
      '<button type="button" class="dashed-btn" id="p-renew" style="width:auto;padding:8px 12px">\u21bb Renew today</button>'+
      '<button type="button" class="dashed-btn danger-btn" id="p-delete" style="width:auto;padding:8px 12px">\ud83d\uddd1 Delete profile</button>'+
      (m.phone?'<a class="dashed-btn" style="width:auto;padding:8px 12px" target="_blank" rel="noreferrer" href="https://wa.me/'+m.phone.replace(/\D/g,"")+'">WhatsApp</a>':"")+
      '</div>';
    h+='<button type="button" class="done-btn" id="p-done">close</button></div>';
    mo.innerHTML=h;
    bindProfileShell(mo);
    document.getElementById("p-edit-toggle").onclick=function(){ profileEdit=true; renderProfile(); };
    document.getElementById("p-renew").onclick=function(){ m.enrolled=TODAY; save(); render(); };
    document.getElementById("p-delete").onclick=function(){
      if(!confirm("Delete "+m.name+" permanently? Payments, weights, diets and sessions for this member will be removed.")) return;
      var id=m.id;
      state.slots.forEach(function(s){ s.members=s.members.filter(function(x){return x.id!==id;}); });
      Object.keys(state.attendance).forEach(function(x){ state.attendance[x]=state.attendance[x].filter(function(i){return i!==id;}); });
      state.followups=state.followups.filter(function(f){ return !(f.auto&&f.auto.indexOf(":"+id+":")!==-1); });
      profileId=null; save(); render();
    };
    var pd=document.getElementById("pd-form");
    if(pd){
      pd.querySelectorAll("[data-pm]").forEach(function(b){
        b.onclick=function(){
          pd.pm.value=b.getAttribute("data-pm");
          pd.querySelectorAll("[data-pm]").forEach(function(x){ x.classList.remove("on"); });
          b.classList.add("on");
        };
      });
      pd.onsubmit=function(e){
        e.preventDefault();
        var a=Math.round(Number(pd.amt.value)||0);
        if(a>0){ addTxn(m,a,pd.pm.value||"cash","payment"); save(); render(); }
      };
      var ps=document.getElementById("pd-settle");
      if(ps) ps.onclick=function(){ settleAll(m,pd.pm.value||"cash"); save(); render(); };
    }
    document.getElementById("p-wform").onsubmit=function(e){
      e.preventDefault();
      var kg=parseFloat(this.kg.value);
      if(!isFinite(kg)||kg<=0) return;
      if(!Array.isArray(m.weights)) m.weights=[];
      var ex=m.weights.find(function(x){return x.date===TODAY;});
      if(ex) ex.kg=kg; else m.weights.push({date:TODAY,kg:kg});
      save(); render();
    };
    mo.querySelectorAll("[data-wdel]").forEach(function(b){
      b.onclick=function(){
        var dt=b.getAttribute("data-wdel");
        m.weights=m.weights.filter(function(x){return x.date!==dt;});
        save(); render();
      };
    });
    var df=document.getElementById("diet-form");
    if(df){
      df.querySelectorAll("[data-pf]").forEach(function(b){
        b.onclick=function(){
          df.pf.value=b.getAttribute("data-pf");
          df.querySelectorAll("[data-pf]").forEach(function(x){ x.classList.remove("on"); });
          b.classList.add("on");
        };
      });
      df.onsubmit=function(e){
        e.preventDefault();
        var kc=Math.round(Number(df.kcal.value)||0);
        if(kc<100) return;
        if(!Array.isArray(m.diets)) m.diets=[];
        m.diets.push({id:uid(),date:TODAY,kcal:kc,food:df.pf.value||"veg",note:(df.dnote.value||"").trim().slice(0,60)});
        save(); render();
      };
    }
    mo.querySelectorAll("[data-ddel]").forEach(function(b){
      b.onclick=function(){
        var id=Number(b.getAttribute("data-ddel"));
        m.diets=(m.diets||[]).filter(function(x){return x.id!==id;});
        save(); render();
      };
    });
    mo.querySelectorAll("[data-profile]").forEach(function(b){
      b.onclick=function(){ profileId=Number(b.getAttribute("data-profile")); renderProfile(); };
    });
  }

  function bindProfileShell(mo){
    var close=function(){ profileId=null; renderProfile(); };
    document.getElementById("p-close").onclick=close;
    document.getElementById("p-done").onclick=close;
    document.getElementById("p-back").onclick=close;
  }

  /* ---- ALERTS ---- */
  function openAlerts(){
    var mo=document.getElementById("alert-modal");
    mo.hidden=false;
    var list=state.alerts.slice().sort(function(a,b){ return (a.date+a.time).localeCompare(b.date+b.time); });
    var h='<div class="modal-backdrop" id="a-back"></div><div class="panel modal-card">'+
      '<div class="modal-head"><div><p class="tiny-label">reminders \u00b7 shows on calendar</p><h3 class="modal-title">Alerts</h3></div>'+
      '<button type="button" class="icon-btn" id="a-close">\u00d7</button></div>';
    h+='<div class="alert-list">';
    if(!list.length) h+='<p class="empty-note">No alerts. Add one below \u2014 e.g. "File GST" on the 10th.</p>';
    list.forEach(function(a){
      var d=diff(TODAY,a.date);
      var col=a.done?"var(--mute)":d<0?"#ff4d6d":d===0?"#ffb224":"var(--faint)";
      h+='<div class="alert-row'+(a.done?" done":"")+'">'+
        '<button type="button" class="check'+(a.done?" on":"")+'" data-a-done="'+a.id+'">'+(a.done?"\u2713":"")+'</button>'+
        '<div style="flex:1;min-width:0"><p class="alert-t">'+esc(a.text)+'</p>'+
        '<p class="mono" style="font-size:8px;text-transform:uppercase;letter-spacing:.1em;color:'+col+';margin-top:2px">'+
        dShort(a.date)+' \u00b7 '+esc(a.time)+' \u00b7 '+(d<0?"overdue "+(-d)+"d":d===0?"today":"in "+d+"d")+'</p></div>'+
        '<button type="button" class="task-x" data-a-del="'+a.id+'">\u00d7</button></div>';
    });
    h+='</div>';
    h+='<form class="member-form" id="a-form" style="border-radius:10px;margin-top:10px">'+
      '<input class="well" name="text" placeholder="e.g. File GST return" maxlength="80" />'+
      '<div class="form-row"><label class="field-label"><span>Date</span><input class="well" name="date" type="date" value="'+TODAY+'" /></label>'+
      '<label class="field-label"><span>Time</span><input class="well" name="time" type="time" value="10:00" /></label></div>'+
      '<div class="form-actions"><button class="btn-lime" type="submit">Add alert</button></div></form>';
    h+='<button type="button" class="done-btn" id="a-done">done</button></div>';
    mo.innerHTML=h;
    var close=function(){ mo.hidden=true; mo.innerHTML=""; render(); };
    document.getElementById("a-close").onclick=close;
    document.getElementById("a-done").onclick=close;
    document.getElementById("a-back").onclick=close;
    mo.querySelectorAll("[data-a-done]").forEach(function(b){
      b.onclick=function(){
        var a=state.alerts.find(function(x){return x.id===Number(b.getAttribute("data-a-done"));});
        if(a) a.done=!a.done; save(); openAlerts();
      };
    });
    mo.querySelectorAll("[data-a-del]").forEach(function(b){
      b.onclick=function(){ var id=Number(b.getAttribute("data-a-del")); state.alerts=state.alerts.filter(function(x){return x.id!==id;}); save(); openAlerts(); };
    });
    document.getElementById("a-form").onsubmit=function(e){
      e.preventDefault();
      var t=this.text.value.trim(); if(!t) return;
      state.alerts.push({id:uid(),text:t.slice(0,80),date:this.date.value||TODAY,time:this.time.value||"10:00",done:false});
      save(); openAlerts();
    };
  }

  /* ---- CALENDAR ---- */
  function renderCal(){
    var y=cursor.getFullYear(), m=cursor.getMonth(), k=mk();
    var d=dim(y,m), start=new Date(y,m,1).getDay(), prev=new Date(y,m,0).getDate();
    var cells=Math.ceil((start+d)/7)*7, pay=payByDate(), ec=expCounts(), ac=alertCounts();
    var bmap={};
    allMembers().forEach(function(x){ if(x.m.bday){ var dk=k+"-"+x.m.bday.slice(3,5); bmap[dk]=(bmap[dk]||0)+1; } });
    var reel=0,video=0,pod=0,active=0;
    Object.keys(state.days).forEach(function(x){
      if(x.indexOf(k+"-")!==0) return;
      var f=state.days[x];
      if(f.reel) reel++; if(f.video) video++; if(f.podcast) pod++;
      if(f.reel||f.video||f.podcast) active++;
    });
    var s=summary(k);
    var renewN=Object.keys(ec).reduce(function(a,x){return a+ec[x];},0);

    var h='<div class="cal-head"><button type="button" class="icon-btn" id="prev-m">\u2039</button>'+
      '<div><button type="button" id="reset-m"><h1 class="cal-title">'+MONTHS[m]+' <span>'+y+'</span></h1></button>'+
      '<p class="cal-sub">'+(k===THIS_MONTH?active+" days shipped so far":"archive \u00b7 "+active+" active days")+'</p></div>'+
      '<button type="button" class="icon-btn" id="next-m">\u203a</button></div>';
    h+='<div class="stats">'+
      '<div class="stat"><span class="c-reel">\u25cf</span><span>Reels</span><b>'+reel+'</b></div><span class="stat-divider"></span>'+
      '<div class="stat"><span class="c-video">\u25cf</span><span>Videos</span><b>'+video+'</b></div><span class="stat-divider"></span>'+
      '<div class="stat"><span class="c-pod">\u25cf</span><span>Podcasts</span><b>'+pod+'</b></div><span class="stat-divider"></span>'+
      '<div class="stat"><span>\u03a3</span><span>Total</span><b>'+(reel+video+pod)+'</b></div>'+
      '<div class="stat-money"><span class="c-lime">'+rsc(s.collected)+'</span><span class="c-faint"> / '+rsc(s.total)+' collected</span></div></div>';
    h+='<div class="weekdays"><div>SUN</div><div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div></div>';
    h+='<div class="grid-days" style="grid-template-rows:repeat('+(cells/7)+',minmax(0,1fr))">';
    for(var i=0;i<cells;i++){
      var n=i-start+1;
      if(n<1){ h+='<div class="day is-out"><span class="day-num">'+(prev+n)+'</span></div>'; continue; }
      if(n>d){ h+='<div class="day is-out"><span class="day-num">'+(n-d)+'</span></div>'; continue; }
      var key=k+"-"+pad2(n), f=state.days[key]||{}, p=pay[key];
      var marked=!!(f.reel||f.video||f.podcast);
      h+='<button type="button" class="day'+(marked?" is-marked":"")+(key===TODAY?" is-today":"")+(ac[key]?" has-alert":"")+'" data-date="'+key+'">'+
         '<span class="day-num">'+n+'</span>'+(key===TODAY?'<span class="day-today-tag">today</span>':"");
      if(p&&p.total>0) h+='<span class="pay-dot '+(p.pending>0?"due":"clear")+'"></span>';
      if(ac[key]) h+='<span class="alert-flag" title="alert">\u25c9</span>';
      if(bmap[key]) h+='<span class="bday-flag" title="birthday">\ud83c\udf82</span>';
      if(ec[key]) h+= ec[key]>1 ? '<span class="exp-badge">'+ec[key]+'</span>' : '<span class="exp-dot"></span>';
      h+='<span class="day-bars">'+(f.reel?'<i class="bar-reel"></i>':"")+(f.video?'<i class="bar-video"></i>':"")+(f.podcast?'<i class="bar-pod"></i>':"")+'</span></button>';
    }
    h+='</div>';
    h+='<div class="legend"><span><i class="line bg-reel"></i> reel</span><span><i class="line bg-video"></i> video</span>'+
      '<span><i class="line bg-pod"></i> podcast</span>'+
      '<span><i class="dot bg-blue"></i> alert</span>'+
      '<span class="push"><i class="dot bg-coin"></i> payment due</span>'+
      '<span><i class="dot bg-exp"></i> ends'+(renewN?" \u00b7 "+renewN:"")+'</span>'+
      '<span><span style="font-size:9px">\ud83c\udf82</span> birthday</span></div>';

    document.getElementById("calendar").innerHTML=h;
    document.getElementById("prev-m").onclick=function(){ cursor=new Date(cursor.getFullYear(),cursor.getMonth()-1,1); render(); };
    document.getElementById("next-m").onclick=function(){ cursor=new Date(cursor.getFullYear(),cursor.getMonth()+1,1); render(); };
    document.getElementById("reset-m").onclick=function(){ cursor=new Date(now.getFullYear(),now.getMonth(),1); render(); };
    document.querySelectorAll("[data-date]").forEach(function(b){
      b.onclick=function(){ openDate=b.getAttribute("data-date"); renderDay(); };
    });
  }

  /* ---- TIC TAC TOE ---- */
  var WINS=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function tttWinner(b){
    for(var i=0;i<WINS.length;i++){
      var w=WINS[i];
      if(b[w[0]]&&b[w[0]]===b[w[1]]&&b[w[1]]===b[w[2]]) return { p:b[w[0]], line:w };
    }
    return b.every(function(c){return c;}) ? { p:"D", line:[] } : null;
  }
  function tttAI(){
    var b=ttt.b, i;
    for(i=0;i<9;i++){ if(!b[i]){ b[i]="O"; if(tttWinner(b)&&tttWinner(b).p==="O"){ b[i]=""; return i; } b[i]=""; } }
    for(i=0;i<9;i++){ if(!b[i]){ b[i]="X"; if(tttWinner(b)&&tttWinner(b).p==="X"){ b[i]=""; return i; } b[i]=""; } }
    if(!b[4]) return 4;
    var corners=[0,2,6,8].filter(function(c){return !b[c];});
    if(corners.length) return corners[Math.floor(Math.random()*corners.length)];
    var free=[]; for(i=0;i<9;i++) if(!b[i]) free.push(i);
    return free.length?free[Math.floor(Math.random()*free.length)]:-1;
  }
  function tttMove(i){
    if(ttt.over||ttt.b[i]) return;
    ttt.b[i]="X";
    var w=tttWinner(ttt.b);
    if(w){ finishTTT(w); return renderRight(); }
    var ai=tttAI();
    if(ai>=0) ttt.b[ai]="O";
    w=tttWinner(ttt.b);
    if(w) finishTTT(w); else ttt.msg="Your move \u2014 you are X";
    renderRight();
  }
  function finishTTT(w){
    ttt.over=true; ttt.line=w.line;
    if(w.p==="X"){ ttt.x++; ttt.msg="You win! \ud83d\udd25 Take that energy to the gym."; }
    else if(w.p==="O"){ ttt.o++; ttt.msg="Machine wins. Run it back."; }
    else { ttt.d++; ttt.msg="Draw. Rematch?"; }
  }
  function tttReset(){ ttt.b=["","","","","","","","",""]; ttt.over=false; ttt.line=null; ttt.msg="Your move \u2014 you are X"; renderRight(); }

  /* ---- RIGHT ---- */
  function renderRight(){
    var all=allMembers(), ids=all.map(function(x){return x.m.id;});
    var allIn=ids.length>0&&ids.every(here);
    var h='<section class="panel gym-panel"><header class="task-head"><span class="task-icon">\u26a1</span>'+
      '<h3 class="task-title">Today at the Gym</h3>'+
      '<button type="button" class="bulk-btn'+(allIn?" on":"")+'" id="mark-all">\u2713 '+(allIn?"all here":"mark all")+'</button></header>';
    if(!all.length) h+='<p class="task-empty">Add members in Roster.</p>';
    else{
      h+='<div class="gym-list">';
      BATCHES.forEach(function(b){
        var rows=all.filter(function(x){return x.m.batch===b.id;});
        if(!rows.length) return;
        var p=rows.filter(function(x){return here(x.m.id);}).length;
        var full=p===rows.length, open=!!gymOpen[b.id];
        h+='<div class="gym-group"><div class="gym-row" data-gym="'+b.id+'">'+
          '<span class="gym-ico" style="color:'+b.color+";border-color:"+b.color+"55;background:"+b.color+'12">'+b.icon+'</span>'+
          '<div class="gym-main"><p class="gym-label">'+b.label+' <span class="mono c-faint">\u00b7 '+esc(state.settings.batchTimes[b.id])+'</span></p>'+
          '<div class="gym-bar"><div class="gym-fill" style="width:'+(p/rows.length*100)+"%;background:"+b.color+'"></div></div></div>'+
          '<span class="mono gym-count"'+(full?' style="color:#35d0a0"':"")+'>'+p+"/"+rows.length+'</span>'+
          '<button type="button" class="mini-btn'+(full?" allin":"")+'" data-mark-batch="'+b.id+'">\u2713</button>'+
          '<span class="chev'+(open?" open":"")+'">\u25be</span></div>';
        if(open){
          h+='<div class="gym-members">';
          rows.forEach(function(x){
            var on=here(x.m.id);
            h+='<button type="button" class="gym-mem'+(on?" on":"")+'" data-here="'+x.m.id+'">'+
              '<span class="gym-mem-dot" style="background:'+(on?"#35d0a0":"rgba(255,255,255,.15)")+'"></span>'+
              '<span class="gym-mem-name">'+esc(x.m.name)+'</span>'+(on?"\u2713":"")+'</button>';
          });
          h+='</div>';
        }
        h+='</div>';
      });
      h+='</div>';
    }
    h+='</section>';

    var fl=state.followups.filter(function(f){return !f.done;}).sort(function(a,b){return a.date.localeCompare(b.date);});
    h+='<section class="panel task-card"><header class="task-head"><span class="task-icon">\u21bb</span>'+
      '<h3 class="task-title">Follow-ups</h3><span class="task-hint">'+(fl.length?fl.length+" pending":"reminders")+'</span></header><ul class="task-list">';
    if(!fl.length) h+='<li class="task-empty">No follow-ups.</li>';
    fl.forEach(function(f){
      var d=diff(TODAY,f.date);
      var color=d<0?"#ff4d6d":d===0?"#ffb224":"var(--mute)";
      var lab=d<0?"overdue "+(-d)+"d":d===0?"today":"in "+d+"d";
      h+='<li class="task-item"><button type="button" class="check" data-fu-done="'+f.id+'"></button>'+
        '<span style="flex:1;min-width:0"><span class="task-text">'+esc(f.text)+'</span>'+
        '<span class="mono" style="display:block;font-size:8px;text-transform:uppercase;letter-spacing:.1em;color:'+color+';margin-top:2px">'+lab+" \u00b7 "+dShort(f.date)+'</span></span>'+
        '<button type="button" class="task-x" data-fu-del="'+f.id+'">\u00d7</button></li>';
    });
    h+='</ul><form class="task-form" id="fu-form"><input class="well" name="text" placeholder="e.g. call about renewal" maxlength="120" />'+
      '<input class="well" name="date" type="date" value="'+TODAY+'" style="width:104px" />'+
      '<button class="plus-btn" type="submit">+</button></form></section>';

    [{k:"daily",t:"Daily Focus",i:"\u26a1",p:"Add a daily task\u2026",hint:"today"},
     {k:"weekly",t:"Weekly Goals",i:"\u25ce",p:"Add a weekly goal\u2026",hint:"this week"},
     {k:"todo",t:"Ideas & To-Dos",i:"\u2726",p:"Drop an idea\u2026",hint:"anytime"}].forEach(function(sec){
      var bucket = sec.k==="daily"?TODAY : sec.k==="weekly"?WEEK : "";
      var items=state.tasks.filter(function(t){
        if(t.kind!==sec.k) return false;
        if(sec.k==="todo") return true;
        if(sec.k==="daily"&&t.recurring) return true;
        return t.bucket===bucket;
      });
      var isDone=function(t){ return t.recurring ? t.doneOn===TODAY : t.done; };
      var done=items.filter(isDone).length;
      h+='<section class="panel task-card"><header class="task-head"><span class="task-icon">'+sec.i+'</span>'+
        '<h3 class="task-title">'+sec.t+'</h3><span class="task-hint">'+(items.length?done+"/"+items.length+" \u00b7 ":"")+sec.hint+'</span></header><ul class="task-list">';
      if(!items.length) h+='<li class="task-empty">Nothing here yet.</li>';
      items.forEach(function(t){
        var dn=isDone(t);
        h+='<li class="task-item'+(dn?" done":"")+'"><button type="button" class="check'+(dn?" on":"")+'" data-task="'+t.id+'">'+(dn?"\u2713":"")+'</button>'+
          '<span class="task-text">'+esc(t.text)+'</span>'+(t.recurring?'<span class="repeat-badge">\u21bb</span>':"")+
          '<button type="button" class="task-x" data-task-del="'+t.id+'">\u00d7</button></li>';
      });
      h+='</ul><form class="task-form" data-task-form="'+sec.k+'"><input class="well" name="text" placeholder="'+sec.p+'" maxlength="160" />'+
        '<button class="plus-btn" type="submit">+</button></form>';
      if(sec.k==="daily") h+='<label class="repeat-toggle"><input type="checkbox" id="daily-repeat" /> <span>repeat every day</span></label>';
      if(sec.k==="todo") h+=htmlSuggestions();
      h+='</section>';
    });

    /* tic tac toe */
    h+='<section class="panel task-card"><header class="task-head"><span class="task-icon">\u25a6</span>'+
      '<h3 class="task-title">Tic Tac Toe</h3><span class="task-hint">'+ttt.x+'W \u00b7 '+ttt.o+'L \u00b7 '+ttt.d+'D</span></header>'+
      '<div class="ttt-board">';
    for(var i=0;i<9;i++){
      var v=ttt.b[i];
      var winCell = ttt.line && ttt.line.indexOf(i)!==-1;
      h+='<button type="button" class="ttt-cell'+(v?" f-"+v.toLowerCase():"")+(winCell?" win":"")+'" data-ttt="'+i+'"'+(ttt.over||v?' disabled':'')+'>'+(v||"")+'</button>';
    }
    h+='</div><p class="ttt-msg">'+esc(ttt.msg)+'</p>'+
      '<button type="button" class="dashed-btn" id="ttt-reset" style="margin-top:8px">new game</button></section>';

    document.getElementById("right-col").innerHTML=h;

    var ma=document.getElementById("mark-all");
    if(ma) ma.onclick=function(){ toggleAll(ids); render(); };
    var root=document.getElementById("right-col");
    root.querySelectorAll("[data-ttt]").forEach(function(b){
      b.onclick=function(){ tttMove(Number(b.getAttribute("data-ttt"))); };
    });
    var tr=document.getElementById("ttt-reset");
    if(tr) tr.onclick=tttReset;
    root.querySelectorAll("[data-gym]").forEach(function(r){
      r.onclick=function(e){
        if(e.target.closest("[data-mark-batch]")) return;
        var id=r.getAttribute("data-gym"); gymOpen[id]=!gymOpen[id]; renderRight();
      };
    });
    root.querySelectorAll("[data-mark-batch]").forEach(function(b){
      b.onclick=function(e){
        e.stopPropagation();
        var id=b.getAttribute("data-mark-batch");
        toggleAll(allMembers().filter(function(x){return x.m.batch===id;}).map(function(x){return x.m.id;}));
        render();
      };
    });
    root.querySelectorAll("[data-here]").forEach(function(b){
      b.onclick=function(){ toggleHere(Number(b.getAttribute("data-here"))); render(); };
    });
    root.querySelectorAll("[data-fu-done]").forEach(function(b){
      b.onclick=function(){
        var f=state.followups.find(function(x){return x.id===Number(b.getAttribute("data-fu-done"));});
        if(f) f.done=true; save(); render();
      };
    });
    root.querySelectorAll("[data-fu-del]").forEach(function(b){
      b.onclick=function(){ var id=Number(b.getAttribute("data-fu-del")); state.followups=state.followups.filter(function(x){return x.id!==id;}); save(); render(); };
    });
    var ff=document.getElementById("fu-form");
    if(ff) ff.onsubmit=function(e){
      e.preventDefault();
      var t=ff.text.value.trim(); if(!t) return;
      state.followups.push({id:uid(),text:t.slice(0,120),date:ff.date.value||TODAY,done:false});
      save(); render();
    };
    root.querySelectorAll("[data-task]").forEach(function(b){
      b.onclick=function(){
        var t=state.tasks.find(function(x){return x.id===Number(b.getAttribute("data-task"));});
        if(!t) return;
        if(t.recurring) t.doneOn = (t.doneOn===TODAY?"":TODAY); else t.done=!t.done;
        save(); render();
      };
    });
    root.querySelectorAll("[data-task-del]").forEach(function(b){
      b.onclick=function(){ var id=Number(b.getAttribute("data-task-del")); state.tasks=state.tasks.filter(function(x){return x.id!==id;}); save(); render(); };
    });
    root.querySelectorAll("[data-task-form]").forEach(function(f){
      f.onsubmit=function(e){
        e.preventDefault();
        var kind=f.getAttribute("data-task-form"), t=f.text.value.trim();
        if(!t) return;
        var bucket = kind==="daily"?TODAY : kind==="weekly"?WEEK : "";
        var rep = document.getElementById("daily-repeat");
        state.tasks.push({ id:uid(), text:t.slice(0,160), kind:kind, bucket:bucket, done:false, recurring: kind==="daily"&&rep&&rep.checked ? true : undefined });
        save(); render();
      };
    });
    root.querySelectorAll("[data-sug-add]").forEach(function(b){
      b.onclick=function(){
        var t=b.getAttribute("data-sug-add");
        state.tasks.push({ id:uid(), text:t.slice(0,160), kind:"todo", bucket:"", done:false });
        save(); render();
      };
    });
    var sh=document.getElementById("sug-shuffle");
    if(sh) sh.onclick=function(){
      sugO=Math.floor(Math.random()*OFFERS.length);
      sugS=Math.floor(Math.random()*STORY_IDEAS.length);
      renderRight();
    };
  }

  /* ---- DAY MODAL ---- */
  function renderDay(){
    var mo=document.getElementById("day-modal");
    if(!openDate){ mo.hidden=true; mo.innerHTML=""; return; }
    mo.hidden=false;
    var f=state.days[openDate]||{}, k=openDate.slice(0,7);
    var p=openDate.split("-").map(Number);
    var save0=cursor; cursor=new Date(p[0],p[1]-1,1);
    var info=payByDate()[openDate]; cursor=save0;
    var sl=info?state.slots.find(function(s){return s.id===info.slotId;}):null;
    var al=alertsOn(openDate);
    var OPTS=[{f:"reel",l:"Instagram Reel / Short",hint:"short-form \u00b7 60s",c:"#ff4d6d"},
              {f:"video",l:"Long-form Video",hint:"youtube \u00b7 deep dive",c:"#ff7a45"},
              {f:"podcast",l:"Podcast Episode",hint:"audio \u00b7 conversation",c:"#35d0a0"}];
    var h='<div class="modal-backdrop" id="d-back"></div><div class="panel modal-card">'+
      '<div class="modal-head"><div><p class="tiny-label">day planner \u00b7 '+pShort(openDate)+'</p>'+
      '<h3 class="modal-title">'+pLong(openDate)+'</h3></div>'+
      '<button type="button" class="icon-btn" id="d-close">\u00d7</button></div>';

    if(al.length){
      h+='<p class="tiny-label" style="margin-top:16px">alerts today</p><div class="alert-list">';
      al.forEach(function(a){
        h+='<div class="alert-row"><span class="alert-time mono">'+esc(a.time)+'</span>'+
          '<p class="alert-t" style="flex:1">'+esc(a.text)+'</p>'+
          '<button type="button" class="mini-btn" data-d-adone="'+a.id+'">\u2713</button></div>';
      });
      h+='</div>';
    }

    h+='<p class="tiny-label" style="margin-top:16px">shipped this day</p><div class="modal-opts">';
    OPTS.forEach(function(o){
      var on=!!f[o.f];
      h+='<button type="button" class="opt" data-flag="'+o.f+'" style="border-color:'+(on?o.c+"66":"rgba(255,255,255,.06)")+
        ";background:"+(on?"linear-gradient(90deg,"+o.c+"14,transparent 65%)":"rgba(255,255,255,.015)")+'">'+
        '<span class="opt-icon" style="color:'+o.c+";border-color:"+(on?o.c+"55":"rgba(255,255,255,.07)")+";background:"+(on?o.c+"1a":"rgba(255,255,255,.03)")+'">\u25cf</span>'+
        '<span><span class="opt-label">'+o.l+'</span><span class="opt-hint">'+o.hint+'</span></span>'+
        '<span class="switch'+(on?" on":"")+'"'+(on?' style="background:'+o.c+'"':"")+'></span></button>';
    });
    h+='</div>';
    h+='<form class="task-form" id="d-alert" style="margin-top:12px"><input class="well" name="text" placeholder="add alert for this day\u2026" maxlength="80" />'+
      '<input class="well" name="time" type="time" value="10:00" style="width:92px" /><button class="plus-btn" type="submit">+</button></form>';

    if(sl&&sl.members.length&&info){
      h+='<div style="margin-top:18px"><div class="modal-pay-head"><p class="tiny-label">collection window '+pad2(sl.startDay)+"\u2013"+pad2(sl.endDay)+'</p>'+
        '<p class="mono" style="font-size:10px"><span class="c-lime">'+rs(info.collected)+'</span><span class="c-faint"> in \u00b7 </span>'+
        '<span class="'+(info.pending>0?"c-coin":"c-faint")+'">'+rs(info.pending)+' due</span></p></div><div class="modal-pay">';
      sl.members.forEach(function(m){
        var p2=isPaid(k,m.id);
        h+='<div class="member'+(p2?" paid":"")+'"><div style="flex:1"><p class="member-name">'+esc(m.name)+'</p></div>'+
          '<span class="member-amt">'+rs(m.amount)+'</span>'+
          '<button type="button" class="pill '+(p2?"is-paid":"is-pending")+'" data-day-pay="'+m.id+'">'+(p2?"Paid":"Pending")+'</button></div>';
      });
      h+='</div></div>';
    }
    h+='<button type="button" class="done-btn" id="d-done">done</button></div>';
    mo.innerHTML=h;
    var close=function(){ openDate=null; renderDay(); render(); };
    document.getElementById("d-close").onclick=close;
    document.getElementById("d-done").onclick=close;
    document.getElementById("d-back").onclick=close;
    document.getElementById("d-alert").onsubmit=function(e){
      e.preventDefault();
      var t=this.text.value.trim(); if(!t) return;
      state.alerts.push({id:uid(),text:t.slice(0,80),date:openDate,time:this.time.value||"10:00",done:false});
      save(); renderDay(); renderCal(); renderAlertChip();
    };
    mo.querySelectorAll("[data-d-adone]").forEach(function(b){
      b.onclick=function(){
        var a=state.alerts.find(function(x){return x.id===Number(b.getAttribute("data-d-adone"));});
        if(a) a.done=true; save(); renderDay(); renderCal(); renderAlertChip();
      };
    });
    mo.querySelectorAll("[data-flag]").forEach(function(b){
      b.onclick=function(){
        var fl=b.getAttribute("data-flag");
        var dd=state.days[openDate]||{reel:false,video:false,podcast:false};
        dd[fl]=!dd[fl];
        if(!dd.reel&&!dd.video&&!dd.podcast) delete state.days[openDate]; else state.days[openDate]=dd;
        save(); renderDay(); renderCal();
      };
    });
    mo.querySelectorAll("[data-day-pay]").forEach(function(b){
      b.onclick=function(){ togglePaid(k,Number(b.getAttribute("data-day-pay"))); renderDay(); renderTop(); renderHome(); renderLeft(); };
    });
  }

  /* ---- QUICK MODAL ---- */
  function openQuick(){
    var m=document.getElementById("quick-modal");
    m.hidden=false;
    m.innerHTML='<div class="modal-backdrop" id="q-back"></div><div class="panel modal-card">'+
      '<div class="modal-head"><div><p class="tiny-label">quick add \u00b7 press N</p><h3 class="modal-title">New member</h3></div>'+
      '<button type="button" class="icon-btn" id="q-close">\u00d7</button></div>'+
      '<div style="margin-top:14px" class="quickadd"><div class="qa-row">'+
      '<input class="well qa-input" id="qm-cmd" placeholder="Ravi 500 evening" /><button type="button" class="btn-lime" id="qm-go">Add \u00b7 paid</button></div>'+
      '<div class="qa-preview" id="qm-prev"></div></div>'+
      '<p class="mono c-faint" style="font-size:9px;margin-top:12px;text-transform:uppercase">name amount batch \u2014 e.g. Ravi 500 morning reel</p></div>';
    var close=function(){ closeQuick(); };
    document.getElementById("q-close").onclick=close;
    document.getElementById("q-back").onclick=close;
    var c=document.getElementById("qm-cmd"), pv=document.getElementById("qm-prev");
    var upd=function(){
      var p=parseQuick(c.value);
      pv.innerHTML='<span class="qa-chip'+(p.name?" has":"")+'">'+esc(p.name||"name")+'</span>'+
        '<span class="qa-chip'+(p.amount?" has":"")+'">'+(p.amount?"Rs "+p.amount:"amount")+'</span>'+
        '<span class="qa-chip'+(p.batch?" has":"")+'">'+bLabel(p.batch)+'</span>';
    };
    c.addEventListener("input",upd); upd(); c.focus();
    document.getElementById("qm-go").onclick=function(){ quickAdd(c.value); };
    c.addEventListener("keydown",function(e){
      if(e.key==="Enter"){ e.preventDefault(); quickAdd(c.value); }
      if(e.key==="Escape") close();
    });
  }
  function closeQuick(){ var m=document.getElementById("quick-modal"); m.hidden=true; m.innerHTML=""; }

  /* ---- SEARCH ---- */
  function openSearch(){
    var o=document.getElementById("search-overlay");
    o.hidden=false;
    o.innerHTML='<div class="search-backdrop" id="s-back"></div><div class="panel search-card">'+
      '<div class="search-input-wrap"><span class="c-faint">\u2315</span>'+
      '<input class="search-input" id="s-in" placeholder="Search members &amp; leads\u2026" />'+
      '<button type="button" class="mini-btn" id="s-close">\u00d7</button></div>'+
      '<div class="search-results" id="s-res"><p class="search-empty">Type a name or phone\u2026</p></div></div>';
    var close=function(){ o.hidden=true; o.innerHTML=""; };
    document.getElementById("s-close").onclick=close;
    document.getElementById("s-back").onclick=close;
    var i=document.getElementById("s-in");
    i.focus();
    i.oninput=function(){ paintSearch(i.value); };
    i.onkeydown=function(e){ if(e.key==="Escape") close(); };
  }
  var searchSort="name";
  var SORTS=[["name","name"],["fee","fee \u2193"],["paid","paid \u2193"],["sessions","sessions \u2193"],["blood","blood"],["recent","recent"]];
  function sortMembers(list){
    var f={
      name:function(a,b){return a.m.name.localeCompare(b.m.name);},
      fee:function(a,b){return b.m.amount-a.m.amount;},
      paid:function(a,b){return paidAll(b.m)-paidAll(a.m);},
      sessions:function(a,b){return totalSessions(b.m.id)-totalSessions(a.m.id);},
      blood:function(a,b){return (a.m.blood||"zz").localeCompare(b.m.blood||"zz")||a.m.name.localeCompare(b.m.name);},
      recent:function(a,b){return (lastSeen(b.m.id)||"0").localeCompare(lastSeen(a.m.id)||"0");}
    };
    return list.slice().sort(f[searchSort]||f.name);
  }
  function bindSort(box,q){
    box.querySelectorAll("[data-ssort]").forEach(function(b){
      b.onclick=function(){
        searchSort=b.getAttribute("data-ssort");
        paintSearch(q);
        var i=document.getElementById("s-in"); if(i){ i.focus(); }
      };
    });
  }
  function paintSearch(q){
    var box=document.getElementById("s-res"); if(!box) return;
    var s=(q||"").trim().toLowerCase();
    var chips='<div class="s-sort"><span class="s-sort-lab">sort</span>'+SORTS.map(function(x){
      return '<button type="button" class="cat-pick'+(searchSort===x[0]?" on":"")+'" data-ssort="'+x[0]+'">'+x[1]+'</button>';
    }).join("")+'</div>';
    if(!s){
      box.innerHTML=chips+'<p class="search-empty">Search name, phone, blood group (b+), occupation, batch, referral\u2026</p>';
      bindSort(box,q); return;
    }
    var k=mk();
    var mem=sortMembers(allMembers().filter(function(x){
      var m=x.m;
      return m.name.toLowerCase().indexOf(s)!==-1 ||
        (m.phone||"").indexOf(s)!==-1 ||
        (m.blood||"").toLowerCase().indexOf(s)!==-1 ||
        (m.occ||"").toLowerCase().indexOf(s)!==-1 ||
        (m.referral||"").toLowerCase().indexOf(s)!==-1 ||
        (m.mode||"").indexOf(s)!==-1 ||
        bLabel(m.batch).toLowerCase().indexOf(s)!==-1;
    }));
    var bloodHit=BLOODS.filter(function(bg){return bg.toLowerCase()===s;})[0];
    var lea=state.leads.filter(function(l){ return l.name.toLowerCase().indexOf(s)!==-1 || (l.phone||"").indexOf(s)!==-1; });
    if(!mem.length&&!lea.length){ box.innerHTML=chips+'<p class="search-empty">Nothing found.</p>'; bindSort(box,q); return; }
    var h="";
    if(bloodHit) h+='<p class="s-emerg">\ud83e\ude78 '+mem.length+' member'+(mem.length===1?"":"s")+' with blood group '+bloodHit+' \u2014 tap a name to open full profile</p>';
    mem.slice(0,20).forEach(function(x){
      var p=isPaid(k,x.m.id);
      h+='<div class="search-row">'+avatar(x.m.name,true)+
        '<div class="search-main"><button type="button" class="link-name search-name" data-s-prof="'+x.m.id+'">'+esc(x.m.name)+
        (x.m.blood?' <span class="blood-tag">\ud83e\ude78 '+esc(x.m.blood)+'</span>':"")+'</button>'+
        '<p class="search-sub">'+(x.m.phone?"+"+esc(x.m.phone):"no phone")+" \u00b7 "+rs(x.m.amount)+" \u00b7 "+bLabel(x.m.batch)+
        (x.m.occ?" \u00b7 "+esc(x.m.occ):"")+" \u00b7 "+totalSessions(x.m.id)+" sessions"+'</p></div>'+
        '<button type="button" class="pill '+(p?"is-paid":"is-pending")+'" data-s-pay="'+x.m.id+'">'+(p?"Paid":"Pending")+'</button>'+
        (x.m.phone?'<a class="mini-btn wa" target="_blank" rel="noreferrer" href="https://wa.me/'+x.m.phone.replace(/\D/g,"")+'">WA</a>':"")+'</div>';
    });
    lea.slice(0,10).forEach(function(l){
      var st=stat(l.status);
      h+='<div class="search-row">'+avatar(l.name,true)+
        '<div class="search-main"><p class="search-name">'+esc(l.name)+' <span class="mono c-faint">\u00b7 lead</span></p>'+
        '<p class="search-sub">'+(l.phone?"+"+esc(l.phone):"no phone")+'</p></div>'+
        '<span class="status-pill" style="color:'+st.color+";border-color:"+st.color+"55;background:"+st.color+'12">'+st.label+'</span></div>';
    });
    box.innerHTML=chips+h;
    bindSort(box,q);
    box.querySelectorAll("[data-s-pay]").forEach(function(b){
      b.onclick=function(){ togglePaid(mk(),Number(b.getAttribute("data-s-pay"))); paintSearch(q); renderTop(); renderHome(); renderLeft(); };
    });
    box.querySelectorAll("[data-s-prof]").forEach(function(b){
      b.onclick=function(){
        profileId=Number(b.getAttribute("data-s-prof"));
        var o=document.getElementById("search-overlay"); o.hidden=true; o.innerHTML="";
        renderProfile();
      };
    });
  }

  /* ---- SETTINGS + IDLE LOCK ---- */
  function lockCfg(){ if(!state.settings.lock) state.settings.lock={enabled:false,minutes:10,pass:"",cred:null}; return state.settings.lock; }
  function download(name,text){
    var b=new Blob([text],{type:"text/plain;charset=utf-8"});
    var u=URL.createObjectURL(b);
    var a=document.createElement("a");
    a.href=u; a.download=name; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(u); a.remove(); },500);
  }
  function inlineText(sel,minLen){
    var els=document.querySelectorAll(sel);
    for(var i=0;i<els.length;i++){ if((els[i].textContent||"").length>minLen) return els[i].textContent; }
    return "";
  }
  function dlAsset(file,sel,minLen,fallback){
    fetch(file).then(function(r){ if(!r.ok) throw 0; return r.text(); })
      .then(function(t){ download(file,t); })
      .catch(function(){ download(file, inlineText(sel,minLen)||fallback||"/* unavailable */"); });
  }
  function backupData(){ download("the-sky-backup-"+TODAY+".json", JSON.stringify(state,null,1)); }
  function xRow(cells){ return "<tr>"+cells.map(function(c){ return "<td>"+esc(String(c==null?"":c))+"</td>"; }).join("")+"</tr>"; }
  function xSheet(name,head,rows){
    return '<table id="'+name+'"><tr>'+head.map(function(hd){ return "<td><b>"+esc(hd)+"</b></td>"; }).join("")+"</tr>"+rows.map(xRow).join("")+"</table>";
  }
  function exportExcel(){
    var all=allMembers(), sheets=[];
    sheets.push(xSheet("Members",["Name","Phone","Batch","Mode","Plan","Fee","PaidTotal","Remaining","Enrolled","Ends","Blood","Birthday","Height","Age","Occupation","Medical","Referral","Source","LastKg","BMI"],
      all.map(function(x){
        var m=x.m, w=wSorted(m), lw=w.length?w[w.length-1].kg:"";
        var bmi=m.height&&lw?+(lw/Math.pow(m.height/100,2)).toFixed(1):"";
        return [m.name,m.phone,bLabel(m.batch),m.mode,m.plan,m.amount,paidAll(m),remainingTillExpiry(m),m.enrolled,expiry(m),m.blood,
          (m.bday?m.bday.slice(3,5)+"/"+m.bday.slice(0,2)+(m.bdayY?"/"+m.bdayY:""):""),m.height,m.age||bdayAge(m),m.occ,m.med,m.referral,m.source,lw,bmi];
      })));
    var pays=[]; all.forEach(function(x){ txnsOf(x.m).forEach(function(t){ pays.push([t.date,x.m.name,t.amt,t.method,t.note]); }); });
    sheets.push(xSheet("Payments",["Date","Member","Amount","Method","Note"],pays));
    var ws=[]; all.forEach(function(x){ wSorted(x.m).forEach(function(w2){ ws.push([w2.date,x.m.name,w2.kg]); }); });
    sheets.push(xSheet("Weights",["Date","Member","Kg"],ws));
    var ds=[]; all.forEach(function(x){ (x.m.diets||[]).forEach(function(dd){ ds.push([dd.date,x.m.name,dd.kcal,dd.food,dd.note]); }); });
    sheets.push(xSheet("Diets",["Date","Member","Kcal","Food","Note"],ds));
    var ss=[]; Object.keys(state.attendance).sort().forEach(function(dk){ state.attendance[dk].forEach(function(id){ var mm=findMember(id); if(mm) ss.push([dk,mm.name]); }); });
    sheets.push(xSheet("Sessions",["Date","Member"],ss));
    sheets.push(xSheet("Leads",["Name","Phone","Status","Source","Note","Date"],state.leads.map(function(l){ return [l.name,l.phone,l.status,l.source,l.note,l.date]; })));
    sheets.push(xSheet("Alerts",["Date","Time","Text","Done"],state.alerts.map(function(a2){ return [a2.date,a2.time,a2.text,a2.done?"yes":"no"]; })));
    sheets.push(xSheet("Tasks",["Kind","Text","Done"],state.tasks.map(function(t2){ return [t2.kind,t2.text,t2.done?"yes":"no"]; })));
    var meta=["Members","Payments","Weights","Diets","Sessions","Leads","Alerts","Tasks"].map(function(nm2){
      return '<x:ExcelWorksheet x:Name="'+nm2+'"><x:WorksheetOptions/></x:ExcelWorksheet>';
    }).join("");
    var html='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8" />'+
      '<!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets>'+meta+'</x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]-->'+
      '</head><body>'+sheets.join("")+'</body></html>';
    var b=new Blob([html],{type:"application/vnd.ms-excel"});
    var u=URL.createObjectURL(b);
    var a=document.createElement("a");
    a.href=u; a.download="the-sky-all-data-"+TODAY+".xls";
    document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(u); a.remove(); },500);
  }
  function resetAll(){
    if(!confirm("Reset ALL data? Members, payments, weights, diets, sessions, alerts \u2014 everything will be erased.")) return;
    if((prompt('Type RESET to confirm:',"")||"").trim().toUpperCase()!=="RESET"){ alert("Cancelled \u2014 nothing was deleted."); return; }
    try{ localStorage.removeItem(KEY); localStorage.setItem(KEY+".fresh","1"); }catch(e){}
    location.reload();
  }
  function restoreData(file){
    var r=new FileReader();
    r.onload=function(){
      try{
        var s=JSON.parse(r.result);
        if(!s||typeof s!=="object"||!Array.isArray(s.slots)) throw 0;
        localStorage.setItem(KEY,JSON.stringify(s));
        location.reload();
      }catch(e){ alert("Invalid backup file"); }
    };
    r.readAsText(file);
  }
  function b64(buf){ var u=new Uint8Array(buf), s=""; for(var i=0;i<u.length;i++) s+=String.fromCharCode(u[i]); return btoa(s); }
  function unb64(str){ var bin=atob(str), u=new Uint8Array(bin.length); for(var i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return u.buffer; }
  function registerFace(cb){
    if(!window.PublicKeyCredential) return cb(false,"not supported here");
    try{
      navigator.credentials.create({publicKey:{
        challenge:new Uint8Array(16), rp:{name:"the Sky"},
        user:{id:new Uint8Array([7,7,7,7]),name:"coach@thesky",displayName:"Coach"},
        pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],
        authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required"},
        timeout:30000
      }}).then(function(c){ lockCfg().cred=b64(c.rawId); save(); cb(true); }).catch(function(){ cb(false,"cancelled/failed"); });
    }catch(e){ cb(false,"failed"); }
  }
  function faceUnlock(cb){
    var L=lockCfg();
    if(!window.PublicKeyCredential||!L.cred) return cb(false);
    try{
      navigator.credentials.get({publicKey:{
        challenge:new Uint8Array(16),
        allowCredentials:[{type:"public-key",id:unb64(L.cred)}],
        userVerification:"required", timeout:30000
      }}).then(function(){ cb(true); }).catch(function(){ cb(false); });
    }catch(e){ cb(false); }
  }
  var locked=false, lastAct=Date.now();
  ["mousemove","keydown","click","touchstart","wheel"].forEach(function(ev){
    document.addEventListener(ev,function(){ lastAct=Date.now(); },{passive:true});
  });
  setInterval(function(){
    var L=lockCfg();
    if(L.enabled && !locked && (Date.now()-lastAct) > ((L.minutes||10)*60000)) setLocked(true);
  },4000);
  function setLocked(v){
    locked=v;
    document.getElementById("lock-screen").hidden=!v;
    document.body.classList.toggle("locked",v);
    if(v){
      var f=document.getElementById("lock-face");
      f.style.display=(lockCfg().cred&&window.PublicKeyCredential)?"":"none";
      document.getElementById("lock-pass").value="";
      document.getElementById("lock-err").textContent="";
      setTimeout(function(){ var p=document.getElementById("lock-pass"); if(p) p.focus(); },60);
    } else lastAct=Date.now();
  }
  function openSettings(){
    var L=lockCfg(), mo=document.getElementById("settings-modal");
    mo.hidden=false;
    mo.innerHTML='<div class="modal-backdrop" id="st-back"></div><div class="panel modal-card">'+
      '<div class="modal-head"><div><p class="tiny-label">privacy</p><h3 class="modal-title">Settings</h3></div>'+
      '<button type="button" class="icon-btn" id="st-close">\u00d7</button></div>'+
      '<div class="set-block">'+
      '<label class="set-row"><input type="checkbox" id="st-on" '+(L.enabled?"checked":"")+' /> <span>Lock screen when idle</span></label>'+
      '<div class="form-row" style="margin-top:8px"><label class="field-label"><span>Idle minutes</span><input class="well" id="st-min" type="number" min="1" max="120" value="'+(L.minutes||10)+'" /></label>'+
      '<label class="field-label"><span>Password</span><input class="well" id="st-pass" type="text" value="'+esc(L.pass)+'" placeholder="set password" /></label></div>'+
      '<div class="prow-actions" style="margin-top:10px">'+
      '<button type="button" class="dashed-btn" id="st-face" style="width:auto;padding:8px 12px">\ud83d\udc65 '+(L.cred?"Face ID registered \u00b7 re-register":"Register Face ID / fingerprint")+'</button>'+
      '<span class="mono c-faint" id="st-face-msg" style="font-size:9px"></span></div>'+
      '<p class="carry-note">After the idle time the whole screen blurs with an hourglass until you unlock with password or Face ID.</p>'+
      '</div>'+
      '<div class="set-block"><p class="tiny-label">\ud83d\udee1 data backup</p>'+
      '<div class="prow-actions">'+
      '<button type="button" class="dashed-btn" id="bk-up" style="width:auto;padding:8px 12px">\u2b07 backup data</button>'+
      '<label class="dashed-btn" style="width:auto;padding:8px 12px;cursor:pointer;margin:0">\u2b06 restore<input type="file" id="bk-in" accept=".json,application/json" hidden /></label></div>'+
      '<p class="carry-note">Backup saves every member, payment, weight & setting to one JSON file.</p>'+
      '</div>'+
      '<div class="set-block"><p class="tiny-label">\ud83d\udcca excel export \u00b7 one click</p>'+
      '<div class="prow-actions"><button type="button" class="dashed-btn" id="xl-out" style="width:auto;padding:8px 12px">\ud83d\udcc8 export all data to Excel</button></div>'+
      '<p class="carry-note">One file, 8 sheets: Members \u00b7 Payments \u00b7 Weights \u00b7 Diets \u00b7 Sessions \u00b7 Leads \u00b7 Alerts \u00b7 Tasks.</p>'+
      '<p class="tiny-label" style="margin-top:12px">\u26a0\ufe0f danger zone</p>'+
      '<div class="prow-actions"><button type="button" class="dashed-btn danger-btn" id="rs-all" style="width:auto;padding:8px 12px">\u26a0\ufe0f reset all data</button></div>'+
      '</div>'+
      '<div class="form-actions" style="margin-top:12px"><button class="btn-lime" id="st-save">Save settings</button></div>'+
      '<button type="button" class="done-btn" id="st-done">close</button></div>';
    function close(){ mo.hidden=true; mo.innerHTML=""; }
    document.getElementById("st-close").onclick=close;
    document.getElementById("st-done").onclick=close;
    document.getElementById("st-back").onclick=close;
    document.getElementById("st-face").onclick=function(){
      document.getElementById("st-face-msg").textContent="requesting\u2026";
      registerFace(function(ok,msg){
        document.getElementById("st-face-msg").textContent=ok?"registered \u2713":(msg||"failed");
      });
    };
    document.getElementById("st-save").onclick=function(){
      L.enabled=document.getElementById("st-on").checked;
      L.minutes=Math.max(1,Math.round(Number(document.getElementById("st-min").value)||10));
      L.pass=document.getElementById("st-pass").value;
      save(); close(); renderAlertChip();
    };
    document.getElementById("bk-up").onclick=backupData;
    document.getElementById("bk-in").onchange=function(e){
      var f=e.target.files&&e.target.files[0];
      if(f) restoreData(f);
    };
    document.getElementById("xl-out").onclick=exportExcel;
    document.getElementById("rs-all").onclick=resetAll;
  }
  document.getElementById("settings-chip").addEventListener("click",openSettings);
  document.getElementById("lock-form").addEventListener("submit",function(e){
    e.preventDefault();
    var v=document.getElementById("lock-pass").value;
    if(v===lockCfg().pass) setLocked(false);
    else document.getElementById("lock-err").textContent="wrong password";
  });
  document.getElementById("lock-face").addEventListener("click",function(){
    faceUnlock(function(ok){
      if(ok) setLocked(false);
      else document.getElementById("lock-err").textContent="face id failed \u2014 use password";
    });
  });

  /* ---- events ---- */
  document.getElementById("left-tabs").addEventListener("click",function(e){
    var b=e.target.closest("[data-tab]"); if(!b) return;
    tab=b.getAttribute("data-tab"); memberFormSlot=null; slotFormOpen=false; render();
  });
  document.getElementById("theme-switch").addEventListener("click",function(e){
    var b=e.target.closest("[data-theme-set]"); if(!b) return;
    applyTheme(b.getAttribute("data-theme-set"));
  });
  document.getElementById("alert-chip").addEventListener("click",openAlerts);
  document.addEventListener("keydown",function(e){
    var el=document.activeElement;
    var typing = el && (el.tagName==="INPUT"||el.tagName==="TEXTAREA"||el.isContentEditable);
    if(e.key==="Escape"){
      openDate=null; profileId=null; closeQuick();
      var so=document.getElementById("search-overlay"); so.hidden=true; so.innerHTML="";
      var am=document.getElementById("alert-modal"); am.hidden=true; am.innerHTML="";
      renderDay(); renderProfile(); return;
    }
    if(typing) return;
    if(e.key==="/"){ e.preventDefault(); openSearch(); }
    else if(e.key==="n"||e.key==="N"){ e.preventDefault(); openQuick(); }
    else if(e.key==="a"||e.key==="A"){ e.preventDefault(); openAlerts(); }
  });

  /* go */
  applyTheme(theme);
  clock();
  setInterval(clock,1000);
  renderAffirm();
  setInterval(function(){ affIdx=(affIdx+1)%AFFIRM.length; renderAffirm(); },30000);
  render();
})();
