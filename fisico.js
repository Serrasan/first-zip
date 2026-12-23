/* First Sip · Físico: entrenos fijos en 4 bloques (pesas, pliometría, cardio y movilidad).
   Para cambiar un entreno, edita ENTRENOS. Cada ejercicio:
   n: nombre · s: series · r: repeticiones o distancia · seg: segundos (abre cuenta atrás) · lado: por lado
   kg: se apunta el peso · nota: detalle técnico · casa: alternativa sin gimnasio · desc: descanso en segundos
   ron: 1 si son intervalos que se cuentan uno a uno (s = cuántos) */
(function(){
'use strict';
var root=document.getElementById('view-fisico'); if(!root) return;

var BLOQUES={
  pesas:{t:'Pesas',meta:4,ico:'<path d="M3 9v6M6 6.5v11M18 6.5v11M21 9v6M6 12h12"/>'},
  plio:{t:'Pliometría',meta:4,ico:'<path d="M5 20h14M12 16V4M7.5 8.5 12 4l4.5 4.5"/>'},
  cardio:{t:'Cardio',meta:3,ico:'<path d="M3 12h4l2.5-6 4.5 12 2.5-6H21"/>'},
  movi:{t:'Movilidad',meta:3,ico:'<path d="M19 7a8 8 0 1 0 1 7M19.5 3v4.5H15"/>'}
};
var ENTRENOS=[
  {id:'pierna-a',b:'pesas',t:'Pierna A',min:60,foco:'Fuerza de base e ingles fuertes',antes:'plio-sup-a',ej:[
    {n:'Sentadilla trasera',s:4,r:'5',nota:'RPE 7–8',kg:1,desc:150,casa:{n:'Sentadilla búlgara con mochila',r:'8',lado:1}},
    {n:'Peso muerto rumano',s:3,r:'8',nota:'Cadera atrás, espalda recta',kg:1,desc:120,casa:{n:'Peso muerto a una pierna con mochila',r:'10',lado:1}},
    {n:'Sentadilla búlgara',s:3,r:'8',lado:1,kg:1,desc:90,casa:{n:'Zancada atrás',r:'10',lado:1}},
    {n:'Plancha Copenhague',s:3,seg:20,lado:1,desc:60,casa:{n:'Plancha Copenhague en una silla firme',seg:20,lado:1}},
    {n:'Paseo del granjero',s:3,r:'30 m',nota:'Agarre y tronco firmes',kg:1,desc:90,casa:{n:'Paseo con garrafas de agua',r:'30 m'}}]},
  {id:'torso-a',b:'pesas',t:'Torso A',min:45,foco:'Empuje y tirón básicos, más agarre',antes:'plio-inf-a',ej:[
    {n:'Press banca',s:4,r:'5',nota:'RPE 7 como mucho',kg:1,desc:150,casa:{n:'Flexiones con pausa abajo',r:'8–12'}},
    {n:'Dominadas',s:4,r:'5',nota:'Con lastre si te sobran',kg:1,desc:150,casa:{n:'Remo invertido bajo una mesa firme',r:'10'}},
    {n:'Press landmine a una mano',s:3,r:'8',lado:1,nota:'Empuje de luchador',kg:1,desc:90,casa:{n:'Flexiones en V (pike)',r:'8'}},
    {n:'Remo con barra',s:3,r:'8',kg:1,desc:90,casa:{n:'Remo con mochila cargada',r:'12'}},
    {n:'Colgarse de la barra',s:3,r:'al máximo',nota:'Agarre',desc:90,casa:{n:'Retorcer una toalla fuerte',seg:30}}]},
  {id:'pierna-b',b:'pesas',t:'Pierna B',min:55,foco:'Cadera potente para derribar y presionar',antes:'plio-sup-b',ej:[
    {n:'Peso muerto con barra hexagonal',s:4,r:'4',nota:'RPE 8',kg:1,desc:180,casa:{n:'Peso muerto a una pierna con mochila',r:'8',lado:1}},
    {n:'Sentadilla frontal o goblet',s:3,r:'6',kg:1,desc:120,casa:{n:'Sentadilla goblet con mochila',r:'12'}},
    {n:'Hip thrust',s:3,r:'8',nota:'Pausa arriba',kg:1,desc:90,casa:{n:'Hip thrust a una pierna',r:'10',lado:1}},
    {n:'Peso muerto a una pierna',s:3,r:'8',lado:1,kg:1,desc:90,casa:{n:'Curl femoral deslizando los talones',r:'8'}},
    {n:'Empuje de trineo',s:4,r:'15 m',nota:'Cadera baja, como un derribo',kg:1,desc:90,casa:{n:'Marcha del oso',r:'15 m'}},
    {n:'Pallof press',s:3,r:'10',lado:1,kg:1,desc:60,casa:{n:'Plancha tocando hombros',r:'10',lado:1}}]},
  {id:'torso-b',b:'pesas',t:'Torso B',min:45,foco:'Hombro sano y espalda que aguanta agarres',antes:'plio-inf-b',ej:[
    {n:'Press militar',s:4,r:'6',kg:1,desc:150,casa:{n:'Flexiones en V (pike)',r:'8'}},
    {n:'Remo con apoyo en el pecho',s:4,r:'8',kg:1,desc:90,casa:{n:'Remo con mochila cargada',r:'12'}},
    {n:'Fondos',s:3,r:'8',kg:1,desc:90,casa:{n:'Fondos entre dos sillas firmes',r:'10'}},
    {n:'Dominadas supinas',s:3,r:'8',kg:1,desc:120,casa:{n:'Remo invertido con agarre supino',r:'8–10'}},
    {n:'Face pull o aperturas con banda',s:3,r:'15',desc:60,casa:{n:'Y-T-W boca abajo en el suelo',r:'10'}}]},

  {id:'plio-inf-a',b:'plio',t:'Pierna · potencia',min:15,foco:'Va antes de Torso A',ej:[
    {n:'Salto al cajón',s:4,r:'4',nota:'Aterriza suave, baja andando',desc:90,casa:{n:'Sentadilla con salto',r:'5'}},
    {n:'Salto horizontal',s:3,r:'4',nota:'Clava la caída',desc:90},
    {n:'Salto lateral de patinador',s:3,r:'5',lado:1,desc:60}]},
  {id:'plio-inf-b',b:'plio',t:'Pierna · suave',min:15,foco:'Va antes de Torso B',ej:[
    {n:'Saltos pogo',s:3,r:'15',nota:'Tobillo rígido, rebote rápido',desc:60},
    {n:'Saltos laterales',s:3,r:'5',lado:1,desc:60}]},
  {id:'plio-sup-a',b:'plio',t:'Tren superior · empuje',min:15,foco:'Va antes de Pierna A',ej:[
    {n:'Pase de pecho con balón medicinal',s:4,r:'5',nota:'Lo más rápido que puedas',desc:60,casa:{n:'Flexión explosiva con manos en alto',r:'5'}},
    {n:'Flexiones pliométricas',s:4,r:'5',nota:'Las manos se despegan',desc:90},
    {n:'Balón medicinal al suelo',s:3,r:'6',nota:'Con todo el cuerpo',desc:60,casa:{n:'Sprawl explosivo',r:'5'}}]},
  {id:'plio-sup-b',b:'plio',t:'Tren superior · rotación',min:15,foco:'Va antes de Pierna B',ej:[
    {n:'Lanzamiento rotacional a la pared',s:3,r:'5',lado:1,nota:'Gira desde la cadera',desc:60,casa:{n:'Entrada de derribo explosiva',r:'5',lado:1}},
    {n:'Flexiones con palmada',s:3,r:'5',desc:90},
    {n:'Balón por encima de la cabeza',s:3,r:'6',desc:60,casa:{n:'Salto vertical con brazos',r:'5'}}]},

  {id:'zona2',b:'cardio',t:'Zona 2',min:45,foco:'Base de gas para recuperar entre rondas',timer:[2700,0,1],ej:[
    {n:'Ritmo al que puedes hablar',s:1,r:'30–45 min',nota:'Bici, elíptica, remo o andar en cuesta',casa:{n:'Correr suave o andar en cuesta',r:'30–45 min'}}]},
  {id:'intervalos',b:'cardio',t:'Intervalos corriendo',min:45,foco:'Techo de gas. Una vez por semana',timer:[240,180,5,300,300],ej:[
    {n:'Calentar trotando',s:1,r:'5 min'},
    {n:'4 min fuerte + 3 min suave',ron:1,s:5,r:'5 rondas',nota:'Que la última salga igual que la primera'},
    {n:'Vuelta a la calma',s:1,r:'5 min',nota:'Trote muy suave o andando'}]},
  {id:'airbike',b:'cardio',t:'Airbike 10/50',min:15,foco:'Explosividad y recuperar rápido',timer:[10,50,10,300,0],ej:[
    {n:'Calentar suave',s:1,r:'5 min'},
    {n:'10 s a tope + 50 s suave',ron:1,s:10,r:'10 rondas',nota:'Airbike. Sal explosivo y sigue pedaleando en los 50 s',casa:{n:'10 s de sprawls a tope + 50 s andando',r:'10 rondas'}}]},

  {id:'movi-antes',b:'movi',t:'Antes del tatami',min:8,foco:'Calienta sin estirar en frío',ejemplo:1,ej:[
    {n:'Gato-vaca',s:1,r:'10'},
    {n:'Cambios de 90/90',s:2,r:'6',lado:1,nota:'Sin manos si puedes'},
    {n:'Sentadilla cosaca',s:2,r:'6',lado:1},
    {n:'Giros torácicos a cuatro patas',s:2,r:'6',lado:1},
    {n:'Puente de hombros',s:2,r:'6',nota:'Alterna el hombro como en una upa'}]},
  {id:'movi-cadera',b:'movi',t:'Cadera y guardia',min:15,foco:'Rodillas al pecho y triángulos sin sufrir',ejemplo:1,ej:[
    {n:'90/90 inclinado hacia delante',s:2,seg:40,lado:1},
    {n:'Rana',s:2,seg:60,nota:'Rodillas abiertas, balancéate suave. Visto desde arriba'},
    {n:'Paloma',s:2,seg:40,lado:1,nota:'Sin dolor en la rodilla'},
    {n:'Sentadilla profunda',s:2,seg:45,nota:'Empuja las rodillas con los codos'}]},
  {id:'movi-flex',b:'movi',t:'Flexibilidad de noche',min:15,foco:'Para bajar pulsaciones y soltar piernas',ejemplo:1,ej:[
    {n:'Isquios tumbado con cinturón',s:2,seg:45,lado:1,nota:'Usa el cinturón de BJJ'},
    {n:'Flexor de cadera en la pared',s:2,seg:45,lado:1},
    {n:'Mariposa',s:2,seg:60},
    {n:'Torsión tumbado',s:1,seg:45,lado:1,nota:'Hombros pegados al suelo. Visto desde arriba'}]},
  {id:'movi-hombro',b:'movi',t:'Hombros y espalda',min:10,foco:'Después de pelear agarres',ejemplo:1,ej:[
    {n:'Dorsal colgado o en un marco',s:2,seg:30,lado:1},
    {n:'Pecho en el marco de la puerta',s:2,seg:40,lado:1},
    {n:'Enhebrar la aguja',s:2,seg:30,lado:1},
    {n:'Muñecas en el suelo',s:2,seg:30,nota:'Dedos hacia ti, poco peso'}]}
];
// Imagen de cada ejercicio (img/ej/): con * es un dibujo propio (.svg); sin *, dos fotos de dominio público (free-exercise-db): -1 inicio y -2 final
var IMG={"Sentadilla trasera": "sentadilla", "Sentadilla búlgara con mochila": "bulgara", "Peso muerto rumano": "rumano", "Peso muerto a una pierna con mochila": "una-pierna", "Sentadilla búlgara": "bulgara", "Zancada atrás": "zancada", "Plancha Copenhague": "copenhague*", "Plancha Copenhague en una silla firme": "copenhague*", "Paseo del granjero": "granjero", "Paseo con garrafas de agua": "granjero", "Press banca": "banca", "Flexiones con pausa abajo": "flexiones", "Dominadas": "dominadas", "Remo invertido bajo una mesa firme": "remo-invertido", "Press landmine a una mano": "landmine*", "Flexiones en V (pike)": "pike*", "Remo con barra": "remo-barra", "Remo con mochila cargada": "remo-mancuernas", "Colgarse de la barra": "colgarse", "Retorcer una toalla fuerte": "toalla*", "Peso muerto con barra hexagonal": "hexagonal", "Sentadilla frontal o goblet": "frontal", "Sentadilla goblet con mochila": "goblet", "Hip thrust": "hip-thrust", "Hip thrust a una pierna": "puente-una", "Peso muerto a una pierna": "una-pierna", "Curl femoral deslizando los talones": "talones", "Empuje de trineo": "trineo", "Marcha del oso": "oso*", "Pallof press": "pallof", "Plancha tocando hombros": "plancha-hombros*", "Press militar": "militar", "Remo con apoyo en el pecho": "remo-pecho", "Fondos": "fondos", "Fondos entre dos sillas firmes": "fondos", "Dominadas supinas": "supinas", "Remo invertido con agarre supino": "remo-invertido", "Face pull o aperturas con banda": "face-pull", "Y-T-W boca abajo en el suelo": "ytw*", "Salto al cajón": "cajon", "Sentadilla con salto": "sent-salto", "Salto horizontal": "salto-horizontal", "Salto lateral de patinador": "patinador", "Saltos pogo": "pogo*", "Saltos laterales": "salto-lateral", "Pase de pecho con balón medicinal": "pase-pecho", "Flexión explosiva con manos en alto": "flexion-alta", "Flexiones pliométricas": "flexion-plio", "Balón medicinal al suelo": "balon-suelo", "Sprawl explosivo": "sprawl*", "Lanzamiento rotacional a la pared": "rotacional*", "Entrada de derribo explosiva": "derribo*", "Flexiones con palmada": "flexion-plio", "Balón por encima de la cabeza": "balon-cabeza", "Salto vertical con brazos": "salto-vertical", "Ritmo al que puedes hablar": "bici", "Correr suave o andar en cuesta": "correr", "Calentar trotando": "correr", "4 min fuerte + 3 min suave": "correr", "Vuelta a la calma": "correr", "Calentar suave": "airbike*", "10 s a tope + 50 s suave": "airbike*", "10 s de sprawls a tope + 50 s andando": "sprawl*", "Gato-vaca": "gato", "Cambios de 90/90": "90-90*", "Sentadilla cosaca": "cosaca*", "Giros torácicos a cuatro patas": "giros*", "Puente de hombros": "puente", "90/90 inclinado hacia delante": "90-90-inclinado*", "Rana": "rana*", "Paloma": "paloma*", "Sentadilla profunda": "sent-profunda*", "Isquios tumbado con cinturón": "isquios", "Flexor de cadera en la pared": "flexor-pared*", "Mariposa": "mariposa*", "Torsión tumbado": "torsion*", "Dorsal colgado o en un marco": "colgarse", "Pecho en el marco de la puerta": "pecho-marco*", "Enhebrar la aguja": "aguja*", "Muñecas en el suelo": "munecas"};
function fotos(n){ var k=IMG[n]; if(!k) return []; return k.slice(-1)==='*'?['img/ej/'+k.slice(0,-1)+'.svg']:['img/ej/'+k+'-1.jpg','img/ej/'+k+'-2.jpg']; }
var POR={}; ENTRENOS.forEach(function(e){ POR[e.id]=e; });

/* ---------- estado (en este dispositivo; en el artifact, además en tu espacio privado) ---------- */
var KEY='firstsip_fisico', st=load();
function load(){ var s={}; try{ s=JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){}
  s.log=Array.isArray(s.log)?s.log:[]; s.hoy=s.hoy||{}; s.sel=s.sel||{}; s.b=BLOQUES[s.b]?s.b:'pesas'; return s; }
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(st)); }catch(e){} }
var nube=null;
(async function(){ try{ var c=window.claude; if(!c||!c.use) return; var r=await Promise.all([c.use('db'),c.use('user')]); if(!r[0]||!r[1]) return;
  var id=await r[1].id(); if(!id) return; nube=r[0].collection('data/users/'+id);
  nube.onSnapshot(function(q){ var idsN={}; q.docs.forEach(function(d){ if(d.id.indexOf('fis-')===0) idsN[d.id.slice(4)]=d.data(); });
    var loc={}; st.log.forEach(function(l){ loc[l.k]=l; });
    st.log.forEach(function(l){ if(!idsN[l.k]&&!l.sub) subir(l); });
    var out=st.log.filter(function(l){ return idsN[l.k]||!l.sub; }); Object.keys(idsN).forEach(function(k){ if(!loc[k]) out.push(Object.assign({},idsN[k],{k:k,sub:1})); });
    out.sort(function(a,b){ return a.at-b.at; }); st.log=out; save(); pinta(); },function(){ nube=null; });
}catch(e){ nube=null; } })();
function subir(l){ if(!nube) return; nube.doc('fis-'+l.k).set({id:l.id,at:l.at,casa:!!l.casa,kg:l.kg||{},ron:+l.ron||0}).then(function(){ l.sub=1; save(); }).catch(function(){}); }

function lunes(){ var d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()-(d.getDay()+6)%7); return d.getTime(); }
function semana(b){ var l=lunes(); return st.log.filter(function(x){ return x.at>=l&&POR[x.id]&&POR[x.id].b===b; }).length; }
function ultimo(id){ for(var i=st.log.length-1;i>=0;i--) if(st.log[i].id===id) return st.log[i]; return null; }
function ultKg(id,n){ for(var i=st.log.length-1;i>=0;i--){ var l=st.log[i]; if(l.id===id&&l.kg&&l.kg[n]!=null&&l.kg[n]!=='') return {kg:l.kg[n],at:l.at}; } return null; }
function hace(at){ var a=new Date(at),b=new Date(); a.setHours(0,0,0,0); b.setHours(0,0,0,0); var d=Math.round((b-a)/864e5); return d<=0?'hoy':d===1?'ayer':d<14?'hace '+d+' días':'hace '+Math.round(d/7)+' semanas'; }
// intervalos
function filaRon(E){ for(var i=0;i<E.ej.length;i++) if(E.ej[i].ron) return i; return -1; }
function marcados(E){ var i=filaRon(E), h=curso(E.id), a=[]; if(i<0) return a; Object.keys(h.ok).forEach(function(k){ var p=k.split('.'); if(p[0]===String(i)) a.push(+p[1]+1); }); return a; }
function sumaRon(id,desde){ return st.log.reduce(function(t,l){ return t+((!id||l.id===id)&&l.at>=(desde||0)?(+l.ron||0):0); },0); }
function curso(id){ var h=st.hoy[id]; if(!h||Date.now()-h.at>18*36e5) h=st.hoy[id]={at:Date.now(),ok:{},kg:{}}; return h; }

/* ---------- pintar ---------- */
function el(t,c,x){ var n=document.createElement(t); if(c) n.className=c; if(x!=null) n.textContent=x; return n; }
function svg(p){ return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }
root.innerHTML='<div class="wrap"><div class="sechead"><h2>Mi <span class="gold">físico</span></h2><p>Entrenos fijos para llegar al tatami con más fuerza y más gas.</p></div>'+
  '<div class="fbs" id="fbs" role="group" aria-label="Bloques"></div><div class="fcuerpo"><div class="fses" id="fses" role="group" aria-label="Entrenos"></div><div class="fdet" id="fdet"></div></div></div>';
var bs=root.querySelector('#fbs'), ses=root.querySelector('#fses'), det=root.querySelector('#fdet');
var barra=el('div','fcta'); barra.hidden=true; barra.innerHTML='<div class="fctab"><i></i></div><b></b><span></span><button type="button" class="btn ghost">Saltar</button>'; document.body.appendChild(barra);

function pinta(){
  // no repintar mientras escribe un peso
  var f=document.activeElement; if(f&&f.classList&&f.classList.contains('fkg')){ pendiente=true; pintaBloques(); return; }
  pendiente=false; pintaBloques();
  var b=st.b, lista=ENTRENOS.filter(function(e){ return e.b===b; }), sel=POR[st.sel[b]]&&POR[st.sel[b]].b===b?st.sel[b]:lista[0].id;
  ses.textContent='';
  lista.forEach(function(e){ var x=el('button','fsb'); x.type='button'; x.setAttribute('aria-pressed',String(e.id===sel)); x.appendChild(el('b','',e.t)); var u=ultimo(e.id);
    x.appendChild(el('span','',e.min+' min · '+(u?hace(u.at):'sin hacer'))); x.onclick=function(){ st.sel[b]=e.id; save(); pinta(); }; ses.appendChild(x); });
  detalle(POR[sel]);
}
var pendiente=false;
function pintaBloques(){ bs.textContent='';
  Object.keys(BLOQUES).forEach(function(k){ var B=BLOQUES[k], n=semana(k), x=el('button','fb'); x.type='button'; x.setAttribute('aria-pressed',String(k===st.b)); x.innerHTML=svg(B.ico);
    x.appendChild(el('b','',B.t)); x.appendChild(el('span','',n+' de '+B.meta+' esta semana'));
    var c=el('i','fbelt'); c.setAttribute('aria-hidden','true'); var p=el('i','fpunta'); for(var i=0;i<B.meta;i++) p.appendChild(el('i',i<n?'on':'')); c.appendChild(p); x.appendChild(c);
    x.onclick=function(){ st.b=k; save(); pinta(); }; bs.appendChild(x); }); }
function txt(e){ return (e.seg?e.seg+' s':e.r)+(e.lado?' por lado':''); }
function detalle(E){
  det.textContent=''; var h=curso(E.id), casa=!!st.casa, conCasa=E.ej.some(function(e){ return e.casa; });
  var top=el('div','fdt'), a=el('div'); a.appendChild(el('h3','',E.t)); a.appendChild(el('p','',E.foco+' · '+E.min+' min')); top.appendChild(a);
  if(conCasa){ var sg=el('div','seg fseg'); sg.setAttribute('role','group'); sg.setAttribute('aria-label','Dónde entrenas'); [['Gimnasio',false],['En casa',true]].forEach(function(o){ var z=el('button','segb',o[0]); z.type='button'; z.setAttribute('aria-pressed',String(casa===o[1])); z.onclick=function(){ st.casa=o[1]; save(); pinta(); }; sg.appendChild(z); }); top.appendChild(sg); }
  det.appendChild(top);
  if(E.antes){ var P=POR[E.antes], q=el('button','fantes'); q.type='button'; q.innerHTML=svg(BLOQUES.plio.ico); q.appendChild(el('span','','Antes: pliometría, '+P.t.toLowerCase()+' ('+P.min+' min)')); q.appendChild(el('b','','Abrir')); q.onclick=function(){ st.b='plio'; st.sel.plio=P.id; save(); pinta(); root.scrollIntoView(); }; det.appendChild(q); }
  if(E.timer){ var t=el('button','btn ftimer'); t.type='button'; t.textContent='Abrir en el timer'; t.onclick=function(){ alTimer(E); }; det.appendChild(t); }
  if(filaRon(E)>=0){ var m=marcados(E).length, N=E.ej[filaRon(E)].s, c=el('div','fcont'), c1=el('div','fhoy'); c1.appendChild(el('b','',String(m))); c1.appendChild(el('span','','de '+N+' intervalos')); c.appendChild(c1);
    [[sumaRon(E.id,lunes()),'esta semana'],[sumaRon(E.id),'en total']].forEach(function(x){ var q=el('div'); q.appendChild(el('b','',String(x[0]))); q.appendChild(el('span','',x[1])); c.appendChild(q); }); det.appendChild(c); }
  var ol=el('ol','fej'), total=0, hechas=0;
  E.ej.forEach(function(e0,i){
    var alt=casa&&e0.casa, e=alt?Object.assign({s:e0.s,desc:e0.desc,ron:e0.ron},e0.casa):e0, k=i+(alt&&!e0.ron?'c':''), li=el('li',e.ron?'ron':e.s>1||(e.kg&&!alt)?'k':''); if(e.ron) e=Object.assign({},e,{s:Math.max.apply(null,[e.s].concat(marcados(E)))}); total+=e.s;
    var inf=el('div','fin'); inf.appendChild(el('b','',e.n)); var l2=el('span','fpr'); l2.appendChild(el('strong','',(e.s>1&&!e.ron?e.s+' × ':'')+txt(e))); if(e.nota) l2.appendChild(document.createTextNode(' · '+e.nota)); inf.appendChild(l2); var fo=fotos(e.n); if(fo.length){ var th=el('button','fth'), im=el('img'); th.type='button'; th.setAttribute('aria-label','Ver cómo se hace: '+e.n); im.alt=''; im.loading='lazy'; im.width=84; im.height=60; im.src=fo[fo.length-1]; th.appendChild(im); th.onclick=function(){ ver(e,fo,th); }; li.appendChild(th); }
    li.appendChild(inf);
    var act=el('div','fac');
    if(e.kg&&!alt){ var u=ultKg(E.id,e0.n), lb=el('label','fpeso'), inp=el('input','fkg'); inp.type='text'; inp.inputMode='decimal'; inp.id='kg-'+E.id+'-'+i; inp.maxLength=6; inp.placeholder=u?String(u.kg).replace('.',','):'–'; inp.value=String(h.kg[e0.n]||'').replace('.',','); inp.setAttribute('aria-label','Peso en kilos de '+e0.n);
      inp.oninput=function(){ h.kg[e0.n]=inp.value.replace(/[^0-9.,]/g,'').replace(',','.'); h.at=Date.now(); save(); }; inp.onblur=function(){ if(pendiente) setTimeout(pinta,0); };
      lb.appendChild(inp); lb.appendChild(el('span','','kg')); act.appendChild(lb); if(u) act.appendChild(el('small','fult','Última: '+String(u.kg).replace('.',',')+' kg, '+hace(u.at))); }
    var ss=el('div','fss');
    for(var j=0;j<e.s;j++) (function(j){ var id=k+'.'+j, on=!!h.ok[id]; if(on) hechas++; var s=el('button','fs',on?'✓':(e.s>1?String(j+1):'')); s.type='button'; s.setAttribute('aria-pressed',String(on)); s.setAttribute('aria-label',e.n+', '+(e.ron?'intervalo '+(j+1):e.s>1?'serie '+(j+1):'hecho'));
      s.onclick=function(){ var v=!h.ok[id]; if(v) h.ok[id]=1; else delete h.ok[id]; h.at=Date.now(); save(); if(v){ if(e.seg) aguanta(e); else if(e.desc) cuenta(e.desc,'Descanso'); } pinta(); var y=det.querySelector('[data-s="'+id+'"]'); if(y) y.focus({preventScroll:true}); }; s.dataset.s=id; ss.appendChild(s); })(j);
    act.appendChild(ss); li.appendChild(act); ol.appendChild(li); });
  det.appendChild(ol);
  if(E.b==='pesas') det.appendChild(el('p','fnota','RPE 7 es dejarte unas 3 repeticiones; RPE 8, unas 2. Marca cada serie y empieza el descanso solo.'));
  else if(E.ej.some(function(e){ return e.seg; })) det.appendChild(el('p','fnota','Toca una serie para empezar la cuenta atrás. Tiene que tirar, no doler.'));
  var pie=el('div','fpie'), fin=el('button','btn fbig',hechas===0?'Marcar como hecho':hechas>=total?'Terminar entreno':'Terminar ('+hechas+' de '+total+')'); fin.type='button'; fin.onclick=function(){ termina(E,casa&&conCasa); }; pie.appendChild(fin);
  if(hechas){ var rs=el('button','btn ghost','Vaciar'); rs.type='button'; rs.onclick=function(){ delete st.hoy[E.id]; save(); para(); pinta(); }; pie.appendChild(rs); }
  var u2=ultimo(E.id); if(u2&&Date.now()-u2.at<18*36e5&&!hechas){ var un=el('button','btn ghost','Deshacer el último'); un.type='button'; un.onclick=function(){ borra(u2); }; pie.appendChild(un); }
  det.appendChild(pie);
}
/* ---------- ver el ejercicio en grande ---------- */
var dlg=el('dialog','fver'); document.body.appendChild(dlg);
function ver(e,fo,desde){ dlg.textContent=''; var h=el('div','fvh'); h.appendChild(el('h3','',e.n)); var x=el('button','icon plx','✕'); x.type='button'; x.setAttribute('aria-label','Cerrar'); x.onclick=function(){ dlg.close(); }; h.appendChild(x); dlg.appendChild(h);
  var g=el('div','fvi'+(fo.length>1?' dos':'')); fo.forEach(function(s,i){ var f=el('figure'), m=el('img'); m.src=s; m.alt=e.n+(fo.length>1?(i?', posición final':', posición inicial'):''); f.appendChild(m); if(fo.length>1) f.appendChild(el('figcaption','',i?'2. Final':'1. Inicio')); g.appendChild(f); }); dlg.appendChild(g);
  var p=el('p'); p.appendChild(el('strong','',(e.s>1&&!e.ron?e.s+' × ':'')+txt(e))); if(e.nota) p.appendChild(document.createTextNode(' · '+e.nota)); dlg.appendChild(p); dlg.onclick=function(q){ if(q.target===dlg) dlg.close(); }; dlg.onclose=function(){ if(desde.isConnected) desde.focus({preventScroll:true}); }; dlg.showModal(); }
function termina(E,casa){ var h=curso(E.id), kg={}; if(!casa) for(var n in h.kg) if(h.kg[n]) kg[n]=h.kg[n]; var at=Date.now(), l={k:at.toString(36)+Math.random().toString(36).slice(2,6),id:E.id,at:at,casa:!!casa,kg:kg}, fr=filaRon(E), tocado=Object.keys(h.ok).length; if(fr>=0) l.ron=tocado?marcados(E).length:E.ej[fr].s;
  st.log.push(l); if(st.log.length>600) st.log=st.log.slice(-600); delete st.hoy[E.id]; save(); subir(l); para(); pinta(); var B=BLOQUES[E.b]; toast(E.t+' hecho'+(l.ron?': '+l.ron+' intervalos':'')+'. '+B.t+': '+semana(E.b)+' de '+B.meta+' esta semana'); }
function borra(l){ st.log=st.log.filter(function(x){ return x!==l&&x.k!==l.k; }); save(); if(nube) nube.doc('fis-'+l.k).delete().catch(function(){}); pinta(); toast('Entreno quitado'); }

/* ---------- cuenta atrás de descansos y estiramientos ---------- */
var cd=null, iv=null;
function cuenta(s,t,sig){ clearInterval(iv); cd={fin:Date.now()+s*1000,s:s,t:t,sig:sig,ult:9}; barra.hidden=false; iv=setInterval(tic,200); try{ beep(1,.01); }catch(e){} tic(); }
function aguanta(e){ var otro=e.lado?function(){ cuenta(5,'Cambia de lado',function(){ cuenta(e.seg,'Segundo lado'); }); }:null; cuenta(5,'Colócate',function(){ cuenta(e.seg,e.lado?'Primer lado':'Aguanta',otro); }); }
function tic(){ if(!cd) return; var q=(cd.fin-Date.now())/1000, c=Math.ceil(q); barra.children[0].firstChild.style.width=Math.max(0,Math.min(100,(1-q/cd.s)*100))+'%'; barra.children[1].textContent=fmt(q); barra.children[2].textContent=cd.t;
  if(c<=3&&c>0&&c!==cd.ult){ cd.ult=c; beep(520,.08); } if(q<=0) sigue(); }
function sigue(){ var s=cd&&cd.sig; beep(880,.35); if(s) s(); else para(); }
function para(){ clearInterval(iv); cd=null; barra.hidden=true; }
barra.querySelector('button').onclick=function(){ if(!cd) return; var s=cd.sig; if(s) s(); else para(); };

/* ---------- pasar un cardio al timer de rounds ---------- */
function alTimer(E){ if(T.run){ toast('El timer ya está en marcha'); location.hash='timer'; return; }
  T.work=E.timer[0]; T.rest=E.timer[1]; T.rounds=E.timer[2]; T.warm=E.timer[3]||0; T.cool=E.timer[4]||0; T.src=E.id; T.done=[]; T.phase='idle'; T.round=1; tSeg('tsWork',WORKS,'work'); tSeg('tsRest',RESTS,'rest'); tPaint(); location.hash='timer'; toast(E.t+' listo: dale a Empezar'); }

// el timer avisa de cada tramo completado (no de los saltados) y aquí se marca solo
window.fisicoTimer=function(fase,ronda){ var E=POR[T.src]; if(!E) return; var h=curso(E.id), i=filaRon(E); h.at=Date.now();
  if(fase==='start') h.ok={};
  else if(fase==='prep'&&T.warm) h.ok['0.0']=1;
  else if(fase==='work') h.ok[(i<0?0:i)+'.'+(i<0?0:ronda-1)]=1;
  else if(fase==='cool') h.ok[(E.ej.length-1)+'.0']=1;
  save();
  var acaba=fase==='done'||fase==='cool'||(fase==='work'&&ronda>=T.rounds&&!T.cool);
  if(acaba){ if(i<0?h.ok['0.0']:marcados(E).length) termina(E,!!st.casa&&E.ej.some(function(e){ return e.casa; })); else { delete st.hoy[E.id]; save(); } } };

addEventListener('hashchange',function(){ if(location.hash==='#fisico') pinta(); });
pinta();
})();
