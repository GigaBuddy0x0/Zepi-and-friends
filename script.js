const main=document.querySelector('main');
const paths={
home:'m3 10 9-7 9 7v10h-6v-6H9v6H3z',map:'m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15m6-12v15',book:'M3 4h5q4 0 4 3 0-3 4-3h5v15h-5q-4 0-4 2-1-2-4-2H3z M12 7v14',chart:'M4 20V4m0 16h17 M8 16v-5m5 5V7m5 9v-8',rocket:'M8 15c2-7 7-12 13-12 0 6-5 12-12 14z M8 10H5l-3 5h6m6 1v4l-5 2v-5 M5 18l-3 3 M16 8h.1',arrow:'M4 12h15m-6-6 6 6-6 6',compass:'m16 7-3 7-6 3 3-7z M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',award:'m12 2 3 6 6 1-4.5 4.5 1 7-5.5-3-6 3 1-7L2 9l7-1z',radio:'M9 8a6 6 0 0 0 0 8m6-8a6 6 0 0 1 0 8M6 4a11 11 0 0 0 0 16m12-16a11 11 0 0 1 0 16 M12 12h.1',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'};
function icon(k){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
const nav=[['accueil','Accueil','home'],['carte','Carte des missions','map'],['activites','Sept activités','book'],['progres','Mon progrès','chart']];
const key='mission05.expedition.v1';let state={draft:{},best:{},creative:false},saved=true;
try{const old=JSON.parse(localStorage.getItem(key));if(old&&typeof old==='object')state={draft:old.draft||{},best:old.best||{},creative:old.creative===true}}catch{saved=false}
function save(){try{localStorage.setItem(key,JSON.stringify(state));saved=true}catch{saved=false}document.querySelectorAll('.saveStatus').forEach(el=>el.textContent=saveText())}
function saveText(){return saved?'Enregistrement automatique sur cet appareil.':'Stockage indisponible : la progression reste dans cet onglet.'}
function done(i){if(i===6)return state.creative;if(i===7)return tests.every((_,j)=>passed('7-'+(j+1)));return passed(i)}
function passed(id){return state.best[id]===banks[id].length}
const completed=()=>activities.filter((_,i)=>done(i+1)).length;
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=i=>String(i).padStart(2,'0');
function button(url,label,k='arrow',secondary=false){return `<a class="btn ${secondary?'secondary':''}" href="#${url}">${icon(k)} ${label}</a>`}
function label(s){return '<div class="over">'+s+'</div>'}
const stationNotes = [
  {
    caption: 'En orbite',
    tip: 'Qui a fait le tour de la Terre ? Repère les dates et raconte deux premières spatiales.',
    help: 'Найди в тексте две даты. Расскажи, кто и что впервые сделал в космосе.'
  },
  {
    caption: 'Paris → Lyon',
    tip: 'Pour aller à Lyon, je prends le train. Et toi ? Compare le train et l’avion avec « mais ».',
    help: 'Назови преимущество и недостаток двух видов транспорта. Свяжи мысли союзом mais — «но».'
  },
  {
    caption: 'À l’écran',
    tip: 'Comment le visage de ton ami arrive-t-il sur ton écran ? Suis le trajet de l’image.',
    help: 'Проследи путь изображения от камеры до экрана. Попробуй объяснить его другу своими словами.'
  },
  {
    caption: 'Au cinéma',
    tip: 'On vole sans quitter son siège. Tu viens avec moi ? Invite un ami au Futuroscope et propose une heure.',
    help: 'Узнай, как устроена иллюзия полёта. Пригласи друга в парк и договорись о времени.'
  },
  {
    caption: 'Et si… ?',
    tip: 'Une plante pousse plus vite que l’autre. Pourquoi ? Commence ton hypothèse par « Peut-être que… »',
    help: 'Предложи объяснение наблюдению, начиная со слов «Возможно, что…». Подумай, как его проверить.'
  }
];

const activityNotes = [
  {
    mood: 'explain', caption: 'Plan · nom · matin', object: 'tape',
    tip: 'Écoute la fin des mots. Pour le son [ɔ̃], arrondis les lèvres comme dans « ballon ».',
    help: 'Повтори три ряда слов за диктором. Сравни носовые звуки, затем послушай рассказ о Мартене и ответь на четыре вопроса.'
  },
  {
    mood: 'thinking', caption: 'Par avion', object: 'letter',
    tip: 'J’ai une lettre pour la Lune. Comment la faire voyager ? Pense à l’usage de chaque objet.',
    help: 'Сначала подбери определения, затем распредели слова по темам. В конце впиши пропущенное слово по-французски.'
  },
  {
    mood: 'explain', caption: 'Avant · après', object: 'clock',
    tip: '« Quand le film aura commencé, je me tairai. » Quelle action aura lieu en premier ?',
    help: 'Определи время и лицо глагола. Для двух будущих действий выясни, какое завершится раньше. Формы глаголов есть в памятке.'
  },
  {
    mood: 'thinking', caption: 'Lundi · mardi…', object: 'book',
    tip: 'Le premier modèle fonctionne à moitié. Qu’est-ce qui change à chaque essai ? Repère les jours dans le journal.',
    help: 'Прочитай дневник. Для каждого дня найди проблему и способ её решения. Возвращайся к записям, когда отвечаешь на вопросы.'
  },
  {
    mood: 'welcome', caption: 'Allô, la Terre ?', object: 'tape',
    tip: 'Léa m’appelle depuis la Terre. Écoute les verbes au futur pour découvrir mes projets.',
    help: 'Прослушай разговор дважды. Сначала определи, кто и откуда звонит. Затем обрати внимание на цель опыта и сроки возвращения.'
  },
  {
    mood: 'explain', caption: 'En 2050…', object: 'book',
    tip: 'À quoi servira ton invention ? Pour inviter un ami à l’essayer, commence par « Ça te dirait de… ? »',
    help: 'Напиши 5–7 предложений об изобретении. Подготовь и разыграй телефонный диалог из шести реплик. Оцени свою работу по трём критериям.'
  },
  {
    mood: 'neutral', caption: 'Bilan de vol', object: 'clock',
    tip: 'Choisis un test. Je garde ton meilleur résultat pour chacun des trois tests.',
    help: 'Пройди три теста в любом порядке. Для завершения каждого нужны все верные ответы за одну попытку. Ошибки можно исправить.'
  }
];

function companion({ mood = 'explain', caption, object = 'letter', tip, help }, planetIndex) {
  return `<aside class="guide" aria-label="Zépi">
    <div class="collage">
      <div class="postcard" aria-hidden="true">
        <canvas data-hero></canvas>
        <canvas class="moon" data-planet="${planetIndex}"></canvas>
      </div>
      <img class="mascot" src="./images/zepi_${mood}.png" data-mood="${mood}" alt="Zépi">
      <span class="souvenir ${object}" aria-hidden="true"></span>
      <span class="caption">${caption}</span>
    </div>
    <div class="message">
      <h2>Zépi</h2>
      <p class="tip">${tip}</p>
      <p class="reply" hidden></p>
      <details lang="ru">
        <summary>Пояснение по-русски</summary>
        <p>${help}</p>
      </details>
    </div>
  </aside>`;
}

function spread(intro, note, content, planetIndex = 0) {
  return `<div class="spread">
    <div class="intro">${intro}</div>
    ${companion(note, planetIndex)}
    <div class="work">${content}</div>
  </div>`;
}

function activityStation(id) {
  return stations.findIndex(station => station.activities.includes(id));
}

function stationCards(){
 return '<div class="stationgrid">'+stations.map((s,i)=>`
  <a class="stationcard" href="#station-${i+1}">
   <div class="planetart"><canvas data-planet="${i}" aria-hidden="true"></canvas></div>
   <div class="cardbody"><span class="stationnum">Station ${pad(i+1)}</span><h3>${s.title}</h3></div>
  </a>`).join('')+'</div>';
}
function progressBar(){
 const count=completed(),pct=Math.round(count/7*100);
 return `<a class="progressbar" href="#progres"><div class="proglabel"><b>Mon progrès</b><small>${count} / 7 activités terminées</small></div><div class="track"><i style="width:${pct}%"></i></div><strong>${pct} %</strong>${icon('arrow')}</a>`;
}
function sectionTitle(title,link=''){
 return `<div class="sectiontitle"><h2>${title}</h2>${link}</div>`;
}
function home(){
 return `<section class="hero">
  <div class="herocopy">
   ${label('Carnet d’expédition <span>Français · 6ᵉ</span>')}
   <h1>Les découvertes<br>miraculeuses</h1>
   <p>Avec Zépi, explore cinq stations et raconte en français les découvertes d’aujourd’hui et de demain.</p>
   <div class="actions">${button('station-1','Commencer','arrow')}${button('carte','Voir la carte','map',true)}</div>
  </div>
  <figure class="portrait"><canvas data-hero aria-hidden="true"></canvas><img src="./images/zepi_welcome.png" alt="Zépi te salue" width="1024" height="1024" fetchpriority="high"><figcaption><b>Zépi</b>Guide de l’expédition</figcaption></figure>
 </section>${progressBar()}
 ${sectionTitle('Les cinq stations','<a class="textlink" href="#carte">Carte complète '+icon('arrow')+'</a>')}${stationCards()}
 ${sectionTitle('Sept activités','<a class="textlink" href="#activites">Tout voir '+icon('arrow')+'</a>')}${activityList([1,2,3])}`;
}
function head(over,title,desc=''){return (over?label(over):'')+'<h1 class="pageTitle">'+title+'</h1>'+(desc?'<p class="lead">'+desc+'</p>':'')}
function activityList(ids){
 return '<div class="activitylist">'+ids.map(i=>`<a href="#activite-${i}"><span class="indexnum">${pad(i)}</span><div>${label(skills[i-1])}<b>${activities[i-1]}</b></div><span class="end">${done(i)?'<span aria-label="Activité terminée">✓</span>':icon('arrow')}</span></a>`).join('')+'</div>';
}
const diagrams=[
['Mettre un satellite en orbite','Le lanceur décolle','Il libère le satellite','Le satellite observe la Terre'],
['Le voyage d’une lettre','Le pilote reçoit le courrier','Il traverse les montagnes','Les lettres arrivent à destination'],
['Le trajet d’une image','La caméra capte la lumière','Le signal voyage','L’écran affiche l’image'],
['Le cinéma dynamique','Le film montre un virage','Le siège s’incline','Le spectateur ressent le mouvement'],
['Tester une idée','Observer les deux plantes','Proposer une hypothèse','Faire une expérience']
];
function diagram(i){const [title,...steps]=diagrams[i-1];return '<figure class="diagram"><figcaption>'+title+'</figcaption><ol>'+steps.map((s,j)=>'<li><span>'+pad(j+1)+'</span>'+s+'</li>').join('')+'</ol></figure>'}
function station(i) {
  const s = stations[i - 1];
  const intro = `<a class="back" href="#carte">← Carte des missions</a>
    ${head('Station ' + pad(i) + ' / 05', s.title, s.words)}`;
  const content = `<section class="panel">
    ${s.lessons.map(([title, text]) => `<h2>${title}</h2><p>${text}</p>`).join('')}
    ${diagram(i)}
  </section>
  ${sectionTitle('Activités de la station')}
  ${activityList(s.activities)}
  <div class="actions">${button(i < 5 ? 'station-' + (i + 1) : 'progres', i < 5 ? 'Station suivante' : 'Mon progrès')}</div>`;
  const object = ['tape', 'letter', 'book', 'clock', 'book'][i - 1];
  return spread(intro, { ...stationNotes[i - 1], object }, content, i - 1);
}

function progress() {
  const count = completed();
  const note = {
    mood: count ? 'happy' : 'welcome', object: 'book', caption: 'Journal de bord',
    tip: count === 7 ? 'Tu as terminé les sept activités. Quelle découverte raconteras-tu à tes amis ?'
      : 'Pour gagner un insigne, termine les activités indiquées sous son nom.',
    help: 'Под каждой наградой указаны номера нужных заданий. Галочка в списке означает, что задание выполнено.'
  };
  const awards = stations.map(s => {
    const ok = s.activities.every(done);
    return `<div class="award ${ok ? 'unlocked' : ''}">${icon('award')}
      <b>${s.award}</b><small>${ok ? 'Obtenu' : 'À obtenir'} · ${s.activities.map(x => '№ ' + x).join(' + ')}</small>
    </div>`;
  }).join('');
  return spread(head('Carnet d’expédition', 'Mon progrès'), note, `
    ${progressBar()}
    ${sectionTitle('Mes cinq insignes')}
    <div class="awards">${awards}</div>
    ${sectionTitle('Mes activités')}
    ${activityList([1,2,3,4,5,6,7])}
    <p class="saveStatus">${saveText()}</p>`, 4);
}

function mapPage() {
  const note = {
    mood: 'welcome', caption: 'En route', object: 'letter',
    tip: 'Choisis ta première destination. Sur chaque planète, tu trouveras une histoire et des activités.',
    help: 'Начни с любой планеты. Прочитай материал и перейди к заданиям в конце страницы.'
  };
  return spread(head('', 'Carte des missions'), note, stationCards(), 3);
}

function activityPage() {
  const note = {
    mood: 'neutral', caption: 'À toi de jouer', object: 'book',
    tip: 'Tu veux écouter un appel depuis l’espace ou créer une invention ? Choisis ton activité.',
    help: 'Можно начать с любого задания. Ссылка над его заголовком ведёт на станцию с материалами по теме.'
  };
  return spread(head('', 'Sept activités', 'Entraîne-toi à écouter, comprendre et parler français.'), note, activityList([1,2,3,4,5,6,7]), 2);
}

function audioBox(i){const name=i===1?'Phonetics':'Listening';return `<div class="panel"><h2>${icon('radio')} Transmission audio</h2><p>${i===1?'Écoute les trois séries, répète chaque mot, puis lis le récit à voix haute. Compare tes voyelles avec celles que tu entends dans l’enregistrement.':'Écoute une première fois pour identifier les interlocuteurs. À la deuxième écoute, repère le projet et la date du retour.'}</p><audio controls preload="metadata" src="./audio/${name}.mp3">Audio MP3</audio><a class="textlink" href="./audio/${name}.txt" target="_blank" rel="noopener">Lire la transcription ↗</a></div>`}
function creative(){const d=state.draft;return `<form id="creative" class="panel"><h2>À l’écrit · Une invention pour demain</h2><p>Écris 5 à 7 phrases. Présente une invention, son utilité et un risque. Emploie le futur simple et le futur antérieur. Donne ton avis avec « parce que ».</p><label>Mon texte<textarea required data-field="writing">${escapeHtml(d.writing)}</textarea></label><h2>À l’oral · Un appel à un ami</h2><p>Prépare un dialogue de six répliques. Téléphone à un ami, invite-le à essayer ton invention. Ton ami accepte ou refuse et explique pourquoi. Donne un conseil. Joue les deux rôles ou travaille à deux.</p><label>Mes notes pour le dialogue<textarea required data-field="speaking">${escapeHtml(d.speaking)}</textarea></label><fieldset><legend>Mon autoévaluation</legend>${['J’ai présenté un avantage et un risque et justifié mon avis.','J’ai vérifié mes deux temps du futur.','J’ai joué le dialogue avec une invitation, une réponse et un conseil.'].map((l,j)=>`<label class="check"><input type="checkbox" required data-field="criterion${j}" ${d['criterion'+j]?'checked':''}>${l}</label>`).join('')}</fieldset><p>Relis ton travail avec un camarade ou ton professeur. La validation enregistre ton autoévaluation.</p><button class="btn">Valider mon autoévaluation</button><div id="result" role="status">${state.creative?'Autoévaluation enregistrée.':''}</div></form>`}
function questions(id){return `<form id="quiz" class="panel" data-bank="${id}"><h2>À toi de répondre</h2><p>${banks[id].length} questions · ${banks[id].some(row => !row[2]) ? 'Choisis ou écris ta réponse' : 'Choisis une réponse par question'}</p>${banks[id].map(([q,a,wrong],j)=>{const field=id+':'+j,v=state.draft[field]||'',opts=wrong?wrong.split('|'):[];opts.splice((j+Number(String(id).slice(-1)))%3,0,a);
return `<fieldset><legend><span class="qnum">${pad(j+1)}</span> ${q}</legend>${wrong?opts.map(s=>`<label class="choice"><input required type="radio" name="q${j}" data-field="${field}" value="${escapeHtml(s)}" ${v===s?'checked':''}>${s}</label>`).join(''):`<input required type="text" aria-label="Réponse à la question ${j+1}" data-field="${field}" value="${escapeHtml(v)}" placeholder="Ta réponse" autocomplete="off">` }<p class="feedback" data-feedback="${j}"></p></fieldset>`}).join('')}<button class="btn">Vérifier mes réponses ${icon('arrow')}</button><div id="result" role="status"></div></form>`}
function activity(i, sub) {
  const index = activityStation(i);
  const note = { ...activityNotes[i - 1] };
  const intro = `<div class="breadcrumbs">
    <a class="back" href="#activites">← Sept activités</a>
    <a class="back" href="#station-${index + 1}">Station ${pad(index + 1)} · ${stations[index].title}</a>
  </div>${head('Activité ' + pad(i) + ' / ' + skills[i - 1], activities[i - 1])}`;
  let content = '';
  if (i === 1 || i === 5) content += audioBox(i);
  if (i === 4) {
    content += '<article class="panel journal">' + label('Carnet de lecture')
      + journal.split('\n\n').map(s => '<p>' + s + '</p>').join('') + '</article>';
  }
  if ([3, 6, 7].includes(i)) {
    content += '<details class="panel"><summary>Fiche de grammaire · Памятка</summary>' + grammar + '</details>';
  }
  if (i === 7) {
    content += '<div class="testlinks">' + tests.map((title, j) => {
      const id = '7-' + (j + 1);
      return `<a ${sub === j + 1 ? 'class="current" aria-current="page"' : ''} href="#activite-${id}">
        ${title}<small>${banks[id].length} questions · meilleur score ${state.best[id] || 0}</small>
      </a>`;
    }).join('') + '</div>';
    if (!sub) return spread(intro, note, content, index);
    note.mood = 'thinking';
    note.tip = [
      'Repère le sujet et les mots qui indiquent le temps avant de choisir la forme du verbe.',
      'Pense aux cinq stations. Dans laquelle as-tu rencontré ce mot ou ce personnage ?',
      'Pour chaque question, cherche un indice dans la situation, puis relis la phrase entière.'
    ][sub - 1];
  }
  content += i === 6 ? creative() : questions(i === 7 ? '7-' + sub : i);
  content += '<p class="saveStatus">' + saveText() + '</p>';
  return spread(intro, note, content, index);
}

function render(){
 const route=location.hash.slice(1)||'accueil',match=route.match(/^activite-([1-7])(?:-([1-3]))?$/),sm=route.match(/^station-([1-5])$/);
 main.classList.toggle('reading',route==='guide');
 const active=sm?'carte':match?'activites':route;
 document.querySelector('nav').innerHTML=nav.map(([r,t,k])=>`<a href="#${r}" ${active===r?'aria-current="page"':''}>${icon(k)}<span>${t}</span></a>`).join('');
 if(sm)main.innerHTML=station(+sm[1]);else if(match)main.innerHTML=activity(+match[1],+match[2]||0);
 else if(route==='carte')main.innerHTML=mapPage();
 else if(route==='activites')main.innerHTML=activityPage();
 else if(route==='progres')main.innerHTML=progress();
 else if(route==='guide')main.innerHTML=head('MISSION 05','Guide de l’expédition')+`
   <article class="panel" lang="ru">
     <h2>Как заниматься</h2>
     <p>Открой станцию, прочитай материалы и перейди к заданиям. Для прослушивания нажми ▶ в аудиоплеере. После проверки исправь ошибки и попробуй снова. Для завершения теста ответь верно на все вопросы. В творческом задании заполни оба поля и отметь критерии самооценки.</p>
     <p>В Mon progrès отображаются награды за задания каждой станции. Ответы сохраняются в этом браузере на этом устройстве. После очистки данных браузера прогресс исчезнет.</p>
     <h2>Об учебном комплексе</h2>
     <p>Автор-составитель — Красильникова Дарья Михайловна. Французский язык, 6 класс. По тематике модуля 5 «Que de découvertes miraculeuses…», с. 101–122 учебника А. С. Кулигиной, издательство «Просвещение».</p>
     <h2>Описательный блок</h2>
     <p>Учебник: «Le français en perspective», 6 класс. Выходные данные: Кулигина А. С. Французский язык. 6 класс : учеб. для общеобразоват, организаций и шк. с углубл. изучением фр. яз. / А. С. Кулигина. - 6-е изд. М. : Просвещение, 2019. - 192 с. : ил. - ISBN 978-5-09-072381-7.</p>
     <p>Тема ЭУМК по учебнику: «Грамматическая составляющая Unité 5: Le futur simple и le futur antérieur» в рамках общей темы «Que de découvertes miraculeuses...» (с интеграцией лексики по темам «Космос», «Изобретения XX века», «Транспорт»).</p>
     <p>Обоснование: Грамматический блок пятого раздела учебника (стр. 113-115), посвященный двум будущим временам, требует особого интерактивного подхода по нескольким причинам. Материал по сравнению двух времен сложен и абстрактен и представляет значительную трудность для учащихся 6 класса. Им сложно уловить разницу между простым будущим и будущим предшествующим. Цифровые инструменты позволяют визуализировать эти два подхода к использованию будущего времени, делая грамматику наглядной. Кроме того, разнообразие интерактивных заданий поможет автоматизировать и закрепить навык использования времен у детей, а благодаря интеграции уже изучаемой лексики из учебника дети смогут закрепить и автоматизировать и её тоже.</p>
   </article>`;
 else main.innerHTML=home();
 illustrate();document.title=(main.querySelector('h1')?.textContent||'Accueil')+' · Mission 05';
}
function normalize(s){return String(s||'').trim().normalize('NFC').toLocaleLowerCase('fr').replace(/[’‘]/g,"'").replace(/\s+/g,' ')}
function guideMood(mood, reply = '') {
  const mascot = main.querySelector('.mascot');
  mascot.src = './images/zepi_' + (mood || mascot.dataset.mood) + '.png';
  const reaction = main.querySelector('.reply');
  reaction.textContent = reply;
  reaction.hidden = !reply;
  main.querySelector('.tip').hidden = Boolean(reply);
}

function nextStep(activity) {
  if (completed() === activities.length) return button('progres', 'Voir mes insignes');
  const current = activityStation(activity);
  const remaining = stations[current].activities.find(i => !done(i));
  if (remaining === 7 || (activity === 7 && !done(7))) {
    const test = tests.findIndex((_, i) => !passed('7-' + (i + 1)));
    return button('activite-7-' + (test + 1), tests[test]);
  }
  if (remaining) return button('activite-' + remaining, skills[remaining - 1]);
  // Visit uncompleted stations in map order, including ones skipped earlier.
  for (let offset = 1; offset <= stations.length; offset++) {
    const index = (current + offset) % stations.length;
    if (!stations[index].activities.every(done)) {
      return button('station-' + (index + 1), 'Station ' + pad(index + 1) + ' · ' + stations[index].title);
    }
  }
}

main.addEventListener('input', event => {
  const control = event.target;
  const field = control.dataset.field;
  if (!field) return;
  state.draft[field] = control.type === 'checkbox' ? control.checked : control.value;
  if (control.closest('#creative')) state.creative = false;
  const feedback = control.closest('fieldset')?.querySelector('.feedback');
  if (feedback) {
    feedback.textContent = '';
    feedback.className = 'feedback';
  }
  const result = document.getElementById('result');
  if (result.hasChildNodes()) {
    result.replaceChildren();
    guideMood();
  }
  save();
});

function gradeQuiz(form) {
  const id = form.dataset.bank;
  const rows = banks[id];
  let score = 0;
  rows.forEach(([, answer, , why], j) => {
    const ok = normalize(state.draft[id + ':' + j]) === normalize(answer);
    if (ok) score++;
    const feedback = form.querySelector('[data-feedback="' + j + '"]');
    feedback.className = 'feedback ' + (ok ? 'good' : 'retry');
    feedback.textContent = (ok ? '✓ Correct. ' : 'À revoir. Réponse : ' + answer + '. ') + why;
  });
  state.best[id] = Math.max(score, state.best[id] || 0);
  if (id.startsWith('7-')) {
    document.querySelector('.testlinks .current small').textContent =
      rows.length + ' questions · meilleur score ' + state.best[id];
  }
  return { score, total: rows.length, activity: Number(id.split('-')[0]) };
}

main.addEventListener('submit', event => {
  event.preventDefault();
  const result = document.getElementById('result');
  let activity = 6;
  let success = true;
  let message = 'Ton autoévaluation est enregistrée. Tu peux partager ton travail avec ton professeur.';
  if (event.target.id === 'creative') {
    if (!['writing', 'speaking'].every(field => String(state.draft[field] || '').trim())) {
      result.textContent = 'Complète les deux productions.';
      return;
    }
    state.creative = true;
  } else {
    const grade = gradeQuiz(event.target);
    activity = grade.activity;
    success = grade.score === grade.total;
    const comment = success ? (activity === 7 ? 'Test réussi' : 'Activité terminée')
      : 'Relis les explications et essaie encore.';
    message = grade.score + ' / ' + grade.total + ' · ' + comment;
  }
  save();
  const mood = success ? 'happy' : 'explain';
  const reactions = [
    'Tu as reconnu les trois sons. Essaie maintenant de dire « demain matin » sans regarder le texte.',
    'Tu as retrouvé les mots de la mission. Lequel utiliseras-tu dans ta prochaine phrase ?',
    'Tu as voyagé dans le temps. À toi de raconter ce que tu feras demain.',
    'Tu as suivi les essais de l’inventeur. Que changerais-tu dans son modèle ?',
    'Tu as compris mon appel. Peux-tu résumer notre expérience en une phrase ?',
    'Ton invention est prête. À qui aimerais-tu la présenter ?',
    done(7) ? 'Tu as réussi les trois tests. Bravo pour ta persévérance.' : 'Ce test est réussi. On continue ?'
  ];
  guideMood(mood, success ? reactions[activity - 1] : 'On reprend ensemble ? Cherche la première réponse à revoir et lis son explication.');
  const action = success ? nextStep(activity)
    : '<button type="button" class="btn" data-review>Revoir mes erreurs</button>';
  result.innerHTML = `<div class="reaction">
    <img src="./images/zepi_${mood}.png" alt="Zépi">
    <p>${message}</p>
  </div>
  <div class="actions">${action}
    ${success && completed() === activities.length ? '' : '<a class="textlink" href="#progres">Voir mon progrès →</a>'}
  </div>`;
  result.querySelector('[data-review]')?.addEventListener('click', () => {
    const fieldset = main.querySelector('.feedback.retry').closest('fieldset');
    fieldset.querySelector('input:checked, input[type="text"]').focus({ preventScroll: true });
    fieldset.scrollIntoView({ block: 'center' });
  });
  result.scrollIntoView({ block: 'nearest' });
});

document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);main.focus({preventScroll:true})});render();
