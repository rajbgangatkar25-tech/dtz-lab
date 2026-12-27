/* Timed, original practice exams. This module has no network calls, uses app state
   and deliberately renders no answer/explanation/transcript until submission. */
const EXAM_CONFIG = {
  listening: {label:'Hören',subtitle:'20 Aufgaben · 25 Minuten',count:20,minutes:25,number:'01',desc:'Höre die Aufnahmen jeweils einmal und wähle deine Antwort.'},
  reading: {label:'Lesen',subtitle:'25 Aufgaben · 45 Minuten',count:25,minutes:45,number:'02',desc:'Lies Texte, Anzeigen und Lückensätze ohne Wörterbuch.'},
  grammar: {label:'Grammatiktest',subtitle:'20 Aufgaben · 25 Minuten',count:20,minutes:25,number:'EXTRA',desc:'Gemischte Grammatik. Kein eigener offizieller DTZ-Prüfungsteil.'}
};
let examAudio=null, examAudioKey=null, examAudioState='idle', examTicker=null, examRuntimeNotice='';
const examOfficialUrl='https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/der-dtz-auf-einen-blick';
const examModelUrl='https://www.gast.de/fileadmin/gast.de/GAST/5_DTZ/PDF/DTZ_UEbungssatz_1_Erwachsene.pdf#page=47';

function examPool(kind){
  return kind==='listening'?LISTEN:kind==='reading'?READ:kind==='grammar'?GRAMMAR:[];
}
function examShuffle(items){
  const copy=items.slice();
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
  return copy;
}
function examUniquePool(kind){
  const ids=new Set();
  return examPool(kind).filter(item=>{
    if(!item?.id||!Array.isArray(item.options)||!item.a||!item.options.includes(item.a)||ids.has(item.id))return false;
    ids.add(item.id);return true;
  });
}
function examSelectItems(kind,count){
  const pool=examUniquePool(kind),chosen=[],used=new Set();
  // Balance units where possible, then fill randomly. No item's answer key determines its position.
  const groups=examShuffle([...new Set(pool.map(q=>q.u))]);
  const buckets=Object.fromEntries(groups.map(u=>[u,examShuffle(pool.filter(q=>q.u===u))]));
  while(chosen.length<count){
    let advanced=false;
    for(const u of groups){
      const q=buckets[u].shift();
      if(q&&!used.has(q.id)){chosen.push(q);used.add(q.id);advanced=true}
      if(chosen.length===count)break;
    }
    if(!advanced)break;
  }
  return examShuffle(chosen).map(q=>({
    id:String(q.id),u:q.u,tag:q.tag||unitName(q.u),text:String(q.text||''),q:String(q.q),
    a:String(q.a),options:examShuffle(q.options.slice()),why:String(q.why||''),format:q.format||''
  }));
}
function examTimeLeft(s,now=Date.now()){return Math.max(0,Math.ceil((Number(s.deadline)-now)/1000))}
function examClockText(seconds){
  const n=Math.max(0,Number(seconds)||0);return Math.floor(n/60).toString().padStart(2,'0')+':'+Math.floor(n%60).toString().padStart(2,'0')
}
function examActive(s=state.examSession){return !!(s&&s.status==='active')}
function examValidSession(s){
  return !!(s&&EXAM_CONFIG[s.kind]&&Array.isArray(s.items)&&s.items.length===EXAM_CONFIG[s.kind].count&&Number.isFinite(s.deadline)&&s.answers&&s.plays)
}
function examAnswerCount(s){return s.items.filter((q,i)=>typeof s.answers[i]==='string'&&q.options.includes(s.answers[i])).length}
function examCorrectCount(s){return s.items.reduce((n,q,i)=>n+(s.answers[i]===q.a?1:0),0)}
function examStopAudio(){
  if(examAudio){try{examAudio.pause();examAudio.removeAttribute('src');examAudio.load()}catch(e){}}
  examAudio=null;examAudioKey=null;examAudioState='idle';
}
function examLogResults(s){
  if(!s||s.status!=='finished')return;
  s.logged=s.logged||{};
  for(let i=0;i<s.items.length;i++){
    if(s.logged[i])continue;
    const q=s.items[i],time=s.finishedAt||Date.now();
    const record={id:q.id,type:s.kind,tag:q.tag||unitName(q.u),ok:s.answers[i]===q.a,day:today(),time,q:q.q,a:q.a,examSessionId:s.id};
    // Mark before dispatch so repeated renders/reloads do not log a second attempt.
    // The app's learning logger and save() share this same state object.
    s.logged[i]=true;
    try{
      if(typeof logLearningAttempt==='function'){logLearningAttempt(record)}
      else {state.attempts=state.attempts||[];state.attempts.push(record)}
    }catch(error){delete s.logged[i];console.error('Exam result could not be logged',error);break}
    save();
  }
}
function examFinalize(reason='submitted',s=state.examSession){
  if(!examValidSession(s))return null;
  if(s.status==='finished'){examLogResults(s);return s}
  if(s.status!=='active')return s;
  examStopAudio();
  s.status='finished';s.reason=reason;s.finishedAt=Math.min(Date.now(),s.deadline);
  s.correct=examCorrectCount(s);s.answered=examAnswerCount(s);
  state.examHistory=state.examHistory||[];
  if(!state.examHistory.some(r=>r.id===s.id)){
    state.examHistory.unshift({id:s.id,kind:s.kind,...(s.mockSet?{mockSet:s.mockSet}:{}),score:s.correct,count:s.items.length,answered:s.answered,finishedAt:s.finishedAt,startedAt:s.startedAt,reason:s.reason});
    state.examHistory=state.examHistory.slice(0,60);
  }
  if(s.kind==='reading'||s.kind==='listening'){
    state.examScoreInputs=state.examScoreInputs||{};
    state.examScoreInputs[s.kind]=String(s.correct);if(s.mockSet){const other=s.kind==='listening'?'reading':'listening';const matching=state.examHistory.find(r=>r.kind===other&&r.mockSet===s.mockSet);state.examScoreInputs[other]=matching?String(matching.score):'';state.examScoreInputs.mockSet=s.mockSet;state.examScoreInputs.mode='points'}else delete state.examScoreInputs.mockSet
  }
  save();examLogResults(s);return s
}
function examCheck(){
  const s=state.examSession;
  if(examValidSession(s)&&examActive(s)&&examTimeLeft(s)===0)return examFinalize('elapsed',s);
  if(examValidSession(s)&&s.status==='finished')examLogResults(s);
  return examValidSession(s)?s:null
}
function examSpeakingInProgress(){const x=typeof productiveSpeakingStatus==='function'?productiveSpeakingStatus():null;return x?.status==='active'&&Object.values(x.parts||{}).some(p=>Number.isFinite(p?.deadline))}
function examStart(kind,setNumber){
  if(!EXAM_CONFIG[kind])return;
  const previous=examCheck();
  if(typeof productiveWritingStatus==='function'&&productiveWritingStatus()?.status==='active'){notify('Setze zuerst die laufende Schreibprüfung fort.');setPage('examwriting');return;}
  if(examSpeakingInProgress()){notify('Setze zuerst die laufende Sprechübung fort.');setPage('examspeaking');return;}
  if(examActive(previous)){notify('Ein Test läuft bereits. Setze ihn fort oder gib ihn ab.');setPage('exam');return}
  const conf=EXAM_CONFIG[kind],fixed=Number(setNumber)||0,items=fixed&&['listening','reading'].includes(kind)?mockItems(kind,fixed):examSelectItems(kind,conf.count);
  if(items.length!==conf.count){notify('Nicht genug unterschiedliche Aufgaben für diesen Test.');return}
  examStopAudio();examRuntimeNotice='';
  const now=Date.now();
  state.examSession={
    version:1,id:'exam-'+kind+'-'+now+'-'+Math.random().toString(36).slice(2,8),
    kind,...(fixed?{mockSet:fixed}:{}),status:'active',startedAt:now,deadline:now+conf.minutes*60*1000,
    items,index:0,answers:{},plays:{},logged:{}
  };
  save();setPage('exam')
}
function examQuestionGroup(s,i=s.index){return s.mockSet?mockGroup(s.items,i,s.kind):[i]}
function examClipAnchor(s,i=s.index){return examQuestionGroup(s,i)[0]}
function examMove(n){
  const s=examCheck();
  if(!examActive(s)){render();return}
  if(!Number.isInteger(n)||n<0||n>=s.items.length)return;
  if(n!==s.index){if(examClipAnchor(s,n)!==examClipAnchor(s,s.index)){examStopAudio();examRuntimeNotice=''}s.index=n;save();render()}
}
function examChoose(n,itemIndex){
  const s=examCheck();
  if(!examActive(s)){render();return}
  const i=Number.isInteger(itemIndex)&&examQuestionGroup(s).includes(itemIndex)?itemIndex:s.index;const q=s.items[i];if(!Number.isInteger(n)||q.options[n]===undefined)return;
  s.answers[i]=q.options[n];save();render()
}
function examClearAnswer(itemIndex){
  const s=examCheck();if(!examActive(s)){render();return}
  const i=Number.isInteger(itemIndex)&&examQuestionGroup(s).includes(itemIndex)?itemIndex:s.index;delete s.answers[i];save();render()
}
function examPlay(){
  const s=examCheck();
  if(!examActive(s)||s.kind!=='listening'){render();return}
  const i=examClipAnchor(s),id=s.id,q=s.items[i],key=id+'-'+i;
  // Official DTZ: one hearing. There is no pause, replay, seek or playback control.
  if((s.plays[i]||0)>=1)return;
  examStopAudio();examAudioKey=key;examAudioState='playing';examRuntimeNotice='';
  const audio=new Audio(s.mockSet?mockAudioPath(q):'audio/'+encodeURIComponent(q.id)+'.mp3');
  examAudio=audio;s.plays[i]=(s.plays[i]||0)+1;save();
  const same=()=>examActive(state.examSession)&&state.examSession.id===id&&examAudio===audio;
  let actuallyPlaying=false,failed=false;
  audio.addEventListener('playing',()=>{actuallyPlaying=true},{once:true});
  const failure=()=>{
    if(failed)return;failed=true;
    if(!same())return;
    if(!actuallyPlaying){
      // A transport failure before any sound was delivered is not a replay.
      state.examSession.plays[i]=0;save();
      examRuntimeNotice='Audio konnte nicht geladen werden. Versuche es erneut.';
    }else{
      examRuntimeNotice='Audio wurde unterbrochen. Der Hörversuch zählt.';
    }
    examAudioState='error';if(page==='exam')render();
  };
  audio.addEventListener('ended',()=>{if(same()){examAudioState='done';if(page==='exam')render()}},{once:true});
  audio.addEventListener('error',failure,{once:true});
  try{const playing=audio.play();if(playing&&typeof playing.catch==='function')playing.catch(failure)}
  catch(e){failure()}
  if(page==='exam')render()
}
function examSubmit(){
  const s=examCheck();if(!examActive(s)){render();return}
  const blank=s.items.length-examAnswerCount(s);
  const question=blank?'Noch '+blank+' Aufgaben ohne Antwort. Wirklich abgeben?':'Test jetzt endgültig abgeben?';
  dtzConfirm(question,()=>{const current=examCheck();if(examActive(current)&&current.id===s.id)examFinalize('submitted',current);render()},{title:'Prüfung abgeben',accept:'Endgültig abgeben'})
}
function examTick(){
  if(typeof state==='undefined')return;
  const s=state.examSession;
  if(!examActive(s)||!examValidSession(s)){
    if(page!=='exam'&&examAudio)examStopAudio();
    return;
  }
  if(page!=='exam'&&examAudio)examStopAudio();
  if(examTimeLeft(s)===0){
    examFinalize('elapsed',s);
    if(page==='exam'||page==='examhub')render();
    return;
  }
  const clock=document.getElementById('examCountdown');
  if(clock){
    clock.textContent=examClockText(examTimeLeft(s));
    clock.classList.toggle('urgent',examTimeLeft(s)<=60);
  }
}
// setPage may call this before switching routes. Returning false cancels navigation.
function examCleanup(nextPage,confirmed=false){
  if(page==='exam'&&nextPage!=='exam'&&examActive(state.examSession)&&examValidSession(state.examSession)){
    if(!confirmed)return dtzConfirm('Der Test läuft weiter, auch wenn du die Seite verlässt. Später kannst du zur Prüfung zurückkehren.',()=>setPage(nextPage,true),{title:'Prüfung verlassen?',accept:'Seite verlassen'});
  }
  if(page==='exam'&&nextPage!=='exam')examStopAudio();
  return true;
}
function examButton(text,action,attrs='',cls='primary'){return '<button type="button" class="'+cls+'" data-exam="'+action+'" '+attrs+'>'+text+'</button>'}
function examHubView(){
  const s=examCheck(),active=examActive(s),history=state.examHistory||[],written=typeof productiveWritingStatus==='function'?productiveWritingStatus():null,writingActive=written?.status==='active',speakingActive=examSpeakingInProgress(),busy=active||writingActive||speakingActive;
  const card=(kind,c)=>'<article class="exam-card exam-card-'+kind+'"><span class="exam-card-number">'+c.number+'</span><h3>'+c.label+'</h3><span class="exam-subtitle">'+c.subtitle+'</span><p>'+c.desc+'</p><div class="exam-card-actions">'+examButton('Prüfung starten','start','data-kind="'+kind+'" '+(busy?'disabled':''))+'<button type="button" class="ghost" data-go="'+kind+'" data-unit="all" '+(busy?'disabled':'')+'>Üben</button></div></article>';
  return '<div class="exam-hub"><section class="exam-intro"><div class="exam-kicker">DEUTSCH · A2–B1</div><h2>Prüfungsmodus</h2><p>Trainiere mit Zeitlimit und ohne Hilfe. Lösungen erscheinen erst nach der Abgabe.</p><p lang="en" class="exam-fine">Original practice questions, not official DTZ papers. Counts and time limits mirror the test, but the question mix and listening delivery are a training simulation.</p></section>'+
    (active?'<section class="exam-resume"><div><strong>'+esc(EXAM_CONFIG[s.kind].label)+' läuft bereits</strong><p>'+examAnswerCount(s)+'/'+s.items.length+' beantwortet · <span id="examCountdown">'+examClockText(examTimeLeft(s))+'</span> verbleibend</p><p lang="en" class="small">The countdown continues even outside the test or after closing the page.</p></div>'+examButton('Fortsetzen','resume')+'</section>':'')+
    (writingActive?'<section class="exam-resume"><div><strong>Schreiben läuft bereits</strong><p>Die Zeit läuft weiter. Setze deine Schreibprüfung fort.</p></div><button class="primary" data-go="examwriting">Fortsetzen</button></section>':'')+(speakingActive?'<section class="exam-resume"><div><strong>Sprechen läuft bereits</strong><p>Setze deine Sprechübung fort.</p></div><button class="primary" data-go="examspeaking">Fortsetzen</button></section>':'')+
    (!busy&&s?.status==='finished'?'<section class="exam-resume"><div><strong>Letzter Test: '+esc(EXAM_CONFIG[s.kind].label)+'</strong><p>'+s.correct+'/'+s.items.length+' Punkte · '+(s.reason==='elapsed'?'Zeit abgelaufen':'abgegeben')+'</p></div>'+examButton('Ergebnis ansehen','resume','','secondary')+'</section>':'')+
    '<div class="mock-set-entry"><div><h3>8 vollständige DTZ-Übungssätze</h3><p>Hören: 20 Aufgaben · Lesen: 25 Aufgaben je Satz</p></div><button class="primary" data-go="examsets">Sätze öffnen</button></div><div class="exam-grid">'+card('listening',{...EXAM_CONFIG.listening,label:'Hören · Einzelaufgaben',desc:'Zufällige Einzelaufgaben aus dem bisherigen Übungsbestand.'})+card('reading',{...EXAM_CONFIG.reading,label:'Lesen · Einzelaufgaben',desc:'Zufällige Einzelaufgaben aus dem bisherigen Übungsbestand.'})+
    '<article class="exam-card exam-card-writing"><span class="exam-card-number">03</span><h3>Schreiben</h3><span class="exam-subtitle">1 Aufgabe · 30 Minuten</span><p>Wähle einen Brief, bearbeite alle vier Punkte und prüfe deinen Text nach der Abgabe.</p><div class="exam-card-actions"><button type="button" class="primary" data-go="examwriting" '+(busy&&!writingActive?'disabled':'')+'>'+(writingActive?'Prüfung fortsetzen':'Prüfung starten')+'</button><button type="button" class="ghost" data-go="writing" data-unit="all" '+(busy?'disabled':'')+'>Üben</button></div></article>'+
    '<article class="exam-card exam-card-speaking"><span class="exam-card-number">04</span><h3>Sprechen</h3><span class="exam-subtitle">3 Teile · Solo-Training</span><p>Vorstellen, Beschreiben und Planen. Eigene Teilzeitlimits; die offizielle Partnerprüfung dauert etwa 16 Minuten.</p><div class="exam-card-actions"><button type="button" class="primary" data-go="examspeaking" '+(busy&&!speakingActive?'disabled':'')+'>'+(speakingActive?'Prüfung fortsetzen':'Prüfung starten')+'</button><button type="button" class="ghost" data-go="speaking" data-unit="all" '+(busy?'disabled':'')+'>Üben</button></div></article>'+
    card('grammar',EXAM_CONFIG.grammar)+'</div>'+(busy?'':examScoreView())+
    (history.length?'<section class="exam-history"><h3>Letzte abgegebene Tests</h3><div class="exam-history-list">'+history.slice(0,8).map(r=>'<div class="exam-history-row"><span><strong>'+esc(EXAM_CONFIG[r.kind]?.label||r.kind)+'</strong><small>'+esc(new Date(r.finishedAt).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'}))+'</small></span><strong>'+r.score+'/'+r.count+'</strong></div>').join('')+'</div></section>':'')+'</div>'
}
function examSessionView(){
  const s=examCheck();
  if(!s)return '<div class="panel exam-empty"><h2>Kein Test gestartet</h2><p>Wähle zuerst einen Prüfungsteil.</p>'+examButton('Zur Prüfungsübersicht','hub')+'</div>';
  if(s.status==='finished')return examResultsView(s);
  if(!examActive(s))return '<div class="panel exam-empty"><h2>Kein laufender Test</h2>'+examButton('Zur Prüfungsübersicht','hub')+'</div>';
  const i=Math.max(0,Math.min(s.items.length-1,Number(s.index)||0)),q=s.items[i],group=examQuestionGroup(s,i),anchor=group[0],last=group[group.length-1],answered=examAnswerCount(s),conf=EXAM_CONFIG[s.kind],key=s.id+'-'+anchor,played=(s.plays[anchor]||0)>=1;
  let audio='';
  if(s.kind==='listening'){
    let status=examAudioKey===key&&examAudioState==='playing'?'Wiedergabe läuft …':played?'Einmal abgespielt.':'Aufnahme noch nicht abgespielt.';
    audio='<div class="exam-audio-panel"><div><span class="exam-kicker">HÖRVERSTEHEN</span><h3>Aufnahme</h3><p role="status">'+status+'</p></div>'+examButton(played?'Bereits abgespielt':'▶ Jetzt anhören','play',played?'disabled':'','secondary')+'</div><p class="exam-fine" lang="en">One attempt per recording, including both questions of a conversation. There are no playback controls or transcript until you submit. Moving to another recording stops playback.</p>'+(examRuntimeNotice?'<p role="alert" class="exam-audio-error">'+esc(examRuntimeNotice)+'</p>':'')
  }
  const questionMarkup=(item,j)=>'<section class="'+(s.mockSet?'exam-fixed-question':'')+'">'+(s.mockSet?'<div class="mock-q-number">AUFGABE '+item.number+'</div>':'')+'<h3 class="exam-question-text" lang="de">'+esc(item.q)+'</h3><div class="exam-options '+(s.mockSet&&s.kind==='reading'&&item.part===2?'mock-match-options':'')+'" role="group" aria-label="Antwort auswählen">'+item.options.map((a,n)=>'<button type="button" aria-pressed="'+(s.answers[j]===a)+'" class="exam-option '+(s.answers[j]===a?'selected':'')+'" data-exam="answer" data-index="'+n+'" data-item="'+j+'">'+(s.mockSet?(mockOptionLabel(item,n,s.kind)?'<span class="exam-option-letter">'+mockOptionLabel(item,n,s.kind)+'</span>':''):'<span class="exam-option-letter">'+String.fromCharCode(65+n)+'</span>')+'<span>'+esc(a)+'</span></button>').join('')+'</div>'+(s.answers[j]!==undefined?examButton('Antwort entfernen','clear','data-item="'+j+'"','text-btn'):'')+'</section>';
  return '<section class="exam-session"><div class="exam-session-top"><div><span class="exam-kicker">PRÜFUNGSMODUS · '+esc(conf.label.toUpperCase())+(s.mockSet?' · SATZ '+s.mockSet:'')+'</span><h2>'+(s.mockSet?'Teil '+q.part+' · Aufgabe '+s.items[anchor].number+(last!==anchor?'–'+s.items[last].number:''): 'Aufgabe '+(i+1)+' von '+s.items.length)+'</h2><p>'+answered+' beantwortet</p></div><div class="exam-timer"><span>VERBLEIBEND</span><strong id="examCountdown" class="'+(examTimeLeft(s)<=60?'urgent':'')+'">'+examClockText(examTimeLeft(s))+'</strong></div></div><div class="exam-track" aria-label="'+answered+' von '+s.items.length+' beantwortet"><i style="width:'+(answered/s.items.length*100)+'%"></i></div>'+
    '<div class="exam-question-layout"><article class="exam-question-card"><div class="exam-question-meta"><span>'+esc(unitName(q.u))+'</span><span>'+esc(s.mockSet?(MOCK_PARTS[s.kind]?.[q.part]||q.tag):(s.kind==='grammar'?q.tag:conf.label))+'</span></div>'+
    (s.kind==='reading'&&q.text?'<div class="exam-passage mock-passage" lang="de">'+esc(q.text)+'</div>':'')+audio+
    group.map(j=>questionMarkup(s.items[j],j)).join('')+
    '<div class="exam-question-actions">'+examButton('‹ Zurück','previous',anchor===0?'disabled':'','ghost')+examButton(last===s.items.length-1?'Zur Abgabe':'Weiter ›',last===s.items.length-1?'review':'next','','primary')+'</div></article><aside class="exam-navigation"><h3>Aufgabenübersicht</h3><div class="exam-jump-grid">'+s.items.map((it,n)=>'<button type="button" class="exam-jump '+(s.answers[n]!==undefined?'answered ':'')+(group.includes(n)?'current':'')+'" '+(n===i?'aria-current="true"':'')+' data-exam="jump" data-index="'+n+'" aria-label="Aufgabe '+(it.number||n+1)+(s.answers[n]!==undefined?', beantwortet':', offen')+'">'+(it.number||n+1)+'</button>').join('')+'</div><p class="exam-fine">● beantwortet · ○ offen</p>'+examButton('Endgültig abgeben','submit','','primary')+'<p class="exam-fine" lang="en">No feedback before submission. The timer never pauses, even if you leave or reload.</p>'+examButton('Zur Übersicht',s.mockSet?'sets-hub':'hub','','text-btn')+'</aside></div></section>'
}
function examResultsView(s){
  const conf=EXAM_CONFIG[s.kind],correct=examCorrectCount(s),answered=examAnswerCount(s),pct=Math.round(correct/s.items.length*100),elapsed=Math.max(0,Math.round((s.finishedAt-s.startedAt)/1000));
  return '<section class="exam-results"><div class="exam-result-hero"><div><span class="exam-kicker">'+esc(conf.label.toUpperCase())+(s.mockSet?' · SATZ '+s.mockSet:'')+' · ABGESCHLOSSEN</span><h2>'+correct+' / '+s.items.length+' Punkte</h2><p>'+pct+'% richtig · '+answered+' beantwortet · '+examClockText(elapsed)+' gebraucht'+(s.reason==='elapsed'?' · Zeit abgelaufen':'')+'</p><p class="exam-fine" lang="en">'+(s.kind==='grammar'?'Grammar is supplementary training, not a DTZ component.':'The official receptive score combines listening and reading out of 45. This result alone does not determine your level.')+'</p></div><div class="exam-result-ring" style="--pct:'+pct+'%"><strong>'+pct+'%</strong><span>richtig</span></div></div><div class="exam-results-toolbar">'+examButton('Zur Prüfungsübersicht',s.mockSet?'sets-hub':'hub')+examButton('Neue Prüfung starten','start','data-kind="'+s.kind+'" '+(s.mockSet?'data-set="'+s.mockSet+'"':''),'ghost')+'</div><h3>Antworten & Erklärungen</h3><div class="exam-result-list">'+s.items.map((q,i)=>{const a=s.answers[i],ok=a===q.a;return '<details class="exam-result-item '+(ok?'result-correct':'result-wrong')+'" '+(!ok?'open':'')+'><summary><span class="exam-result-status">'+(ok?'✓':a===undefined?'–':'×')+'</span><span><strong>Aufgabe '+(q.number||i+1)+'</strong><small>'+esc(q.q)+'</small></span><span class="exam-detail-caret">⌄</span></summary><div class="exam-result-content">'+(s.kind==='reading'&&q.text?'<p class="exam-solution-text">'+esc(q.text)+'</p>':'')+(s.kind==='listening'?'<audio controls preload="none" playsinline src="'+esc(s.mockSet?mockAudioPath(q):'audio/'+encodeURIComponent(q.id)+'.mp3')+'"></audio><p class="exam-solution-text">'+esc(q.text)+'</p>':'')+'<p><span>Deine Antwort</span><strong>'+esc(a===undefined?'Nicht beantwortet':a)+'</strong></p><p><span>Richtige Antwort</span><strong>'+esc(q.a)+'</strong></p><p lang="en" class="exam-explanation">'+(s.kind==='grammar'?dtzGrammarFeedback(q,grammarQuestionKey(q)):dtzSupportEscape(q.why))+'</p>'+(s.kind==='grammar'?grammarLessonLink(q):'')+'</div></details>'}).join('')+'</div>'+examScoreView()+'</section>'
}
function examLevel(points,b1,a2){
  if(!Number.isFinite(points))return null;
  return points>=b1?'B1':points>=a2?'A2':'unter A2'
}
function examCalculate(values){
  const get=(k,max,step=1)=>{
    if(values?.[k]===undefined||values[k]===null||String(values[k]).trim()==='')return null;
    const p=Number(values[k]);return Number.isFinite(p)&&p>=0&&p<=max&&Math.abs(p/step-Math.round(p/step))<1e-8?p:null
  };
  const h=get('listening',20),r=get('reading',25),w=get('writing',20),s=get('speaking',100,.5);
  const combined=h===null||r===null?null:h+r;
  const receptive=examLevel(combined,33,20),writing=examLevel(w,15,7),speaking=examLevel(s,75,35);
  let overall=null;
  if(receptive!==null&&writing!==null&&speaking!==null){
    const atA2=level=>level==='A2'||level==='B1';
    if(speaking==='B1'&&((receptive==='B1'&&atA2(writing))||(writing==='B1'&&atA2(receptive))))overall='B1';
    else if(atA2(speaking)&&(atA2(receptive)||atA2(writing)))overall='A2';
    else overall='unter A2'
  }
  return {h,r,w,s,combined,receptive,writing,speaking,overall}
}
function examCalculateLevels(raw){
  const valid=x=>['B1','A2','unter A2'].includes(x)?x:null;
  const receptive=valid(raw?.levels?.receptive),writing=valid(raw?.levels?.writing),speaking=valid(raw?.levels?.speaking);
  const atA2=x=>x==='A2'||x==='B1';let overall=null;
  if(receptive&&writing&&speaking){if(speaking==='B1'&&((receptive==='B1'&&atA2(writing))||(writing==='B1'&&atA2(receptive))))overall='B1';else if(atA2(speaking)&&(atA2(receptive)||atA2(writing)))overall='A2';else overall='unter A2'}
  return {receptive,writing,speaking,overall,combined:null,w:null,s:null};
}
function examScoreResultHtml(raw){
  const direct=raw?.mode==='levels';const z=direct?examCalculateLevels(raw):examCalculate(raw);
  const box=(label,level,v,max)=>'<article class="exam-score-box"><span>'+label+'</span><strong>'+esc(level||'—')+'</strong><small>'+(direct?(level?'Niveau eingegeben':'Keine Angabe'):(v===null?'Keine Angabe':v+' / '+max))+'</small></article>';
  return '<div class="exam-score-bands">'+box('Hören + Lesen',z.receptive,z.combined,45)+box('Schreiben',z.writing,z.w,20)+box('Sprechen',z.speaking,z.s,100)+'</div><div class="exam-estimate" role="status"><div><span>GESAMTERGEBNIS · SCHÄTZUNG</span><strong>'+esc(z.overall||'Noch offen')+'</strong><p>'+(z.overall===null?'Gib alle erforderlichen Werte ein.':z.overall==='B1'?'Die eingetragenen Werte erfüllen die B1-Kombination.':z.overall==='A2'?'Die eingetragenen Werte erfüllen die A2-, aber nicht die B1-Kombination.':'Die eingetragenen Werte erreichen kein A2-Zertifikat.')+'</p></div></div>'
}
function examScoreView(){
  if(examActive(examCheck()))return '<section class="exam-resume"><div><strong>Der Test läuft noch.</strong><p>Der Ergebnisrechner ist erst nach der Abgabe verfügbar.</p></div>'+examButton('Prüfung fortsetzen','resume')+'</section>';
  const v=state.examScoreInputs||{};
  const field=(k,label,max,step='1')=>'<label class="exam-score-field"><span>'+label+'</span><span><input type="number" min="0" max="'+max+'" step="'+step+'" inputmode="'+(step==='0.5'?'decimal':'numeric')+'" data-exam-score="'+k+'" value="'+esc(v[k]??'')+'" placeholder="–" aria-label="'+label+' Punkte" /><small>/ '+max+'</small></span></label>';
  const direct=v.mode==='levels';
  const levels=(k,label)=>'<label class="exam-score-field"><span>'+label+'</span><select data-exam-level="'+k+'" aria-label="'+label+' Niveau"><option value="">Auswählen</option>'+['B1','A2','unter A2'].map(x=>'<option value="'+x+'" '+(v.levels?.[k]===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label>';
  const fields=direct?levels('receptive','Hören + Lesen')+levels('writing','Schreiben')+levels('speaking','Sprechen'):field('listening','Hören',20)+field('reading','Lesen',25)+field('writing','Schreiben · eigene Schätzung',20)+field('speaking','Sprechen · eigene Schätzung',100,'0.5');
  return '<section class="exam-score-calculator"><span class="exam-kicker">PUNKTE & NIVEAU</span><h3>DTZ-Ergebnisrechner</h3><p>Trage die Punkte ein. Hören und Lesen werden zusammen ausgewertet.</p><p class="exam-fine" lang="en">Completed listening/reading tests prefill their latest scores from the same booklet where applicable. Enter writing and speaking estimates yourself; only official examiners can award certified scores. This calculator is not a certificate or a prediction.</p><div class="exam-score-mode"><label>Berechnung mit <select data-exam-score-mode aria-label="Punkte oder Niveaustufen"><option value="points" '+(!direct?'selected':'')+'>Punkten</option><option value="levels" '+(direct?'selected':'')+'>Niveaustufen</option></select></label></div><div class="exam-score-inputs">'+fields+'</div><div id="examScoreResult">'+examScoreResultHtml(v)+'</div><details class="exam-score-rules"><summary>Offizielle Grenzwerte und Kombinationen</summary><div class="exam-rules-table-wrap"><table class="exam-rules-table"><thead><tr><th>Niveau</th><th>Hören + Lesen /45</th><th>Schreiben /20</th><th>Sprechen /100</th></tr></thead><tbody><tr><th>B1</th><td>33–45</td><td>15–20</td><td>75–100</td></tr><tr><th>A2</th><td>20–32</td><td>7–14</td><td>35–74,5</td></tr><tr><th>unter A2</th><td>0–19</td><td>0–6</td><td>0–34,5</td></tr></tbody></table></div><p><strong>B1:</strong> Sprechen B1, ein schriftlicher Block B1 und der andere mindestens A2.</p><p><strong>A2:</strong> Sprechen mindestens A2 und mindestens ein schriftlicher Block mindestens A2, sofern die B1-Regel nicht erfüllt ist.</p><p><strong>Unter A2:</strong> Sonst kein A2/B1-Zertifikat.</p><p class="exam-fine">Stand: Abgleich mit der aktuell veröffentlichten g.a.s.t.-Übersicht und dem Übungssatz (Oktober 2026), geprüft im Dezember 2026. Keine abweichende November-2026-Punktregel aus diesen Quellen ersichtlich.</p><a href="'+examOfficialUrl+'" target="_blank" rel="noopener">g.a.s.t. · Offizielle DTZ-Übersicht</a><br><a href="'+examModelUrl+'" target="_blank" rel="noopener">g.a.s.t. · Übungssatz, Punkte und Teilergebnisse (S. 47–49)</a></details></section>'
}
function examHandleClick(e){
  const b=e.target.closest?.('[data-exam]');
  if(!b||b.disabled)return;
  e.preventDefault();e.stopPropagation();
  const act=b.dataset.exam;
  switch(act){
    case 'start':{const kind=b.dataset.kind,set=b.dataset.set;const config=EXAM_CONFIG[kind];if(!config)break;dtzConfirm('Der Timer läuft sofort und kann nicht angehalten werden. '+config.minutes+' Minuten · '+config.count+' Aufgaben.',()=>examStart(kind,set),{title:config.label+' starten?',accept:'Jetzt starten'});break;}
    case 'resume':setPage('exam');break;
    case 'hub':setPage('examhub');break;
    case 'sets-hub':setPage('examsets');break;
    case 'answer':examChoose(Number(b.dataset.index),Number(b.dataset.item));break;
    case 'clear':examClearAnswer(Number(b.dataset.item));break;
    case 'jump':examMove(Number(b.dataset.index));break;
    case 'next':{const s=state.examSession;if(s){const group=examQuestionGroup(s);examMove(group[group.length-1]+1)}break;}
    case 'previous':{const s=state.examSession;if(s)examMove(examQuestionGroup(s)[0]-1);break;}
    case 'review':{
      const s=examCheck();if(examActive(s)){const blank=s.items.findIndex((q,i)=>s.answers[i]===undefined);if(blank>=0)examMove(blank);else examSubmit()}break
    }
    case 'submit':examSubmit();break;
    case 'play':examPlay();break;
  }
}
function examHandleScore(e){
  const t=e.target,k=t?.dataset?.examScore;
  if(t?.dataset?.examScoreMode!==undefined){state.examScoreInputs??={};state.examScoreInputs.mode=t.value==='levels'?'levels':'points';save();render();return;}
  if(t?.dataset?.examLevel){state.examScoreInputs??={};state.examScoreInputs.levels??={};state.examScoreInputs.levels[t.dataset.examLevel]=t.value;save();const result=document.getElementById('examScoreResult');if(result)result.innerHTML=examScoreResultHtml(state.examScoreInputs);return;}
  if(!k)return;
  state.examScoreInputs=state.examScoreInputs||{};
  state.examScoreInputs[k]=t.value;save();
  const z=examCalculate(state.examScoreInputs),fieldValue={listening:z.h,reading:z.r,writing:z.w,speaking:z.s}[k];
  t.toggleAttribute('aria-invalid',t.value!==''&&fieldValue===null);
  const result=document.getElementById('examScoreResult');if(result)result.innerHTML=examScoreResultHtml(state.examScoreInputs)
}
document.addEventListener('click',examHandleClick,true);
document.addEventListener('input',examHandleScore);
document.addEventListener('change',examHandleScore);
document.addEventListener('visibilitychange',examTick);
window.addEventListener('pageshow',examTick);
examTicker=setInterval(examTick,1000);
