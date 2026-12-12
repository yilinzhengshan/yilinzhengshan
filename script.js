const IMG={};['s1','s2','s3','s4','s5','s6','p1','p2','p3','p4','p5','p6'].forEach(k=>IMG[k]=`images/slides/${k}.jpg`);IMG.study='images/posts/study.jpg';IMG.smile='images/posts/smile.jpg';
const IC={"adobe": "M13.966 22.624l-1.69-4.281H8.122l3.892-9.144 5.662 13.425zM8.884 1.376H0v21.248zm15.116 0h-8.884L24 22.624Z", "cc": "M14.782 3.153c-.231.02-.472.04-.703.07a8.453 8.453 0 0 0-2.832.834 8.951 8.951 0 0 0-2.46 1.777c-.03.04-.09.06-.141.05a7.44 7.44 0 0 0-1.496-.07 7.424 7.424 0 0 0-2.932.763c-1.768.884-3.013 2.26-3.736 4.108a7.089 7.089 0 0 0-.462 2.139c0 .05-.01.09-.02.13v.773c.02.201.05.392.07.593.1.813.332 1.596.703 2.33.824 1.646 2.089 2.851 3.786 3.594a7.127 7.127 0 0 0 2.45.593c.032 0 .06.004.086.01h8.576c.183-.017.362-.035.547-.06a8.344 8.344 0 0 0 2.811-.834 8.836 8.836 0 0 0 3.646-3.304 8.187 8.187 0 0 0 1.184-3.093c.05-.34.08-.692.121-1.034 0-.05.01-.09.02-.13v-.794c-.02-.23-.05-.452-.05-.662a8.345 8.345 0 0 0-.834-2.812 8.952 8.952 0 0 0-3.324-3.645 8.245 8.245 0 0 0-3.072-1.175c-.362-.06-.713-.09-1.075-.13-.05 0-.09-.01-.14-.02zm.369 1.693c2.126.005 3.93.826 5.395 2.455a6.93 6.93 0 0 1 1.616 3.323c.15.764.181 1.547.07 2.32-.19 1.346-.702 2.55-1.576 3.605a7.082 7.082 0 0 1-3.997 2.45 7.297 7.297 0 0 1-2.56.1c-1.095-.14-2.099-.501-3.003-1.154a5.2 5.2 0 0 1-.672-.573c-1.226-1.205-2.44-2.42-3.666-3.625-.301-.3-.321-.632-.18-.934a.822.822 0 0 1 .863-.472c.21.02.372.141.522.292 1.105 1.114 2.2 2.209 3.304 3.324a5.263 5.263 0 0 0 3.093 1.536c1.948.261 3.605-.341 4.92-1.798.713-.793 1.145-1.747 1.326-2.811.26-1.587-.11-3.013-1.095-4.268-.873-1.115-2.018-1.808-3.404-2.059-1.416-.25-2.751.02-3.966.794-.03.02-.1.03-.131.01a9.04 9.04 0 0 0-1.406-.854s-.01-.01-.02-.03a6.603 6.603 0 0 1 1.255-.823 6.646 6.646 0 0 1 2.641-.784 8.45 8.45 0 0 1 .67-.024zM7.546 7.509c1.455-.024 2.791.525 3.982 1.63.854.802 1.637 1.636 2.46 2.47.231.23.281.522.171.833-.11.311-.362.462-.683.512a.722.722 0 0 1-.632-.23c-.784-.784-1.567-1.557-2.34-2.35-.633-.653-1.386-1.025-2.27-1.186-1.958-.351-3.936.784-4.639 2.641-.904 2.36.522 5.031 2.982 5.594.482.11.995.11 1.497.1.14-.01.22.04.32.13.483.473.995.945 1.497 1.416.03.03.07.06.1.09-.06 0-.1.01-.14.01h-2.3a5.833 5.833 0 0 1-5.693-4.568c-.653-2.942 1.034-5.925 3.926-6.798a6.33 6.33 0 0 1 1.762-.294Z", "office": "M21.53 4.306v15.363q0 .807-.472 1.433-.472.627-1.253.85l-6.888 1.974q-.136.037-.29.055-.156.019-.293.019-.396 0-.72-.105-.321-.106-.656-.292l-4.505-2.544q-.248-.137-.391-.366-.143-.23-.143-.515 0-.434.304-.738.304-.305.739-.305h5.831V4.964l-4.38 1.563q-.533.187-.856.658-.322.472-.322 1.03v8.078q0 .496-.248.912-.25.416-.683.651l-2.072 1.13q-.286.148-.571.148-.497 0-.844-.347-.348-.347-.348-.844V6.563q0-.62.33-1.19.328-.571.874-.881L11.07.285q.248-.136.534-.21.285-.075.57-.075.211 0 .38.031.166.031.364.093l6.888 1.899q.384.11.7.329.317.217.547.52.23.305.353.67.125.367.125.764zm-1.588 15.363V4.306q0-.273-.16-.478-.163-.204-.423-.28l-3.388-.93q-.397-.111-.794-.23-.397-.117-.794-.216v19.68l4.976-1.427q.26-.074.422-.28.161-.204.161-.477z", "sp": "M24 13.5q0 1.242-.475 2.332-.474 1.09-1.289 1.904-.814.815-1.904 1.29-1.09.474-2.332.474-.762 0-1.523-.2-.106.997-.557 1.858-.451.862-1.154 1.494-.704.633-1.606.99-.902.358-1.91.358-1.09 0-2.045-.416-.955-.416-1.664-1.125-.709-.709-1.125-1.664Q6 19.84 6 18.75q0-.188.018-.375.017-.188.04-.375H.997q-.41 0-.703-.293T0 17.004V6.996q0-.41.293-.703T.996 6h3.54q.14-1.277.726-2.373.586-1.096 1.488-1.904Q7.652.914 8.807.457 9.96 0 11.25 0q1.395 0 2.625.533T16.02 1.98q.914.915 1.447 2.145T18 6.75q0 .188-.012.375-.011.188-.035.375 1.242 0 2.344.469 1.101.468 1.928 1.277.826.809 1.3 1.904Q24 12.246 24 13.5zm-12.75-12q-.973 0-1.857.34-.885.34-1.577.943-.691.604-1.154 1.43Q6.2 5.039 6.06 6h4.945q.41 0 .703.293t.293.703v4.945l.21-.035q.212-.75.61-1.424.399-.673.944-1.218.545-.545 1.213-.944.668-.398 1.43-.61.093-.503.093-.96 0-1.09-.416-2.045-.416-.955-1.125-1.664-.709-.709-1.664-1.125Q12.34 1.5 11.25 1.5zM6.117 15.902q.54 0 1.06-.111.522-.111.932-.37.41-.257.662-.679.252-.422.252-1.055 0-.632-.263-1.054-.264-.422-.662-.703-.399-.282-.856-.463l-.855-.34q-.399-.158-.662-.334-.264-.176-.264-.445 0-.2.14-.323.141-.123.335-.193.193-.07.404-.094.21-.023.351-.023.598 0 1.055.152.457.153.95.457V8.543q-.282-.082-.522-.14-.24-.06-.475-.1-.234-.041-.486-.059-.252-.017-.557-.017-.515 0-1.054.117-.54.117-.979.375-.44.258-.715.68-.275.421-.275 1.03 0 .598.263.997.264.398.663.68.398.28.855.474l.856.363q.398.17.662.358.263.187.263.457 0 .222-.123.351-.123.13-.31.2-.188.07-.393.087-.205.018-.369.018-.703 0-1.248-.234-.545-.235-1.107-.621v1.875q1.195.468 2.472.468zM11.25 22.5q.773 0 1.453-.293t1.19-.803q.51-.51.808-1.195.299-.686.299-1.459 0-.668-.223-1.277-.222-.61-.62-1.096-.4-.486-.95-.826-.55-.34-1.207-.48v1.933q0 .41-.293.703t-.703.293H7.57q-.07.375-.07.75 0 .773.293 1.459t.803 1.195q.51.51 1.195.803.686.293 1.459.293zM18 18q.926 0 1.746-.352.82-.351 1.436-.966.615-.616.966-1.43.352-.815.352-1.752 0-.926-.352-1.746-.351-.82-.966-1.436-.616-.615-1.436-.966Q18.926 9 18 9t-1.74.357q-.815.358-1.43.973t-.973 1.43q-.357.814-.357 1.74 0 .129.006.258t.017.258q.551.27 1.02.65t.838.855q.369.475.627 1.026.258.55.387 1.148Q17.18 18 18 18Z", "goog": "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z", "li": "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z", "ted": "M0 7.664v2.223h2.43v6.449H5.1v-6.45h2.43V7.665zm7.945 0v8.672h7.31v-2.223h-4.638v-1.08h4.637v-2.066h-4.637v-1.08h4.637V7.664zm7.759 0v8.672h3.863c3.024 0 4.433-1.688 4.433-4.349 0-2.185-1.021-4.323-3.912-4.323zm2.672 2.223h.85c1.931 0 2.102 1.518 2.102 2.063 0 .815-.243 2.163-1.907 2.163h-1.045z"};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const S=['s1','s2','s3','s4','s5','s6'],P=['p1','p2','p3','p4','p5','p6'];
const ST={car:'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',bld:'M3 21h18M6 21V5l6-3 6 3v16M10 9h4M10 13h4M10 17h4',up:'M7 17 17 7M8 7h9v9',heart:'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z',flask:'M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3',smile:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01',book:'M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z',pen:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',chart:'M4 20V10M10 20V4M16 20v-8M22 20H2',search:'M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zM21 21l-4.3-4.3',msg:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',users:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',dl:'M12 3v12M7 10l5 5 5-5M4 21h16',copy:'M8 8h12v12H8zM16 8V4H4v12h4'};
const sv=(p,s=20)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg>`,br=(k,c,s=30)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="${c}"><path d="${IC[k]}"/></svg>`;
$$('[data-ic]').forEach(e=>e.innerHTML=sv(ST[e.dataset.ic],e.tagName==='I'?18:20));$$('[data-brand]').forEach(e=>e.innerHTML=br(e.dataset.brand,e.dataset.c||'currentColor',18));$$('[data-img]').forEach(i=>i.src=IMG[i.dataset.img]);
// languages

const ES = {
  n_work: 'Trabajo',
  n_exp: 'Experiencia',
  n_edu: 'Formación',
  n_tools: 'Herramientas',
  n_contact: 'Contacto',
  h1: '<span class="w" style="--i:0">Hola,</span> <span class="w" style="--i:1">soy</span> <span class="w grad" style="--i:2">Yilin.</span>',
  sub: 'Soy profesional de marketing y comunicación, actualmente en Madrid. Tengo experiencia en creación de contenidos, redes sociales y marketing digital, y también estoy abierta a oportunidades en Barcelona.',
  b_work: 'Ver proyectos',
  b_cv: 'Descargar CV',
  chip1: 'seguidores en LinkedIn',
  chip2: 'Redes sociales · Contenidos · Comunicación',
  m1: 'de crecimiento de seguidores en el perfil corporativo de Sunstar en LinkedIn en 10 meses',
  m2: 'de crecimiento en la cuenta de salud bucodental durante el mismo periodo',
  m3: 'idiomas: español · catalán · inglés · chino',
  w_h: 'Mi trabajo',
  w_p: 'Una selección de publicaciones y páginas web en las que he trabajado en Sunstar',
  s1_h: 'La historia de Sunstar en los años 2000',
  s1_p: 'Un carrusel para LinkedIn de la serie #SunstarLegacy sobre los años 2000',
  s2_h: 'Salud bucodental',
  s2_p: 'Un carrusel de GUM® dirigido a profesionales de la odontología, con consejos para hablar con las familias sobre la salud bucodental de sus hijos',
  s3_h: 'Investigación y salud bucodental',
  s3_p: 'Dos publicaciones basadas en estudios: una sobre la relación entre la salud bucodental y la diabetes, y otra sobre la sonrisa y la felicidad',
  tip: 'Toca para ver la siguiente',
  lp_h: 'Páginas web',
  lp_p: 'Algunas de las páginas web en las que he trabajado',
  lp_open: 'Ver página',
  e_h: 'Experiencia profesional',
  e_p: 'Mi trayectoria en marketing y comunicación',
  j1_t: 'Junior Marketing & Communications Specialist',
  j1_w: 'Sunstar Group · Barcelona · Sept. 2025 – Jul. 2026',
  j1_l: '<li>Redacté, edité y programé publicaciones para los canales corporativos de Sunstar y GUM, y gestioné la comunidad a través de Emplifi</li><li>Elaboré informes trimestrales y anuales sobre el rendimiento en redes sociales, con recomendaciones</li><li>Actualicé los contenidos de la web siguiendo recomendaciones SEO y datos de rendimiento</li><li>Gestioné la comunicación interna a través de SharePoint y Adobe Marketo Engage</li><li>Colaboré con agencias creativas en la creación de materiales visuales y organicé los recursos de marca en Adobe Experience Manager</li>',
  j2_t: 'Content Marketing Intern',
  j2_w: 'Sunstar Group · Barcelona · Feb. – Sept. 2025',
  j2_l: '<li>Creé y programé contenidos para distintas plataformas</li><li>Colaboré con una agencia creativa en la creación de materiales visuales</li><li>Redacté comunicaciones internas y colaboré en la preparación de notas de prensa</li>',  ed_h: 'Formación académica',
  ed_p: 'Formación en empresa y marketing, con experiencia académica internacional',
  u1_d: '<strong>Máster en Marketing</strong>. Especialidad en Marketing Digital',
  u1_w: 'Sept. 2026 – Actualidad · Madrid',
  u2_d: '<strong>Grado en Ciencias Empresariales – Management</strong>. Mención de honor en Business Game.',
  u2_w: '2021 – 2025 · Barcelona',
  u3_d: 'Semestre de intercambio en Administración y Dirección de Empresas',
  u3_w: 'Sept. – Dic. 2024 · Hong Kong',
  v_h: 'Voluntariado',
  v_p: 'Otras experiencias en las que he participado fuera del ámbito académico y profesional',
  v1_n: 'TED Conferences · Subtitulación y traducción',
  v1_d: 'Traduje y subtitulé charlas TED como parte de un equipo internacional de voluntarios, contribuyendo a que llegaran a más personas',
  v1_w: '2022 – 2023 · A distancia',
  v2_n: '48H Open House Barcelona · Voluntariado',
  v2_d: 'Colaboré en la atención a los visitantes, organizando las colas, facilitando información y resolviendo dudas durante el evento',
  v2_w: 'Oct. 2023 · Barcelona',
  t_h: 'Herramientas y competencias',
  t_p: 'Herramientas que utilizo habitualmente y áreas en las que tengo experiencia',
  c_h: '¡Encantada de <span class="grad">conectar!</span>',
  c_p: 'Busco unas prácticas o un trabajo a jornada completa en marketing o comunicación. ¡Escríbeme!',
  foot: 'Volver arriba ↑',
  lt1: 'Contenidos',
  lt2: 'Agencias',
  lt3: 'Comunicación interna',
  lt4: 'Prensa'
};
$$('[data-t]').forEach(e=>e.dataset.en=e.innerHTML);
const TAGS={
  1:[['car','Carousel','Carrusel'],['li','LinkedIn','LinkedIn'],['bld','Corporate','Corporativo']],
  2:[['heart','Health content','Contenido de salud'],['car','Carousel','Carrusel'],['users','For dentists','Para dentistas']],
  3:[['flask','Research','Estudios'],['smile','Smile science','Contenido basado en estudios'],['book','Storytelling','Storytelling']]
};
const T=[['b','sp','#0078D4',20,60,['SharePoint','SharePoint']],['b','adobe','#FA0F00',30,18,['Marketo','Marketo']],['b','adobe','#FA0F00',42,68,['AEM','AEM']],['b','cc','#DA1F26',50,12,['Creative Cloud','Creative Cloud']],['b','office','#D83B01',62,56,['Office','Office']],['b','goog','#4285F4',72,14,['Workspace','Workspace']],['i','images/logos/emplifi-mark.png','',6,14,['Emplifi','Emplifi']],['s','pen','#d7c8ff',84,50,['Content','Contenido']],['s','phone','#bfe0ff',92,14,['Social','Redes']],['s','chart','#ffe7bd',9,76,['Reports','Informes']],['s','search','#c9eeea',32,82,['SEO','SEO']],['s','msg','#ffcfe0',70,80,['Internal comms','Com. interna']],['s','users','#d7c8ff',90,78,['Agencies','Agencias']]];
const kit=$('#kit');T.forEach(([k,v,c,x,y],i)=>{const d=document.createElement('div');d.className='tile'+(k==='s'?'':' br');d.style.cssText=`--c:${k==='s'?c:'#fff'};--d:${-i*.7}s;left:calc(${x}% - 46px);top:calc(${y}% - 46px)`;d.innerHTML=`<b>${k==='b'?br(v,c,32):k==='i'?`<img src="${v}" alt="" width="40" height="40">`:sv(ST[v],30)}</b><em></em>`;kit.append(d)});
const LG=[['ES','Spanish','Español','Native','Nativo'],['CA','Catalan','Catalán','Native','Nativo'],['EN','English','Inglés','Bilingual','Bilingüe'],['中文','Chinese','Chino','Conversational','Conversacional']];
let lang='en';try{lang=localStorage.getItem('lang')||''}catch(e){}if(!lang)lang=(navigator.language||'').startsWith('es')?'es':'en';
function setLang(l){lang=l;const i=l==='es'?1:0;root.lang=l;try{localStorage.setItem('lang',l)}catch(e){}
 $$('[data-t]').forEach(e=>e.innerHTML=l==='es'&&ES[e.dataset.t]!=null?ES[e.dataset.t]:e.dataset.en);
 $$('.tags').forEach(t=>t.innerHTML=TAGS[t.dataset.tags].map(([ic,en,es])=>`<span>${ic==='li'?br('li','currentColor',16):sv(ST[ic],16)}${i?es:en}</span>`).join(''));
 $$('.tile em',kit).forEach((e,j)=>e.textContent=T[j][5][i]);
 $('#langs').innerHTML=LG.map(([f,n1,n2,l1,l2])=>`<div class="lg"><b>${f}</b><div>${i?n2:n1}<small>${i?l2:l1}</small></div></div>`).join('');
 $('#lang').dataset.on=l;$$('#lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));$$('.pts').forEach(u=>u.dataset.icons.split(',').forEach((k,j)=>{const li=u.children[j];if(li){const i=document.createElement('i');i.innerHTML=sv(ST[k],18);li.prepend(i)}}));$$('.cvb').forEach(a=>{const f=l==='es'?'Yilin_Zheng_CV_ES.pdf':'Yilin_Zheng_CV_EN.pdf';a.href='cv/'+f;a.download=f})}
const root=document.documentElement;
$$('#lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
// theme: circular reveal from the toggle
$('#theme').addEventListener('click',async e=>{
 const next=root.dataset.theme==='dark'?'light':'dark',apply=()=>root.dataset.theme=next;
 if(!document.startViewTransition||RM){apply();return}
 const b=e.currentTarget.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
 const t=document.startViewTransition(apply);await t.ready;
 root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:900,easing:'cubic-bezier(.5,0,.2,1)',pseudoElement:'::view-transition-new(root)'});
});
// carousel
function car(el,keys,name){
 el.classList.add('car');el.innerHTML=`<div class="track">${keys.map((k,i)=>`<img src="${IMG[k]}" alt="${name}, slide ${i+1} of ${keys.length}" draggable="false">`).join('')}</div><button class="nav prev" aria-label="Previous slide">‹</button><button class="nav next" aria-label="Next slide">›</button><div class="dots">${keys.map(()=>'<i></i>').join('')}</div>`;
 let i=0,t,x0=null,vis=false;const tr=$('.track',el),ds=$$('.dots i',el);
 const run=()=>{clearInterval(t);if(!RM&&vis)t=setInterval(()=>go(i+1),3800)};
 const go=n=>{i=(n+keys.length)%keys.length;tr.style.transform=`translateX(${-i*100}%)`;ds.forEach((d,j)=>d.classList.toggle('on',j===i));run()};
 $('.prev',el).onclick=()=>go(i-1);$('.next',el).onclick=()=>go(i+1);
 el.onpointerdown=e=>x0=e.clientX;el.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40)go(i+(e.clientX<x0?1:-1));x0=null};
 el.onmouseenter=()=>clearInterval(t);el.onmouseleave=run;
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;vis?run():clearInterval(t)}).observe(el);go(0);
}
car($('#heroCar'),S,'Sunstar Our Story 2000s');car($('#car1'),S,'Sunstar Our Story 2000s');car($('#car2'),P,'GUM pediatric oral health');
const st=$('#stack'),cs=$$('img',st);cs.forEach(c=>c.src=IMG[c.dataset.k]);let ord=cs.map((_,i)=>i);const lay=()=>ord.forEach((c,p)=>cs[c].dataset.pos=p);lay();st.onclick=()=>{ord.push(ord.shift());lay()};
$$('[data-tilt]').forEach(e=>{e.addEventListener('pointermove',v=>{if(v.pointerType==='touch')return;const r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;e.style.transform=`perspective(1000px) rotateY(${x*9}deg) rotateX(${-y*9}deg)`});e.addEventListener('pointerleave',()=>e.style.transform='')});
const glow=$('#glow');addEventListener('pointermove',e=>{glow.style.transform=`translate(${e.clientX-190}px,${e.clientY-190}px)`});
kit.addEventListener('pointermove',e=>{const r=kit.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;$$('.tile',kit).forEach(t=>{const dx=t.offsetLeft+46-mx,dy=t.offsetTop+46-my,d=Math.hypot(dx,dy);t.style.transform=d<150?`translate(${dx/d*(150-d)*.5}px,${dy/d*(150-d)*.5}px)`:''})});
kit.addEventListener('pointerleave',()=>$$('.tile',kit).forEach(t=>t.style.transform=''));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);$$('.count',e.target).forEach(c=>{const to=+c.dataset.to,t0=performance.now();(function f(n){const p=Math.min((n-t0)/1400,1);c.textContent=Math.round(to*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(f)})(t0)})}}),{threshold:.15});
$$('.rv').forEach((e,i)=>{e.style.transitionDelay=(i%3)*.08+'s';io.observe(e)});
addEventListener('scroll',()=>{const h=root,p=scrollY/(h.scrollHeight-innerHeight);$('#prog').style.transform=`scaleX(${p})`;const tl=$('#tl'),r=tl.getBoundingClientRect();tl.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height)))},{passive:true});
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2200)};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('yilinzhengshan@gmail.com')}catch(e){}toast(lang==='es'?'Correo copiado':'Email copied')};
setLang(lang);
