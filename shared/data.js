/* Rijschool demo: gedeelde data voor website en backend (fictief). Opgeslagen in de browser zodat een boeking op de site in de backend verschijnt. */
window.KAS=(function(){
  const KEY='rs-demo-v3';
  const DEF={
    packages:[
      {id:'proef',name:'Proefles',price:39,unit:'eenmalig',hours:1,desc:'Eén uur kennismaken met de auto en de instructeur. Ervaring is niet nodig.',items:['60 minuten achter het stuur','Ophalen op je eigen adres','Direct advies over je traject'],live:true,tag:'Start hier'},
      {id:'p20',name:'Pakket 20 lessen',price:1395,unit:'incl. examen',hours:20,desc:'Twintig lessen van 60 minuten plus het praktijkexamen. Onze meest gekozen start.',items:['20 lessen van 60 minuten','Praktijkexamen inbegrepen','Gratis theorie-app','Betalen in 3 termijnen mogelijk'],live:true,tag:'Meest gekozen'},
      {id:'p30',name:'Pakket 30 lessen',price:1995,unit:'incl. TTT + examen',hours:30,desc:'Dertig lessen, tussentijdse toets en praktijkexamen. Zekerheid zonder verrassingen.',items:['30 lessen van 60 minuten','Tussentijdse toets inbegrepen','Praktijkexamen inbegrepen','Betalen in 3 termijnen mogelijk'],live:true,tag:''},
      {id:'los',name:'Losse rijles',price:59,unit:'per les',hours:1,desc:'Een les van 60 minuten. Flexibel bij te boeken.',items:['60 minuten','Zelf inplannen','Ook als opfrisles'],live:true,tag:''},
      {id:'spoed',name:'Spoedcursus 2 weken',price:2450,unit:'incl. examen',hours:30,desc:'In twee weken naar je examen. Beperkt aantal plekken.',items:['30 lessen in 2 weken','Examen direct erna','Dagelijks contact'],live:false,tag:''}
    ],
    students:[
      {id:1,name:'Noor Verheijen',ini:'NV',col:'#1f6fb2',phone:'06 12 34 56 78',stage:'Rijles',theorie:true,les:{done:14,total:20},ttt:'Gepland 18 nov',exam:'',open:0,note:'Rustig in het verkeer, invoegen gaat goed. Na les 16 examen aanvragen.'},
      {id:2,name:'Piotr Nowak',ini:'PN',col:'#2fbf71',phone:'06 23 45 67 89',stage:'Rijles',theorie:true,les:{done:6,total:20},ttt:'',exam:'',open:465,note:'Let op spiegels bij afslaan. Termijn 2 nog open.'},
      {id:3,name:'Fatima el Idrissi',ini:'FI',col:'#e07a1f',phone:'06 34 56 78 90',stage:'Examen',theorie:true,les:{done:28,total:30},ttt:'Geslaagd',exam:'Wo 11 nov · 09:00',open:0,note:'Klaar voor examen. Bijzondere verrichtingen nog één keer doornemen.'},
      {id:4,name:'Kayhan Demir',ini:'KD',col:'#6a2bc4',phone:'06 45 67 89 01',stage:'Theorie',theorie:false,les:{done:3,total:20},ttt:'',exam:'',open:0,note:'Theorie-examen nog plannen. Snelle leerling.'},
      {id:5,name:'Emre Yilmaz',ini:'EY',col:'#b4372f',phone:'06 56 78 90 12',stage:'Geslaagd',theorie:true,les:{done:22,total:22},ttt:'Geslaagd',exam:'Geslaagd 29 okt',open:0,note:'In één keer geslaagd. Reviewverzoek verstuurd.'},
      {id:6,name:'Wouter Peeters',ini:'WP',col:'#0f2a4a',phone:'06 67 89 01 23',stage:'Geslaagd',theorie:true,les:{done:31,total:31},ttt:'Geslaagd',exam:'Geslaagd 15 okt',open:0,note:'Geslaagd. Google-review geplaatst.'}
    ],
    events:[
      {d:0,h:9,len:1,t:'les',who:'Noor Verheijen',sub:'Les 15 · ophalen thuis'},
      {d:0,h:10,len:1,t:'les',who:'Kayhan Demir',sub:'Les 4 · oefenterrein'},
      {d:0,h:14,len:1,t:'les',who:'Piotr Nowak',sub:'Les 7 · snelweg'},
      {d:0,h:16,len:1,t:'proef',who:'Sanne Jacobs',sub:'Proefles · betaald'},
      {d:1,h:9,len:2,t:'les',who:'Fatima el Idrissi',sub:'Les 29 en 30 · examenroute'},
      {d:1,h:13,len:1,t:'les',who:'Noor Verheijen',sub:'Les 16 · bijzondere verrichtingen'},
      {d:1,h:18,len:1,t:'les',who:'Piotr Nowak',sub:'Les 8 · avondrit'},
      {d:2,h:9,len:2,t:'ex',who:'CBR',sub:'Praktijkexamen Fatima'},
      {d:2,h:14,len:1,t:'les',who:'Kayhan Demir',sub:'Les 5 · stad'},
      {d:2,h:16,len:1,t:'proef',who:'Tom Hendriks',sub:'Proefles · betaald'},
      {d:3,h:8,len:1,t:'blk',who:'Onderhoud lesauto',sub:'Geblokkeerd'},
      {d:3,h:10,len:1,t:'ttt',who:'CBR',sub:'Tussentijdse toets Noor'},
      {d:3,h:14,len:1,t:'les',who:'Piotr Nowak',sub:'Les 9 · rotondes'},
      {d:4,h:9,len:1,t:'les',who:'Kayhan Demir',sub:'Les 6 · parkeren'},
      {d:4,h:15,len:1,t:'les',who:'Noor Verheijen',sub:'Les 17 · zelfstandig rijden'},
      {d:5,h:9,len:1,t:'proef',who:'Lars de Wit',sub:'Proefles · betaald'},
      {d:5,h:11,len:1,t:'les',who:'Piotr Nowak',sub:'Les 10 · snelweg'}
    ],
    requests:[
      {id:'r1',name:'Mila Janssen',type:'Proefles',when:'Zaterdag 14 nov · 10:00',paid:39,msg:'Hoi! Ik heb nog nooit gereden, kan ik meteen een proefles doen?',d:5,h:10,len:1,src:'Website · iDEAL betaald'},
      {id:'r2',name:'Daan Cuypers',type:'Pakket 20 lessen',when:'Start donderdag 12 nov · 11:00',paid:465,msg:'Ik heb mijn theorie al. Kan ik twee keer per week lessen?',d:3,h:11,len:1,src:'Website · 1e termijn betaald'}
    ],
    payments:[
      {who:'Fatima el Idrissi',what:'Pakket 30 lessen · termijn 3 van 3',amt:665,st:'paid',when:'Vandaag 09:12',via:'iDEAL'},
      {who:'Mila Janssen',what:'Proefles',amt:39,st:'paid',when:'Vandaag 08:40',via:'iDEAL'},
      {who:'Daan Cuypers',what:'Pakket 20 lessen · termijn 1 van 3',amt:465,st:'paid',when:'Gisteren',via:'iDEAL'},
      {who:'Piotr Nowak',what:'Pakket 20 lessen · termijn 2 van 3',amt:465,st:'rem',when:'Herinnering verstuurd',via:'Betaallink'},
      {who:'Kayhan Demir',what:'Losse rijles × 2',amt:118,st:'open',when:'Vervalt over 3 dagen',via:'Betaallink'},
      {who:'Lars de Wit',what:'Proefles',amt:39,st:'paid',when:'Ma 21:14',via:'iDEAL'},
      {who:'Noor Verheijen',what:'Pakket 20 lessen',amt:1395,st:'paid',when:'Vorige maand',via:'iDEAL'}
    ],
    log:[]
  };
  const clone=o=>JSON.parse(JSON.stringify(o));
  let db;
  function load(){try{const s=localStorage.getItem(KEY);db=s?JSON.parse(s):clone(DEF)}catch(e){db=clone(DEF)}return db}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}}
  function reset(){db=clone(DEF);save();return db}
  const DAYS=['Ma','Di','Wo','Do','Vr','Za'];
  const LONG=['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
  const DATES=[9,10,11,12,13,14];
  const SLOTS=['08:00','09:00','10:00','11:00','13:00','14:00','15:00','16:00','17:00','18:00'];
  function isTaken(d,h,len){len=len||1;return db.events.some(e=>e.d===d&&h<e.h+e.len&&h+len>e.h)||db.requests.some(r=>r.d===d&&h<r.h+(r.len||1)&&h+len>r.h)}
  function pkg(id){return db.packages.find(p=>p.id===id)}
  function isPkg(p){return p.hours>1}
  function book(o){
    const p=pkg(o.pkgId);const len=1;
    const nm=(o.name||'').trim()||'Nieuwe leerling';
    const ev={d:o.day,h:o.hour,len,t:p.id==='proef'?'proef':'les',who:nm,sub:(isPkg(p)?p.name+' · les 1':p.name)+' · betaald via iDEAL',fresh:true,phone:o.phone||''};
    db.events.push(ev);
    db.payments.unshift({who:nm,what:p.name+(o.terms?' · termijn 1 van 3':''),amt:o.terms?Math.round(p.price/3):p.price,st:'paid',when:'Zojuist',via:o.via||'iDEAL'});
    db.log.unshift({t:Date.now(),txt:nm+' boekte '+p.name+' voor '+LONG[o.day]+' '+DATES[o.day]+' nov om '+String(o.hour).padStart(2,'0')+':00'});
    save();return ev;
  }
  const eur=n=>'€ '+n.toLocaleString('nl-NL',{minimumFractionDigits:2,maximumFractionDigits:2});
  const eur0=n=>'€ '+n.toLocaleString('nl-NL');
  load();
  return {get db(){return db},load,save,reset,DAYS,LONG,DATES,SLOTS,isTaken,pkg,isPkg,book,eur,eur0,KEY};
})();
