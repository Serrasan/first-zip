/* First Sip · Hevy: equivalencias de ejercicios, lectura de entrenos y rutinas, y archivo para volver a Hevy.
   Aquí no hay datos personales: los entrenos se guardan en el dispositivo o en el espacio privado de cada uno.
   Una serie es {k: kilos, r: repeticiones, s: segundos, m: metros, w: 1 si es de calentamiento} */
(function(){
'use strict';
// Ejercicio de First Sip → ejercicio de Hevy. tl/hl: versión con lastre. u: qué se apunta si no son repeticiones
var MAPA={
  'Prensa':{t:'C7973E0E',h:'Leg Press (Machine)'},
  'Hip thrust en máquina':{t:'68CE0B9B',h:'Hip Thrust (Machine)'},
  'Extensión de pierna':{t:'75A4F6C4',h:'Leg Extension (Machine)'},
  'Gemelo en máquina':{t:'E05C2C38',h:'Standing Calf Raise (Machine)'},
  'Contractora con antebrazos':{t:'9DCE2D64',h:'Butterfly (Pec Deck)'},
  'Elevación lateral en máquina':{t:'D5D0354D',h:'Lateral Raise (Machine)'},
  'Plancha de antebrazos':{t:'C6C9B8A0',h:'Plank'},
  'Plancha lateral':{t:'E3EDA509',h:'Side Plank'},
  'Bicho muerto':{t:'D8911FC4',h:'Dead Bug'},
  'Rodillas al pecho en paralelas':{t:'98237BA2',h:'Knee Raise Parallel Bars'},
  'Extensión de espalda sin peso':{t:'4F5866F8',h:'Back Extension (Hyperextension)'},
  'Curl femoral tumbado':{t:'B8127AD1',h:'Lying Leg Curl (Machine)'},
  'Sentadilla trasera':{t:'D04AC939',h:'Squat (Barbell)'},
  'Peso muerto rumano':{t:'2B4B7310',h:'Romanian Deadlift (Barbell)'},
  'Sentadilla búlgara':{t:'B5D3A742',h:'Bulgarian Split Squat (Dumbbell)'},
  'Paseo del granjero':{t:'50C613D0',h:'Farmers Walk'},
  'Press banca':{t:'79D0BB3A',h:'Bench Press (Barbell)'},
  'Dominadas':{t:'1B2B1E7C',h:'Pull Up',tl:'729237D1',hl:'Pull Up (Weighted)'},
  'Press landmine a una mano':{t:'1837BA23',h:'Single Arm Landmine Press (Barbell)'},
  'Remo con barra':{t:'55E6546F',h:'Bent Over Row (Barbell)'},
  'Colgarse de la barra':{t:'B9380898',h:'Dead Hang'},
  'Peso muerto con barra hexagonal':{t:'B923B230',h:'Deadlift (Trap bar)'},
  'Sentadilla frontal o goblet':{t:'5046D0A9',h:'Front Squat'},
  'Hip thrust':{t:'D57C2EC7',h:'Hip Thrust (Barbell)'},
  'Peso muerto a una pierna':{t:'937292AB',h:'Single Leg Romanian Deadlift (Dumbbell)'},
  'Empuje de trineo':{t:'AC0A1BF3',h:'Sled Push'},
  'Pallof press':{t:'CC55119B',h:'Cable Core Pallof Press'},
  'Press militar':{t:'7B8D84E8',h:'Overhead Press (Barbell)'},
  'Remo con apoyo en el pecho':{t:'6A8D3193',h:'Chest Supported T Bar Row'},
  'Fondos':{t:'6FCD7755',h:'Chest Dip',tl:'29472BE1',hl:'Chest Dip (Weighted)'},
  'Dominadas supinas':{t:'29083183',h:'Chin Up',tl:'023943F1',hl:'Chin Up (Weighted)'},
  'Face pull o aperturas con banda':{t:'BE640BA0',h:'Face Pull'},
  'Flexiones con pausa abajo':{t:'392887AA',h:'Push Up'},
  'Flexiones en V (pike)':{t:'0EFE8162',h:'Pike Pushup'},
  'Remo invertido bajo una mesa firme':{t:'425805F4',h:'Inverted Row'},
  'Remo invertido con agarre supino':{t:'425805F4',h:'Inverted Row'}
};
// Entrenos que en Hevy son un solo ejercicio por tiempo
var TIEMPO={plio:{t:'ee9f4973-fcef-473b-b220-1e9ef78177c1',h:'Pliometria'},movi:{t:'527DA061',h:'Stretching'},zona2:{t:'D8F7F851',h:'Cycling'},intervalos:{t:'AC1BB830',h:'Running'},airbike:{t:'43573BB8',h:'Air Bike'},cardio:{t:'D8F7F851',h:'Cycling'},'sg-cuestas':{t:'AC1BB830',h:'Running'}};
// La versión con lastre cuenta como el mismo ejercicio en el progreso
var ALIAS={'023943F1':'29083183','729237D1':'1B2B1E7C','29472BE1':'6FCD7755'}, LASTRE={'29083183':1,'1B2B1E7C':1,'6FCD7755':1};
// id de Hevy: [nombre en español, nombre en inglés, dibujo]
var CAT={
  'C7973E0E':['Prensa de Piernas (Máquina)','Leg Press (Machine)','prensa'],'68CE0B9B':['Hip Thrust (Máquina)','Hip Thrust (Machine)','hipmaq'],'75A4F6C4':['Extensión de Pierna','Leg Extension (Machine)','extension'],'E05C2C38':['Elevación de Gemelos de Pie (Máquina)','Standing Calf Raise (Machine)','gemelo'],'9DCE2D64':['Contractora de Pecho','Butterfly (Pec Deck)','pecdeck'],'D5D0354D':['Elevaciones Laterales (Máquina)','Lateral Raise (Machine)','latmaq'],'C6C9B8A0':['Plancha','Plank','plancha'],'E3EDA509':['Plancha Lateral','Side Plank','plancha-lat'],'D8911FC4':['Bicho Muerto','Dead Bug','bicho'],'98237BA2':['Elevación de Rodillas en Paralelas','Knee Raise Parallel Bars','paralelas'],'4F5866F8':['Hiperextensión','Back Extension (Hyperextension)','hipercruz'],
  '79D0BB3A':['Press de Banca (Barra)','Bench Press (Barbell)','banca'],'3601968B':['Press de Banca (Mancuerna)','Bench Press (Dumbbell)','banca'],'07B38369':['Press de Banca Inclinado (Mancuerna)','Incline Bench Press (Dumbbell)','banca-inclinada'],
  '55E6546F':['Remo Inclinado (Barra)','Bent Over Row (Barbell)','remo-barra'],'08A2974E':['Remo en T','T Bar Row','remo-barra'],'6A8D3193':['Remo en T con Apoyo de Pecho','Chest Supported T Bar Row','remo-pecho'],'F1E57334':['Remo con Mancuerna','Dumbbell Row','remo-mancuerna'],'F1D60854':['Remo Sentado con Cable','Seated Cable Row - Bar Grip','remo-cable'],
  '1B2B1E7C':['Dominada','Pull Up','dominadas'],'729237D1':['Dominada (Con Peso Añadido)','Pull Up (Weighted)','dominadas'],'29083183':['Dominada Supina','Chin Up','supinas'],'023943F1':['Dominada Supina (Con Peso Añadido)','Chin Up (Weighted)','supinas'],'6A6C31A5':['Jalón al Pecho (Cable)','Lat Pulldown (Cable)','jalon'],'D2387AB1':['Jalón con Brazos Rectos (Cable)','Straight Arm Lat Pulldown (Cable)','jalon'],
  '6FCD7755':['Fondos','Chest Dip','fondos'],'29472BE1':['Fondos (Con Peso Añadido)','Chest Dip (Weighted)','fondos'],'392887AA':['Flexiones','Push Up','flexiones'],'39C99849':['Flexiones Inclinadas','Incline Push Ups','flexion-alta'],'425805F4':['Remo Invertido','Inverted Row','remo-invertido'],
  '89c39258-3704-4f13-87cd-9a4505f698c0':['Press unilateral arrodillado','Press unilateral arrodillado','press-rodilla'],'073032BB':['Press Militar de Pie (Barra)','Standing Military Press (Barbell)','militar'],'7B8D84E8':['Press Militar (Barra)','Overhead Press (Barbell)','militar'],'9237BAD1':['Press de Hombros Sentado (Máquina)','Seated Shoulder Press (Machine)','militar'],
  '123EE239':['Curl Zottman (Mancuerna)','Zottman Curl (Dumbbell)','zottman'],'8BAB2735':['Curl de Bíceps Inclinado (Mancuerna)','Seated Incline Curl (Dumbbell)','curl-inclinado'],'7E3BC8B6':['Curl Martillo (Mancuerna)','Hammer Curl (Dumbbell)','zottman'],
  '68F8A292':['Press Francés (Mancuerna)','Skullcrusher (Dumbbell)','frances'],'8347DFD1':['Extensión de Tríceps de un Brazo (Mancuerna)','Single Arm Tricep Extension (Dumbbell)','triceps-uno'],'3765684D':['Extensión de Tríceps (Mancuerna)','Triceps Extension (Dumbbell)','triceps-uno'],
  '67280085':['Pullover (Mancuerna)','Pullover (Dumbbell)','pullover'],'12017185':['Aperturas (Mancuerna)','Chest Fly (Dumbbell)','aperturas'],'54E60954':['Elevación de disco por encima de la cabeza','Overhead Plate Raise','disco-cabeza'],'DBF9273A':['Elevación Frontal con Disco','Plate Front Raise','disco-cabeza'],
  '9264ADA1':['Vuelos Posteriores a Un Brazo (Cable)','Reverse Fly Single Arm (Cable)','vuelo-cable'],'422B08F1':['Elevaciones Laterales (Mancuerna)','Lateral Raise (Dumbbell)','laterales'],'BE289E45':['Elevaciones Laterales (Cable)','Lateral Raise (Cable)','laterales'],'92D858EA':['Giro con cable (de abajo hacia arriba)','Cable Twist (Down to up)','giro-cable'],
  'B5D3A742':['Sentadilla Búlgara (Mancuerna)','Bulgarian Split Squat (Dumbbell)','bulgara'],'40C6A9FC':['Sentadilla Zercher','Zercher Squat','zercher'],'D04AC939':['Sentadilla (Barra)','Squat (Barbell)','sentadilla'],'5046D0A9':['Sentadilla Frontal','Front Squat','frontal'],
  '4180C405':['Buenos Días (Barra)','Good Morning (Barbell)','buenos-dias'],'D20D7BBE':['Peso Muerto Sumo','Sumo Deadlift','sumo'],'2B4B7310':['Peso Muerto Rumano (Barra)','Romanian Deadlift (Barbell)','rumano'],'72CFFAD5':['Peso Muerto Rumano (Mancuerna)','Romanian Deadlift (Dumbbell)','rumano'],'B923B230':['Peso Muerto (Barra hexagonal)','Deadlift (Trap bar)','hexagonal'],
  '091737FA':['Extensión de Espalda (Hiperextensión con peso)','Back Extension (Weighted Hyperextension)','hiperext'],'f318c9dc-f0d1-48a1-bd31-61d9386227b5':['Flexo-extension columna Zercher','Flexo-extension columna Zercher','zercher-columna'],'B8127AD1':['Curl de Piernas Acostado (Máquina)','Lying Leg Curl (Machine)','curl-femoral'],'D57C2EC7':['Hip Thrust (Barra)','Hip Thrust (Barbell)','hip-thrust'],
  '31B8DA0F':['Flexiones de Cuello Acostado (Con Peso)','Lying Neck Curls (Weighted)','cuello-flex'],'D6A73CF2':['Extensión de Cuello Acostado (Con Peso)','Lying Neck Extension (Weighted)','cuello-ext'],'bf73b84a-511b-4a0f-8111-73bfe7aece83':['Puente de cuello con rotacion','Puente de cuello con rotacion','puente-cuello'],
  'F8356514':['Levantamiento de Piernas en Barra','Hanging Leg Raise','piernas-barra'],'0482DA98':['Elevación de Piernas en Barras Paralelas','Leg Raise Parallel Bars','piernas-barra'],'B94E35E1':['Pies a la Barra','Toes to Bar','piernas-barra'],
  '43573BB8':['Bicicleta de Aire','Air Bike','airbike'],'ee9f4973-fcef-473b-b220-1e9ef78177c1':['Pliometria','Pliometria','cajon'],'527DA061':['Estiramiento','Stretching','isquios'],'9283BABA':['Sprints','Sprints','correr'],'AC1BB830':['Correr','Running','correr'],'D8F7F851':['Ciclismo','Cycling','bici'],'B9380898':['Colgarse de la barra','Dead Hang','colgarse'],
  '50C613D0':['Paseo del granjero','Farmers Walk','granjero'],'1837BA23':['Press landmine a un brazo','Single Arm Landmine Press (Barbell)','landmine'],'937292AB':['Peso Muerto Rumano a una pierna (Mancuerna)','Single Leg Romanian Deadlift (Dumbbell)','una-pierna'],'AC0A1BF3':['Empuje de trineo','Sled Push','trineo'],'CC55119B':['Press Pallof','Cable Core Pallof Press','pallof'],'BE640BA0':['Face Pull','Face Pull','face-pull'],'0EFE8162':['Flexiones Pike','Pike Pushup','pike']
};
function norm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim(); }
var PORT={}; Object.keys(CAT).forEach(function(t){ PORT[norm(CAT[t][0])]=t; PORT[norm(CAT[t][1])]=t; });
[['Buen Día (Barra)','4180C405'],['Remo en Punta','08A2974E'],['Sentadilla Búlgara','B5D3A742'],['Dominadas Chin Up','29083183'],['Dominadas Chin Up (Con Peso)','023943F1'],['Dominadas','1B2B1E7C'],['Pull Over','67280085'],['Elevacion Laterales (Mancuerna)','422B08F1'],['Elevacion Laterales (Cable)','BE289E45']].forEach(function(x){ PORT[norm(x[0])]=x[1]; });
function clave(e){ var t=e.t||(MAPA[e.n]&&MAPA[e.n].t)||PORT[norm(e.n)]; return t?(ALIAS[t]||t):'n:'+norm(e.n); }
function dibujo(t){ return CAT[t]?CAT[t][2]:'mancuerna'; }
// nombre corto: "Press de Banca (Barra)" → "Press de Banca"
function corto(n){ return String(n).replace(/\s*\((Barra|Mancuerna|Cable|Máquina|Con Peso|Con Peso Añadido|Hiperextensión con peso)\)\s*$/,'').trim(); }
function nombre(t,alt){ return CAT[t]?corto(CAT[t][0]):corto(alt||'Ejercicio'); }

function serie(k,r,s,m,w){ var o={}; if(k>0) o.k=Math.round(k*100)/100; if(r>0) o.r=r; if(s>0) o.s=s; if(m>0) o.m=Math.round(m); if(w) o.w=1; return o; }
function llave(ini){ return 'h'+Math.floor(ini/6e4).toString(36); }
/* ---------- desde el conector ---------- */
function desdeApi(w){ var ini=Date.parse(w.start_time), fin=Date.parse(w.end_time); if(!ini) return null; if(!(fin>=ini)) fin=ini;
  return {k:llave(ini),t:String(w.title||'Entreno').slice(0,80),ini:ini,at:fin,rid:w.routine_id||undefined,ej:(w.exercises||[]).map(function(e){ return {n:nombre(e.exercise_template_id,e.title),t:e.exercise_template_id,ss:(e.sets||[]).map(function(x){ return serie(x.weight_kg,x.reps,x.duration_seconds,x.distance_meters,x.type==='warmup'); })}; })}; }
function rutina(r){ return {rid:r.id,t:String(r.title||'Rutina').slice(0,80),ej:(r.exercises||[]).map(function(e){ var ss=(e.sets||[]).filter(function(x){ return x.type!=='warmup'; }), a=ss[0]||{}, o={n:nombre(e.exercise_template_id,e.title),t:e.exercise_template_id,s:Math.max(1,ss.length)};
    var rr=ss.map(function(x){ return x.reps; }).filter(Boolean), ra=a.rep_range&&a.rep_range.start?a.rep_range.start+'–'+a.rep_range.end:null;
    if(ra) o.r=ra; else if(rr.length) o.r=String(Math.min.apply(null,rr))+(Math.max.apply(null,rr)>Math.min.apply(null,rr)?'–'+Math.max.apply(null,rr):''); else if(a.duration_seconds) o.seg=a.duration_seconds; else if(a.distance_meters) o.r=a.distance_meters+' m'; else o.r='8';
    if(ss.some(function(x){ return x.weight_kg>0; })||LASTRE[ALIAS[o.t]||o.t]) o.kg=1;
    o.pl=ss.map(function(x){ return serie(x.weight_kg,x.reps,x.duration_seconds,x.distance_meters); });
    if(e.rest_seconds) o.desc=e.rest_seconds; var no=String(e.notes||'').replace(/\s+/g,' ').trim(); if(no) o.nota=no.slice(0,140); return o; })}; }
/* ---------- desde el CSV de Hevy ---------- */
function filas(tx){ tx=tx.replace(/^\ufeff/,''); var cab=tx.split(/\r?\n/)[0], c=cab.split(';').length>cab.split(',').length?';':',', R=[],f=[],x='',q=false;
  for(var i=0;i<tx.length;i++){ var h=tx[i]; if(q){ if(h==='"'){ if(tx[i+1]==='"'){ x+='"'; i++; } else q=false; } else x+=h; } else if(h==='"') q=true; else if(h===c){ f.push(x); x=''; } else if(h==='\n'||h==='\r'){ if(h==='\r'&&tx[i+1]==='\n') i++; f.push(x); x=''; if(f.length>1) R.push(f); f=[]; } else x+=h; }
  f.push(x); if(f.length>1) R.push(f); return R; }
var MES={ene:0,jan:0,feb:1,mar:2,abr:3,apr:3,may:4,jun:5,jul:6,ago:7,aug:7,sep:8,set:8,oct:9,nov:10,dic:11,dec:11};
function fecha(s){ s=String(s||'').trim(); var m=/^(\d{1,2})\s+(?:de\s+)?([a-záéíóú]+)\.?\s+(?:de\s+)?(\d{4}),?\s+(\d{1,2}):(\d{2})/i.exec(s); if(m){ var mm=MES[norm(m[2]).slice(0,3)]; if(mm!=null) return new Date(+m[3],mm,+m[1],+m[4],+m[5]).getTime(); }
  m=/^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)/.exec(s); if(m&&!/Z|[+]\d\d/.test(s.slice(16))) return new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5]).getTime(); return Date.parse(s)||0; }
function leerCSV(tx){ var R=filas(tx), H=(R.shift()||[]).map(function(x){ return x.trim().toLowerCase(); }), i=function(n){ return H.indexOf(n); };
  if(i('exercise_title')<0||i('start_time')<0) throw new Error(i('exercise name')>=0?'Ese archivo es de Strong. Hace falta el que exporta Hevy.':'Ese archivo no es el de entrenos de Hevy.');
  var num=function(f,n){ var j=i(n); return j<0?0:parseFloat(String(f[j]||'').replace(',','.'))||0; }, P={}, L=[];
  R.forEach(function(f){ var ini=fecha(f[i('start_time')]); if(!ini) return; var k=llave(ini), w=P[k]; if(!w){ w=P[k]={k:k,t:String(f[i('title')]||'Entreno').slice(0,80),ini:ini,at:Math.max(ini,fecha(f[i('end_time')])||ini),ej:[]}; L.push(w); }
    var n=String(f[i('exercise_title')]||'').trim(), t=PORT[norm(n)], nn=t?nombre(t):corto(n), u=w.ej[w.ej.length-1], si=num(f,'set_index'); if(!u||u.o!==n||(si===0&&u.ss.length)&&u.ui>=si){ u={n:nn,t:t,o:n,ss:[]}; w.ej.push(u); } u.ui=si;
    u.ss.push(serie(num(f,'weight_kg')||num(f,'weight_lbs')*.45359237,num(f,'reps'),num(f,'duration_seconds'),(num(f,'distance_km')||num(f,'distance_miles')*1.609344)*1000,f[i('set_type')]==='warmup')); });
  L.forEach(function(w){ w.ej.forEach(function(e){ delete e.o; delete e.ui; if(!e.t) delete e.t; }); }); if(!L.length) throw new Error('El archivo no tiene entrenos.'); return L; }
/* ---------- hacia Hevy: archivo con el formato de Strong, el único que Hevy importa ---------- */
function d2(n){ return String(n).padStart(2,'0'); }
function csvStrong(L){ var q=function(x){ x=String(x==null?'':x); return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x; }, out=['Date,Workout Name,Duration,Exercise Name,Set Order,Weight,Reps,Distance,Seconds,Notes,Workout Notes,RPE'], sin=[], n=0;
  L.forEach(function(w){ var d=new Date(w.ini), mi=Math.max(1,Math.round((w.at-w.ini)/6e4)), du=(mi>=60?Math.floor(mi/60)+'h ':'')+(mi%60)+'m', fe=d.getFullYear()+'-'+d2(d.getMonth()+1)+'-'+d2(d.getDate())+' '+d2(d.getHours())+':'+d2(d.getMinutes())+':00', van=[], no=[];
    w.ej.forEach(function(e){ var M=MAPA[e.n], las=M&&M.hl&&e.ss.some(function(x){ return x.k; }), h=M?(las?M.hl:M.h):e.t&&CAT[e.t]?CAT[e.t][1]:e.h; if(h) van.push([h,e.ss]); else { no.push(e.n+' '+e.ss.length+'×'+((e.ss[0]||{}).r||((e.ss[0]||{}).s?e.ss[0].s+' s':''))); if(sin.indexOf(e.n)<0) sin.push(e.n); } });
    if(!van.length) return; n++; van.forEach(function(v){ v[1].forEach(function(s,i){ out.push([fe,w.t,du,v[0],i+1,s.k||0,s.r||0,s.m?s.m/1000:0,s.s||0,'',no.length?'Además: '+no.join('; '):'',''].map(q).join(',')); }); }); });
  return {csv:out.join('\n')+'\n',n:n,sin:sin}; }
/* ---------- conector de claude.ai (solo dentro de Claude) ---------- */
var mcp; async function conecta(){ if(mcp!==undefined) return mcp; try{ mcp=window.claude&&claude.use?await claude.use('mcp'):null; }catch(e){ mcp=null; } return mcp; }
async function llama(tool,input,leer){ var c=await conecta(); if(!c) throw new Error('sin conector');
  for(var v=0;;v++){ try{ var r=await c.callTool('Hevy',tool,input||{}), p=r&&r.payload; if(r&&r.isError) throw new Error('Hevy ha dado un error'); if(p==null){ var b=((r&&r.content)||[]).find(function(x){ return x.type==='text'; }); p=b?b.text:null; }
      if(typeof p==='string'){ try{ p=JSON.parse(p); }catch(e){ if(leer) throw new Error('Respuesta de Hevy que no entiendo'); } } return p; }
    catch(e){ if(!leer||v>1||!(e&&e.retryable)) throw e; await new Promise(function(z){ setTimeout(z,1200*(v+1)); }); } } }
window.HEVY={MAPA:MAPA,TIEMPO:TIEMPO,LASTRE:LASTRE,CAT:CAT,norm:norm,clave:clave,dibujo:dibujo,nombre:nombre,desdeApi:desdeApi,rutina:rutina,leerCSV:leerCSV,csvStrong:csvStrong,conecta:conecta,llama:llama};
})();
