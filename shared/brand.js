/* Personalisatie: ?rijschool=Rijschool%20Jansen&plaats=Roermond&instructeur=Sven
   Wordt onthouden in de browser, zodat website en backend dezelfde naam tonen. */
window.BRAND=(function(){
  const KEY='rs-brand';
  const DEF={rijschool:'',plaats:'',instructeur:''};
  let b={...DEF};
  try{const s=localStorage.getItem(KEY);if(s)b={...b,...JSON.parse(s)}}catch(e){}
  const q=new URLSearchParams(location.search);let touched=false;
  ['rijschool','plaats','instructeur'].forEach(k=>{if(q.has(k)){b[k]=q.get(k).trim();touched=true}});
  if(q.has('reset')){b={...DEF};touched=true}
  if(touched){try{localStorage.setItem(KEY,JSON.stringify(b))}catch(e){}}
  const demoName=b.rijschool||'Rijschool Vooruit';
  const plaats=b.plaats||'Venlo';
  const instr=b.instructeur||'Sven';
  const out={
    raw:b,
    set:!!b.rijschool,
    /* naam zoals in de presentatie (prospect) */
    prospect:b.rijschool||'jouw rijschool',
    Prospect:b.rijschool||'Jouw rijschool',
    /* naam zoals op de demo-website */
    demo:demoName,
    demoShort:demoName.replace(/^rijschool\s+/i,''),
    plaats,
    regio:b.plaats?b.plaats+' en omstreken':'Venlo en omstreken',
    instructeur:instr,
    query:(function(){const p=new URLSearchParams();if(b.rijschool)p.set('rijschool',b.rijschool);if(b.plaats)p.set('plaats',b.plaats);if(b.instructeur)p.set('instructeur',b.instructeur);const s=p.toString();return s?'?'+s:''})(),
    apply(root){
      (root||document).querySelectorAll('[data-brand]').forEach(el=>{const k=el.dataset.brand;if(out[k]!=null)el.textContent=out[k]});
      (root||document).querySelectorAll('a[data-brand-link]').forEach(a=>{const u=a.getAttribute('href').split('?')[0];a.setAttribute('href',u+out.query)});
    }
  };
  document.addEventListener('DOMContentLoaded',()=>out.apply());
  return out;
})();
