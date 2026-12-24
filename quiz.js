'use strict';
const $ = s => document.querySelector(s);
const main = $('#spel');
const letters = 'ABCD';
const dieren = ['🦊','🐻','🐸','🐼','🐯','🐨','🐵','🐰','🦁','🐧','🐙','🦉'];
const maxSpelers = dieren.length;
const laatsteVraag = vragen.length - 1;
const vraagInRonde = () => spel.nr % vragenPerRonde + 1;
const paden = {
  user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M5 21v-2a7 5 0 0 1 14 0v2',
  group:'M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 21v-2a7 5 0 0 1 14 0v2M17 5a4 4 0 0 1 0 7M19 15q3 1 3 6',
  phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2',
  screen:'M4 3h16q2 0 2 2v11H2V5q0-2 2-2M12 16v5M8 21h8',
  clock:'M21 14a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 10v4l3 2M10 1h4M19 7l2-2',
  arrow:'M4 12h16M14 5l7 7-7 7', plus:'M5 12h14M12 5v14', close:'M6 6l12 12M6 18L18 6',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17v.2',
  check:'M4 12l5 5L20 6', play:'M6 4l13 8-13 8Z',
  copy:'M9 8h12v14H9ZM5 16H3V2h12v2'
};
const ico = k => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paden[k]}"/></svg>`;
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const avatar = i => `<span aria-hidden="true" class="dier d${i}">${dieren[i]}</span>`;
const room = new URLSearchParams(location.search).get('kamer') || '';
let mode = room ? 'gast' : 'lokaal', namen = ['','','',''], timer = true;
let spel, beurt = 0, peer, host, mijnId, deadline, pending = false;
const verbindingen = new Map();
const gast = () => mode === 'gast';
const lokaal = () => mode === 'lokaal';
const index = () => lokaal() ? beurt : spel.spelers.findIndex(p => p.id === mijnId);
const ronde = () => Math.floor(spel.nr/vragenPerRonde);
const regels = `<button class="licht" data-do="regels">${ico('help')} Spelregels</button>`;
const terug = '<button class="licht" data-do="terug">Terug naar start</button>';
const knop = (tekst, actie, icoon='arrow') => `<button class="gold" data-do="${actie}">${tekst} ${ico(icoon)}</button>`;
const melding = '<p id="melding" role="alert"></p>';
const logo = `<img src="proost.svg" alt=""><h1>Familie <em>Pubquiz</em></h1>`;
$('#lampen').innerHTML = [0,1].map(() => `<div class="snoer">${Array.from({length:9},(_,i) =>
  `<i style="left:${i*12+1}%;top:${100-((i*12+1-37)/63)**2*100}%;transform:rotate(${(i-4)*5}deg)"></i>`).join('')}</div>`).join('');
function toon(html, groot=false) {
  main.className = groot ? 'start' : 'klein';
  main.innerHTML = html;
  const stap=spel && [spel.fase,spel.nr,beurt].join('/');
  if(!stap || main.dataset.stap!==stap) window.scrollTo(0,0);
  main.dataset.stap=stap||'';
}
function fout(s) { if ($('#melding')) $('#melding').textContent = s; }
function start() {
  const invoer = (naam,i) => `<div class="veld">${avatar(i)}<input name="naam" maxlength="20" autocomplete="off" aria-label="Naam speler ${i+1}" placeholder="${lokaal()?'Speler '+(i+1):'Je naam'}" value="${esc(naam)}">
    ${lokaal() && namen.length>1 ? `<button type="button" aria-label="Verwijder speler ${i+1}" data-wis="${i}">${ico('close')}</button>`:''}</div>`;
  toon(`<header>${logo}<div class="meta"><span>${rondes.length} rondes</span>✦<span>${vragen.length} vragen</span>✦<span>1–${maxSpelers} spelers</span></div></header>
   <form id="namen" class="kaart">
   ${gast()?'<h2>Speel mee</h2><p>Vul je naam in om de kamer binnen te gaan.</p>':`<div class="tabs">
   <button type="button" data-do="lokaal" aria-pressed="${lokaal()}">${ico('screen')} Eén scherm</button>
   <button type="button" data-do="online" aria-pressed="${!lokaal()}">${ico('phone')} Eigen telefoons</button></div>`}
   <div class="rij"><h2>${lokaal()?'Spelers':'Jouw naam'}</h2>
   ${lokaal() && namen.length<maxSpelers?`<button type="button" class="toe" data-do="toe">${ico('plus')} Speler toevoegen</button>`:''}</div>
   <div class="velden ${!lokaal()||namen.length===1?'een':''}">${(lokaal()?namen:namen.slice(0,1)).map(invoer).join('')}</div>
   ${!lokaal()&&!gast()?'<p>Maak een kamer en nodig de anderen uit via een link. Je speelt zelf ook mee.</p>':''}
   ${gast()?'':`<label class="rij timer">${ico('clock')} 30 seconden per vraag<input type="checkbox" role="switch" ${timer?'checked':''}></label>`}
   ${melding}<button type="submit" class="gold">${gast()?'Meedoen':lokaal()?'Start Quiz':'Kamer maken'} ${ico('arrow')}</button>
   </form>${regels}${gast()?terug:''}`,true);
  $('#namen').oninput = () => {
    document.querySelectorAll('[name=naam]').forEach((el,i)=>namen[i]=el.value);
    if(!gast()) timer = $('.timer input').checked;
  };
  $('#namen').onsubmit = e => {
    e.preventDefault();
    let lijst = (lokaal()?namen:namen.slice(0,1)).map(n=>n.trim()).filter(Boolean);
    if (!lijst.length) return fout('Vul eerst een naam in.');
    if(new Set(lijst.map(n=>n.toLowerCase())).size!==lijst.length) return fout('Kies voor iedere speler een andere naam.');
    if (!lokaal()) return verbind(lijst[0]);
    spel = {spelers:lijst.map((naam,id)=>({naam,id})),timer};
    begin();
  };
}
function begin() {
  spel.spelers.forEach(p=>{p.score=0;p.perRonde=rondes.map(()=>0)});
  spel.nr=0;
  vraag();
}
function vraag() {
  beurt=0;
  spel.antwoorden=spel.spelers.map(p=>p.weg?'-':null);
  activeer();
}
function activeer() {
  spel.fase='vraag';
  deadline = spel.timer ? Date.now()+30000 : 0;
  update();
}
function antwoord(i,keus) {
  if(spel.fase!=='vraag'||i<0||spel.antwoorden[i]!==null||!['A','B','C','D','-'].includes(keus)) return;
  if(deadline && Date.now()>=deadline) keus='-';
  spel.antwoorden[i]=keus;
  verwerk();
}
function verwerk() {
  if(spel.antwoorden.every(Boolean)) {
    spel.fase='uitslag';
    spel.spelers.forEach((p,j)=>{
      if(spel.antwoorden[j]===vragen[spel.nr][5]) {p.score++;p.perRonde[ronde()]++}
    });
  } else if(lokaal()) {
    beurt++;
    spel.fase='doorgeven';
  }
  update();
}
function verder() {
  if(spel.fase==='doorgeven') return activeer();
  if(spel.fase==='uitslag' && vraagInRonde()===vragenPerRonde) {
    spel.fase=spel.nr===laatsteVraag?'einde':'stand';
    return update();
  }
  if(['uitslag','stand'].includes(spel.fase)) { spel.nr++; vraag(); }
}
function tik() {
  if(spel?.fase!=='vraag'||!deadline) return;
  const tijd = Math.max(0,Math.ceil((deadline-Date.now())/1000));
  if($('#tijd')) $('#tijd').textContent=tijd+' s';
  if(!tijd&&!gast()) sluit();
}
function sluit() {
  if(lokaal()) return antwoord(beurt,"-");
  if(spel.fase!=='vraag') return;
  spel.antwoorden=spel.antwoorden.map(a=>a||'-');
  verwerk();
}
setInterval(tik,200);

// De spelleider bewaart de scores. Tot de uitslag zien gasten alleen hun eigen keuze.
function stuur(c) {
  if(!c.open) return;
  const antwoorden = spel.antwoorden?.map((a,i)=>spel.fase==='vraag' && spel.spelers[i].id!==c.peer && a?'?':a);
  c.send({aantal:vragen.length,spel:{...spel,antwoorden},rest:deadline?Math.max(0,deadline-Date.now()):0});
}
function update() {
  verbindingen.forEach(stuur);
  render();
}
function verbind(naam) {
  toon(`<header>${logo}</header><div class="kaart"><h2>Verbinding maken…</h2>${melding}${terug}</div>`);
  if(location.protocol==='file:') return fout('Open de quiz via de online website om een kamer te maken. Op dit toestel kun je wel samen op één scherm spelen.');
  if(!window.Peer) return fout('PeerJS kon niet laden. Controleer de bestanden van de quiz.');
  const sleutel='quiz-'+room;
  let token = gast() && sessionStorage.getItem(sleutel);
  if(!token) token=crypto.randomUUID();
  if(gast()) sessionStorage.setItem(sleutel,token);
  const p = peer = new Peer({debug:0});
  let klaar=false;
  const probleem = msg => {
    if(peer!==p) return;
    if(klaar && !gast()) { fout(msg); return; }
    peer=null;
    spel=null;
    pending=false;
    p.destroy();
    toon(`<div class="kaart"><h2>Geen verbinding</h2><p>${esc(msg)}</p>${knop('Opnieuw proberen','opnieuw')}${terug}</div>`);
  };
  setTimeout(()=>{if(!klaar) probleem('Controleer de link en probeer hetzelfde wifi-netwerk als de spelleider.')},18000);
  p.on('error',e=>{
    if(e.type==='peer-unavailable'&&!gast()) return;
    probleem('Controleer je internetverbinding en of de kamer nog open is.');
  });
  p.on('disconnected',()=>{if(peer===p&&!p.destroyed) p.reconnect()});
  p.on('open',id=>{
    if(klaar) return;
    mijnId=id;
    if(!gast()) {
      klaar=true;
      spel={fase:'kamer',timer,spelers:[{naam,id}]};
      update();
      return;
    }
    const c=host=p.connect(room,{reliable:true});
    c.on('open',()=>c.send({naam,token,aantal:vragen.length}));
    c.on('data',m=>{
      if(m.fout) return probleem(m.fout);
      if(!m.spel||peer!==p) return;
      if(m.aantal!==vragen.length) return probleem('Deze kamer gebruikt een andere quizversie. Laat de spelleider de website verversen en een nieuwe kamer maken.');
      klaar=true;
      spel=m.spel;
      if(spel.fase!=='vraag'||spel.antwoorden[index()]) pending=false;
      deadline=spel.timer?Date.now()+m.rest:0;
      render();
    });
    c.on('close',()=>probleem('De verbinding is verbroken. Probeer opnieuw zolang de spelleider de kamer open heeft.'));
    c.on('error',()=>probleem('De kamer is niet bereikbaar.'));
  });
  const tokens=new Map();
  p.on('connection',c=>{
    if(gast()) return c.close();
    c.on('data',m=>{
      if(!m || typeof m!=='object') return;
      if(verbindingen.get(c.peer)===c) {
        if(m.nr===spel.nr && letters.split('').includes(m.keus)) antwoord(spel.spelers.findIndex(s=>s.id===c.peer),m.keus);
        return;
      }
      if(typeof m.naam!=='string'||!m.naam.trim()||typeof m.token!=='string') return;
      if(m.aantal!==vragen.length) return c.send({fout:'Je hebt een andere quizversie. Ververs de pagina en open de nieuwste uitnodigingslink.'});
      const naam=m.naam.trim().slice(0,20);
      let speler=tokens.get(m.token);
      if(speler && !verbindingen.has(speler.id)) {
        speler.id=c.peer;
        speler.weg=false;
      } else {
        if(speler || spel.spelers.some(s=>s.naam.toLowerCase()===naam.toLowerCase())) return c.send({fout:'Deze naam speelt al mee. Kies een andere naam.'});
        if(spel.fase!=='kamer'||spel.spelers.length>=maxSpelers) return c.send({fout:'De kamer is vol of de quiz is al begonnen.'});
        speler={naam,id:c.peer};
        spel.spelers.push(speler);
        tokens.set(m.token,speler);
      }
      verbindingen.set(c.peer,c);
      update();
    });
    c.on('close',()=>{
      if(!verbindingen.delete(c.peer)||peer!==p) return;
      const i=spel.spelers.findIndex(s=>s.id===c.peer);
      if(i<1) return;
      if(spel.fase==='kamer') {
        const [weg]=spel.spelers.splice(i,1);
        tokens.forEach((s,t)=>{if(s===weg) tokens.delete(t)});
      } else {
        spel.spelers[i].weg=true;
        if(spel.fase==='vraag') antwoord(i,'-');
      }
      update();
    });
  });
}
function render() {
  const {spelers,fase,nr,antwoorden}=spel;
  const i=index(), speler=spelers[i];
  const wacht='<p role="status">Wachten op de spelleider…</p>';
  const spelerRij=(p,j,rechts='')=>`<div class="speler">${avatar(j)}<strong>${esc(p.naam)}${p.weg?' (offline)':''}</strong>${rechts}</div>`;
  const scherm=(inhoud)=>toon(`<header>${logo}</header><section class="kaart">${inhoud}${melding}</section>${regels}${terug}`);
  if(fase==='kamer') {
    const link=location.href.split(/[?#]/)[0]+'?kamer='+encodeURIComponent(mijnId);
    return scherm(`<h2>Wachtkamer · ${spelers.length}/${maxSpelers}</h2>
      <div class="overzicht">${spelers.map((p,j)=>spelerRij(p,j,j===0?'Spelleider':'')).join('')}</div>
      <p>${spel.timer?'30 seconden per vraag':'Zonder timer'}</p>
      ${gast()?wacht:`<label>Deel deze link met je familie<input aria-label="Uitnodigingslink" id="link" readonly value="${esc(link)}"></label>
      <button class="toe" data-do="kopie">${ico('copy')} Link kopiëren</button>
      ${knop('Start Quiz','begin')}`}`);
  }
  if(fase==='doorgeven') return scherm(`<div class="groot">${avatar(i)}</div><h2>Geef door aan ${esc(speler.naam)}</h2><p>Vraag ${vraagInRonde()}/${vragenPerRonde} · Ronde ${ronde()+1}</p>${knop('Ik ben er klaar voor','verder')}`);
  if(fase==='stand'||fase==='einde') {
    const eind=fase==='einde';
    const volgorde=[...spelers].sort((a,b)=>b.score-a.score);
    const top=volgorde.filter(p=>p.score===volgorde[0].score);
    const winnaar=top.map(p=>esc(p.naam)).join(' &amp; ');
    const confetti = Array.from({length:28},(_,k)=>`<i style="left:${k*3.6}%;animation-delay:${k%7*.19}s;--kleur:${['#ffbe3d','#81d1a4','#ff8762','#efe4be'][k%4]}"></i>`).join('');
    return scherm(`${eind?`<div class="feest" aria-hidden="true">${confetti}</div><div class="beker">🏆</div><small>Eindklassement</small><h2>${winnaar} ${top.length>1?'delen de winst!':'wint!'}</h2>`:`<small>Na ronde ${ronde()+1}</small><h2>Tussenstand</h2>`}
      <div class="rij kop"><span>Positie</span><span>${eind?'Totaal':'Ronde · Totaal'}</span></div>
      ${volgorde.map(p=>{
        const plek=volgorde.findIndex(s=>s.score===p.score)+1;
        return `<div class="rang"><b>${eind&&plek<=3?['🥇','🥈','🥉'][plek-1]:plek+'.'}</b>${spelerRij(p,spelers.indexOf(p),`<span>${eind?'':'+'+p.perRonde[ronde()]+' · '}<b>${p.score} pt</b></span>`)}</div>`
      }).join('')}
      ${!eind?`<p>Volgende ronde · <b>${esc(rondes[ronde()+1])}</b></p>`:''}
      ${gast()?wacht:eind?knop('Opnieuw spelen','begin'):knop('Start ronde '+(ronde()+2),'verder')}`);
  }
  const q=vragen[nr], klaar=fase==='uitslag', keuze=antwoorden[i];
  const goed=keuze===q[5], samen=lokaal()&&spelers.length>1;
  const aantal=antwoorden.filter(Boolean).length;
  const status=samen?'Juiste antwoord':goed?'Goed zo! +1 punt':keuze==='-'?'Geen antwoord':'Helaas, fout';
  scherm(`<div class="rij"><small>Ronde ${ronde()+1} · Vraag ${vraagInRonde()}/${vragenPerRonde}</small>${spel.timer&&!klaar?'<b id="tijd"></b>':''}</div>
    <div class="meter"><div style="width:${vraagInRonde()*100/vragenPerRonde}%"></div></div>
    <div class="rij categorie">${rondes[ronde()]}</div>
    ${!klaar?spelerRij(speler,i,speler.score+' pt'):''}
    <h2 class="vraag">${esc(q[0])}</h2>
    <div class="opties">${letters.split('').map((l,j)=>{
      const css=klaar&&l===q[5]?'goed':keuze===l&&!samen?(klaar?'fout':'gekozen'):'';
      return `<button data-keus="${l}" class="${css}" ${klaar||keuze?'disabled':''}><b>${l}</b>${esc(q[j+1])}${css?ico(css==='fout'?'close':'check'):''}</button>`
    }).join('')}</div>
    ${klaar?`<p role="status"><b>${status} · ${q[5]}</b></p>
      <p class="uitleg">${esc(q[6])}</p>
      ${gast()?wacht:knop(nr===laatsteVraag?'Eindklassement':vraagInRonde()===vragenPerRonde?'Tussenstand':'Volgende vraag','verder')}
      ${spelers.length>1?`<div class="overzicht">${spelers.map((p,j)=>spelerRij(p,j,`<span class="${antwoorden[j]===q[5]?'juist':''}">${antwoorden[j]} · ${antwoorden[j]===q[5]?'+1':'0'} pt</span>`)).join('')}</div>`:''}`:
      !lokaal()?`<p role="status">${keuze?'Antwoord vastgelegd · ':''}${aantal}/${spelers.length} antwoorden binnen</p>
      ${!gast()&&keuze?'<button class="licht" data-do="sluit">Vraag afsluiten</button>':''}`:''}`);
  tik();
}
main.onclick=async e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled) return;
  const {do:actie,wis,keus}=b.dataset;
  if(wis!==undefined){namen.splice(Number(wis),1);start();return}
  if(keus) {
    if(gast()) {
      if(pending||!host.open) return;
      pending=true;
      host.send({nr:spel.nr,keus});
      b.classList.add('gekozen');
      document.querySelectorAll('[data-keus]').forEach(el=>el.disabled=true);
    } else antwoord(index(),keus);
    return;
  }
  switch(actie) {
    case 'regels': $('#uitleg').showModal();break;
    case 'toe': if(namen.length>=maxSpelers) return; namen.push('');start();$('.veld:last-child input').focus();break;
    case 'online': case 'lokaal': mode=actie;start();break;
    case 'begin': begin();break;
    case 'verder': verder();break;
    case 'sluit': if(confirm('Vraag afsluiten? Wie nog niet heeft geantwoord krijgt geen punt.')) sluit();break;
    case 'opnieuw': start();break;
    case 'terug':
      if(!spel||spel.fase==='einde'||confirm('Wil je de quiz verlaten? Als spelleider sluit je de hele kamer.')) location.href=location.href.split(/[?#]/)[0];
      break;
    case 'kopie':
      try { await navigator.clipboard.writeText($('#link').value); b.textContent='Link gekopieerd!' }
      catch { $('#link').select();fout('Kopieer de geselecteerde link handmatig.') }
  }
};
start();
