/* DTZ productive-skills workshop. Independent companion to the core UI.
   No remote speech or uploads. Exam deadline is an absolute local timestamp. */
(() => {
  'use strict';
  const root = window;
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const select = s => document.querySelector(s);
  const now = () => Date.now();
  const SESSION_MS = 30 * 60 * 1000;
  const viewState = {kind:null, exam:false, writingIndex:0, speakingIndex:0, part:1, picture:0, planStep:0, speakDeadline:null, speakExpired:false, speakDone:false,lastSpeakKey:null};
  let tick = null, microphone = null, recorder = null, recordStartedAt = 0, recorderKey = null, micRequest = 0, pendingMic = false, mediaNotes = '', mediaEpoch=0;
  const recordings = new Map();
  const allTasks = () => typeof WRITING !== 'undefined' ? WRITING : [];
  const allPlans = () => typeof SPEAK !== 'undefined' ? SPEAK : [];
  const selectedUnit = () => typeof unit !== 'undefined' ? String(unit) : 'all';
  const uiState = () => {
    if (typeof state === 'undefined') throw new Error('DTZ state is unavailable');
    if (!state.productive || typeof state.productive !== 'object') state.productive = {};
    state.productive.rubrics ||= {};
    state.productive.writingHistory ||= [];
    state.drafts ||= {};
    return state.productive;
  };
  const persist = () => { if (typeof save === 'function') save(); };
  const rerender = () => { if (typeof render === 'function') render(); };
  const notice = message => { if (typeof notify === 'function') notify(message); };
  const taskName = task => task ? task.title : 'Noch keine Aufgabe';
  const button = (label, action, tone='primary', extra='') => `<button type="button" class="${tone} p-button" data-p-action="${action}" ${extra}>${label}</button>`;
  const wordCount = text => String(text || '').trim().split(/\s+/).filter(Boolean).length;
  const timeString = ms => {const seconds=Math.max(0,Math.ceil(ms/1000));return `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;};
  const relevant = a => selectedUnit()==='all'||selectedUnit()==='0' ? a : a.filter(t=>t.u===+selectedUnit());
  const unitWidget = () => typeof unitSelect==='function' ? unitSelect() : '';
  const draftKey = t => `w${t.u}`;
  const currentTask = () => { const tasks=relevant(allTasks()); return tasks[viewState.writingIndex % Math.max(1,tasks.length)] || allTasks()[0]; };
  const currentPlan = () => {if(viewState.kind==='speaking'&&viewState.exam){const e=uiState().speakingExam;const fixed=allPlans().find(p=>p.u===e?.planUnit);if(fixed)return fixed;}const plans=relevant(allPlans()); return plans[viewState.speakingIndex % Math.max(1,plans.length)] || allPlans()[0]; };
  const sectionStart = (kind,exam) => `<section class="productive" data-productive-kind="${kind}" data-productive-exam="${exam?'true':'false'}">`;
  const skillLabel = (label, exam) => `<div class="p-eyebrow"><span>${label}</span><span class="p-tag ${exam?'p-tag-exam':''}">${exam?'PRÜFUNGSSIMULATION':'LERNMODUS'}</span></div>`;
  const head = (label,title,description,exam) => `<div class="p-hero"><button type="button" class="p-return" data-go="${exam?'examhub':'practice'}">‹ ${exam?'Zur Prüfungssimulation':'Zur Übersicht'}</button>${skillLabel(label,exam)}<h2>${title}</h2><p>${description}</p></div>`;

  function examKey(exam){ return `exam-${exam.startedAt}`; }
  function writingExam(){ return uiState().writingExam || null; }
  function finishWriting(reason, shouldRender=true){
    const exam=writingExam();
    if(!exam || exam.status!=='active') return;
    exam.status='finished';exam.finishedAt=Math.min(now(),exam.deadline);exam.reason=now()>=exam.deadline?'expired':reason;
    persist();
    if(shouldRender && viewState.kind==='writing' && viewState.exam) rerender();
  }
  function reconcileWriting(){const ex=writingExam();if(ex?.status==='active' && now() >= ex.deadline)finishWriting('expired',false);return writingExam();}
  function startWriting(){
    if(reconcileWriting()?.status==='active')return;
    const tasks=allTasks();if(tasks.length<2)return;
    const usingUnit=+selectedUnit();
    let i=tasks.findIndex(t=>t.u===usingUnit);if(i<0)i=Math.floor(Math.random()*tasks.length);
    let j=(i+1+Math.floor(Math.random()*(tasks.length-1)))%tasks.length;if(i===j)j=(i+1)%tasks.length;
    const startedAt=now();
    uiState().writingExam={status:'active',taskChoices:[tasks[i].u,tasks[j].u],taskId:null,answer:'',startedAt,deadline:startedAt+SESSION_MS,finishedAt:null,reason:null};
    persist();rerender();
  }
  function chooseWriting(taskId){
    const ex=reconcileWriting();if(ex?.status!=='active'||ex.taskId!==null||!ex.taskChoices.includes(taskId))return;
    ex.taskId=taskId;persist();rerender();
  }
  function newWriting(){
    const p=uiState(), old=reconcileWriting(); if(old?.status==='active')return;
    if(old?.status==='finished')p.writingHistory.push({...old});
    p.writingExam=null;persist();rerender();
  }
  const RUBRIC = [
    {title:'Aufgabenbewältigung',en:'Task fulfilment',desc:'Did you cover each required point in a meaningful sentence? Is the situation and your request clear to the recipient?', checks:p=>[...p.points.map(x=>`Leitpunkt: ${x}`),'Anlass und Anliegen sind klar.']},
    {title:'Kommunikative Gestaltung',en:'Communicative design',desc:'Check the structure, register, links between ideas, greeting and closing. Use a request or question when needed.',checks:()=>['Passende Anrede und Verabschiedung.','Klarer Aufbau mit Absätzen.','Du/Sie passt zur angesprochenen Person und bleibt einheitlich.','Sätze sinnvoll verbinden (z. B. deshalb, obwohl, außerdem).']},
    {title:'Sprachliche Korrektheit',en:'Accuracy',desc:'Check verb endings, position of conjugated verbs, cases, article/adjective endings, spelling and punctuation.',checks:()=>['Verbstellung im Haupt- und Nebensatz.','Kasus, Artikel und Adjektivendungen.','Verbkonjugation, Zeitform und Präpositionen.','Großschreibung, Rechtschreibung und Satzzeichen.']},
    {title:'Wortschatz',en:'Vocabulary',desc:'Use appropriate, precise vocabulary for the situation. Rephrase and avoid repeating the same word in every sentence.',checks:()=>['Wortwahl passt zur Situation.','Wichtige Ausdrücke sind korrekt verwendet.','Sinnvolle Abwechslung ohne unnötige komplizierte Formulierungen.']}
  ];
  function rubricView(t,key){
    if(!t)return '';
    const saved=uiState().rubrics[key]||{};
    const values=RUBRIC.map((_,i)=>saved.scores?.[i]);
    const any=values.every(x=>Number.isInteger(x)&&x>=0&&x<=5), total=any?values.reduce((a,b)=>a+b,0):null;
    const estimate=total===null?'Noch nicht vollständig bewertet':total>=15?'B1-Bereich':total>=7?'A2-Bereich':'Unter A2-Bereich';
    return `<details class="p-rubric" data-p-details="${E(key)}" ${saved.expanded?'open':''}><summary><span><strong>Selbstbewertung</strong><small>Vier Kriterien · maximal 20 Punkte</small></span><span class="p-disclosure">▾</span></summary><div class="p-rubric-inner"><p class="p-help">Check your own work before assigning points. Use 0 for no evidence, 1–2 for limited fulfilment, 3–4 for mostly clear, and 5 for strong fulfilment. This is a practice guide, not an official examiner mark.</p>${RUBRIC.map((r,i)=>`<section class="p-criterion"><div class="p-criterion-head"><div><span class="p-criterion-number">0${i+1}</span><h4>${E(r.title)}</h4><small>${E(r.en)}</small></div><label class="p-score-label">Punkte<select data-p-score="${i}" data-p-rubric="${E(key)}" aria-label="Punkte für ${E(r.title)}"><option value="">–</option>${[0,1,2,3,4,5].map(x=>`<option value="${x}" ${values[i]===x?'selected':''}>${x}/5</option>`).join('')}</select></label></div><p class="p-help">${E(r.desc)}</p><ul class="p-checks">${r.checks(t).map((text,j)=>{const c=`${i}-${j}`;return `<li><label><input type="checkbox" data-p-check="${c}" data-p-rubric="${E(key)}" ${saved.checks?.[c]?'checked':''}><span>${E(text)}</span></label></li>`;}).join('')}</ul></section>`).join('')}<div class="p-rubric-total"><strong data-p-total="${E(key)}">${total===null?'–':total} / 20</strong><span data-p-estimate="${E(key)}">${estimate}</span></div><p class="p-help">Einzelübung – kein offizieller Punktwert. Only a licensed examiner can award a real DTZ score. Writing B1 starts at 15/20; this estimate is not an overall DTZ result.</p></div></details>`;
  }
  function taskPrompt(t){return `<div class="p-prompt"><span class="p-eyebrow-label">SCHREIBAUFGABE</span><h3>${E(t.title)}</h3><p>${E(t.context)}</p><div class="p-points"><strong>Schreiben Sie etwas zu folgenden Punkten:</strong><ol>${t.points.map(x=>`<li>${E(x)}</li>`).join('')}</ol></div><p class="p-formal">Vergessen Sie nicht die passende Anrede und den Gruß.</p></div>`;}
  function editor(t,key,text,{locked=false,exam=false}={}){return `<section class="p-editor p-card"><div class="p-editor-head"><h3>${locked?'Dein abgegebener Text':'Dein Text'}</h3><span data-p-wordcount>${wordCount(text)} Wörter</span></div><label class="p-sr-only" for="productive-draft">${locked?'Abgegebener Text':'Deinen Text schreiben'}</label><textarea id="productive-draft" data-p-draft="${E(key)}" data-p-draft-mode="${exam?'exam':'study'}" ${locked?'readonly aria-readonly="true"':''} placeholder="${locked?'Keine Antwort abgegeben.':'Beginne mit einer passenden Anrede …'}" rows="12" autocomplete="off" ${exam?'spellcheck="false" autocorrect="off" autocapitalize="off"':''}>${E(text)}</textarea><div class="p-editor-foot"><span class="p-help">${locked?'Abgeschlossen · nicht mehr veränderbar':exam?'Deine Antwort wird lokal gespeichert. Die Uhr läuft weiter.':'Entwurf wird automatisch auf diesem Gerät gespeichert.'}</span>${button('Text kopieren','copy-draft','ghost mini')}</div></section>`;}
  function modelView(t){return `<details class="p-model"><summary><strong>Beispieltext ansehen</strong><span class="p-disclosure">▾</span></summary><div class="p-model-inner"><p class="p-help">Compare after writing. A different wording can also be correct.</p><div class="p-model-text">${E(t.model)}</div></div></details>`;}
  function writingStudy(){
    const tasks=relevant(allTasks()), t=currentTask();if(!t)return '<p>Keine Schreibaufgaben verfügbar.</p>';
    const key=draftKey(t), text=state.drafts[key]||'';
    return sectionStart('writing',false)+head('SCHREIBEN','Schreiben lernen','Write independently first. Then review your work with the four DTZ criteria, or compare it with the original model response.',false)+`<div class="p-toolbar">${unitWidget()}<span class="p-count">Aufgabe ${viewState.writingIndex%Math.max(1,tasks.length)+1} / ${tasks.length}</span>${button('Zurück','previous-writing','ghost mini')}${button('Weiter','next-writing','secondary mini')}</div><div class="p-writing-grid"><div>${taskPrompt(t)}<div class="p-study-suggestions p-card"><h4>So gehst du vor</h4><ol><li>An wen schreibst du? Wähle die passende Anrede.</li><li>Notiere eine Idee pro Leitpunkt.</li><li>Schreibe den Text in einfachen, vollständigen Sätzen.</li><li>Lies nach dem Schreiben noch einmal Korrektur.</li></ol></div></div><div>${editor(t,key,text)}${rubricView(t,key)}${modelView(t)}</div></div></section>`;
  }
  function writingExamView(){
    const ex=reconcileWriting();
    const intro=head('SCHREIBEN','30 Minuten Schreiben','Original DTZ-style letter tasks. The timer never pauses, even if you leave or reload the page. A sample and self-assessment appear only after submission or expiry.',true);
    if(!ex)return sectionStart('writing',true)+intro+`<div class="p-card p-ready"><div class="p-clock-symbol" aria-hidden="true">30:00</div><h3>Bereit für deine Schreibprüfung?</h3><p>Du bekommst zwei Aufgaben. Wähle eine und schreibe deinen Text innerhalb von 30 Minuten. Nach Ablauf der Zeit wird deine Antwort gesperrt.</p><p class="p-help">Einzelübung – kein offizieller Punktwert. This is a practice simulation, not an official exam. Use no dictionary or grammar aid during the timed attempt.</p>${button('Prüfung jetzt starten','start-writing-exam')}</div></section>`;
    if(ex.status==='active'){
      const deadline=Math.max(0,ex.deadline-now());const t=allTasks().find(x=>x.u===ex.taskId);
      const strip=`<div class="p-exam-strip"><div><span class="p-eyebrow-label">VERBLEIBENDE ZEIT</span><div class="p-timer" data-p-timer="writing" aria-label="Verbleibende Zeit">${timeString(deadline)}</div></div><span class="p-live"><i></i> Prüfung läuft · kein Pausieren · Rückkehr bis zum Fristende möglich</span></div>`;
      if(!t)return sectionStart('writing',true)+intro+strip+`<p class="p-prompt-choice-label"><strong>Wähle eine Aufgabe (A oder B):</strong></p><div class="p-choice-grid">${ex.taskChoices.map((id,i)=>{const task=allTasks().find(x=>x.u===id);return `<article class="p-choice-card"><span class="p-choice-number">${i===0?'A':'B'}</span>${taskPrompt(task)}${button(`Aufgabe ${i===0?'A':'B'} wählen`,'choose-writing-exam','primary',`data-p-task="${id}"`)}</article>`;}).join('')}</div><div class="p-exam-end">${button('Prüfung abgeben','finish-writing-exam','ghost')}</div></section>`;
      return sectionStart('writing',true)+intro+strip+`<div class="p-writing-grid"><div>${taskPrompt(t)}</div><div>${editor(t,examKey(ex),ex.answer,{exam:true})}<div class="p-exam-end">${button('Text jetzt abgeben','finish-writing-exam','primary')}</div></div></div></section>`;
    }
    const t=allTasks().find(x=>x.u===ex.taskId), text=ex.answer||'', duration=Math.min(SESSION_MS,Math.max(0,(ex.finishedAt||now())-ex.startedAt));
    return sectionStart('writing',true)+intro+`<div class="p-finished"><div><span class="p-eyebrow-label">PRÜFUNG BEENDET</span><h3>${ex.reason==='expired'?'Die Zeit ist abgelaufen.':'Du hast deinen Text abgegeben.'}</h3><p>Bearbeitungszeit: ${timeString(duration)} · ${wordCount(text)} Wörter. Dein Text ist gesperrt und lokal gespeichert.</p></div>${button('Neue Prüfung vorbereiten','new-writing-exam','secondary')}</div>${t?`<div class="p-writing-grid"><div>${taskPrompt(t)}</div><div>${editor(t,examKey(ex),text,{locked:true,exam:true})}${rubricView(t,examKey(ex))}${modelView(t)}</div></div>`:`<div class="p-card"><p>Es wurde keine Aufgabe ausgewählt. Starte eine neue Prüfung, um die Schreibaufgabe zu bearbeiten.</p></div>`}</section>`;
  }

  // Original self-contained vector cards: no external images or textbook artwork.
  const pictures=[
    {title:'Bildkarte A',theme:'Unterwegs',follow:['Wie kommen Sie normalerweise zur Arbeit oder zum Kurs?','Haben Sie schon einmal auf einen verspäteten Bus gewartet? Erzählen Sie.'],help:['Vorne / hinten / links / rechts sehe ich …','Die Personen warten vielleicht auf …','Ich fahre normalerweise mit …'],svg:`<svg class="p-picture-svg" viewBox="0 0 760 470" role="img" aria-label="Illustration einer Alltagssituation an einer Haltestelle" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sky1" x2="0" y2="1"><stop stop-color="#b9dbe3"/><stop offset="1" stop-color="#eef0e8"/></linearGradient><linearGradient id="road1" x2="0" y2="1"><stop stop-color="#b2afab"/><stop offset="1" stop-color="#969b98"/></linearGradient></defs><rect width="760" height="470" fill="url(#sky1)"/><circle cx="652" cy="63" r="34" fill="#f7d889"/><path d="M0 257h760v213H0" fill="url(#road1)"/><path d="M0 239h760v43H0" fill="#d5c9b8"/><path d="M0 281h760" stroke="#ece2d5" stroke-width="6"/><path d="M0 377h760" stroke="#ecebe2" stroke-width="5" stroke-dasharray="65 35"/><path d="M0 167 72 102 131 166 188 118 245 170v73H0" fill="#d3b59b"/><path d="M0 175 72 108 131 173 188 125 245 177" fill="none" stroke="#a36861" stroke-width="10"/><g fill="#f5ebd6" stroke="#8f938c" stroke-width="2"><rect x="26" y="186" width="21" height="32"/><rect x="84" y="171" width="30" height="28"/><rect x="148" y="183" width="24" height="32"/><rect x="206" y="184" width="23" height="32"/></g><g stroke="#6a8275" stroke-width="7" fill="none"><path d="M269 239v-94"/><path d="M481 239v-94"/><path d="M253 148h244" stroke-width="10"/></g><rect x="274" y="156" width="200" height="79" fill="#d1e6e5" fill-opacity=".6" stroke="#879e92"/><path d="M365 156v79" stroke="#879e92" stroke-width="3"/><rect x="298" y="204" width="145" height="11" fill="#8c745a"/><path d="M313 215v22m104-22v22" stroke="#655d51" stroke-width="6"/><path d="M514 240V109" stroke="#63786c" stroke-width="7"/><circle cx="514" cy="106" r="23" fill="#f6e4a4" stroke="#376e52" stroke-width="4"/><text x="514" y="115" font-family="sans-serif" font-size="25" font-weight="bold" text-anchor="middle" fill="#376e52">H</text><g transform="translate(517 150)"><rect width="39" height="52" rx="4" fill="#f8f2de" stroke="#8f9b89"/><path d="M7 11h25M7 20h25M7 29h25M7 38h25" stroke="#aaa08e" stroke-width="2"/></g><g transform="translate(571 221)"><rect x="0" y="-30" width="181" height="90" rx="13" fill="#db8750" stroke="#6d7369" stroke-width="2.5"/><rect x="8" y="-20" width="45" height="36" rx="4" fill="#bdd9db"/><rect x="61" y="-20" width="45" height="36" rx="4" fill="#bdd9db"/><rect x="114" y="-20" width="55" height="36" rx="4" fill="#bdd9db"/><rect x="66" y="20" width="46" height="30" fill="#bf744d"/><circle cx="36" cy="61" r="16" fill="#414a47"/><circle cx="148" cy="61" r="16" fill="#414a47"/><circle cx="36" cy="61" r="7" fill="#c8cac0"/><circle cx="148" cy="61" r="7" fill="#c8cac0"/></g><g transform="translate(294 257)"><ellipse cx="0" cy="0" rx="25" ry="6" fill="#877f73" opacity=".28"/><path d="M-9-53-11-3m20-50L13-3" stroke="#495a58" stroke-width="9" stroke-linecap="round"/><path d="M-12-54-16-93Q0-107 16-93L19-55Z" fill="#5b8f79"/><path d="M-14-86-27-58M13-86l25 16" stroke="#bd896c" stroke-width="7" stroke-linecap="round"/><circle cy="-111" r="13" fill="#bb886d"/><path d="M-13-114Q-4-135 13-118l-1 7-25 1" fill="#544a42"/><rect x="32" y="-75" width="9" height="17" rx="2" fill="#414a47"/></g><g transform="translate(359 256)"><ellipse rx="24" ry="6" fill="#877f73" opacity=".28"/><path d="M-9-54-12-2M9-54 15-2" stroke="#51617a" stroke-width="8" stroke-linecap="round"/><path d="M-13-55-15-94Q0-104 16-94L18-55" fill="#d4a554"/><circle cy="-111" r="13" fill="#a96e53"/><path d="M-12-114Q-13-130 1-129 16-131 14-112L6-116-2-122" fill="#493d3a"/><path d="M-14-86l-13 25M15-84l26 17" stroke="#a96e53" stroke-width="7" stroke-linecap="round"/><rect x="-34" y="-53" width="22" height="29" rx="4" fill="#bb765d"/><path d="M-29-53q6-17 13 0" fill="none" stroke="#8c604f" stroke-width="2"/></g><g transform="translate(437 257)"><ellipse rx="28" ry="5" fill="#877f73" opacity=".28"/><path d="M-10-49-14-3M11-49 14-3" stroke="#504b4c" stroke-width="8" stroke-linecap="round"/><path d="M-15-45-18-92Q0-102 18-92L19-45" fill="#8293a9"/><circle cy="-109" r="13" fill="#e0b08b"/><path d="M-13-111q0-20 27-9l2 9-21-4" fill="#9a694f"/><path d="M13-83l21 32" stroke="#e0b08b" stroke-width="7" stroke-linecap="round"/><rect x="25" y="-34" width="29" height="32" rx="6" fill="#6e7774"/><path d="M31-34v-17h11v17" fill="none" stroke="#72716d" stroke-width="3"/><circle cx="31" cy="0" r="4" fill="#414a47"/><circle cx="48" cy="0" r="4" fill="#414a47"/></g><path d="M0 438h760" stroke="#8b8b82" stroke-width="2" opacity=".5"/></svg>`},
    {title:'Bildkarte B',theme:'Einkaufen',follow:['Wo kaufen Sie gewöhnlich Lebensmittel ein?','Haben Sie schon einmal ein Produkt zurückgegeben? Warum?'],help:['Die Kundin / der Verkäufer …','Vorne liegt …, im Regal stehen …','In meiner Heimat kaufe ich oft …'],svg:`<svg class="p-picture-svg" viewBox="0 0 760 470" role="img" aria-label="Illustration einer Alltagssituation in einem Geschäft" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="470" fill="#f0e5d7"/><path d="M0 305h760v165H0" fill="#d3c8b7"/><path d="M0 360h760M0 419h760M151 305l-55 165m235-165-8 165m174-165 45 165m93-165 104 165" stroke="#b6ab9a" stroke-width="2"/><rect x="20" y="42" width="720" height="231" rx="6" fill="#e8d8c3" stroke="#b3a68e" stroke-width="4"/><g fill="#997d62"><rect x="26" y="108" width="706" height="8"/><rect x="26" y="185" width="706" height="8"/><rect x="26" y="267" width="706" height="8"/><rect x="252" y="42" width="8" height="231"/><rect x="497" y="42" width="8" height="231"/></g><g fill="#6d9d80" stroke="#657d67" stroke-width="1.5"><rect x="41" y="66" width="25" height="42"/><rect x="75" y="73" width="29" height="35"/><rect x="115" y="61" width="29" height="47"/><rect x="153" y="67" width="24" height="41"/></g><g fill="#e2ad60"><rect x="190" y="63" width="33" height="45"/><rect x="277" y="73" width="31" height="35"/><rect x="319" y="61" width="35" height="47"/><rect x="364" y="69" width="31" height="39"/></g><g fill="#ab745b"><rect x="406" y="62" width="30" height="46"/><rect x="447" y="69" width="32" height="39"/><rect x="524" y="59" width="26" height="49"/><rect x="563" y="71" width="30" height="37"/><rect x="606" y="65" width="29" height="43"/><rect x="648" y="67" width="40" height="41"/></g><g fill="#d0a965" stroke="#ad966e" stroke-width="1.5"><rect x="41" y="144" width="43" height="41" rx="3"/><rect x="95" y="137" width="42" height="48" rx="3"/><rect x="150" y="145" width="43" height="40" rx="3"/><rect x="205" y="140" width="29" height="45" rx="3"/><rect x="278" y="140" width="52" height="45" rx="3"/><rect x="349" y="139" width="45" height="46" rx="3"/></g><g fill="#719887"><rect x="414" y="142" width="48" height="43" rx="4"/><rect x="526" y="139" width="37" height="46" rx="3"/><rect x="580" y="146" width="47" height="39" rx="3"/><rect x="642" y="141" width="51" height="44" rx="3"/></g><g fill="#b7a16e"><rect x="40" y="222" width="110" height="44" rx="3"/><rect x="172" y="218" width="63" height="48" rx="3"/><rect x="278" y="218" width="118" height="49" rx="3"/><rect x="526" y="218" width="70" height="49" rx="3"/><rect x="613" y="222" width="84" height="44" rx="3"/></g><g transform="translate(500 241)"><path d="M-29 1-31-55q31-30 60 0l11 57" fill="#5f8673"/><circle cy="-77" r="23" fill="#d6a786"/><path d="M-24-80q4-37 34-28l16 21-4 9-9-17-33-2" fill="#8b604b"/><path d="M-27-44l-52 34M30-44l22 30" stroke="#d6a786" stroke-width="12" stroke-linecap="round"/><path d="M-11-40h22v25h-22" fill="#f0eddf"/></g><g transform="translate(477 276)"><path d="M-96-6h245v15H-96Z" fill="#6f6658"/><path d="M-96 9h245v92H-96Z" fill="#a88969"/><rect x="-79" y="24" width="118" height="63" rx="6" fill="#bb9d7e"/><path d="M149 10v91H39V10" fill="#92836c"/><path d="M-24-8 1-52h63L42-8" fill="#52666b"/><rect x="3" y="-47" width="54" height="34" rx="4" fill="#82a4a8"/><path d="M63-9h35v10H63" fill="#504c48"/><path d="M-70-11h38v10h-38" fill="#e3bd75"/></g><g transform="translate(299 362)"><ellipse rx="42" ry="8" fill="#88786f" opacity=".3"/><path d="M-13-80-17-3M13-80 22-3" stroke="#4e5e70" stroke-width="13" stroke-linecap="round"/><path d="M-28-76-28-143q21-29 55 0l6 68Z" fill="#b96555"/><circle cy="-161" r="21" fill="#bb835e"/><path d="M-21-165q0-27 21-27 20 0 26 21l-14 3-10-14-16 17" fill="#584b42"/><path d="M14-130l58 24" stroke="#bb835e" stroke-width="12" stroke-linecap="round"/><rect x="68" y="-112" width="22" height="11" rx="2" fill="#647e68"/><path d="M-25-130l-28 37" stroke="#bb835e" stroke-width="11" stroke-linecap="round"/></g><g transform="translate(137 340)"><path d="M0-51h100l-15 58H20Z" fill="#899d98" fill-opacity=".35" stroke="#6e8580" stroke-width="4"/><path d="M10-41h83M14-29h75M18-17h67M33-49v47m22-47v47m21-47v47" stroke="#6e8580" stroke-width="2"/><path d="M0-52-15-71h-25M20 5l-4 12h72" fill="none" stroke="#6e8580" stroke-width="5"/><circle cx="23" cy="20" r="9" fill="#465b5b"/><circle cx="84" cy="20" r="9" fill="#465b5b"/><path d="M25-49l-4-26h19l10 26" fill="#6c9c6f"/><rect x="57" y="-79" width="19" height="31" fill="#e3ad6b"/></g></svg>`},
    {title:'Bildkarte C',theme:'Freizeit',follow:['Was machen Sie gern am Wochenende?','Organisieren Sie gern etwas mit Freunden? Erzählen Sie von einem Beispiel.'],help:['Die Leute verbringen ihre Freizeit im …','Vielleicht bereiten sie etwas vor, weil …','Am Wochenende würde ich gern …'],svg:`<svg class="p-picture-svg" viewBox="0 0 760 470" role="img" aria-label="Illustration einer Alltagssituation im Park" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sky3" x2="0" y2="1"><stop stop-color="#c0e0df"/><stop offset="1" stop-color="#e9e9d8"/></linearGradient></defs><rect width="760" height="470" fill="url(#sky3)"/><circle cx="596" cy="64" r="38" fill="#f4d889"/><path d="M0 241q155-69 341 1 199-78 419-10v238H0Z" fill="#a4bc88"/><path d="M0 304q144-49 311 9 204-58 449-4v161H0Z" fill="#88a775"/><path d="M469 470q22-74 157-109 95-30 134-19v128Z" fill="#d9c8a9"/><g transform="translate(91 203)"><path d="M-8 98 0-22 8 98Z" fill="#83634c"/><g fill="#6b9975"><circle cx="-40" cy="-52" r="62"/><circle cx="23" cy="-75" r="69"/><circle cx="55" cy="-25" r="60"/><circle cy="-21" r="58"/></g></g><g transform="translate(681 183)"><path d="M-6 101 0-27 10 101Z" fill="#82644d"/><g fill="#79a581"><circle cx="-40" cy="-54" r="45"/><circle cx="18" cy="-77" r="52"/><circle cx="46" cy="-25" r="50"/><circle cy="-25" r="57"/></g></g><g transform="translate(391 337)"><path d="M-106-22h213l43 103h-300Z" fill="#d7b783"/><path d="M-106-22h213l15 33h-238Z" fill="#e8d5ac"/><path d="M-73-20 40 77m-56-97L96 77m-144-61h196m-225 30h235" stroke="#ab816f" stroke-width="9" opacity=".45"/></g><g transform="translate(351 312)"><rect x="-53" y="-40" width="95" height="58" rx="12" fill="#ac815a" stroke="#755a45" stroke-width="3"/><path d="M-39-40q29-71 69 0" fill="none" stroke="#765b46" stroke-width="9"/><path d="M-39-26h71M-39-13h71M-39 0h71" stroke="#d0ab7f" stroke-width="2"/><ellipse cx="-9" cy="-38" rx="33" ry="11" fill="#e1bf85"/><path d="M-18-39l-10-26q16-10 26 8l11 20" fill="#789e67"/><path d="M8-42q16-28 29-8" stroke="#c55e51" stroke-width="10" stroke-linecap="round"/></g><g transform="translate(444 340)"><ellipse rx="33" ry="12" fill="#f4eddd"/><ellipse cx="-10" cy="-5" rx="12" ry="7" fill="#af8657"/><ellipse cx="9" cy="-4" rx="9" ry="6" fill="#ca7256"/><rect x="48" y="-42" width="16" height="44" rx="4" fill="#83a9a7"/><rect x="51" y="-51" width="10" height="11" rx="3" fill="#628b88"/></g><g transform="translate(261 364)"><ellipse rx="40" ry="7" fill="#587a57" opacity=".35"/><path d="M-10-51-38-11-8-4M13-50 38-9 12-4" fill="none" stroke="#535f74" stroke-width="12" stroke-linecap="round"/><path d="M-21-49-26-96q26-25 49 1l4 45Z" fill="#c9795a"/><circle cy="-116" r="19" fill="#c28b6e"/><path d="M-18-111q-8-29 14-28 21-5 24 20l-7 12-8-23-14 10" fill="#5f4b41"/><path d="M-19-83-33-47m50-33 38 25" stroke="#c28b6e" stroke-width="10" stroke-linecap="round"/></g><g transform="translate(518 336)"><ellipse rx="38" ry="7" fill="#587a57" opacity=".3"/><path d="M-10-77-17 0m28-77L15 0" stroke="#4b6870" stroke-width="11" stroke-linecap="round"/><path d="M-23-76-23-133q25-22 48 0l4 59Z" fill="#e2b655"/><circle cy="-153" r="20" fill="#deb18e"/><path d="M-19-154q-5-26 20-26 23 0 23 19l-16 3-9-12-19 10" fill="#9b694e"/><path d="M-20-122-50-97m69-22 22 32" stroke="#deb18e" stroke-width="11" stroke-linecap="round"/></g><g transform="translate(173 346)"><circle cx="-43" cy="0" r="32" fill="none" stroke="#586761" stroke-width="5"/><circle cx="55" cy="0" r="32" fill="none" stroke="#586761" stroke-width="5"/><path d="M-43 0 0-40 27 0h-70l24-28 46 28 28-45-2-14" fill="none" stroke="#b35e4e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8-46h23m38-13h15" stroke="#5d6259" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(624 345)"><circle cx="0" cy="-111" r="14" fill="#b78264"/><path d="M-15-113q-6-20 14-18l16 7v11l-12-7-17 8" fill="#674f40"/><path d="M-16-46-17-89q17-14 35 0l2 43Z" fill="#6997a4"/><path d="M-9-46-28-4M9-46 37-3" stroke="#897d5c" stroke-width="9" stroke-linecap="round"/><path d="M-15-83-40-62m55-21 25-32" stroke="#b78264" stroke-width="8" stroke-linecap="round"/><circle cx="62" cy="-123" r="17" fill="#e6ba63" stroke="#a97a4e" stroke-width="2"/></g></svg>`}
  ];
  const PLAN_SCENES={1:'Ein Teilnehmer Ihres Deutschkurses hat bald Geburtstag. Sie möchten eine kleine Überraschung organisieren.',2:'Sie möchten mit einem Kursteilnehmer einen Kinoabend organisieren.',3:'Sie möchten mit einer Kursteilnehmerin gesünder leben. Planen Sie gemeinsam.',4:'Sie möchten einem Freund bei der Vorbereitung auf ein Vorstellungsgespräch helfen.',5:'Sie möchten gemeinsam ein Geburtstagsgeschenk kaufen.',6:'Sie wohnen in einer Wohngemeinschaft und möchten Regeln vereinbaren.',7:'Ein Kollege ist nicht da. Sie müssen die Aufgaben verteilen.',8:'Ihr Deutschkurs möchte ein gemeinsames Wortschatzprogramm entwickeln.',9:'Sie möchten zusammen mit einem Freund einen Laptop auswählen und kaufen.',10:'Ihr Deutschkurs möchte ein Nachbarschaftsfest organisieren.'};
  const INTRO_PROMPTS=['Name','Herkunft','Wohnort','Arbeit oder Ausbildung','Familie oder Alltag','Sprachen'];
  function speakingExam(){return uiState().speakingExam||null;}
  function newSpeakingExam(){
    const plans=allPlans(),chosen=plans.find(p=>p.u===+selectedUnit())||plans[Math.floor(Math.random()*plans.length)];
    uiState().speakingExam={status:'active',startedAt:now(),finishedAt:null,part:1,picture:Math.floor(Math.random()*pictures.length),planUnit:chosen?.u||1,planStep:0,parts:{1:{startedAt:null,deadline:null},2:{startedAt:null,deadline:null},3:{startedAt:null,deadline:null}}};
    persist();return speakingExam();
  }
  function syncSpeakingExam(){
    const e=speakingExam()||newSpeakingExam();const part=e.parts[e.part];
    viewState.part=e.part;viewState.picture=e.picture;viewState.planStep=e.planStep;viewState.speakDone=e.status==='finished';
    viewState.speakDeadline=part?.deadline||null;viewState.speakExpired=Boolean(part?.deadline&&now()>=part.deadline);
    return e;
  }
  function speakingPartActive(){const e=speakingExam(),part=e?.parts?.[e.part];return e?.status==='active'&&Boolean(part?.deadline&&part.deadline>now());}
  function speakKey(){return viewState.part===1?'intro':viewState.part===2?`photo-${viewState.picture}`:`plan-${currentPlan()?.u||0}`;}
  function activeMic(){return !!recorder && recorder.state!=='inactive';}
  function microReady(){return Boolean(window.isSecureContext && navigator.mediaDevices?.getUserMedia && typeof MediaRecorder!=='undefined');}
  function recordingView(){
    const key=speakKey(), rec=recordings.get(key), isRecording=activeMic()&&recorderKey===key;
    const exam=viewState.exam, finished=exam&&viewState.speakDone, showPlayback=!exam||finished, cannotRecord=exam&&(finished||!speakingPartActive()||Boolean(rec));
    const time=isRecording?`<span class="p-recording-live"><i></i> Aufnahme läuft <span data-p-record-time>00:00</span></span>`:'';
    const status=mediaNotes?`<p class="p-help p-media-note" role="status">${E(mediaNotes)}</p>`:'';
    const instructions=exam&&!finished&&!isRecording?`<p class="p-help p-media-note">${rec?'Aufnahme gespeichert. Du kannst sie nach Abschluss der Simulation anhören.':viewState.speakExpired?'Die Sprechzeit ist abgelaufen.':'Starte zuerst die Sprechzeit. Abspielen ist erst nach Abschluss möglich.'}</p>`:'';
    return `<section class="p-recorder p-card"><div class="p-recorder-top"><div><h3>Selbst aufnehmen</h3><p class="p-help">Your microphone is used only after you press start. Playback stays on this device. No upload or automatic transcription. Recordings are lost when you leave or reload this page.</p></div>${time}</div>${microReady()?`<div class="p-recorder-actions">${isRecording?button('Aufnahme stoppen','stop-recording','primary'):!finished?button(pendingMic?'Mikrofon wird geöffnet …':'🎙 Aufnahme starten','start-recording','secondary',(pendingMic||cannotRecord)?'disabled':''):''}${rec&&!isRecording&&showPlayback?button('Aufnahme löschen','delete-recording','ghost mini'):''}</div>`:`<p class="p-help p-media-note">Die Mikrofonaufnahme ist in diesem Browser nicht verfügbar. Öffne die Seite über HTTPS in Safari oder Chrome, oder sprich laut und nutze die Sprachmemos-App auf deinem Gerät.</p>`}${instructions}${status}${rec&&!isRecording&&showPlayback?`<div class="p-record-player"><label>Deine Aufnahme (${timeString(rec.duration)})</label><audio controls preload="metadata" src="${E(rec.url)}" aria-label="Eigene Aufnahme abspielen"></audio></div>`:''}</section>`;
  }
  function speakingTimer(){
    const seconds=viewState.part===3?180:60, active=Boolean(viewState.speakDeadline&&!viewState.speakExpired), left=viewState.speakDeadline?viewState.speakDeadline-now():seconds*1000;
    const closed=viewState.exam&&viewState.speakDone;
    return `<div class="p-speaking-timer ${viewState.speakExpired?'is-expired':''}"><div><span class="p-eyebrow-label">${viewState.part===3?'PLANUNG · ÜBUNG':'SPRECHZEIT'}</span><span class="p-timer" data-p-timer="speaking">${closed?'Abgeschlossen':timeString(left)}</span></div>${closed?`<span class="p-help">Simulation beendet.</span>`:active?`<span class="p-help">Timer läuft${viewState.exam?' weiter, auch wenn du wechselst.':'.'}</span>`:viewState.speakExpired&&viewState.exam?`<span class="p-help">Zeit abgelaufen. Wechsle zum nächsten Teil.</span>`:button(viewState.speakExpired?'Timer erneut starten':`${seconds===60?'1 Minute':'3 Minuten'} starten`,'start-speaking-timer','secondary mini')}</div>`;
  }
  function introView(exam){return `<article class="p-card p-speaking-task"><span class="p-eyebrow-label">TEIL 1 · SICH VORSTELLEN</span><h3>Stellen Sie sich vor.</h3><p>Erzählen Sie kurz etwas über sich. Sprechen Sie in ganzen Sätzen.</p><ul class="p-intro-points">${INTRO_PROMPTS.map(x=>`<li>${E(x)}</li>`).join('')}</ul><div class="p-follow"><h4>Nachfrage</h4><p>Warum lernen Sie Deutsch, und was möchten Sie in Zukunft machen?</p></div>${!exam?`<details class="p-model"><summary><strong>Redemittel und Beispiel</strong><span class="p-disclosure">▾</span></summary><div class="p-model-inner"><ul><li>Mein Name ist … / Ich komme aus …</li><li>Seit … wohne ich in …</li><li>Ich arbeite als … / Ich studiere …</li><li>In meiner Freizeit …</li><li>Ich lerne Deutsch, weil …</li></ul><p class="p-help">Use these as starting points. Answer with your own details, not a memorised biography.</p></div></details>`:''}</article>`;}
  function pictureView(exam){const p=pictures[viewState.picture%pictures.length];return `<article class="p-card p-speaking-task"><div class="p-task-head"><div><span class="p-eyebrow-label">TEIL 2 · ÜBER EIN BILD SPRECHEN</span><h3>Beschreiben Sie die Situation.</h3></div>${!exam?button('Andere Bildkarte','next-picture','ghost mini'):''}</div><figure class="p-illustration">${p.svg}<figcaption>${p.title} · Eigene Illustration für die Übung</figcaption></figure><p>Was sehen Sie auf dem Bild? Was passiert gerade?</p><div class="p-follow"><h4>Nachfragen zur eigenen Erfahrung</h4><ol>${p.follow.map(x=>`<li>${E(x)}</li>`).join('')}</ol></div>${!exam?`<details class="p-model"><summary><strong>Redemittel für die Bildbeschreibung</strong><span class="p-disclosure">▾</span></summary><div class="p-model-inner"><ul>${p.help.map(x=>`<li>${E(x)}</li>`).join('')}</ul><p class="p-help">Describe first what you can actually see. Then say what might be happening, and relate it to your experience.</p></div></details>`:''}</article>`;}
  function planView(exam){const base=currentPlan();if(!base)return '<p>Keine Planungsaufgaben verfügbar.</p>';
    const p=base.u===1?{...base,title:'Eine Überraschung organisieren',prompts:['Für wen?','Was machen oder schenken?','Wann und wo?','Wer übernimmt welche Aufgabe?'],phrases:['Wir könnten …','Wie viel Geld wollen wir ausgeben?','Zum Glück haben wir …']}:base;
    const steps=['Haben Sie eine Idee? Womit fangen wir an?','Das klingt gut, aber die Zeit passt mir nicht so gut. Haben Sie einen anderen Vorschlag?','Vielleicht finden wir einen Kompromiss. Wie können wir die Aufgaben verteilen?','Einverstanden. Was haben wir jetzt genau vereinbart?'];
    const step=Math.min(viewState.planStep,steps.length-1);
    return `<article class="p-card p-speaking-task"><div class="p-task-head"><div><span class="p-eyebrow-label">TEIL 3 · GEMEINSAM ETWAS PLANEN</span><h3>${E(p.title)}</h3></div>${!exam?button('Andere Aufgabe','next-plan','ghost mini'):''}</div><p class="p-passage">${E(PLAN_SCENES[p.u]||p.scene)}</p><p>Planen Sie zusammen und besprechen Sie die folgenden Punkte:</p><ul class="p-plan-points">${p.prompts.map(x=>`<li>${E(x)}</li>`).join('')}</ul><div class="p-dialog"><div class="p-dialog-head"><span>PARTNERIMPULS</span><span>${step+1} / ${steps.length}</span></div><p>${E(steps[step])}</p><p class="p-help">Antworte laut. Beginne mit einem Vorschlag oder reagiere auf die Frage.</p><div class="p-dialog-actions">${button('Zurück','previous-dialogue','ghost mini',step===0?'disabled':'')}${button('Nächster Impuls','next-dialogue','secondary mini',step===steps.length-1?'disabled':'')}</div></div>${!exam?`<details class="p-model"><summary><strong>Redemittel für Planung</strong><span class="p-disclosure">▾</span></summary><div class="p-model-inner"><ul>${p.phrases.map(x=>`<li>${E(x)}</li>`).join('')}<li>Was meinst du dazu?</li><li>Das passt mir leider nicht.</li><li>Dann sind wir uns einig.</li></ul><p class="p-help">A strong dialogue needs a proposal, a response, a negotiation, and an agreement. Alternate speaking turns with a real partner for your next practice.</p></div></details>`:''}</article>`;
  }
  function speakingView(exam){
    const part=viewState.part, parts=['Vorstellen','Bildbeschreibung','Planung'];
    const e=exam?speakingExam():null;
    const partStatus=i=>{const x=e?.parts?.[i];return e?.status==='finished'?'Abgeschlossen':!x?.deadline?'Noch nicht gestartet':x.deadline<=now()?'Zeit abgelaufen':'Timer läuft';};
    const intro=head('SPRECHEN',exam?'Sprechen unter Prüfungsbedingungen':'Sprechen üben',exam?'Complete the three original solo practice parts aloud. Each practice timer runs once, even if you leave or reload. No model answers or playback appear during the simulation. This is not the official partner exam.':'Practise explicitly: introduce yourself, describe a picture, then negotiate a plan. The optional local recorder is for your own playback.',exam);
    const showHints=exam&&!viewState.speakDone;const content=part===1?introView(showHints):part===2?pictureView(exam):planView(exam);
    return sectionStart('speaking',exam)+intro+`<div class="p-part-nav" role="group" aria-label="Sprechprüfung Teil wählen">${parts.map((p,i)=>`<button type="button" data-p-action="speaking-part" data-p-part="${i+1}" aria-pressed="${part===i+1?'true':'false'}" class="${part===i+1?'active':''}"><span class="p-part-num">0${i+1}</span><span>${p}${exam?`<small data-p-part-status="${i+1}">${partStatus(i+1)}</small>`:''}</span></button>`).join('')}</div>${!exam?`<div class="p-toolbar">${unitWidget()}</div>`:''}${viewState.speakDone?'<div class="p-finished"><div><span class="p-eyebrow-label">ÜBUNG BEENDET</span><h3>Sprechübung abgeschlossen</h3><p>Höre deine Aufnahmen in den jeweiligen Teilen an und prüfe Verständlichkeit, Wortschatz, Grammatik und flüssige Reaktionen. Dies ist keine offizielle Bewertung.</p></div>'+button('Neu beginnen','restart-speaking','secondary')+'</div>':''}<div class="p-speaking-grid"><div>${content}<div class="p-part-footer">${button('Vorheriger Teil','previous-part','ghost',part===1?'disabled':'')}${part<3?button('Nächster Teil','next-part','primary'):button('Sprechübung abschließen','finish-speaking','primary',viewState.speakDone?'disabled':'')}</div></div><aside class="p-speaking-side">${speakingTimer()}${recordingView()}${!exam||viewState.speakDone?`<details class="p-self-speak"><summary><strong>Selbstkontrolle</strong><span class="p-disclosure">▾</span></summary><ul class="p-checks">${['Ich habe in ganzen Sätzen gesprochen.','Ich habe meine eigene Erfahrung erklärt.','Meine Sätze waren gut verständlich.','Ich habe auf Nachfragen reagiert.'].map(x=>`<li><label><input type="checkbox"><span>${E(x)}</span></label></li>`).join('')}</ul><p class="p-help">Feedback from a human teacher is still necessary to judge pronunciation and fluency.</p></details>`:''}</aside></div></section>`;
  }

  function beginSpeakingTimer(){
    const ms=viewState.part===3?180000:60000;
    if(viewState.exam){const e=speakingExam(),p=e?.parts?.[e.part];if(!p||e.status!=='active'||p.deadline)return;p.startedAt=now();p.deadline=p.startedAt+ms;persist();syncSpeakingExam();}
    else{if(viewState.speakDeadline&&!viewState.speakExpired)return;viewState.speakDeadline=now()+ms;viewState.speakExpired=false;}
    rerender();
  }
  function resetSpeakingTimer(){viewState.speakDeadline=null;viewState.speakExpired=false;}
  function stopTracks(stream){try{stream?.getTracks?.().forEach(t=>t.stop());}catch(_){};}
  function dropRecording(key){const old=recordings.get(key);if(old){URL.revokeObjectURL(old.url);recordings.delete(key);}}
  function closeRecorder(keep=true){
    ++micRequest;pendingMic=false;
    if(recorder && recorder.state!=='inactive'){
      const r=recorder;
      if(!keep)r.onstop=null;
      try{r.stop();}catch(_){}
    }
    stopTracks(microphone);microphone=null;recorder=null;recorderKey=null;
  }
  async function beginRecording(){
    if(pendingMic||activeMic()||!microReady())return;
    if(viewState.exam&&(!speakingPartActive()||recordings.has(speakKey())))return;
    const selection=speakKey(), token=++micRequest, epoch=mediaEpoch;
    pendingMic=true;mediaNotes='';rerender();
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      if(token!==micRequest||viewState.kind!=='speaking'||selection!==speakKey()||(viewState.exam&&!speakingPartActive())) {stopTracks(stream);if(token===micRequest){pendingMic=false;rerender();}return;}
      microphone=stream;pendingMic=false;
      let mime='';for(const type of ['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus']){try{if(MediaRecorder.isTypeSupported(type)){mime=type;break;}}catch(_){}}
      let localRecorder;try{localRecorder=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);}catch(_){localRecorder=new MediaRecorder(stream);}
      const data=[];recorder=localRecorder;recorderKey=selection;recordStartedAt=now();const startedAt=recordStartedAt;
      localRecorder.ondataavailable=event=>{if(event.data&&event.data.size)data.push(event.data);};
      localRecorder.onstop=()=>{
        stopTracks(stream);
        if(recorder===localRecorder){recorder=null;microphone=null;recorderKey=null;}
        if(epoch!==mediaEpoch)return;
        if(data.length){const blob=new Blob(data,{type:localRecorder.mimeType||mime||data[0].type});dropRecording(selection);recordings.set(selection,{url:URL.createObjectURL(blob),duration:Math.max(0,now()-startedAt)});}
        if(viewState.kind==='speaking'&&selection===speakKey())rerender();
      };
      localRecorder.onerror=()=>{mediaNotes='Aufnahmefehler. Prüfe bitte die Mikrofonberechtigung oder nutze die Sprachmemos-App.';closeRecorder(false);if(viewState.kind==='speaking')rerender();};
      localRecorder.start();rerender();
    } catch (error) {
      if(token!==micRequest)return;
      pendingMic=false;stopTracks(microphone);microphone=null;recorder=null;recorderKey=null;
      mediaNotes=(error?.name==='NotAllowedError'||error?.name==='PermissionDeniedError')?'Mikrofon nicht erlaubt. Du kannst die Berechtigung in den Browser-Einstellungen aktivieren oder ohne Aufnahme üben.':'Mikrofon nicht verfügbar. Prüfe dein Gerät oder nutze die Sprachmemos-App.';
      if(viewState.kind==='speaking')rerender();
    }
  }
  function movePart(part){if(part<1||part>3||part===viewState.part)return;closeRecorder(true);viewState.part=part;mediaNotes='';if(viewState.exam){const e=speakingExam();if(e){e.part=part;persist();syncSpeakingExam();}}else{viewState.planStep=0;resetSpeakingTimer();}rerender();}
  function stopRecording(){if(activeMic()){try{recorder.stop();}catch(_){}stopTracks(microphone);microphone=null;}else if(pendingMic){closeRecorder(false);rerender();}}
  function updateClocks(){
    if(viewState.kind==='writing'&&viewState.exam){const ex=writingExam();if(ex?.status==='active'){const left=ex.deadline-now();const x=select('[data-p-timer="writing"]');if(x)x.textContent=timeString(left);if(left<=0)finishWriting('expired',true);}}
    if(viewState.kind==='speaking'){
      const s=select('[data-p-timer="speaking"]');if(viewState.exam){const e=speakingExam();for(const n of document.querySelectorAll('[data-p-part-status]')){const p=e?.parts?.[n.dataset.pPartStatus];n.textContent=e?.status==='finished'?'Abgeschlossen':!p?.deadline?'Noch nicht gestartet':p.deadline<=now()?'Zeit abgelaufen':'Timer läuft';}}
      if(viewState.speakDeadline&&s&&!(viewState.exam&&viewState.speakDone)){const left=viewState.speakDeadline-now();s.textContent=timeString(left);if(left<=0){if(viewState.exam&&activeMic())stopRecording();if(!viewState.speakExpired){viewState.speakExpired=true;rerender();}}}
      const r=select('[data-p-record-time]');if(r&&activeMic())r.textContent=timeString(now()-recordStartedAt);
    }
  }
  function startClock(){if(tick!==null)clearInterval(tick);tick=setInterval(updateClocks,250);}
  root.productiveCleanup=function(nextPage,confirmed=false){
    if(nextPage && viewState.kind){
      const messages=[];
      if(viewState.kind==='writing'&&viewState.exam&&reconcileWriting()?.status==='active')messages.push('Die Schreibzeit läuft weiter. Du kannst nur bis zum Fristende zurückkehren.');
      if(viewState.kind==='speaking'&&viewState.exam&&speakingExam()?.status==='active'&&Object.values(speakingExam().parts).some(p=>p.deadline>now()))messages.push('Die gestartete Sprechzeit läuft weiter und kann nicht zurückgesetzt werden.');
      if(viewState.kind==='speaking'&&(recordings.size||activeMic()||pendingMic))messages.push('Deine lokalen Aufnahmen werden beim Verlassen gelöscht.');
      if(messages.length&&!confirmed)return dtzConfirm(messages.join('\n'),()=>setPage(nextPage,true),{title:'Übung verlassen?',accept:'Seite verlassen'});
    }
    if(tick!==null)clearInterval(tick);tick=null;viewState.kind=null;++mediaEpoch;closeRecorder(false);for(const r of recordings.values()){URL.revokeObjectURL(r.url);}recordings.clear();mediaNotes='';resetSpeakingTimer();return true;
  };
  root.productiveWritingStatus=function(){return reconcileWriting();};
  root.productiveSpeakingStatus=function(){return speakingExam();};
  root.productiveView=function(kind,exam=false){
    if(kind!=='writing'&&kind!=='speaking')return '';
    const was=viewState.kind, switchMode=viewState.exam!==!!exam;
    if(was!==kind||switchMode){if(was==='speaking'){++mediaEpoch;closeRecorder(false);for(const x of recordings.values())URL.revokeObjectURL(x.url);recordings.clear();}viewState.speakDone=false;viewState.part=1;viewState.planStep=0;mediaNotes='';resetSpeakingTimer();}
    viewState.kind=kind;viewState.exam=!!exam;
    if(kind==='speaking'){if(exam)syncSpeakingExam();const key=speakKey();if(viewState.lastSpeakKey!==null&&viewState.lastSpeakKey!==key){closeRecorder(true);mediaNotes='';if(!exam)resetSpeakingTimer();}viewState.lastSpeakKey=key;}else viewState.lastSpeakKey=null;
    // render() replaces the containing DOM; interval only updates the current timer.
    startClock();
    return kind==='writing'?(exam?writingExamView():writingStudy()):speakingView(!!exam);
  };

  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&viewState.kind)updateClocks();});
  window.addEventListener('pagehide',()=>{if(viewState.kind==='speaking')root.productiveCleanup();});
  window.addEventListener('pageshow',e=>{if(e.persisted&&typeof page!=='undefined'&&['writing','examwriting','speaking','examspeaking'].includes(page))rerender();});
  document.addEventListener('input',e=>{
    const target=e.target;if(!target?.matches?.('[data-p-draft]'))return;
    if(target.readOnly)return;
    if(target.dataset.pDraftMode==='exam'){
      const ex=reconcileWriting();if(ex?.status!=='active'){rerender();return;}ex.answer=target.value;
    }else state.drafts[target.dataset.pDraft]=target.value;
    persist();const c=select('[data-p-wordcount]');if(c)c.textContent=`${wordCount(target.value)} Wörter`;
  });
  document.addEventListener('toggle',e=>{const el=e.target;if(!el?.matches?.('details[data-p-details]'))return;const key=el.dataset.pDetails;const rubrics=uiState().rubrics;rubrics[key]||={};rubrics[key].expanded=el.open;persist();},true);
  document.addEventListener('change',e=>{
    const el=e.target;if(!el?.dataset?.pRubric)return;const key=el.dataset.pRubric, rubrics=uiState().rubrics;rubrics[key]||={};const entry=rubrics[key];
    if(el.dataset.pCheck!==undefined){entry.checks||={};entry.checks[el.dataset.pCheck]=el.checked;}
    if(el.dataset.pScore!==undefined){entry.scores||={};const i=+el.dataset.pScore;if(el.value==='')delete entry.scores[i];else entry.scores[i]=+el.value;
      const score=[0,1,2,3].map(i=>entry.scores[i]),total=score.every(x=>Number.isInteger(x)&&x>=0&&x<=5)?score.reduce((a,b)=>a+b,0):null;
      const totals=document.querySelectorAll('[data-p-total]');for(const t of totals)if(t.dataset.pTotal===key)t.textContent=`${total===null?'–':total} / 20`;
      const estimates=document.querySelectorAll('[data-p-estimate]');for(const t of estimates)if(t.dataset.pEstimate===key)t.textContent=total===null?'Noch nicht vollständig bewertet':total>=15?'B1-Bereich':total>=7?'A2-Bereich':'Unter A2-Bereich';}
    persist();
  });
  document.addEventListener('click',async e=>{
    const el=e.target.closest?.('[data-p-action]');if(!el||el.disabled)return;
    const action=el.dataset.pAction;
    switch(action){
      case 'previous-writing':{const count=Math.max(1,relevant(allTasks()).length);viewState.writingIndex=(viewState.writingIndex+count-1)%count;rerender();break;}
      case 'next-writing':{const count=Math.max(1,relevant(allTasks()).length);viewState.writingIndex=(viewState.writingIndex+1)%count;rerender();break;}
      case 'copy-draft':{const text=select('#productive-draft')?.value||'';if(!text){notice('Kein Text zum Kopieren.');break;}try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(text);else{const t=select('#productive-draft');t.focus();t.select();if(!document.execCommand('copy'))throw Error('copy');}notice('Text kopiert.');}catch(_){const t=select('#productive-draft');if(t){t.focus();t.select();}notice('Text ausgewählt. Halte den Text gedrückt und wähle Kopieren.');}break;}
      case 'start-writing-exam':startWriting();break;
      case 'choose-writing-exam':chooseWriting(+el.dataset.pTask);break;
      case 'finish-writing-exam':{const ex=reconcileWriting();if(ex?.status==='active'){dtzConfirm('Danach kannst du deine Antwort nicht mehr ändern.',()=>{if(reconcileWriting()?.status==='active')finishWriting('submitted',true);else rerender()},{title:'Schreibaufgabe abgeben?',accept:'Text abgeben'});}else rerender();break;}
      case 'new-writing-exam':newWriting();break;
      case 'speaking-part':movePart(+el.dataset.pPart);break;
      case 'previous-part':movePart(viewState.part-1);break;
      case 'next-part':movePart(viewState.part+1);break;
      case 'next-picture':if(viewState.exam)break;closeRecorder(true);viewState.picture=(viewState.picture+1)%pictures.length;mediaNotes='';resetSpeakingTimer();rerender();break;
      case 'next-plan':if(viewState.exam)break;closeRecorder(true);viewState.speakingIndex=(viewState.speakingIndex+1)%Math.max(1,relevant(allPlans()).length);viewState.planStep=0;mediaNotes='';resetSpeakingTimer();rerender();break;
      case 'next-dialogue':viewState.planStep=Math.min(3,viewState.planStep+1);if(viewState.exam){speakingExam().planStep=viewState.planStep;persist();}rerender();break;
      case 'previous-dialogue':viewState.planStep=Math.max(0,viewState.planStep-1);if(viewState.exam){speakingExam().planStep=viewState.planStep;persist();}rerender();break;
      case 'start-speaking-timer':beginSpeakingTimer();break;
      case 'start-recording':await beginRecording();break;
      case 'stop-recording':stopRecording();break;
      case 'delete-recording':if(!viewState.exam||viewState.speakDone){dropRecording(speakKey());rerender();}break;
      case 'finish-speaking':{const finish=()=>{if(viewState.exam){const ex=speakingExam();if(ex?.status!=='active')return;ex.status='finished';ex.finishedAt=now();persist();}closeRecorder(true);viewState.speakDone=true;resetSpeakingTimer();rerender();};if(viewState.exam){dtzConfirm('Die Sprechzeit kann danach nicht geändert werden.',finish,{title:'Simulation abschließen?',accept:'Abschließen'});}else finish();break;}
      case 'restart-speaking':if(viewState.exam&&speakingExam()?.status!=='finished')break;++mediaEpoch;closeRecorder(false);for(const r of recordings.values())URL.revokeObjectURL(r.url);recordings.clear();viewState.part=1;viewState.planStep=0;viewState.speakDone=false;resetSpeakingTimer();if(viewState.exam)newSpeakingExam();rerender();break;
    }
  });
})();
