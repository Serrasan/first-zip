/* First Sip · Físico: entrenos fijos en 4 bloques (pesas, pliometría, cardio y movilidad).
   Para cambiar un entreno, edita ENTRENOS. Cada ejercicio:
   n: nombre · s: series · r: repeticiones o distancia · seg: segundos (abre cuenta atrás) · lado: por lado
   kg: se apunta el peso · nota: detalle técnico · casa: alternativa sin gimnasio · desc: descanso en segundos
   t: id de ejercicio de Hevy (rutinas traídas de Hevy; las equivalencias de las fijas están en hevy.js)
   ron: 1 si son intervalos que se cuentan uno a uno (s = cuántos) */
(function(){
'use strict';
var root=document.getElementById('view-fisico'); if(!root) return;

var H=window.HEVY, VISTAS={hoy:'Hoy',entrenos:'Entrenos',progreso:'Progreso',historial:'Historial'};
var BLOQUES={
  pesas:{t:'Pesas',meta:4,ico:'<path d="M3 9v6M6 6.5v11M18 6.5v11M21 9v6M6 12h12"/>'},
  plio:{t:'Pliometría',meta:4,ico:'<path d="M5 20h14M12 16V4M7.5 8.5 12 4l4.5 4.5"/>'},
  cardio:{t:'Cardio',meta:3,ico:'<path d="M3 12h4l2.5-6 4.5 12 2.5-6H21"/>'},
  movi:{t:'Movilidad',meta:4,ico:'<path d="M19 7a8 8 0 1 0 1 7M19.5 3v4.5H15"/>'}
};
var ENTRENOS=[
  // Mis rutinas de Hevy, sin el cardio final. id = 'hv-' + id de la rutina: así enlazan con lo hecho en Hevy
  {id:'hv-074aaed8-ca97-4f63-ac63-62ddc228a7f4',b:'pesas',sgt:1,mano:1,t:'Torso 1',antes:'plio-inf-a',min:45,foco:'Dominada, press a una mano y brazos',hv:1,ej:[
    {n:'Dominada Supina',t:'023943F1',s:3,r:'4–8',nota:'Con lastre. Superserie A1',kg:1,desc:120},
    {n:'Press unilateral arrodillado',t:'89c39258-3704-4f13-87cd-9a4505f698c0',s:3,r:'4–8',lado:1,nota:'Superserie A2',kg:1,desc:120},
    {n:'Curl Zottman',t:'123EE239',s:3,r:'8–12',nota:'Superserie B1',kg:1,desc:90},
    {n:'Press Francés',t:'68F8A292',s:3,r:'8–12',nota:'Superserie B2',kg:1,desc:90},
    {n:'Pullover',t:'67280085',s:2,r:'4–8',nota:'Cada repetición, 3–5 s. Superserie C1',kg:1,desc:60},
    {n:'Aperturas',t:'12017185',s:2,r:'4–8',nota:'Cada repetición, 3–5 s. Superserie C2',kg:1,desc:60}]},
  {id:'hv-4d967360-4f2a-4b66-9b8d-b0891630edf2',b:'pesas',sgt:1,mano:1,t:'Torso 2',antes:'plio-inf-b',min:40,foco:'Banca, remo y brazos',hv:1,ej:[
    {n:'Press de Banca',t:'79D0BB3A',s:3,r:'4–8',nota:'Solo: con topes, y deja 1 o 2 repeticiones',kg:1,desc:120},
    {n:'Remo Inclinado',t:'55E6546F',s:3,r:'4–8',kg:1,desc:120},
    {n:'Curl de Bíceps Inclinado',t:'8BAB2735',s:3,r:'8–12',nota:'Superserie A1',kg:1,desc:60},
    {n:'Extensión de Tríceps',t:'8347DFD1',s:3,r:'8–12',nota:'Con las dos manos. Superserie A2',kg:1,desc:60},
    {n:'Elevación de disco por encima de la cabeza',t:'54E60954',s:4,r:'15–20',nota:'Superserie B1',kg:1,desc:60},
    {n:'Vuelos Posteriores a Un Brazo',t:'9264ADA1',s:3,r:'15–20',lado:1,nota:'Superserie B2',kg:1,desc:60}]},
  {id:'hv-ab6677c9-5879-48d5-9507-ccf0d7e526d7',b:'pesas',t:'Dia 1 Pierna',antes:'plio-sup-a',min:45,foco:'Cadena posterior y cuello',hv:1,ej:[
    {n:'Sentadilla Búlgara',t:'B5D3A742',s:3,r:'4–8',lado:1,kg:1,desc:120},
    {n:'Extensión de Espalda',t:'091737FA',s:2,r:'4–8',nota:'Superserie A1',kg:1,desc:90},
    {n:'Flexo-extensión de columna Zercher',t:'f318c9dc-f0d1-48a1-bd31-61d9386227b5',s:2,r:'4–8',nota:'Superserie A2',kg:1,desc:60},
    {n:'Peso Muerto Sumo',t:'D20D7BBE',s:2,r:'4–8',kg:1,desc:120},
    {n:'Flexiones de Cuello Acostado',t:'31B8DA0F',s:3,r:'20–30',nota:'Superserie B1',kg:1,desc:60},
    {n:'Extensión de Cuello Acostado',t:'D6A73CF2',s:3,r:'15',nota:'Superserie B2',kg:1,desc:60}]},
  {id:'hv-19fc7c0d-3373-4c36-ac2c-2b7a2abd6cf6',b:'pesas',t:'Dia 2 Pierna',antes:'plio-sup-b',min:45,foco:'Zercher, isquios, cuello y abdomen',hv:1,ej:[
    {n:'Sentadilla Zercher',t:'40C6A9FC',s:3,r:'4–8',nota:'Superserie A1. En jaula, con las barras de seguridad puestas',kg:1,desc:120},
    {n:'Buenos Días',t:'4180C405',s:3,r:'4–8',nota:'Superserie A2. En jaula, y nunca al fallo',kg:1,desc:120},
    {n:'Puente de cuello con rotación',t:'bf73b84a-511b-4a0f-8111-73bfe7aece83',s:2,r:'3–6',nota:'Superserie B1',kg:1,desc:60},
    {n:'Curl de Piernas Acostado',t:'B8127AD1',s:2,r:'10–12',nota:'Superserie B2',kg:1,desc:60},
    {n:'Flexiones de Cuello Acostado',t:'31B8DA0F',s:3,r:'20–30',nota:'Flexiones laterales. Superserie C1',kg:1,desc:60},
    {n:'Levantamiento de Piernas en Barra',t:'F8356514',s:3,r:'8–12',nota:'Superserie C2',desc:60}]},
  {id:'pierna-a',b:'pesas',t:'Pierna A',min:60,foco:'Fuerza de base e ingles fuertes',antes:'plio-sup-a',ej:[
    {n:'Sentadilla trasera',s:4,r:'5',nota:'RPE 7–8. Solo: barras de seguridad justo bajo tu punto más bajo',kg:1,desc:150,casa:{n:'Sentadilla búlgara con mochila',r:'8',lado:1}},
    {n:'Peso muerto rumano',s:3,r:'8',nota:'Cadera atrás, espalda recta',kg:1,desc:120,casa:{n:'Peso muerto a una pierna con mochila',r:'10',lado:1}},
    {n:'Sentadilla búlgara',s:3,r:'8',lado:1,kg:1,desc:90,casa:{n:'Zancada atrás',r:'10',lado:1}},
    {n:'Plancha Copenhague',s:3,seg:20,lado:1,desc:60,casa:{n:'Plancha Copenhague en una silla firme',seg:20,lado:1}},
    {n:'Paseo del granjero',s:3,r:'30 m',nota:'Agarre y tronco firmes',kg:1,desc:90,casa:{n:'Paseo con garrafas de agua',r:'30 m'}}]},
  {id:'pierna-b',b:'pesas',t:'Pierna B',min:55,foco:'Cadera potente para derribar y presionar',antes:'plio-sup-b',ej:[
    {n:'Peso muerto con barra hexagonal',s:4,r:'4',nota:'RPE 8',kg:1,desc:180,casa:{n:'Peso muerto a una pierna con mochila',r:'8',lado:1}},
    {n:'Sentadilla frontal o goblet',s:3,r:'6',nota:'Si es frontal, con barras de seguridad',kg:1,desc:120,casa:{n:'Sentadilla goblet con mochila',r:'12'}},
    {n:'Hip thrust',s:3,r:'8',nota:'Pausa arriba',kg:1,desc:90,casa:{n:'Hip thrust a una pierna',r:'10',lado:1}},
    {n:'Peso muerto a una pierna',s:3,r:'8',lado:1,kg:1,desc:90,casa:{n:'Curl femoral deslizando los talones',r:'8'}},
    {n:'Empuje de trineo',s:4,r:'15 m',nota:'Cadera baja, como un derribo',kg:1,desc:90,casa:{n:'Marcha del oso',r:'15 m'}},
    {n:'Pallof press',s:3,r:'10',lado:1,kg:1,desc:60,casa:{n:'Plancha tocando hombros',r:'10',lado:1}}]},

  // Pliometría: 30 s de ejercicio y 30 s de descanso, con 3, 4 y 5 series, de menor a mayor intensidad (int 1 a 3).
  // niv: el mismo hueco en tres niveles, de más fácil a más duro. seq: el timer recorre los ejercicios en orden
  {id:'plio-sup-a',b:'plio',seq:1,sgt:1,mano:1,t:'Plio torso 1',min:15,foco:'Empuje: de activar el hombro a despegar del suelo',timer:[30,30,12,180,0],ej:[
    {n:'Toques de hombro en plancha',s:3,seg:30,desc:30,int:1,niv:[{n:'Toques de hombro en plancha',nota:'20 toques rápidos. Cadera quieta, pies separados'}, {n:'Saltitos de manos en plancha',nota:'15 saltitos. Manos bajas y rápidas, codos casi rectos'}, {n:'Saltitos de manos a los lados',nota:'12 saltos de un palmo, de lado a lado. Tocar y salir'}]},
    {n:'Balón medicinal a la pared desde el pecho',s:4,seg:30,desc:30,int:2,niv:[{n:'Balón medicinal a la pared desde el pecho',nota:'8 lanzamientos, 3–4 kg, a 2 m de la pared. Si no rebota, recógelo y sigue'}, {n:'Balón a la pared de rodillas',nota:'8 lanzamientos, 4 kg, a 1 m. Sale todo de cadera y brazos'}, {n:'Balón a la pared y sprawl',nota:'5 repeticiones. Lanza, deja caer el balón, sprawl y arriba'}]},
    {n:'Flexión explosiva desde el suelo',s:5,seg:30,desc:30,int:3,niv:[{n:'Flexión explosiva desde el suelo',nota:'4 repeticiones, una cada 6 s. Las manos se despegan un palmo'}, {n:'Flexiones pliométricas seguidas',nota:'6 repeticiones. Caes y sales, sin parar abajo'}, {n:'Flexiones con palmada',nota:'5 repeticiones, una cada 5 s. La más intensa de todas'}]}]},
  {id:'plio-sup-b',b:'plio',seq:1,sgt:1,mano:1,t:'Plio torso 2',min:15,foco:'Giro y snap down: de soltar la cadera a estampar el balón',timer:[30,30,12,180,0],ej:[
    {n:'Golpes rectos con giro',s:3,seg:30,desc:30,int:1,niv:[{n:'Golpes rectos con giro',nota:'20 golpes al 70 %. Gira cadera y hombro'}, {n:'Golpes rectos con giro, rápidos',nota:'30 golpes al 80 %'}, {n:'Golpes rectos con giro y cambio de guardia',nota:'A tope. Cambia de guardia cada 4 golpes'}]},
    {n:'Lanzamiento rotacional con rodilla al suelo',s:4,seg:30,desc:30,int:2,niv:[{n:'Lanzamiento rotacional con rodilla al suelo',nota:'6 lanzamientos a la pared, 3–4 kg. Cambia de lado en cada serie'}, {n:'Lanzamiento rotacional de pie',nota:'6 lanzamientos a la pared, 4 kg. Cambia de lado en cada serie. Empieza en la cadera, no en los brazos'}, {n:'Lanzamiento rotacional con paso',nota:'6 lanzamientos a la pared, 4–6 kg. Cambia de lado en cada serie. Paso y suelta, como un derribo'}]},
    {n:'Balón medicinal al suelo',s:5,seg:30,desc:30,int:3,niv:[{n:'Balón medicinal al suelo',nota:'6 repeticiones. Estírate del todo y estámpalo. Usa un balón que no bote'}, {n:'Balón al suelo cruzado',nota:'6 repeticiones, alternando lado. Pivota el pie de atrás'}, {n:'Balón al suelo y sprawl',nota:'5 repeticiones. Estampa, sprawl y arriba'}]}]},
  {id:'plio-inf-a',b:'plio',seq:1,sgt:1,t:'Plio pierna 1',min:15,foco:'Salto arriba: del rebote de tobillo al salto máximo',timer:[30,30,12,180,0],ej:[
    {n:'Saltos pogo',s:3,seg:30,desc:30,int:1,niv:[{n:'Saltos pogo',nota:'20 rebotes. Bajos y rápidos, rodilla casi recta'}, {n:'Saltos pogo altos',nota:'15 rebotes. Igual de rápido en el suelo, más arriba'}, {n:'Pogo a una pierna',nota:'10 rebotes. Cambia de pierna en cada serie'}]},
    {n:'Salto al cajón',s:4,seg:30,desc:30,int:2,niv:[{n:'Salto al cajón',nota:'6 saltos. Cae blando arriba y baja andando. Sin cajón: sentadilla con salto'}, {n:'Sentadilla con salto',nota:'8 saltos seguidos. Clava la última'}, {n:'Salto con rodillas al pecho',nota:'6 saltos. Cae en silencio'}]},
    {n:'Salto vertical a tope',s:5,seg:30,desc:30,int:3,niv:[{n:'Salto vertical a tope',nota:'4 saltos, uno cada 6 s. Cada uno, tu máximo'}, {n:'Doble salto vertical',nota:'3 veces 2 saltos. Cae del primero y sal al segundo sin parar'}, {n:'Caída del cajón y salto',nota:'4 saltos, cajón de 30 cm. Tocar el suelo y salir'}]}]},
  {id:'plio-inf-b',b:'plio',seq:1,sgt:1,t:'Plio pierna 2',min:15,foco:'Entrada y scramble: de moverte de lado a salir disparado',timer:[30,30,12,180,0],ej:[
    {n:'Saltos laterales',s:3,seg:30,desc:30,int:1,niv:[{n:'Saltos laterales',nota:'20 saltos bajos. Pies juntos sobre una línea'}, {n:'Salto lateral de patinador',nota:'10 saltos. Frena un segundo en cada lado'}, {n:'Patinador sin freno',nota:'12 saltos. Tocar y salir al otro lado'}]},
    {n:'De rodillas a de pie',s:4,seg:30,desc:30,int:2,niv:[{n:'De rodillas a de pie',nota:'5 saltos. Golpe de cadera y caes en sentadilla. Sobre tatami o esterilla'}, {n:'De rodillas a salto vertical',nota:'4 saltos. Caes en sentadilla y saltas'}, {n:'De rodillas a salto adelante',nota:'4 saltos. Caes en sentadilla y sales hacia delante'}]},
    {n:'Salto horizontal',s:5,seg:30,desc:30,int:3,niv:[{n:'Salto horizontal',nota:'4 saltos, uno cada 6 s. Clava la caída y vuelve andando'}, {n:'Doble salto horizontal',nota:'3 veces 2 saltos. El primero carga el segundo'}, {n:'Triple salto horizontal',nota:'2 tandas de 3 saltos. Sin parar entre ellos'}]}]},

  {id:'zona2',b:'cardio',sgt:1,t:'Zona 2',min:45,foco:'Base de gas para recuperar entre rondas',timer:[2700,0,1],ej:[
    {n:'Ritmo al que puedes hablar',s:1,r:'30–45 min',nota:'Bici, elíptica, remo o andar en cuesta',casa:{n:'Correr suave o andar en cuesta',r:'30–45 min'}}]},
  {id:'intervalos',b:'cardio',sgt:1,t:'Intervalos corriendo',min:45,foco:'Techo de gas',timer:[240,180,5,300,300],ej:[
    {n:'Calentar trotando',s:1,r:'5 min'},
    {n:'4 min fuerte + 3 min suave',ron:1,s:5,r:'5 rondas',nota:'Que la última salga igual que la primera'},
    {n:'Vuelta a la calma',s:1,r:'5 min',nota:'Trote muy suave o andando'}]},
  {id:'airbike',b:'cardio',t:'Airbike 10/50',min:15,foco:'Explosividad y recuperar rápido',timer:[10,50,10,300,0],ej:[
    {n:'Calentar suave',s:1,r:'5 min'},
    {n:'10 s a tope + 50 s suave',ron:1,s:10,r:'10 rondas',nota:'Airbike. Sal explosivo y sigue pedaleando en los 50 s',casa:{n:'10 s de sprawls a tope + 50 s andando',r:'10 rondas'}}]},

  {id:'movi-antes',b:'movi',sgt:1,t:'Previo al entreno',min:3,foco:'Cuatro estiramientos en movimiento, una vuelta y listo',ej:[
    {n:'Gato-vaca',s:1,r:'6'},
    {n:'Zancada con giro',s:1,r:'4',lado:1,nota:'Mano al techo y cambia'},
    {n:'Cambios de 90/90',s:1,r:'4',lado:1},
    {n:'Sentadilla profunda',s:1,seg:20,nota:'Empuja las rodillas con los codos'}]},
  {id:'movi-cadera',b:'movi',t:'Cadera con carga A',min:20,foco:'Abrir la cadera: aductores y rotación, para la guardia',ej:[
    {n:'Sentadilla goblet profunda con pausa',s:3,r:'5',nota:'5 s abajo, rodillas fuera',kg:1,desc:60},
    {n:'Sentadilla cosaca con kettlebell',s:3,r:'5',lado:1,nota:'Baja en 3 s hasta donde controles',kg:1,desc:60},
    {n:'Cambios de 90/90 con disco',s:2,r:'5',lado:1,nota:'Disco al pecho, espalda alta',kg:1,desc:45},
    {n:'Pancake con disco',s:3,r:'8',nota:'Piernas abiertas, espalda recta. 2 s abajo',kg:1,desc:60}]},
  {id:'movi-cadera-b',b:'movi',t:'Cadera con carga B',min:20,foco:'Flexores, isquios y mariposa, para recuperar y retener guardia',ej:[
    {n:'Zancada profunda con mancuernas',s:3,r:'6',lado:1,nota:'Rodilla por delante del pie, talón apoyado',kg:1,desc:60},
    {n:'Elevación de rodilla con kettlebell',s:3,r:'8',lado:1,nota:'Colgada del pie. 2 s arriba',kg:1,desc:45},
    {n:'Mariposa con discos',s:3,r:'8',nota:'Un disco en cada rodilla. 3 s abajo',kg:1,desc:45},
    {n:'Jefferson curl',s:2,r:'6',nota:'Muy ligero, vértebra a vértebra. Sáltalo si te molesta la espalda',kg:1,desc:60}]},
  {id:'movi-cadera-c',b:'movi',t:'Cadera después del tatami',min:10,foco:'Elige tus dos zonas más cerradas y respira tranquilo',elige:2,ej:[
    {n:'Rana',s:2,seg:60,nota:'Aductores. Visto desde arriba'},
    {n:'Flexor de cadera en la pared',s:2,seg:60,lado:1,nota:'Flexores'},
    {n:'Isquios tumbado con cinturón',s:2,seg:60,lado:1,nota:'Isquios'},
    {n:'Paloma',s:2,seg:60,lado:1,nota:'Glúteo. Sin dolor en la rodilla'}]},
  {id:'movi-hombro',b:'movi',t:'Tren superior',min:12,foco:'Hombros, espalda alta y muñecas',ej:[
    {n:'Dislocaciones con el cinturón',s:2,r:'10',nota:'Agarre ancho, codos estirados. Usa el cinturón de BJJ',desc:30},
    {n:'Giros torácicos a cuatro patas',s:2,r:'6',lado:1},
    {n:'Dorsal colgado o en un marco',s:2,seg:30,lado:1},
    {n:'Pecho en el marco de la puerta',s:2,seg:30,lado:1},
    {n:'Enhebrar la aguja',s:1,seg:30,lado:1},
    {n:'Muñecas en el suelo',s:2,seg:30,nota:'Dedos hacia ti, poco peso'}]},

  // Sin agarre: para cuando un dedo o una mano no puede cerrar. sg: solo salen con el filtro puesto; sgt: salen siempre
  {id:'sg-pierna-1',b:'pesas',sg:1,antes:'plio-sup-a',t:'Pierna: empujar',min:60,foco:'Prensa, glúteo y cuádriceps',ej:[
    {n:'Prensa',s:5,r:'6',nota:'Baja en 3 s. Seguros, con la mano buena',kg:1,desc:150},
    {n:'Hip thrust en máquina',s:4,r:'8',nota:'2 s arriba. Mejor en máquina de placas con pin: no cargas discos',kg:1,desc:120},
    {n:'Extensión de pierna',s:4,r:'12',nota:'Superserie A1. Brazos cruzados',kg:1,desc:0},
    {n:'Gemelo en máquina',s:4,r:'12',nota:'Superserie A2. Carga en los hombros',kg:1,desc:60},
    {n:'Plancha Copenhague',s:3,seg:30,lado:1,nota:'Sobre el antebrazo',desc:60}]},
  {id:'sg-pierna-2',b:'pesas',sg:1,antes:'plio-sup-b',t:'Pierna: isquios y glúteo',min:55,foco:'Femoral, búlgara y espalda baja',ej:[
    {n:'Curl femoral tumbado',s:5,r:'8',nota:'Brazos colgando',kg:1,desc:120},
    {n:'Sentadilla búlgara sin peso',s:4,r:'15',lado:1,nota:'Baja en 3 s, 1 s abajo',desc:120},
    {n:'Extensión de espalda sin peso',s:4,r:'15',nota:'Superserie A1. Brazos cruzados, 2 s arriba',desc:0},
    {n:'Gemelo en máquina',s:4,r:'15',nota:'Superserie A2. Última serie al fallo',kg:1,desc:60},
    {n:'Bicho muerto',s:3,r:'12',lado:1,nota:'Lento, lumbar pegada al suelo',desc:60}]},
  {id:'sg-torso-1',b:'pesas',sg:1,antes:'plio-inf-a',t:'Torso: fuerza',min:60,foco:'Pecho, hombro, abdomen y cuello con los antebrazos',ej:[
    {n:'Contractora con antebrazos',s:5,r:'8',nota:'Manos abiertas, empuja con el codo',kg:1,desc:120},
    {n:'Elevación lateral en máquina',s:4,r:'12',nota:'Última serie al fallo',kg:1,desc:90},
    {n:'Rodillas al pecho en paralelas',s:4,r:'15',nota:'Superserie A1. Antebrazos apoyados, manos abiertas',desc:0},
    {n:'Plancha de antebrazos',s:4,seg:60,nota:'Superserie A2. Glúteo apretado',desc:60},
    {n:'Plancha lateral',s:3,seg:45,lado:1,nota:'Sobre el antebrazo',desc:60},
    {n:'Cuello isométrico',s:3,seg:30,lado:1,nota:'Antebrazo en la sien, empuje medio',desc:60}]},
  {id:'sg-torso-2',b:'pesas',sg:1,antes:'plio-inf-b',t:'Torso: resistencia',min:45,foco:'Pecho, hombro y abdomen, más ligero',ej:[
    {n:'Contractora con antebrazos',s:4,r:'12',nota:'Superserie A1. Última serie al fallo',kg:1,desc:0},
    {n:'Elevación lateral en máquina',s:4,r:'15',nota:'Superserie A2. Última serie al fallo',kg:1,desc:60},
    {n:'Rodillas al pecho en paralelas',s:4,r:'15',nota:'Superserie B1',desc:0},
    {n:'Plancha lateral',s:4,seg:40,lado:1,nota:'Superserie B2',desc:60}]},
  {id:'sg-tronco',b:'pesas',sg:1,t:'Tronco en casa',cir:3,min:35,foco:'Abdomen y cuello, sin material',ej:[
    {n:'Plancha de antebrazos',s:5,seg:60,nota:'Glúteo apretado',desc:0},
    {n:'Plancha lateral',s:5,seg:40,lado:1,nota:'Sobre el antebrazo',desc:0},
    {n:'Bicho muerto',s:5,r:'10',lado:1,nota:'Lumbar pegada al suelo',desc:60},
    {n:'Cuello isométrico',s:3,seg:30,lado:1,nota:'Antebrazo en la sien, empuje medio',desc:30}]},
  {id:'sg-sprints',b:'cardio',sg:1,t:'Sprints en bici',min:30,foco:'Bici estática sin manos: 20 sprints cortos',timer:[10,50,20,300,300],ej:[
    {n:'Pedaleo suave sin manos',s:1,r:'5 min',nota:'Brazos cruzados'},
    {n:'10 s a tope + 50 s suave, sin manos',ron:1,s:20,r:'20 rondas',nota:'Si pierdes estabilidad, apoya los antebrazos'},
    {n:'Pedaleo cómodo sin manos',s:1,r:'5 min'}]},
  {id:'sg-cuestas',b:'cardio',sg:1,t:'Cuestas',min:35,foco:'Fuerza y gas a la vez, solo con piernas',timer:[30,90,10,600,300],ej:[
    {n:'Calentar trotando',s:1,r:'10 min'},
    {n:'30 s cuesta arriba + bajar andando',ron:1,s:10,r:'10 rondas',nota:'Fuerte, pero que la última salga igual'},
    {n:'Vuelta a la calma',s:1,r:'5 min',nota:'Trote muy suave o andando'}]},
  {id:'sg-cadera-a',b:'movi',sg:1,t:'Cadera A sin peso',min:20,foco:'Aductores y rotación',ej:[
    {n:'Sentadilla profunda con pausa',s:3,r:'8',nota:'5 s abajo, rodillas fuera',desc:45},
    {n:'Sentadilla cosaca',s:3,r:'8',lado:1,nota:'Baja en 4 s',desc:45},
    {n:'Cambios de 90/90',s:3,r:'6',lado:1,nota:'Sin manos',desc:45},
    {n:'Pancake sin peso',s:3,r:'10',nota:'Espalda recta, 2 s abajo',desc:45}]},
  {id:'sg-cadera-b',b:'movi',sg:1,t:'Cadera B sin peso',min:20,foco:'Flexores y mariposa',ej:[
    {n:'Zancada profunda sin peso',s:4,r:'8',lado:1,nota:'Rodilla por delante, talón apoyado',desc:45},
    {n:'Elevación de rodilla sin peso',s:4,r:'10',lado:1,nota:'3 s arriba',desc:45},
    {n:'Mariposa con los codos',s:4,r:'10',nota:'Empuja con los codos, 3 s abajo',desc:45}]},
  {id:'sg-estirar',b:'movi',sg:1,t:'Estirar cadera sin manos',min:15,foco:'Las cuatro zonas, o solo las dos más cerradas en 10 min',elige:2,ej:[
    {n:'Rana',s:2,seg:60,nota:'Aductores. Apóyate en los antebrazos'},
    {n:'Flexor de cadera en la pared',s:2,seg:60,lado:1,nota:'Flexores. Manos en la rodilla, sin agarrar'},
    {n:'Isquios en el marco de una puerta',s:2,seg:60,lado:1,nota:'Isquios. La pierna descansa en la pared'},
    {n:'Paloma',s:2,seg:60,lado:1,nota:'Glúteo. Sobre los antebrazos'}]}
];
// Dibujo de cada ejercicio, de dibujos.js. Todos comparten estilo; al añadir un ejercicio, dibujar el suyo igual
var IMG={"Toques de hombro en plancha": "plancha-hombros", "Saltitos de manos en plancha": "manos-saltito", "Saltitos de manos a los lados": "manos-lados", "Flexión explosiva con manos en alto": "flexion-alta", "Flexión explosiva de rodillas": "flexion-rodillas", "Flexión explosiva de rodillas, rápida": "flexion-rodillas", "Balón medicinal a la pared desde el pecho": "pase-pecho", "Balón a la pared de rodillas": "pase-rodillas", "Balón a la pared y sprawl": "pase-sprawl", "Flexión explosiva desde el suelo": "flexion-plio", "Flexiones pliométricas seguidas": "flexion-plio", "Flexiones con palmada": "flexion-plio", "Golpes rectos con giro": "golpes-giro", "Golpes rectos con giro, rápidos": "golpes-giro", "Golpes rectos con giro y cambio de guardia": "golpes-giro", "Lanzamiento rotacional con rodilla al suelo": "rot-rodilla", "Lanzamiento rotacional de pie": "rotacional", "Lanzamiento rotacional con paso": "rot-paso", "Balón medicinal al suelo": "balon-suelo", "Balón al suelo cruzado": "slam-cruzado", "Balón al suelo y sprawl": "slam-sprawl", "Saltos pogo": "pogo", "Saltos pogo altos": "pogo", "Pogo a una pierna": "pogo-una", "Salto al cajón": "cajon", "Sentadilla con salto": "sent-salto", "Salto con rodillas al pecho": "tuck", "Salto vertical a tope": "salto-vertical", "Doble salto vertical": "salto-vertical", "Caída del cajón y salto": "caida-salto", "Saltos laterales": "salto-lateral", "Salto lateral de patinador": "patinador", "Patinador sin freno": "patinador", "De rodillas a de pie": "rodillas-pie", "De rodillas a salto vertical": "rodillas-salto", "De rodillas a salto adelante": "rodillas-adelante", "Salto horizontal": "salto-horizontal", "Doble salto horizontal": "doble-salto", "Triple salto horizontal": "doble-salto", "Zancada con salto": "zancada-salto", "Golpes rectos con giro": "golpes-giro", "Prensa": "prensa", "Hip thrust en máquina": "hipmaq", "Extensión de pierna": "extension", "Gemelo en máquina": "gemelo", "Salto vertical": "salto-vertical", "Curl femoral tumbado": "curl-femoral", "Sentadilla búlgara sin peso": "bulgara0", "Extensión de espalda sin peso": "hipercruz", "Bicho muerto": "bicho", "Contractora con antebrazos": "pecdeck", "Elevación lateral en máquina": "latmaq", "Rodillas al pecho en paralelas": "paralelas", "Plancha de antebrazos": "plancha", "Plancha lateral": "plancha-lat", "Cuello isométrico": "cuelloiso", "Pedaleo suave sin manos": "bici0", "10 s a tope + 50 s suave, sin manos": "bici0", "Pedaleo cómodo sin manos": "bici0", "30 s cuesta arriba + bajar andando": "correr", "Sentadilla profunda con pausa": "sent-profunda", "Pancake sin peso": "pancake0", "Zancada profunda sin peso": "zancada0", "Elevación de rodilla sin peso": "rodilla0", "Mariposa con los codos": "mariposa", "Isquios en el marco de una puerta": "isquios-pared", "Sentadilla goblet profunda con pausa": "goblet-prof", "Sentadilla cosaca con kettlebell": "cosaca-kb", "Cambios de 90/90 con disco": "90-90-disco", "Pancake con disco": "pancake", "Zancada profunda con mancuernas": "zancada-prof", "Elevación de rodilla con kettlebell": "flexor-kb", "Mariposa con discos": "mariposa-disco", "Jefferson curl": "jefferson", "Zancada con giro": "zancada-giro", "Dislocaciones con el cinturón": "dislocaciones", "Sentadilla trasera": "sentadilla", "Sentadilla búlgara con mochila": "bulgara", "Peso muerto rumano": "rumano", "Peso muerto a una pierna con mochila": "una-pierna", "Sentadilla búlgara": "bulgara", "Zancada atrás": "zancada", "Plancha Copenhague": "copenhague", "Plancha Copenhague en una silla firme": "copenhague", "Paseo del granjero": "granjero", "Paseo con garrafas de agua": "granjero", "Press banca": "banca", "Flexiones con pausa abajo": "flexiones", "Dominadas": "dominadas", "Remo invertido bajo una mesa firme": "remo-invertido", "Press landmine a una mano": "landmine", "Flexiones en V (pike)": "pike", "Remo con barra": "remo-barra", "Remo con mochila cargada": "remo-mochila", "Colgarse de la barra": "colgarse", "Retorcer una toalla fuerte": "toalla", "Peso muerto con barra hexagonal": "hexagonal", "Sentadilla frontal o goblet": "frontal", "Sentadilla goblet con mochila": "goblet", "Hip thrust": "hip-thrust", "Hip thrust a una pierna": "puente-una", "Peso muerto a una pierna": "una-pierna", "Curl femoral deslizando los talones": "talones", "Empuje de trineo": "trineo", "Marcha del oso": "oso", "Pallof press": "pallof", "Plancha tocando hombros": "plancha-hombros", "Press militar": "militar", "Remo con apoyo en el pecho": "remo-pecho", "Fondos": "fondos", "Fondos entre dos sillas firmes": "fondos", "Dominadas supinas": "supinas", "Remo invertido con agarre supino": "remo-invertido", "Face pull o aperturas con banda": "face-pull", "Y-T-W boca abajo en el suelo": "ytw", "Salto al cajón": "cajon", "Sentadilla con salto": "sent-salto", "Salto horizontal": "salto-horizontal", "Salto lateral de patinador": "patinador", "Saltos pogo": "pogo", "Saltos laterales": "salto-lateral", "Balón medicinal a la pared desde el pecho": "pase-pecho", "Flexión explosiva con manos en alto": "flexion-alta", "Flexiones pliométricas": "flexion-plio", "Balón medicinal al suelo": "balon-suelo", "Sprawl explosivo": "sprawl", "Lanzamiento rotacional a la pared": "rotacional", "Entrada de derribo explosiva": "derribo", "Flexiones con palmada": "flexion-plio", "Balón por encima de la cabeza": "balon-cabeza", "Salto vertical con brazos": "salto-vertical", "Ritmo al que puedes hablar": "bici", "Correr suave o andar en cuesta": "correr", "Calentar trotando": "correr", "4 min fuerte + 3 min suave": "correr", "Vuelta a la calma": "correr", "Calentar suave": "airbike", "10 s a tope + 50 s suave": "airbike", "10 s de sprawls a tope + 50 s andando": "sprawl", "Gato-vaca": "gato", "Cambios de 90/90": "90-90", "Sentadilla cosaca": "cosaca", "Giros torácicos a cuatro patas": "giros", "Puente de hombros": "puente", "90/90 inclinado hacia delante": "90-90-inclinado", "Rana": "rana", "Paloma": "paloma", "Sentadilla profunda": "sent-profunda", "Isquios tumbado con cinturón": "isquios", "Flexor de cadera en la pared": "flexor-pared", "Mariposa": "mariposa", "Torsión tumbado": "torsion", "Dorsal colgado o en un marco": "colgarse", "Pecho en el marco de la puerta": "pecho-marco", "Enhebrar la aguja": "aguja", "Muñecas en el suelo": "munecas"};
/* sustitutos por si la máquina está ocupada: ejercicio → [nombre, dibujo, cambios]. Series, repeticiones y descanso son los del original salvo que se diga otra cosa */
var INC=['Press inclinado con mancuernas','banca-inclinada',{nota:'Más ligero que en barra'}], REM=['Remo con mancuerna','remo-mancuerna',{r:'8',lado:1}], CUB=['Curl con barra','curl-barra',{}], TRP=['Extensión de tríceps en polea','triceps-polea',{}], LAN=['Press landmine a una mano','landmine',{lado:1}], JAL=['Jalón supino en polea','jalon-supino',{r:'6–8',nota:'Agarre estrecho, palmas hacia ti'}], ZAN=['Zancada atrás con mancuernas','zancada-prof',{r:'8',lado:1}], COS=['Sentadilla cosaca sin peso','cosaca',{seg:0,r:'8',lado:1}], NUC=['Nuca contra las manos','cuello-nuca',{r:'',seg:30,nota:'Manos abiertas detrás de la cabeza, empuje medio'}], SIE=['Cuello isométrico','cuelloiso',{r:'',seg:30,lado:1,nota:'Antebrazo en la sien, empuje medio'}], BIC=['Bicho muerto','bicho',{seg:0,r:'10',lado:1,nota:'Lumbar pegada al suelo'}], GES=['Gemelo a una pierna en un escalón','gemelo-escalon',{r:'15',lado:1,nota:'Mano abierta en la pared'}], FPC=['Flexiones con pausa abajo','flexiones',{r:'10',nota:'Palma abierta. Si te molesta el dedo, espera la máquina'}], LTM=['Elevación lateral con tobilleras','lat-munecas',{r:'15',nota:'Lastradas en las muñecas, manos abiertas'}], GIP=['Giro rápido en polea','giro-cable',{r:'',lado:0,nota:'Cambia de lado en cada serie'}], SPR=['Sprawl explosivo','sprawl',{nota:'5 repeticiones'}], TAL=['Curl femoral deslizando los talones','talones',{r:'8',nota:'Sin peso. Baja en 3 s'}];
var SUS={
  // mis rutinas
  'Dominada Supina':JAL,'Press unilateral arrodillado':LAN,'Curl Zottman':CUB,'Press Francés':TRP,'Pullover':['Pullover en polea de pie','pullover-polea',{nota:'Brazos casi rectos, 3–5 s por repetición'}],'Aperturas':['Contractora','pecdeck',{nota:'3–5 s por repetición'}],
  'Sentadilla Búlgara':ZAN,'Extensión de Espalda':['Buenos días con barra','buenos-dias',{r:'8',nota:'Ligero, nunca al fallo'}],'Flexo-extensión de columna Zercher':['Jefferson curl','jefferson',{r:'6',nota:'Mucho más ligero, vértebra a vértebra'}],'Peso Muerto Sumo':['Peso muerto con barra hexagonal','hexagonal',{}],'Flexiones de Cuello Acostado':SIE,'Extensión de Cuello Acostado':NUC,
  'Sentadilla Zercher':['Sentadilla goblet','goblet',{r:'8–12',nota:'Mancuerna pesada al pecho'}],'Buenos Días':['Extensión de espalda con disco','hiperext',{r:'8'}],'Puente de cuello con rotación':NUC,'Curl de Piernas Acostado':TAL,'Levantamiento de Piernas en Barra':['Rodillas al pecho en paralelas','paralelas',{r:'12–15'}],
  'Press de Banca':INC,'Remo Inclinado':REM,'Curl de Bíceps Inclinado':CUB,'Extensión de Tríceps':TRP,'Elevación de disco por encima de la cabeza':['Elevaciones laterales con mancuernas','laterales',{}],'Vuelos Posteriores a Un Brazo':['Face pull con banda','face-pull',{lado:0}],
  // First Sip
  'Sentadilla trasera':['Prensa','prensa',{r:'8',nota:'Pon los seguros'}],'Peso muerto rumano':['Extensión de espalda con disco','hiperext',{r:'10'}],'Sentadilla búlgara':ZAN,'Plancha Copenhague':COS,'Paseo del granjero':['Colgarse de la barra','colgarse',{r:'al máximo'}],
  'Press banca':INC,'Dominadas':['Jalón al pecho en polea','jalon',{r:'6–8'}],'Press landmine a una mano':['Press unilateral arrodillado','press-rodilla',{lado:1}],'Remo con barra':REM,'Colgarse de la barra':['Paseo del granjero','granjero',{r:'30 m'}],
  'Peso muerto con barra hexagonal':['Peso muerto sumo','sumo',{}],'Sentadilla frontal o goblet':['Prensa','prensa',{r:'8',nota:'Pon los seguros'}],'Hip thrust':['Hip thrust a una pierna','puente-una',{r:'10',lado:1,nota:'Sin peso, pausa arriba'}],'Peso muerto a una pierna':['Peso muerto rumano','rumano',{lado:0}],'Empuje de trineo':['Marcha del oso','oso',{}],'Pallof press':['Plancha tocando hombros','plancha-hombros',{lado:1}],
  'Press militar':['Press landmine a una mano','landmine',{r:'8',lado:1}],'Remo con apoyo en el pecho':['Remo sentado en polea','remo-cable',{}],'Fondos':['Flexiones con pausa abajo','flexiones',{r:'10–15'}],'Dominadas supinas':JAL,'Face pull o aperturas con banda':['Y-T-W boca abajo en el suelo','ytw',{r:'10'}],
  // sin agarre: los sustitutos tampoco hacen cerrar la mano
  'Prensa':['Sentadilla búlgara sin peso','bulgara0',{r:'12',lado:1,nota:'Baja en 3 s, 1 s abajo'}],'Hip thrust en máquina':['Hip thrust a una pierna','puente-una',{r:'12',lado:1,nota:'Sin peso, 2 s arriba'}],'Extensión de pierna':['Sentadilla profunda con pausa','sent-profunda',{r:'15',nota:'Sin peso, baja en 3 s'}],'Gemelo en máquina':GES,'Curl femoral tumbado':TAL,'Sentadilla búlgara sin peso':['Zancada atrás sin peso','zancada',{r:'15',lado:1}],'Extensión de espalda sin peso':['Hip thrust a una pierna','puente-una',{r:'12',lado:1,nota:'Sin peso, 2 s arriba'}],'Bicho muerto':['Plancha de antebrazos','plancha',{r:'',seg:45,lado:0}],
  'Contractora con antebrazos':FPC,'Elevación lateral en máquina':LTM,'Rodillas al pecho en paralelas':BIC,'Plancha de antebrazos':BIC,'Plancha lateral':['Plancha Copenhague','copenhague',{seg:20,nota:'Sobre el antebrazo'}],'Cuello isométrico':NUC,
  // pliometría y cardio: solo lo que lleva material
  'Balón medicinal a la pared desde el pecho':['Flexión explosiva con manos en alto','flexion-alta',{nota:'6 repeticiones'}],'Balón a la pared de rodillas':['Flexión explosiva de rodillas','flexion-rodillas',{nota:'6 repeticiones'}],'Balón a la pared y sprawl':SPR,
  'Lanzamiento rotacional con rodilla al suelo':GIP,'Lanzamiento rotacional de pie':GIP,'Lanzamiento rotacional con paso':GIP,'Balón medicinal al suelo':SPR,'Balón al suelo cruzado':SPR,'Balón al suelo y sprawl':SPR,
  'Salto al cajón':['Salto horizontal','salto-horizontal',{nota:'4 saltos, cae blando'}],'Caída del cajón y salto':['Doble salto horizontal','doble-salto',{nota:'3 veces, cae blando'}],
  'Ritmo al que puedes hablar':['Cinta en cuesta o correr suave','correr',{}],'10 s a tope + 50 s suave':['Lo mismo en bici estática','bici',{}],'10 s a tope + 50 s suave, sin manos':['10 s corriendo a tope + 50 s andando','correr',{}],'Pedaleo cómodo sin manos':['Andar en cuesta','correr',{}],
  // movilidad con material
  'Sentadilla goblet profunda con pausa':['Sentadilla profunda con pausa','sent-profunda',{nota:'Sin peso'}],'Sentadilla cosaca con kettlebell':COS,'Cambios de 90/90 con disco':['Cambios de 90/90','90-90',{nota:'Sin peso'}],'Pancake con disco':['Pancake sin peso','pancake0',{}],'Jefferson curl':['Isquios en el marco de una puerta','isquios-pared',{r:'',seg:45,lado:1}],'Zancada profunda con mancuernas':['Zancada profunda sin peso','zancada0',{}],'Elevación de rodilla con kettlebell':['Elevación de rodilla sin peso','rodilla0',{}],'Mariposa con discos':['Mariposa con los codos','mariposa',{}],'Isquios tumbado con cinturón':['Isquios en el marco de una puerta','isquios-pared',{}],'Dislocaciones con el cinturón':['Y-T-W boca abajo en el suelo','ytw',{r:'8'}]
};
for(var kS in SUS) if(!IMG[SUS[kS][0]]) IMG[SUS[kS][0]]=SUS[kS][1];
function susti(e){ var x=SUS[e.n]; return x&&Object.assign({s:e.s,r:e.r,seg:e.seg,lado:e.lado,ron:e.ron},x[2],{n:x[0]}); }
function fotos(n,t){ var g=(window.DIBUJOS||{})[t?H.dibujo(t):IMG[n]||(H.clave({n:n}).slice(0,2)!=='n:'?H.dibujo(H.clave({n:n})):'mancuerna')]; return g?['data:image/svg+xml,'+encodeURIComponent(g)]:[]; }
var VIEJOS={'movi-flex':{t:'Flexibilidad de noche',b:'movi',min:15},'torso-a':{t:'Torso A',b:'pesas',min:45},'torso-b':{t:'Torso B',b:'pesas',min:45}};
var POR={}; ENTRENOS.forEach(function(e){ POR[e.id]=e; }); var FIJOS=ENTRENOS.slice();

/* ---------- estado (en este dispositivo; en el artifact, además en tu espacio privado) ---------- */
var KEY='firstsip_fisico', KEYH='firstsip_hevy', DIA=864e5, st=load(), hv=loadH(), gen=0;
function lee(k){ try{ return JSON.parse(localStorage.getItem(k)||'{}')||{}; }catch(e){ return {}; } }
function load(){ var s=lee(KEY); s.log=Array.isArray(s.log)?s.log:[]; s.hoy=s.hoy||{}; s.sel=s.sel||{}; s.b=BLOQUES[s.b]?s.b:'pesas'; s.v=VISTAS[s.v]?s.v:'hoy'; s.plan=s.plan||{}; if(s.sg==null) s.sg=true; s.nv=[0,1,2].indexOf(s.nv)<0?0:s.nv; return s; }
// mes: {'2026-12':[entrenos]} · sub: meses ya guardados en la nube · rut: rutinas · at: última vez que se trajo
function loadH(){ var h=lee(KEYH); h.mes=h.mes||{}; h.sub=h.sub||{}; h.rut=Array.isArray(h.rut)?h.rut:[]; return h; }
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(st)); }catch(e){} }
function saveH(){ gen++; rutinas(); try{ localStorage.setItem(KEYH,JSON.stringify(hv)); }catch(e){ toast('No queda sitio en este navegador para guardar el historial'); } }
function rutinas(){ ENTRENOS=FIJOS.slice(); hv.rut.forEach(function(r){ var fijo=FIJOS.find(function(e){ return e.id==='hv-'+r.rid; }); if(fijo){ // ya es fija: de la rutina traída solo se aprovechan los kilos
    fijo.ej.forEach(function(e){ var x=r.ej.find(function(y){ return y.t===e.t; }); if(x) e.pl=x.pl; }); return; } if(/^First Sip · /.test(r.t)) return; var n=r.ej.reduce(function(t,e){ return t+(e.seg?e.seg/60*e.s:e.s*2.6); },0); ENTRENOS.push({id:'hv-'+r.rid,b:'pesas',t:r.t,min:Math.round(n/5)*5||30,foco:'Tu rutina de Hevy',ej:r.ej,hv:1}); });
  POR={}; ENTRENOS.forEach(function(e){ POR[e.id]=e; }); }
rutinas();

var nube=null;
function fila(l){ var o={id:l.id,at:l.at,casa:!!l.casa,kg:l.kg||{},ron:+l.ron||0}; if(l.t) o.t=l.t; if(l.ini) o.ini=l.ini; if(l.x) o.x=1; if(l.ej) o.j=JSON.stringify(l.ej); return o; }
function defila(d,k){ var l=Object.assign({},d,{k:k,sub:1}); if(l.j){ try{ l.ej=JSON.parse(l.j); }catch(e){} delete l.j; } return l; }
(async function(){ try{ var c=window.claude; if(!c||!c.use) return; var r=await Promise.all([c.use('db'),c.use('user')]); if(!r[0]||!r[1]) return;
  var id=await r[1].id(); if(!id) return; nube=r[0].collection('data/users/'+id);
  nube.onSnapshot(function(q){ var N={}, M={}, rut=null, cfg=null; q.docs.forEach(function(d){ var i=d.id; if(i.indexOf('fis-')===0) N[i.slice(4)]=d.data(); else if(i==='hev-rutinas') rut=d.data(); else if(i.indexOf('hev-')===0) M[i.slice(4)]=d.data(); else if(i==='cfg-fisico') cfg=d.data(); });
    // una respuesta vacía no borra nada: se vuelve a subir lo de este dispositivo
    if(!q.docs.length){ st.log.forEach(function(l){ delete l.sub; }); hv.sub={}; hv.subR=0; }
    var loc={}; st.log.forEach(function(l){ loc[l.k]=l; });
    st.log.forEach(function(l){ if(!N[l.k]&&!l.sub) subir(l); });
    var out=st.log.filter(function(l){ return N[l.k]||!l.sub; }); Object.keys(N).forEach(function(k){ if(!loc[k]) out.push(defila(N[k],k)); else if(N[k].x) loc[k].x=1; });
    out.sort(function(a,b){ return a.at-b.at; }); st.log=out;
    if(cfg&&cfg.j&&!(st.planAt>cfg.at)){ try{ st.plan=JSON.parse(cfg.j)||{}; st.planAt=cfg.at; }catch(e){} }
    Object.keys(hv.mes).forEach(function(m){ if(!M[m]){ if(hv.sub[m]){ delete hv.mes[m]; delete hv.sub[m]; } else subirMes(m); } });
    Object.keys(M).forEach(function(m){ try{ var w=JSON.parse(M[m].j); if(hv.mes[m]&&!hv.sub[m]){ var t={}; w.concat(hv.mes[m]).forEach(function(x){ t[x.k]=x; }); hv.mes[m]=Object.keys(t).map(function(k){ return t[k]; }); subirMes(m); } else { hv.mes[m]=w; hv.sub[m]=1; } }catch(e){} });
    if(rut&&rut.j&&!(hv.at>rut.at)){ try{ hv.rut=JSON.parse(rut.j); hv.at=rut.at; hv.todo=!!rut.todo; }catch(e){} } else if(!rut&&hv.subR){ hv.rut=[]; hv.subR=0; hv.at=0; hv.todo=0; } else if(!rut&&hv.at) subirRut(); if(rut) hv.subR=1;
    save(); saveH(); pinta(); auto(); },function(){ nube=null; });
}catch(e){ nube=null; } })();
function subir(l){ if(!nube) return; nube.doc('fis-'+l.k).set(fila(l)).then(function(){ l.sub=1; save(); }).catch(function(){}); }
function subirMes(m){ if(!nube||!hv.mes[m]) return; nube.doc('hev-'+m).set({j:JSON.stringify(hv.mes[m])}).then(function(){ hv.sub[m]=1; saveH(); }).catch(function(){}); }
function subirRut(){ if(!nube) return; nube.doc('hev-rutinas').set({j:JSON.stringify(hv.rut),at:hv.at||0,todo:!!hv.todo}).then(function(){ hv.subR=1; saveH(); }).catch(function(){}); }
function guardaPlan(){ st.planAt=Date.now(); save(); if(nube) nube.doc('cfg-fisico').set({j:JSON.stringify(st.plan),at:st.planAt}).catch(function(){}); }

/* ---------- todos los entrenos juntos: los de aquí y los de Hevy ---------- */
function bloquesDe(w){ var pes=0,car=0,mov=0,pli=0; w.ej.forEach(function(e){ var s=e.ss.reduce(function(t,x){ return t+(x.s||0); },0), n=H.norm(e.n); if(/pliom/.test(n)) pli=1; else if(/estirami|stretch|movilidad/.test(n)) mov=1; else if(/bicicleta de aire|air bike|correr|running|ciclismo|cycling|sprint|cardio|eliptica|cinta/.test(n)) car+=s||1; else pes=1; });
  var b=[]; if(pes) b.push('pesas'); if(pli) b.push('plio'); if(car&&(!pes||car>=600)) b.push('cardio'); if(mov&&!pes) b.push('movi'); return b.length?b:['pesas']; }
var memo={g:-1};
function sesiones(){ if(memo.g===gen&&memo.n===st.log.length&&memo.l===st.log) return memo.r;
  var A=st.log.map(function(l){ var E=POR[l.id]||VIEJOS[l.id], ej=l.ej; if(!ej){ ej=[]; for(var n in l.kg||{}) if(+l.kg[n]>0) ej.push({n:n,ss:[{k:+l.kg[n]}]}); }
    return {k:l.k,id:l.id,t:l.t||(E?E.t:'Entreno'),at:l.at,ini:l.ini||l.at-(E?E.min:30)*6e4,b:E&&E.hv&&ej.length?bloquesDe({ej:ej}):[E?E.b:'pesas'],ej:ej,ron:l.ron,src:'f',l:l}; }), T={};
  FIJOS.forEach(function(e){ T['First Sip · '+e.t]=e.id; });
  Object.keys(hv.mes).forEach(function(m){ hv.mes[m].forEach(function(w){ var b=bloquesDe(w);
    // el mismo entreno apuntado en los dos sitios cuenta una vez
    if(A.some(function(f){ return f.src==='f'&&b.indexOf(f.b[0])>=0&&w.ini<f.at-6e4&&f.ini<w.at-6e4; })) return;
    A.push({k:w.k,id:T[w.t]||(w.rid?'hv-'+w.rid:''),t:w.t,at:w.at,ini:w.ini,b:b,ej:w.ej,src:'h'}); }); });
  A.sort(function(a,b){ return b.at-a.at; }); memo={g:gen,n:st.log.length,l:st.log,r:A,u:{}}; return A; }
// últimas veces de un ejercicio, de la más reciente a la más antigua
function veces(e){ sesiones(); var c=H.clave(e); if(memo.u[c]) return memo.u[c]; var o=[]; memo.r.forEach(function(s){ var ss=[]; s.ej.forEach(function(x){ if(H.clave(x)===c) ss=ss.concat(x.ss.filter(function(y){ return !y.w; })); }); if(ss.length) o.push({at:s.at,t:s.t,ss:ss}); }); return memo.u[c]=o; }

function lunes(){ var d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()-(d.getDay()+6)%7); return d.getTime(); }
function dia0(t){ var d=new Date(t); d.setHours(0,0,0,0); return d.getTime(); }
function semana(b){ var l=lunes(); return sesiones().filter(function(x){ return x.at>=l&&x.b.indexOf(b)>=0&&x.id!=='movi-antes'; }).length; } // el previo es calentar: no suma
function ultimo(id){ return sesiones().find(function(x){ return x.id===id; })||null; }
function hace(at){ var d=Math.round((dia0(Date.now())-dia0(at))/DIA); return d<=0?'hoy':d===1?'ayer':d<14?'hace '+d+' días':d<60?'hace '+Math.round(d/7)+' semanas':'hace '+Math.round(d/30.4)+' meses'; }
function num(n){ return String(Math.round(n*10)/10).replace('.',','); }
function miles(n){ return Math.round(n).toLocaleString('es-ES',{useGrouping:true}); }
function serieTxt(s){ if(!s) return '–'; var c=s.r?String(s.r):s.m?s.m+' m':s.s?seg(s.s):''; return s.k?num(s.k)+(c?' × '+c:' kg'):c||'–'; }
function seg(s){ return s>=120?num(s/60)+' min':s+' s'; }
function volumen(ej){ return ej.reduce(function(t,e){ return t+e.ss.reduce(function(a,s){ return a+(s.k&&s.r&&!s.w?s.k*s.r:0); },0); },0); }
function unoRM(s){ return s.k&&s.r&&s.r<=12?s.k*(1+(s.r>1?s.r/30:0)):0; }
// intervalos
function filaRon(E){ for(var i=0;i<E.ej.length;i++) if(E.ej[i].ron) return i; return -1; }
function marcados(E){ var i=filaRon(E), h=curso(E.id), a=[]; if(i<0) return a; Object.keys(h.ok).forEach(function(k){ var p=k.split('.'); if(p[0]===String(i)) a.push(+p[1]+1); }); return a; }
function sumaRon(id,desde){ return st.log.reduce(function(t,l){ return t+((!id||l.id===id)&&l.at>=(desde||0)?(+l.ron||0):0); },0); }
function curso(id){ var h=st.hoy[id]; if(!h||Date.now()-h.at>18*36e5) h=st.hoy[id]={at:Date.now(),ok:{},v:{}}; h.v=h.v||{}; return h; }

/* ---------- pintar ---------- */
function el(t,c,x){ var n=document.createElement(t); if(c) n.className=c; if(x!=null) n.textContent=x; return n; }
function bt(c,x,f){ var b=el('button',c,x); b.type='button'; b.onclick=f; return b; }
function svg(p,c){ return '<svg'+(c?' class="'+c+'"':'')+' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'; }
function grupo(ops,sel,f,et,c){ var g=el('div','seg '+(c||'')); g.setAttribute('role','group'); g.setAttribute('aria-label',et); ops.forEach(function(o){ var z=bt('segb',o[1],function(){ f(o[0]); }); z.setAttribute('aria-pressed',String(sel===o[0])); g.appendChild(z); }); return g; }
root.innerHTML='<div class="wrap"><div class="fcab"><div class="sechead"><h2>Mi <span class="gold">físico</span></h2></div><button type="button" class="btn ghost fhv" id="fhv">'+svg('<path d="M4 9h15M15 5l4 4-4 4M20 15H5M9 11l-4 4 4 4"/>')+'<span>Hevy</span></button></div>'+
  '<div class="ftabs" id="ftabs" role="group" aria-label="Partes de Físico"></div><div id="fvista"></div></div>';
var tabs=root.querySelector('#ftabs'), vista=root.querySelector('#fvista');
root.querySelector('#fhv').setAttribute('aria-label','Pasar entrenos entre Hevy y First Sip'); root.querySelector('#fhv').onclick=function(){ abreHevy(); };
var barra=el('div','fcta'); barra.hidden=true; barra.innerHTML='<div class="fctab"><i></i></div><b></b><span></span><button type="button" class="btn ghost fmas">+15 s</button><button type="button" class="btn ghost">Saltar</button>'; document.body.appendChild(barra);

var pendiente=false;
function pinta(){
  // no repintar mientras escribe un dato
  var f=document.activeElement; if(f&&f.classList&&(f.classList.contains('fin2')||f.classList.contains('fsel'))){ pendiente=true; return; }
  pendiente=false; tabs.textContent=''; Object.keys(VISTAS).forEach(function(k){ var b=bt('ftab',VISTAS[k],function(){ ve(k); }); b.setAttribute('aria-pressed',String(st.v===k)); tabs.appendChild(b); });
  vista.textContent=''; vista.className='v-'+st.v; ({hoy:vHoy,entrenos:vEntrenos,progreso:vProgreso,historial:vHistorial})[st.v](); }
function ve(k){ st.v=k; save(); pinta(); }
function abre(E){ if(E.sg) st.sg=true; else if(!E.sgt) st.sg=false; st.v='entrenos'; st.b=E.b; st.sel[E.b]=E.id; save(); pinta(); scrollTo({top:Math.max(0,root.offsetTop-70)}); }

/* ---------- Hoy ---------- */
var DL=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'], LT=['L','M','X','J','V','S','D'];
function hoyN(){ return (new Date().getDay()+6)%7; }
function planDe(n){ return (st.plan[n]||[]).map(function(i){ return POR[i]; }).filter(Boolean); }
function hayPlan(){ for(var i=0;i<7;i++) if(planDe(i).length) return true; return false; }
// sin plan: de tu grupo de rutinas (las de Hevy o las de aquí), la que hace más que no tocas
function siguiente(){ var u=sesiones().find(function(s){ return s.b.indexOf('pesas')>=0&&POR[s.id]&&!POR[s.id].sg; }), g=ENTRENOS.filter(function(e){ return e.b==='pesas'&&(st.sg?e.sg:!e.sg&&!!e.hv===!!(!u||POR[u.id].hv)); }); return g.slice().sort(function(a,b){ var x=ultimo(a.id),y=ultimo(b.id); return (x?x.at:0)-(y?y.at:0); })[0]; }
function vHoy(){
  var ini=dia0(Date.now()), hechos=sesiones().filter(function(s){ return s.at>=ini; }), plan=hayPlan(), L=plan?planDe(hoyN()):[siguiente()], c=el('div','fhoyc');
  var q=el('div','fhq'); q.appendChild(el('p','fdia',new Date().toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})));
  var falta=L.filter(function(E){ return !hechos.some(function(s){ return s.id===E.id; }); });
  if(!plan&&hechos.some(function(s){ return s.b.indexOf('pesas')>=0; })) falta=[];
  q.appendChild(el('h3','',falta.length?(plan?'Hoy toca ':'Te toca ')+falta.map(function(E){ return E.t; }).join(' y '):hechos.length?'Lo de hoy está hecho':'Hoy, descanso'));
  if(hechos.length) q.appendChild(el('p','','Hoy: '+hechos.map(function(s){ return s.t; }).join(', ')));
  falta.forEach(function(E){ var u=ultimo(E.id), f=el('div','fhe'), h=st.hoy[E.id], ya=h&&Date.now()-h.at<18*36e5&&Object.keys(h.ok).length; f.appendChild(el('p','',(falta.length>1?E.t+' · ':'')+E.ej.length+(E.ej.length>1?' ejercicios':' ejercicio')+' · '+E.min+' min · '+(u?'última vez '+hace(u.at):'aún sin hacer'))); f.appendChild(bt('btn fbig',ya?'Seguir':'Empezar',function(){ abre(E); })); q.appendChild(f); });
  if(!falta.length&&plan){ for(var i=1;i<8;i++){ var m=planDe((hoyN()+i)%7); if(m.length){ q.appendChild(el('p','',(i===1?'Mañana':DL[(hoyN()+i)%7])+': '+m.map(function(E){ return E.t; }).join(' y '))); break; } } }
  c.appendChild(q); if(falta[0]){ var fi=el('div','fhi'); falta[0].ej.slice(0,4).map(nivel).forEach(function(e){ var s=fotos(e.n,e.t)[0]; if(s){ var im=el('img'); im.src=s; im.alt=e.n; im.width=200; im.height=150; fi.appendChild(im); } }); c.appendChild(fi); }
  vista.appendChild(c);
  // semana
  var w=el('div','fsem'), l0=lunes(); for(var d=0;d<7;d++) (function(d){ var a=new Date(l0); a.setDate(a.getDate()+d); var t0=a.getTime(), b=new Date(t0); b.setDate(b.getDate()+1); var S=sesiones().filter(function(s){ return s.at>=t0&&s.at<b.getTime(); }), P=planDe(d).filter(function(E){ return !S.some(function(s){ return s.id===E.id; }); }), x=el('div','fd'+(d===hoyN()?' hoy':''));
    x.appendChild(el('b','',LT[d])); x.appendChild(el('span','',String(a.getDate()))); var ic=el('div','fdi'), bl=[]; S.forEach(function(s){ s.b.forEach(function(k){ if(bl.indexOf(k)<0) bl.push(k); }); });
    bl.forEach(function(k){ ic.insertAdjacentHTML('beforeend',svg(BLOQUES[k].ico,'on')); }); if(t0>=ini) P.forEach(function(E){ if(bl.indexOf(E.b)<0) ic.insertAdjacentHTML('beforeend',svg(BLOQUES[E.b].ico)); }); x.appendChild(ic);
    x.setAttribute('role','img'); x.setAttribute('aria-label',DL[d]+' '+a.getDate()+': '+(S.length?'hecho '+S.map(function(s){ return s.t; }).join(', '):P.length&&t0>=ini?'toca '+P.map(function(E){ return E.t; }).join(', '):'nada')); w.appendChild(x); })(d);
  vista.appendChild(w); vista.appendChild(pintaBloques());
  var ed=el('details','fplan'), su=el('summary','',plan?'Cambiar mi semana':'Planificar mi semana'); ed.appendChild(su); ed.open=!!st.edita; ed.ontoggle=function(){ st.edita=ed.open; };
  ed.appendChild(el('p','fnota','Elige qué toca cada día y aquí te saldrá al abrir. Hay sitio para dos entrenos al día.'));
  DL.forEach(function(n,d){ var r=el('div','fpd'); r.appendChild(el('b','',n)); [0,1].forEach(function(j){ var s=el('select','sel fsel'); s.id='plan-'+d+'-'+j; s.setAttribute('aria-label',n+(j?', segundo entreno':', entreno')); s.appendChild(new Option(j?'Nada más':'Descanso','')); Object.keys(BLOQUES).forEach(function(k){ var g=el('optgroup'); g.label=BLOQUES[k].t; ENTRENOS.forEach(function(E){ if(E.b===k) g.appendChild(new Option(E.t+(E.sg?' (sin agarre)':''),E.id)); }); s.appendChild(g); }); s.value=(st.plan[d]||[])[j]||''; if(s.selectedIndex<0) s.value='';
      s.onchange=function(){ var a=[r.querySelectorAll('select')[0].value,r.querySelectorAll('select')[1].value].filter(Boolean); if(a.length) st.plan[d]=a; else delete st.plan[d]; guardaPlan(); s.blur(); pinta(); }; r.appendChild(s); }); ed.appendChild(r); });
  vista.appendChild(ed); }
function pintaBloques(){ var bs=el('div','fbs'); bs.setAttribute('role','group'); bs.setAttribute('aria-label','Bloques');
  Object.keys(BLOQUES).forEach(function(k){ var B=BLOQUES[k], n=semana(k), x=bt('fb',null,function(){ st.b=k; st.v='entrenos'; save(); pinta(); }); if(st.v==='entrenos') x.setAttribute('aria-pressed',String(k===st.b)); x.innerHTML=svg(B.ico);
    x.appendChild(el('b','',B.t)); x.appendChild(el('span','',n+' de '+B.meta+' esta semana'));
    var c=el('i','fbelt'); c.setAttribute('aria-hidden','true'); var p=el('i','fpunta'); for(var i=0;i<B.meta;i++) p.appendChild(el('i',i<n?'on':'')); c.appendChild(p); x.appendChild(c); bs.appendChild(x); }); return bs; }

/* ---------- Entrenos ---------- */
var det;
function vEntrenos(){ vista.appendChild(grupo([[false,'Todos los entrenos'],[true,'Sin agarre']],!!st.sg,function(v){ st.sg=v; save(); pinta(); },'Qué entrenos ver','fsg')); if(st.sg) vista.appendChild(el('p','fnota fsgn','Entrenos que no te hacen cerrar la mano. Los que sí la cargan lo avisan. Elige el que quieras, en el orden que quieras. Si algo te molesta en el dedo, sáltalo.')); vista.appendChild(pintaBloques()); var b=st.b, lista=ENTRENOS.filter(function(e){ return e.b===b&&(st.sg?e.sg||e.sgt:!e.sg); }), sel=lista.some(function(e){ return e.id===st.sel[b]; })?st.sel[b]:lista[0].id, cu=el('div','fcuerpo'), ses=el('div','fses'), mix=lista.some(function(e){ return e.hv; }); ses.setAttribute('role','group'); ses.setAttribute('aria-label','Entrenos');
  lista.forEach(function(e,i){ if(mix&&(!i||!!lista[i-1].hv!==!!e.hv)) ses.appendChild(el('h4','fgr',e.hv?'Mis rutinas':'First Sip')); var x=bt('fsb',null,function(){ st.sel[b]=e.id; save(); pinta(); }); x.setAttribute('aria-pressed',String(e.id===sel)); x.appendChild(el('b','',e.t)); var u=ultimo(e.id); x.appendChild(el('span','',e.min+' min · '+(st.sg&&e.mano?'carga la mano':u?hace(u.at):'sin hacer'))); ses.appendChild(x); });
  det=el('div','fdet'); cu.appendChild(ses); cu.appendChild(det); if(b==='movi'){ if(!st.sg) vista.appendChild(pauta()); vista.appendChild(guia()); } vista.appendChild(cu); detalle(POR[sel]); var a=ses.querySelector('[aria-pressed="true"]'); if(a&&ses.scrollWidth>ses.clientWidth) ses.scrollLeft=a.offsetLeft-ses.offsetLeft-60; }
/* pauta de cadera: 8 semanas. El inicio va en st.plan.cad (un lunes), así se guarda con el plan */
// guía de movilidad: cuánto, con qué carga y cuándo
var GUIA=[
  ['Cuánto',[['A la semana','Unos 60 min en 4 ratos: 2 fuertes y 2 flojos.'],['Por músculo','Hasta 4 min por sesión y 10 min por semana. Más no mejora más.'],['Intensidad','6 o 7 de 10. Llegar al dolor no aporta nada.'],['Plazo','8 semanas. Hazte una foto al empezar y otra al acabar.']]],
  ['Con qué carga',[['Fuerte, 20 min','Cadera con carga A o B. 2 o 3 series de 5 a 8, bajando en 3 s. Que te sobren 2 o 3 repeticiones.'],['Flojo, 10 min','Cadera después del tatami. 2 × 60 s por zona, respirando tranquilo.'],['Subir peso','Solo si bajas igual de abajo.'],['Cada cuarta semana','La mitad de series.'],['Si llegas cargado','Cambia el fuerte por el flojo.']]],
  ['Cuándo',[['Antes de pesas','3 a 5 min en movimiento.'],['Después de pesas','El fuerte, mejor el día de pierna.'],['Antes de BJJ o MMA','5 min: 90/90, cosaca y zancada con giro. Nada quieto más de 60 s por músculo: quita fuerza.'],['Después de BJJ o MMA','10 min flojos.'],['Día libre','Fuerte o flojo, tras 5 min de calentar.'],['Evita','El fuerte justo antes de luchar o la víspera de competir.']]],
  ['Qué trabajar',[['Cadera','Rotación y aductores primero, por la guardia. Luego flexores e isquios.'],['General','10 min, 2 días: espalda alta, hombros y tobillos.'],['Para','Si notas un pinchazo en la ingle o dolor en la rodilla. Si se repite, que te lo mire un fisio.']]]];
function guia(){ var d=el('details','fgui'); d.open=!!st.guia; d.ontoggle=function(){ st.guia=d.open; save(); }; d.appendChild(el('summary','','Cómo mejorar la movilidad')); var g=el('div','fgug');
  GUIA.forEach(function(s){ var c=el('section'), dl=el('dl'); c.appendChild(el('h4','',s[0])); s[1].forEach(function(x){ var q=el('div'); q.appendChild(el('dt','',x[0])); q.appendChild(el('dd','',x[1])); dl.appendChild(q); }); c.appendChild(dl); g.appendChild(c); }); d.appendChild(g);
  var f=el('p','fnota','Los topes de minutos y el aviso de los 60 s salen de estudios ('); [['Ingram 2024','https://pubmed.ncbi.nlm.nih.gov/39614059/'],['Chaabene 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6895680/']].forEach(function(x,i){ if(i) f.appendChild(document.createTextNode(' y ')); var a=el('a','',x[0]); a.href=x[1]; a.target='_blank'; a.rel='noopener'; f.appendChild(a); }); f.appendChild(document.createTextNode('). El resto es criterio de entrenador.')); d.appendChild(f); return d; }
var PAUTA=[['movi-cadera',1],['movi-cadera-b',1],['movi-cadera-c',2]];
function pauta(){ var c=el('section','fpau'), t0=st.plan.cad, h=el('div','fpah'), n=t0?Math.round((lunes()-t0)/(7*DIA))+1:0; c.setAttribute('aria-label','Pauta de cadera'); c.appendChild(h);
  function boton(x){ return bt('btn',x,function(){ var d=new Date(lunes()); if(hoyN()>2) d.setDate(d.getDate()+7); st.plan.cad=d.getTime(); guardaPlan(); pinta(); }); }
  if(!t0||n>8){ h.appendChild(el('h3','',t0?'Ocho semanas de cadera, hechas':'Pauta de cadera: 8 semanas')); h.appendChild(el('p','',t0?'Repite la foto en cosaca, pancake y mariposa y compárala con la primera.':'Una hora a la semana en cuatro ratos: A, B y dos de estirar después del tatami.')); c.appendChild(boton(t0?'Empezar otra vez':'Empezar')); return c; }
  h.appendChild(el('h3','',n<1?'Cadera: empiezas el '+new Date(t0).toLocaleDateString('es-ES',{weekday:'long',day:'numeric'}):'Cadera: semana '+n+' de 8'));
  h.appendChild(el('p','',n<2?'Hazte la foto de partida en cosaca, pancake y mariposa. Poco peso y busca profundidad.':n===2?'Poco peso y busca profundidad.':n===4||n===8?'Semana suave: la mitad de series. Y toca foto: cosaca, pancake y mariposa. Si no ves cambio, añade un rato más de estirar.':'Sube peso solo si bajas igual de abajo.'));
  var g=el('div','fpag'), S=sesiones(), l=lunes(); PAUTA.forEach(function(p){ var E=POR[p[0]], k=S.filter(function(s){ return s.at>=l&&s.id===E.id; }).length, x=bt('fpai'+(k>=p[1]?' ok':''),null,function(){ abre(E); }); x.appendChild(el('b','',E.t)); x.appendChild(el('span','',(k>=p[1]?'✓ ':'')+k+' de '+p[1]+' esta semana')); g.appendChild(x); }); c.appendChild(g);
  var ya=false, q=bt('fmb','Dejar la pauta',function(){ if(!ya){ ya=true; q.textContent='Sí, dejarla'; return; } delete st.plan.cad; guardaPlan(); pinta(); }); c.appendChild(q); return c; }
function txt(e){ return (e.seg?seg(e.seg):e.r+(e.s===1&&/^\d+$/.test(e.r)?' veces':''))+(e.lado?' por lado':''); }
function unidad(e){ return e.seg?null:/\d\s*m$/.test(e.r)?'m':/máximo/.test(e.r)?'s':/min|rondas/.test(e.r)?null:'r'; }
function nivel(e){ return e.niv?Object.assign({},e,e.niv[st.nv]||e.niv[0]):e; }
function conKg(E){ return E.ej.some(function(e){ return e.kg; }); }
function plan1(e){ var n=parseInt(e.r,10); return n>0?n:null; }
function detalle(E){
  det.textContent=''; var h=curso(E.id), casa=!!st.casa, conCasa=E.ej.some(function(e){ return e.casa; });
  var top=el('div','fdt'), a=el('div'); a.appendChild(el('h3','',E.t)); a.appendChild(el('p','',E.foco+' · '+E.min+' min')); top.appendChild(a);
  if(conCasa) top.appendChild(grupo([[false,'Gimnasio'],[true,'En casa']],casa,function(v){ st.casa=v; save(); pinta(); },'Dónde entrenas','fseg'));
  det.appendChild(top);
  if(st.sg&&E.mano) det.appendChild(el('p','fav mal','Esta carga la mano. Con el dedo mal, déjala para cuando se te cure.'));
  if(E.antes){ var P=POR[E.antes], q=el('p','fplt','Pliometría que toca: '); q.appendChild(bt('fmb',P.t,function(){ abre(P); })); if(P.mano&&st.sg) q.appendChild(document.createTextNode('(carga la mano)')); det.appendChild(q); }
  if(E.seq){ var nv=el('div','fnv'); nv.appendChild(grupo([[0,'Nivel 1'],[1,'Nivel 2'],[2,'Nivel 3']],st.nv,function(v){ st.nv=v; save(); pinta(); },'Nivel')); nv.appendChild(el('p','','30 s de ejercicio y 30 s de descanso. '+['Empieza aquí 3 semanas.','Pasa aquí cuando en el nivel 1 la última serie salga igual de alta que la primera.','Solo si el nivel 2 te sale limpio y sin molestias. Quédate 3 semanas.'][st.nv])); det.appendChild(nv); }
  if(E.timer) det.appendChild(bt('btn ftimer','Abrir en el timer',function(){ alTimer(E); }));
  if(filaRon(E)>=0){ var m=marcados(E).length, N=E.ej[filaRon(E)].s, c=el('div','fcont'), c1=el('div','fhoy'); c1.appendChild(el('b','',String(m))); c1.appendChild(el('span','','de '+N+' intervalos')); c.appendChild(c1);
    [[sumaRon(E.id,lunes()),'esta semana'],[sumaRon(E.id),'en total']].forEach(function(x){ var q=el('div'); q.appendChild(el('b','',String(x[0]))); q.appendChild(el('span','',x[1])); c.appendChild(q); }); det.appendChild(c); }
  // hoja de solo lectura, numerada en el orden en que se hace. Las superseries («Superserie A1», «A2») y los circuitos (cir) van en un mismo número: 2A, 2B
  var ol=el('ol','fej'), G=[], dsc=function(x){ return x%60===0||x>=120?num(x/60)+' min':x+' s'; };
  E.ej.forEach(function(e0,i){ var alt=casa&&e0.casa, e=alt?Object.assign({s:e0.s,desc:e0.desc,ron:e0.ron},e0.casa):Object.assign({},nivel(e0)), m=/\s*Superserie ([A-Z])\d\.?\s*/.exec(e0.nota||''), g=i<E.cir?'cir':m?m[1]:'', u=G[G.length-1]; if(m&&!alt) e.nota=e.nota.replace(m[0],' ').trim().replace(/\.$/,''); if(g&&u&&u.g===g) u.L.push(e); else G.push({g:g,L:[e]}); });
  G.forEach(function(q,n){ var v=q.L.length>1, li=el('li',v?'fgru':''), des=Math.max.apply(null,q.L.map(function(e){ return e.desc||0; }));
    if(v){ var c=el('p','fgc'); c.appendChild(el('b','',(n+1)+'. '+(q.g==='cir'?'Circuito':'Superserie'))); c.appendChild(document.createTextNode((q.g==='cir'?q.L[0].s+' rondas, una serie de cada':'Una serie de cada, sin parar')+(des?'. Luego descansa '+dsc(des)+' y repite':''))); li.appendChild(c); }
    q.L.forEach(function(e,k){ var r=el('div','fli'), inf=el('div','fin'), fo=fotos(e.n,e.t); r.appendChild(el('span','fnm',(n+1)+(v?String.fromCharCode(65+k):'')));
      if(fo.length){ var th=bt('fth',null,function(){ ver(e,fo,th); }), im=el('img'); th.setAttribute('aria-label','Ver el dibujo en grande: '+e.n); im.alt=''; im.loading='lazy'; im.width=84; im.height=60; im.src=fo[0]; th.appendChild(im); r.appendChild(th); }
      inf.appendChild(el('b','',e.n)); inf.appendChild(el('strong','fdo',(e.s>1&&!e.ron?e.s+' × ':'')+txt(e)));
      if(e.int){ var it=el('span','fint i'+e.int); it.innerHTML='<i></i><i></i><i></i>'; it.appendChild(document.createTextNode('Intensidad '+['baja','media','máxima'][e.int-1])); inf.appendChild(it); }
      var d=[e.desc&&!v&&!E.seq?'Descanso '+dsc(e.desc):'',e.nota||''].filter(Boolean).join('. '); if(d) inf.appendChild(el('span','fpr',d));
      var su=!casa&&!E.cir&&susti(e); if(su){ var fs=fotos(su.n), sb=bt('fsu',null,function(){ ver(su,fs,sb); }), si=el('img'), sx=el('span'); si.src=fs[0]; si.alt=''; si.loading='lazy'; si.width=56; si.height=42; sx.appendChild(el('i','','Si está ocupado')); sx.appendChild(el('b','',su.n)); var dd=txt(su)!==txt(e)&&txt(su)?(su.s>1&&!su.ron?su.s+' × ':'')+txt(su):'', nn=[dd,su.nota||''].filter(Boolean).join('. '); if(nn) sx.appendChild(el('span','',nn)); sb.appendChild(si); sb.appendChild(sx); inf.appendChild(sb); }
      r.appendChild(inf); li.appendChild(r); }); ol.appendChild(li); });
  det.appendChild(ol);
  if(E.b==='movi'&&conKg(E)) det.appendChild(el('p','fnota','Empieza ligero y sube peso solo si llegas igual de abajo. Tiene que tirar, no doler.'));
  else if(E.ej.some(function(e){ return /RPE/.test(e.nota||''); })) det.appendChild(el('p','fnota','RPE 7 es dejarte unas 3 repeticiones; RPE 8, unas 2.'));
  else if(E.seq) det.appendChild(el('p','fnota','El timer cuenta 3 min para calentar y luego te va diciendo ejercicio y serie. Calienta con trote, movilidad y dos series suaves. Haz las repeticiones que pone y respira lo que quede hasta los 30 s: si bajas de altura o velocidad, para.'));
  else if(E.b==='movi') det.appendChild(el('p','fnota','Tiene que tirar, no doler.'));
  var pie=el('div','fpie'); pie.appendChild(bt('btn ghost','Marcar como hecho',function(){ termina(E,casa&&conCasa); }));
  det.appendChild(pie); }

/* ---------- ver el ejercicio en grande, con tus últimas veces ---------- */
var dlg=el('dialog','fver'); document.body.appendChild(dlg);
function cabD(t){ dlg.textContent=''; var h=el('div','fvh'); h.appendChild(el('h3','',t)); var x=bt('icon plx','✕',function(){ dlg.close(); }); x.setAttribute('aria-label','Cerrar'); h.appendChild(x); dlg.appendChild(h); dlg.onclick=function(q){ if(q.target===dlg) dlg.close(); }; }
function ver(e,fo,desde){ cabD(e.n); var g=el('div','fvi'), m=el('img'); m.src=fo[0]; m.alt=e.n; g.appendChild(m); dlg.appendChild(g);
  var p=el('p'); p.appendChild(el('strong','',(e.s>1&&!e.ron?e.s+' × ':'')+txt(e))); if(e.nota) p.appendChild(document.createTextNode(' · '+e.nota)); dlg.appendChild(p);
  var V=veces(e).slice(0,5); if(V.length){ dlg.appendChild(el('h4','','Tus últimas veces')); var ul=el('ul','fuv'); V.forEach(function(v){ var li=el('li'); li.appendChild(el('span','',fechaC(v.at))); li.appendChild(el('b','',v.ss.map(serieTxt).join(' · '))); ul.appendChild(li); }); dlg.appendChild(ul); dlg.appendChild(bt('btn ghost','Ver progreso',function(){ dlg.close(); st.pe=H.clave(e); ve('progreso'); })); }
  dlg.onclose=function(){ if(desde&&desde.isConnected) desde.focus({preventScroll:true}); }; dlg.showModal(); }
function fechaC(t){ var d=new Date(t), y=d.getFullYear()!==new Date().getFullYear(); return d.toLocaleDateString('es-ES',y?{day:'numeric',month:'short',year:'numeric'}:{weekday:'short',day:'numeric',month:'short'}); }

/* ---------- terminar ---------- */
function registro(E,casa){ var h=curso(E.id), algo=Object.keys(h.ok).length, out=[]; E.ej.forEach(function(e0,i){ var alt=casa&&e0.casa, e=alt?Object.assign({s:e0.s},e0.casa):e0, k=i+(alt?'c':''), un=unidad(e), ns=h.v[k+'.n']||e.s, ss=[]; for(var j=0;j<ns;j++){ if(algo&&!h.ok[k+'.'+j]) continue; var v=h.v[k+'.'+j]||{}, o={}, c=parseFloat(v.c), g=parseFloat(v.k); if(g>0) o.k=g; if(e.seg) o.s=e.seg; else if(un==='r') o.r=Math.round(c>0?c:plan1(e)||0)||undefined; else if(un) { c=c>0?c:un==='m'?plan1(e):0; if(c) o[un]=Math.round(c); } ss.push(o); }
    if(ss.length){ var x={n:e.n,ss:ss}; if(e.t) x.t=e.t; out.push(x); } }); return out; }
function records(ej){ var R=[]; ej.forEach(function(e){ var las=H.LASTRE[H.clave(e)], val=function(s){ return las?(s.k||0):unoRM(s); }, me=null, mv=0; e.ss.forEach(function(s){ var v=val(s); if(v>mv){ mv=v; me=s; } }); if(!me) return; var ant=0, as=null; veces(e).forEach(function(v){ v.ss.forEach(function(s){ var x=val(s); if(x>ant){ ant=x; as=s; } }); }); if(as&&mv>ant+.01) R.push(e.n+': '+serieTxt(me)+' (antes, '+serieTxt(as)+')'); }); return R; }
function termina(E,casa){ var h=curso(E.id), at=Date.now(), ini=h.ini&&at-h.ini>12e4&&at-h.ini<5*36e5?h.ini:at-E.min*6e4, l={k:at.toString(36)+Math.random().toString(36).slice(2,6),id:E.id,at:at,ini:ini,t:E.t,casa:!!casa}, fr=filaRon(E), tocado=Object.keys(h.ok).length, R=[]; if(fr>=0) l.ron=tocado?marcados(E).length:E.ej[fr].s;
  if(tocado&&(E.b==='pesas'||conKg(E))){ l.ej=registro(E,casa); R=records(l.ej); }
  st.log.push(l); if(st.log.length>800) st.log=st.log.slice(-800); delete st.hoy[E.id]; gen++; save(); subir(l); para(); pinta(); var B=BLOQUES[E.b], sem=B.t+': '+semana(E.b)+' de '+B.meta+' esta semana';
  if(!l.ej||!tocado){ toast(E.t+' hecho'+(l.ron?': '+l.ron+' intervalos':'')+'. '+sem); return; }
  cabD(E.t+', hecho'); var n=el('div','fres'), kv=volumen(l.ej); [[Math.round((at-ini)/6e4),'minutos'],[l.ej.reduce(function(t,e){ return t+e.ss.length; },0),'series']].concat(kv?[[miles(kv),'kg movidos']]:[]).forEach(function(x){ var d=el('div'); d.appendChild(el('b','',String(x[0]))); d.appendChild(el('span','',x[1])); n.appendChild(d); }); dlg.appendChild(n);
  if(R.length){ dlg.appendChild(el('h4','',R.length>1?'Marcas nuevas':'Marca nueva')); var ul=el('ul','frec'); R.forEach(function(r){ ul.appendChild(el('li','',r)); }); dlg.appendChild(ul); } dlg.appendChild(el('p','',sem));
  var pi=el('div','fpie'); pi.appendChild(bt('btn','Listo',function(){ dlg.close(); })); pi.appendChild(bt('btn ghost','Deshacer',function(){ dlg.close(); borra(l,h); })); dlg.appendChild(pi); dlg.onclose=null; dlg.showModal(); }
function borra(l,h){ st.log=st.log.filter(function(x){ return x!==l&&x.k!==l.k; }); if(h){ st.hoy[l.id]=h; } gen++; save(); if(nube) nube.doc('fis-'+l.k).delete().catch(function(){}); pinta(); toast('Entreno quitado'); }

/* ---------- Progreso ---------- */
function vacio(t){ var v=el('div','fvac'); v.appendChild(el('p','',t)); if(!hv.at) v.appendChild(bt('btn','Traer mis entrenos de Hevy',function(){ abreHevy(); })); vista.appendChild(v); }
var RANGOS=[[90,'3 meses'],[365,'1 año'],[0,'Todo']];
function vProgreso(){ var S=sesiones(); if(!S.length) return vacio('Aquí verás cómo suben tus marcas en cuanto tengas entrenos apuntados.');
  // entrenos por semana
  var l0=lunes(), W=[]; for(var i=11;i>=0;i--){ var d=new Date(l0); d.setDate(d.getDate()-7*i); var f=new Date(d); f.setDate(f.getDate()+7); var x=S.filter(function(s){ return s.at>=d.getTime()&&s.at<f.getTime(); }); W.push({d:d.getTime(),n:x.length,kg:x.reduce(function(t,s){ return t+volumen(s.ej); },0)}); }
  var C={}; S.forEach(function(s){ s.ej.forEach(function(e){ if(!e.ss.some(function(y){ return y.k||y.r||y.s&&!/pliom|estir/.test(H.norm(e.n)); })) return; var c=H.clave(e); C[c]=C[c]||{c:c,n:e.n,x:0}; C[c].x++; }); });
  FIJOS.forEach(function(E){ E.ej.forEach(function(e){ var c=H.clave(e); if(C[c]&&E.b==='pesas') C[c].n=e.n; }); });
  var L=Object.keys(C).map(function(k){ return C[k]; }).sort(function(a,b){ return b.x-a.x; });
  if(L.length){ if(!C[st.pe]) st.pe=(L.find(function(q){ return veces(clv(q)).some(function(v){ return v.ss.some(function(s){ return s.k&&s.r; }); }); })||L[0]).c;
    var p=el('div','fpan'), h=el('div','fph'), s=el('select','sel fsel'); s.id='fpe'; s.setAttribute('aria-label','Ejercicio'); L.forEach(function(q){ s.appendChild(new Option(q.n+' ('+q.x+')',q.c)); }); s.value=st.pe; s.onchange=function(){ st.pe=s.value; save(); s.blur(); pinta(); }; h.appendChild(s); st.pr=st.pr==null?365:st.pr; h.appendChild(grupo(RANGOS,st.pr,function(v){ st.pr=v; save(); pinta(); },'Periodo')); p.appendChild(h); vista.appendChild(p); marcas(p,C[st.pe]); }
  var p2=el('div','fpan'); p2.appendChild(el('h3','','Entrenos por semana')); var g2=el('div','fgraf'); p2.appendChild(g2); vista.appendChild(p2); barras(g2,W);
  tabla(p2,['Semana del','Entrenos','Kilos movidos'],W.slice().reverse().map(function(w){ return [fechaC(w.d).replace(/^\S+,? /,''),w.n,w.kg?miles(w.kg)+' kg':'–']; })); }
function clv(q){ return q.c.indexOf('n:')===0?{n:q.c.slice(2)}:{t:q.c}; }
function marcas(p,q){ var las=H.LASTRE[q.c], V=veces(clv(q)), ks=V.some(function(v){ return v.ss.some(function(s){ return s.k; }); }), M=ks?(las?[['k','Lastre'],['r','Repeticiones']]:[['k','Peso máximo'],['e','1RM estimado']]):V.some(function(v){ return v.ss.some(function(s){ return s.r; }); })?[['r','Repeticiones']]:[['s','Tiempo']], m=M.some(function(x){ return x[0]===st.pm; })?st.pm:M[0][0];
  var val=function(s){ return m==='e'?unoRM(s):s[m]||0; }, un=m==='r'?'reps':m==='s'?'s':'kg', de=st.pr?Date.now()-st.pr*DIA:0, D=[], mejor=null;
  V.slice().reverse().forEach(function(v){ var b=null, bv=0; v.ss.forEach(function(s){ var x=val(s); if(x>bv||x===bv&&b&&(s.r||0)>(b.r||0)){ bv=x; b=s; } }); if(!b||!bv) return; if(!mejor||bv>mejor.v) mejor={v:bv,s:b,at:v.at}; if(v.at>=de) D.push({at:v.at,v:bv,s:b,t:v.t}); });
  if(!mejor){ p.appendChild(el('p','fnota','Este ejercicio aún no tiene números que comparar.')); return; }
  var r=el('div','fres'), dato=function(b,s){ var d=el('div'); d.appendChild(el('b','',b)); d.appendChild(el('span','',s)); r.appendChild(d); };
  dato((m==='s'?seg(mejor.v):num(mejor.v)+' '+un),'mejor marca, '+fechaC(mejor.at)+(m==='e'?' ('+serieTxt(mejor.s)+')':m==='k'&&mejor.s.r?', '+mejor.s.r+' reps':'')); if(D.length>1){ var df=D[D.length-1].v-D[0].v; dato(Math.abs(df)<.05?'Igual':(df>0?'+':'−')+num(Math.abs(df))+' '+un,'desde '+fechaC(D[0].at)); } p.appendChild(r);
  if(M.length>1) p.appendChild(grupo(M,m,function(v){ st.pm=v; save(); pinta(); },'Qué comparar'));
  var g=el('div','fgraf'); p.appendChild(g); if(D.length>1) linea(g,D,un); else g.appendChild(el('p','fnota',D.length?'Solo hay un día en este periodo. Prueba con uno más largo.':'No hay entrenos en este periodo. Prueba con uno más largo.'));
  if(D.length) tabla(p,['Día','Mejor serie'].concat(m==='e'?['1RM est.']:[]),D.slice().reverse().map(function(d){ return [fechaC(d.at),serieTxt(d.s)].concat(m==='e'?[num(d.v)+' kg']:[]); })); }
function tabla(p,cab,F){ var d=el('details','ftab2'); d.appendChild(el('summary','','Ver en tabla')); var t=el('table'), h=el('tr'); cab.forEach(function(c){ var x=el('th','',c); x.scope='col'; h.appendChild(x); }); var th=el('thead'), tb=el('tbody'); th.appendChild(h); t.appendChild(th); F.forEach(function(f){ var r=el('tr'); f.forEach(function(c){ r.appendChild(el('td','',String(c))); }); tb.appendChild(r); }); t.appendChild(tb); d.appendChild(t); p.appendChild(d); }
function S(t,a,x){ var n=document.createElementNS('http://www.w3.org/2000/svg',t); for(var k in a) n.setAttribute(k,a[k]); if(x!=null) n.textContent=x; return n; }
function pasos(a,b){ var r=(b-a)||1, e=Math.pow(10,Math.floor(Math.log10(r/3))), s=[1,2,5,10].map(function(x){ return x*e; }).find(function(x){ return r/x<=4; })||e*10, o=[], y=Math.floor(a/s)*s; for(;y<b+s*.999;y+=s) o.push(Math.round(y*100)/100); return o; }
function burbuja(g){ var t=el('div','ftip'); t.hidden=true; g.appendChild(t); return function(x,y,a,b){ if(a==null){ t.hidden=true; return; } t.hidden=false; t.textContent=''; t.appendChild(el('b','',a)); t.appendChild(el('span','',b)); var w=t.offsetWidth; t.style.left=Math.max(0,Math.min(g.clientWidth-w,x-w/2))+'px'; t.style.top=Math.max(0,y-t.offsetHeight-12)+'px'; }; }
function linea(g,D,un){ var w=Math.max(260,g.clientWidth), h=220, l=44, r=16, t=34, b=26, v=D.map(function(d){ return d.v; }), T=pasos(Math.max(0,Math.min.apply(null,v)*.97),Math.max.apply(null,v)), y0=T[0], y1=T[T.length-1], x0=D[0].at, x1=D[D.length-1].at, X=function(a){ return l+(a-x0)/(x1-x0||1)*(w-l-r); }, Y=function(a){ return h-b-(a-y0)/(y1-y0||1)*(h-t-b); }, s=S('svg',{viewBox:'0 0 '+w+' '+h,width:w,height:h,role:'img',tabindex:0,'aria-label':'Evolución: de '+num(v[0])+' a '+num(v[v.length-1])+' '+un+' en '+D.length+' entrenos. Flechas para recorrerlos'});
  T.forEach(function(k){ s.appendChild(S('path',{d:'M'+l+' '+Y(k)+'H'+(w-r),class:'gr'})); s.appendChild(S('text',{x:l-8,y:Y(k)+4,'text-anchor':'end'},num(k))); });
  var n=Math.min(4,Math.floor(w/110)); for(var i=0;i<=n;i++){ var a=x0+(x1-x0)*i/n; s.appendChild(S('text',{x:X(a),y:h-6,'text-anchor':i===0?'start':i===n?'end':'middle'},new Date(a).toLocaleDateString('es-ES',x1-x0>300*DIA?{month:'short',year:'2-digit'}:{day:'numeric',month:'short'}))); }
  s.appendChild(S('polyline',{points:D.map(function(d){ return X(d.at).toFixed(1)+','+Y(d.v).toFixed(1); }).join(' '),class:'li'})); var c=S('path',{class:'cr',d:''}); s.appendChild(c);
  if(D.length<=40) D.forEach(function(d){ s.appendChild(S('circle',{cx:X(d.at),cy:Y(d.v),r:4,class:'pt'})); }); var u=D[D.length-1], pf=S('circle',{cx:X(u.at),cy:Y(u.v),r:5.5,class:'pt'}); s.appendChild(pf); s.appendChild(S('text',{x:w-r,y:Y(u.v)-12,'text-anchor':'end',class:'va'},num(u.v)+' '+un)); g.appendChild(s);
  var tip=burbuja(g), pos=D.length-1; function pon(i){ pos=i; var d=D[i]; c.setAttribute('d','M'+X(d.at)+' '+t+'V'+(h-b)); pf.setAttribute('cx',X(d.at)); pf.setAttribute('cy',Y(d.v)); tip(X(d.at),Y(d.v),serieTxt(d.s)+(un==='kg'&&d.s.k!==d.v?' → '+num(d.v)+' kg':''),fechaC(d.at)+' · '+d.t); }
  function fuera(){ c.setAttribute('d',''); pf.setAttribute('cx',X(u.at)); pf.setAttribute('cy',Y(u.v)); tip(); }
  s.onpointermove=s.onpointerdown=function(e){ var x=e.clientX-s.getBoundingClientRect().left, m=0; D.forEach(function(d,i){ if(Math.abs(X(d.at)-x)<Math.abs(X(D[m].at)-x)) m=i; }); pon(m); }; s.onpointerleave=function(e){ if(e.pointerType==='mouse') fuera(); }; s.onblur=fuera; s.onkeydown=function(e){ var q=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0; if(q){ e.preventDefault(); pon(Math.max(0,Math.min(D.length-1,pos+q))); } }; }
function barras(g,W){ var w=Math.max(260,g.clientWidth), h=170, l=28, r=4, t=24, b=26, mx=Math.max(4,Math.max.apply(null,W.map(function(x){ return x.n; }))), T=pasos(0,mx).filter(function(k){ return k%1===0; }), y1=T[T.length-1], bw=(w-l-r)/W.length, an=Math.min(24,bw-6), Y=function(a){ return h-b-a/y1*(h-t-b); }, s=S('svg',{viewBox:'0 0 '+w+' '+h,width:w,height:h,role:'img','aria-label':'Entrenos de las últimas 12 semanas: '+W.map(function(x){ return x.n; }).join(', ')}), tip;
  T.forEach(function(k){ s.appendChild(S('path',{d:'M'+l+' '+Y(k)+'H'+(w-r),class:'gr'})); s.appendChild(S('text',{x:l-8,y:Y(k)+4,'text-anchor':'end'},String(k))); });
  W.forEach(function(x,i){ var c=l+bw*i+bw/2, y=Y(x.n), z=h-b, a=an/2, q=Math.min(4,z-y); if(x.n) s.appendChild(S('path',{d:'M'+(c-a)+' '+z+'V'+(y+q)+'q0 '+-q+' '+q+' '+-q+'H'+(c+a-q)+'q'+q+' 0 '+q+' '+q+'V'+z+'Z',class:i===W.length-1?'ba ah':'ba'})); if(i%Math.ceil(56/bw)===0&&i<W.length-1||i===W.length-1&&(W.length-1)%Math.ceil(56/bw)===0) s.appendChild(S('text',{x:c,y:h-6,'text-anchor':'middle'},new Date(x.d).toLocaleDateString('es-ES',{day:'numeric',month:'short'})));
    if(i===W.length-1&&x.n) s.appendChild(S('text',{x:c,y:y-7,'text-anchor':'middle',class:'va'},String(x.n)));
    var hit=S('rect',{x:l+bw*i,y:0,width:bw,height:h,fill:'transparent'}); hit.onpointerenter=hit.onpointerdown=function(){ tip(c,y,x.n+(x.n===1?' entreno':' entrenos'),'Semana del '+new Date(x.d).toLocaleDateString('es-ES',{day:'numeric',month:'short'})+(x.kg?' · '+miles(x.kg)+' kg':'')); }; hit.onpointerleave=function(e){ if(e.pointerType==='mouse') tip(); }; s.appendChild(hit); }); g.appendChild(s); tip=burbuja(g); }
var anchoV=0; addEventListener('resize',function(){ if(innerWidth!==anchoV&&location.hash==='#fisico'&&st.v==='progreso') pinta(); anchoV=innerWidth; });

/* ---------- Historial ---------- */
var tope=20;
function vHistorial(){ var L=sesiones(), mes=''; if(!L.length) return vacio('Aún no hay entrenos. Los que termines aquí y los que traigas de Hevy saldrán juntos.');
  var c=el('div','fhis'); L.slice(0,tope).forEach(function(s){ var m=new Date(s.at).toLocaleDateString('es-ES',{month:'long',year:'numeric'}); if(m!==mes){ mes=m; c.appendChild(el('h3','',m.charAt(0).toUpperCase()+m.slice(1))); }
    var d=el('details','fh1'), u=el('summary'), i=el('span','fhic'); i.innerHTML=s.b.map(function(b){ return svg(BLOQUES[b].ico); }).join(''); u.appendChild(i); var x=el('span','fhx'); x.appendChild(el('b','',s.t)); var kv=volumen(s.ej), ns=s.ej.reduce(function(t,e){ return t+e.ss.length; },0); x.appendChild(el('span','',fechaC(s.at)+' · '+Math.max(1,Math.round((s.at-s.ini)/6e4))+' min'+(s.ron?' · '+s.ron+' intervalos':ns?' · '+ns+(ns===1?' serie':' series'):'')+(kv?' · '+miles(kv)+' kg':''))); u.appendChild(x); u.appendChild(el('small','',s.src==='h'?'Hevy':'First Sip')); d.appendChild(u);
    d.ontoggle=function(){ if(!d.open||d.children.length>1) return; var ul=el('ul','fuv'); s.ej.forEach(function(e){ var li=el('li'); li.appendChild(el('span','',e.n)); li.appendChild(el('b','',e.ss.map(function(y){ return (y.w?'cal. ':'')+serieTxt(y); }).join(' · '))); ul.appendChild(li); }); if(!s.ej.length) ul.appendChild(el('li','','Hecho, sin series apuntadas')); d.appendChild(ul); if(s.src==='f') d.appendChild(bt('btn ghost fqu','Quitar este entreno',function(){ borra(s.l); })); };
    c.appendChild(d); });
  if(L.length>tope) c.appendChild(bt('btn ghost',(L.length-tope>1?'Ver más (quedan '+(L.length-tope)+')':'Ver uno más'),function(){ tope+=30; pinta(); })); vista.appendChild(c); }

/* ---------- Hevy: traer y llevar ---------- */
var hd=el('dialog','fver fhd'), ocup=false; document.body.appendChild(hd); hd.onclick=function(q){ if(q.target===hd&&!ocup) hd.close(); };
function cuantosH(){ return Object.keys(hv.mes).reduce(function(t,m){ return t+hv.mes[m].length; },0); }
function mete(L){ var nue=0, toc={}; L.forEach(function(w){ if(!w) return; var d=new Date(w.ini), m=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'), A=hv.mes[m]=hv.mes[m]||[], i=A.findIndex(function(x){ return x.k===w.k; }); if(i<0){ A.push(w); nue++; toc[m]=1; } else if(w.rid&&JSON.stringify(A[i])!==JSON.stringify(w)){ A[i]=w; toc[m]=1; } }); Object.keys(toc).forEach(function(m){ delete hv.sub[m]; subirMes(m); }); return nue; }
async function trae(paso){ var nue=0, p=1, tot=1, conocidos; do{ if(paso) paso(p,tot); var r=await H.llama('get_user_workouts',{page:p,pageSize:10},true), W=((r&&r.workouts)||[]).map(H.desdeApi).filter(Boolean); if(!r||!Array.isArray(r.workouts)) throw new Error('Respuesta de Hevy que no entiendo'); tot=r.page_count||1; var n=mete(W); nue+=n; conocidos=W.length&&!n; saveH(); p++; }while(p<=tot&&!(conocidos&&hv.todo));
  hv.todo=1; var R=[], q=1, qt=1; do{ var z=await H.llama('get_user_routines',{page:q,pageSize:10},true); if(!z||!Array.isArray(z.routines)) throw new Error('Respuesta de Hevy que no entiendo'); qt=z.page_count||1; R=R.concat(z.routines.map(H.rutina)); q++; }while(q<=qt);
  hv.rut=R.concat(hv.rut.filter(function(x){ return x.copia; })); hv.at=Date.now(); saveH(); subirRut(); return nue; }
// si ya lo has traído alguna vez, al entrar en Físico se pone al día solo
var autoAt=0; function auto(){ if(ocup||!hv.at||!hv.con||location.hash!=='#fisico'||Date.now()-Math.max(hv.at,autoAt)<36e5) return; autoAt=Date.now(); H.conecta().then(function(c){ if(!c||ocup) return; ocup=true; return trae().then(function(n){ if(n){ toast(n===1?'Un entreno nuevo de Hevy':n+' entrenos nuevos de Hevy'); pinta(); } }); }).catch(function(){}).then(function(){ ocup=false; }); }
function error(e){ var c=e&&e.code||''; if(/not_connected|connect/.test(c)) return 'Hevy no está conectado en tu cuenta de Claude. Conéctalo en los ajustes de conectores y vuelve.'; if(/denied|consent|permission|forbidden|auth/.test(c)) return 'Falta el permiso para usar Hevy desde esta página.'; if(/rate/.test(c)) return 'Hevy pide esperar un poco. Prueba dentro de un minuto.'; return 'No ha salido: '+(e&&e.message||'error de Hevy')+'. Prueba otra vez.'; }
function paraHevy(){ var A=sesiones().filter(function(s){ return s.src==='f'; }).map(function(s){ return s.l; }); return A.filter(function(l){ return !l.x; }).map(function(l){ var E=POR[l.id]||VIEJOS[l.id], ej=l.ej, b=E?E.b:'pesas'; if(b!=='pesas'){ var T=H.TIEMPO[l.id]||H.TIEMPO[b]; if(l.id==='zona2'&&l.casa) T=H.TIEMPO.intervalos; ej=[{n:E.t,h:T.h,ss:[{s:E.min*60}]}]; } else if(!ej||!ej.length){ ej=[]; for(var n in l.kg||{}) if(+l.kg[n]>0) ej.push({n:n,ss:[{k:+l.kg[n],r:E&&(plan1(E.ej.find(function(e){ return e.n===n; })||{r:''}))||0}]}); } return {l:l,t:(E&&!E.hv?'First Sip · ':'')+(E?E.t:l.t||'Entreno'),ini:l.ini||l.at-(E?E.min:30)*6e4,at:l.at,ej:ej}; }).filter(function(w){ return w.ej.length; }); }
async function baja(nom,tx){ var d=window.claude&&claude.use?await claude.use('downloads').catch(function(){ return null; }):null; if(d){ await d.save({filename:nom,data:new Blob([tx],{type:'text/csv'})}); return; } if(window.claude&&claude.use) throw new Error('las descargas no están disponibles aquí'); var a=el('a'); a.href=URL.createObjectURL(new Blob([tx],{type:'text/csv'})); a.download=nom; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function(){ URL.revokeObjectURL(a.href); },5e3); }
function rutinaPara(E){ var fuera=[], ej=[]; E.ej.forEach(function(e){ var M=H.MAPA[e.n]; if(!M){ fuera.push(e.n+' '+e.s+' × '+txt(e)); return; } var a=(veces(e)[0]||{ss:[]}).ss, las=M.tl&&a.some(function(s){ return s.k; }), un=unidad(e), S=[]; for(var j=0;j<e.s;j++){ var u=a[j]||a[a.length-1]||{}, o={type:'normal'}; if(u.k) o.weight_kg=u.k; if(un==='r') o.reps=plan1(e); else if(un==='m') o.distance_meters=plan1(e); else o.duration_seconds=u.s||e.seg||30; S.push(o); } ej.push({exercise_template_id:las?M.tl:M.t,sets:S,rest_seconds:e.desc||null,notes:[e.lado?'Por lado':'',e.nota||''].filter(Boolean).join('. ')||null}); });
  return {title:'First Sip · '+E.t,notes:E.foco+(fuera.length?'. Además: '+fuera.join('; '):''),exercises:ej}; }
async function abreHevy(){ hd.textContent=''; var h=el('div','fvh'); h.appendChild(el('h3','','Hevy y First Sip')); var x=bt('icon plx','✕',function(){ hd.close(); }); x.setAttribute('aria-label','Cerrar'); h.appendChild(x); hd.appendChild(h); var cu=el('div','fhc'); hd.appendChild(cu); cu.appendChild(el('p','fnota','Mirando la conexión…')); if(!hd.open) hd.showModal(); var con=!!(await H.conecta()); pintaH(cu,con); }
function pintaH(cu,con,msg){ cu.textContent=''; var av=function(t,mal){ var p=el('p','fav'+(mal?' mal':''),t); p.setAttribute('role','status'); return p; }, n=cuantosH();
  /* de Hevy a aquí */
  var A=el('section'); A.appendChild(el('h4','','De Hevy a First Sip')); A.appendChild(el('p','',n?n+' entrenos'+(hv.rut.length?' y '+hv.rut.length+' rutinas':'')+' guardados. Última vez: '+hace(hv.at||Date.now())+'.':'Trae tus entrenos y tus rutinas. En Hevy no cambia nada.'));
  var avi=av(''); avi.hidden=true; if(msg&&msg.a){ avi.textContent=msg.a; avi.hidden=false; if(msg.mal) avi.classList.add('mal'); }
  if(con){ var b=bt('btn fbig',n?'Traer lo nuevo':'Traer mis entrenos',function(){ if(ocup) return; ocup=true; b.disabled=true; avi.hidden=false; avi.classList.remove('mal'); trae(function(p,t){ avi.textContent=t>1?'Trayendo entrenos, '+Math.min(100,Math.round((p-1)/t*100))+' %':'Trayendo entrenos…'; }).then(function(k){ hv.con=1; saveH(); return {a:k?(k===1?'Un entreno nuevo':k+' entrenos nuevos')+'. Ya están en Historial y Progreso.':'Ya lo tienes todo al día.'}; },function(e){ return {a:error(e),mal:1}; }).then(function(m){ ocup=false; pinta(); pintaH(cu,con,m); }); }); A.appendChild(b); }
  var fi=el('input'); fi.type='file'; fi.accept='.csv,text/csv,text/plain'; fi.id='fcsv'; fi.className='vh'; fi.onchange=function(){ var f=fi.files[0]; if(!f) return; f.text().then(function(t){ var k=mete(H.leerCSV(t)); hv.at=hv.at||Date.now(); saveH(); subirRut(); pinta(); pintaH(cu,con,{a:k?(k===1?'Un entreno nuevo':k+' entrenos nuevos')+' del archivo.':'Ese archivo no trae nada nuevo.'}); }).catch(function(e){ pintaH(cu,con,{a:e.message,mal:1}); }); };
  var lb=el('label','btn '+(con?'ghost':'fbig'),con?'Usar un archivo':'Elegir el archivo de Hevy'); lb.htmlFor='fcsv'; var ay=el('p','fnota','El archivo se saca en Hevy, en Perfil › Ajustes › Exportar e importar datos › Exportar entrenos. '+(con?'':'Las rutinas y la conexión directa funcionan en la versión de Claude.'));
  if(con){ var de=el('details','fmasop'); de.appendChild(el('summary','','Con un archivo')); de.appendChild(ay); de.appendChild(lb); de.appendChild(fi); A.appendChild(avi); A.appendChild(de); } else { A.appendChild(ay); A.appendChild(lb); A.appendChild(fi); A.appendChild(avi); } cu.appendChild(A);
  /* de aquí a Hevy: entrenos hechos */
  var B=el('section'), P=paraHevy(), av2=av(''); av2.hidden=true; B.appendChild(el('h4','','De First Sip a Hevy')); B.appendChild(el('p','',P.length?(P.length===1?'Un entreno hecho aquí que aún no has pasado.':P.length+' entrenos hechos aquí que aún no has pasado.'):'No hay entrenos nuevos que pasar.'));
  if(P.length) B.appendChild(bt('btn','Descargar para Hevy',function(){ var r=H.csvStrong(P); if(!r.n){ av2.textContent='Ninguno de esos ejercicios existe en Hevy.'; av2.hidden=false; return; } baja('First Sip para Hevy.csv',r.csv).then(function(){ st.exp=P.map(function(w){ return w.l.k; }); P.forEach(function(w){ w.l.x=1; subir(w.l); }); save(); pintaH(cu,con,{b:'Archivo listo con '+(r.n===1?'un entreno':r.n+' entrenos')+'. Falta importarlo en Hevy.'+(r.sin.length?' Van como nota, porque Hevy no los tiene: '+r.sin.join(', ')+'.':'')}); }).catch(function(e){ av2.textContent='No se ha descargado'+(e&&e.message?': '+e.message:'')+'.'; av2.classList.add('mal'); av2.hidden=false; }); }));
  else if(st.exp&&st.exp.length) B.appendChild(bt('btn ghost','Volver a preparar el último archivo',function(){ st.log.forEach(function(l){ if(st.exp.indexOf(l.k)>=0){ delete l.x; } }); save(); pintaH(cu,con); }));
  if(msg&&msg.b){ av2.textContent=msg.b; av2.hidden=false; } B.appendChild(av2); B.appendChild(el('p','fnota','Se importa en la app de Hevy, en Perfil › Ajustes › Exportar e importar datos › Importar datos › Strong CSV. Hevy no deja que otras apps le metan entrenos hechos de otra forma.')); cu.appendChild(B);
  /* rutinas */
  if(con){ var C=el('section'), av3=av(''); av3.hidden=true; if(msg&&msg.c){ av3.textContent=msg.c; av3.hidden=false; if(msg.mal) av3.classList.add('mal'); } C.appendChild(el('h4','','Llevar una rutina a Hevy')); var real=hv.rut.filter(function(r){ return !r.copia; });
    var f=el('div','fru'), s1=el('select','sel'), s2=el('select','sel'), l1=el('label','','Entreno'), l2=el('label','','En Hevy'); s1.id='fr1'; s2.id='fr2'; FIJOS.forEach(function(E){ if(E.b==='pesas'&&!E.hv) s1.appendChild(new Option(E.t+(E.sg?' (sin agarre)':''),E.id)); }); s2.appendChild(new Option('Crear rutina nueva','')); real.forEach(function(r){ s2.appendChild(new Option('Sustituir «'+r.t+'»',r.rid)); }); l1.appendChild(s1); l2.appendChild(s2); f.appendChild(l1); f.appendChild(l2); C.appendChild(f);
    C.appendChild(el('p','fnota',hv.at&&real.length>=4?'Tienes '+real.length+' rutinas y la versión gratis de Hevy solo guarda 4. Para llevar una sin pagar, sustituye otra: aquí se queda una copia de la que quites.':'La versión gratis de Hevy guarda 4 rutinas.'));
    var seguro=false, bo=bt('btn','Llevar a Hevy',function(){ if(ocup) return; var E=POR[s1.value], r=real.find(function(q){ return q.rid===s2.value; }); if(!seguro){ seguro=true; bo.textContent=r?'Sí, sustituir «'+r.t+'»':'Sí, crear «First Sip · '+E.t+'»'; return; }
      ocup=true; bo.disabled=true; av3.hidden=false; av3.classList.remove('mal'); av3.textContent='Enviando…'; if(r){ var cp=Object.assign({},r,{rid:r.rid+'-copia',t:r.t+' (copia)',copia:1}); hv.rut=hv.rut.filter(function(q){ return q.rid!==cp.rid; }).concat(/^First Sip · /.test(r.t)?[]:[cp]); hv.at=Date.now(); saveH(); subirRut(); }
      var R=rutinaPara(E); (r?H.llama('update_hevy_routine',{routine_id:r.rid,routine:R}):H.llama('create_hevy_routine',{routine:Object.assign({folder_id:null},R)})).then(function(){ return trae().catch(function(){}).then(function(){ return {c:'«First Sip · '+E.t+'» ya está en tus rutinas de Hevy.'}; }); },function(e){ return {c:!r&&!(e&&/connect|denied|consent|auth|rate/.test(e.code||''))?'Hevy no la ha creado. Si ya tienes 4 rutinas, elige una para sustituir.':error(e),mal:1}; }).then(function(m){ ocup=false; pinta(); pintaH(cu,con,m); }); });
    s1.onchange=s2.onchange=function(){ seguro=false; bo.textContent='Llevar a Hevy'; }; C.appendChild(bo); C.appendChild(av3); cu.appendChild(C); }
  if(n){ var ya=false, qu=bt('fmb','Quitar de aquí lo traído de Hevy',function(){ if(!ya){ ya=true; qu.textContent='Sí, quitarlo (en Hevy sigue todo)'; return; } if(nube){ Object.keys(hv.mes).forEach(function(m){ nube.doc('hev-'+m).delete().catch(function(){}); }); nube.doc('hev-rutinas').delete().catch(function(){}); } hv={mes:{},sub:{},rut:[]}; saveH(); pinta(); pintaH(cu,con,{a:'Quitado.'}); }); cu.appendChild(qu); } }

/* ---------- cuenta atrás de descansos y estiramientos ---------- */
var cd=null, iv=null;
function cuenta(s,t,sig){ clearInterval(iv); cd={fin:Date.now()+s*1000,s:s,t:t,sig:sig,ult:9}; barra.hidden=false; barra.querySelector('.fmas').hidden=t!=='Descanso'; iv=setInterval(tic,200); try{ beep(1,.01); }catch(e){} tic(); }
function aguanta(e,ult){ if(e.seg>=240){ cuenta(e.seg,e.n); return; } var des=e.desc&&!ult?function(){ cuenta(e.desc,'Descanso'); }:null, otro=e.lado?function(){ cuenta(5,'Cambia de lado',function(){ cuenta(e.seg,'Segundo lado',des); }); }:des; cuenta(5,'Colócate',function(){ cuenta(e.seg,e.lado?'Primer lado':e.desc===30&&e.seg===30?'¡Dale!':'Aguanta',otro); }); }
function tic(){ if(!cd) return; var q=(cd.fin-Date.now())/1000, c=Math.ceil(q); barra.children[0].firstChild.style.width=Math.max(0,Math.min(100,(1-q/cd.s)*100))+'%'; barra.children[1].textContent=fmt(q); barra.children[2].textContent=cd.t;
  if(c<=3&&c>0&&c!==cd.ult){ cd.ult=c; beep(520,.08); } if(q<=0) sigue(); }
function sigue(){ var s=cd&&cd.sig; beep(880,.35); if(s) s(); else para(); }
function para(){ clearInterval(iv); cd=null; barra.hidden=true; }
barra.lastChild.onclick=function(){ if(!cd) return; var s=cd.sig; if(s) s(); else para(); };
barra.querySelector('.fmas').onclick=function(){ if(cd){ cd.fin+=15e3; cd.s+=15; cd.ult=9; tic(); } };

/* ---------- pasar un cardio al timer de rounds ---------- */
function alTimer(E){ if(T.run){ toast('El timer ya está en marcha'); location.hash='timer'; return; }
  T.work=E.timer[0]; T.rest=E.timer[1]; T.rounds=E.timer[2]; T.warm=E.timer[3]||0; T.cool=E.timer[4]||0; T.src=E.id; T.seq=!!E.seq; T.done=[]; T.phase='idle'; T.round=1; tSeg('tsWork',WORKS,'work'); tSeg('tsRest',RESTS,'rest'); tPaint(); location.hash='timer'; toast(E.t+' listo: dale a Empezar'); }

// el timer avisa de cada tramo completado (no de los saltados) y aquí se marca solo
// en qué ejercicio y serie cae cada round
function tramo(E,r){ for(var i=0;i<E.ej.length;i++){ var e=E.ej[i]; if(r<=e.s) return {k:i+'.'+(r-1),n:nivel(e).n,j:r,s:e.s}; r-=e.s; } return null; }
window.fisicoAhora=function(){ var E=POR[T.src]; if(!E||!E.seq||T.phase==='idle'||T.phase==='done') return ''; var x=tramo(E,T.phase==='rest'?T.round+1:T.round); return x?(T.phase==='rest'?'Luego: ':T.phase==='prep'?'Primero: ':'')+x.n+', serie '+x.j+' de '+x.s:''; };
window.fisicoTimer=function(fase,ronda){ var E=POR[T.src]; if(!E) return; var h=curso(E.id), i=filaRon(E); h.at=Date.now();
  if(fase==='start'){ h.ok={}; h.ini=Date.now(); }
  else if(E.seq){ if(fase==='work'){ var tr=tramo(E,ronda); if(tr) h.ok[tr.k]=1; } }
  else if(fase==='prep'&&T.warm) h.ok['0.0']=1;
  else if(fase==='work') h.ok[(i<0?0:i)+'.'+(i<0?0:ronda-1)]=1;
  else if(fase==='cool') h.ok[(E.ej.length-1)+'.0']=1;
  save();
  var acaba=fase==='done'||fase==='cool'||(fase==='work'&&ronda>=T.rounds&&!T.cool);
  if(acaba){ if(E.seq?Object.keys(h.ok).length:i<0?h.ok['0.0']:marcados(E).length) termina(E,!!st.casa&&E.ej.some(function(e){ return e.casa; })); else { delete st.hoy[E.id]; save(); } } };

addEventListener('hashchange',function(){ if(location.hash==='#fisico'){ pinta(); auto(); } });
pinta(); setTimeout(auto,1500);
})();
