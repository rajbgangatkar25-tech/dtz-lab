/* A local, cross-skill error queue. No network, and no new storage outside state. */
const WEAK_VERSION = 1;
const WEAK_DAY = 86400000;
const WEAK_CATEGORIES = {
  grammar: 'Grammatik', vocabulary: 'Wortschatz', reading: 'Lesen',
  listening: 'Hören', writing: 'Schreiben', speaking: 'Sprechen'
};
let weakFilter = 'all';
let weakRun = null;
let weakSkipped = new Set();
const weakEscape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[char]));
const weakNorm = value => String(value ?? '').normalize('NFC').trim().toLocaleLowerCase('de-DE')
  .replace(/[.!?;]+$/,'').replace(/\s+/g,' ');

function weakCategory(type, category) {
  const x = String(category || type || '').toLocaleLowerCase('de-DE');
  return ({
    grammar:'grammar', grammatik:'grammar', concept:'grammar', drill:'grammar',
    vocab:'vocabulary', vocabulary:'vocabulary', word:'vocabulary', words:'vocabulary', recall:'vocabulary', wortschatz:'vocabulary', review:'vocabulary',
    reading:'reading', read:'reading', lesen:'reading', listening:'listening', listen:'listening', hören:'listening', hoeren:'listening',
    writing:'writing', schreiben:'writing', speaking:'speaking', sprechen:'speaking'
  })[x] || null;
}
function weakTimestamp(value, fallback = Date.now()) {
  if(typeof value === 'string' && !/^\d+$/.test(value)) {
    const parsed=Date.parse(value); return Number.isFinite(parsed) ? parsed : fallback;
  }
  const n=Number(value);
  return value!==null&&value!==undefined&&value!==''&&Number.isFinite(n)&&n>=0 ? n : fallback;
}
function weakHash(s) {
  let n=2166136261;
  for(let i=0;i<s.length;i++){ n^=s.charCodeAt(i); n=Math.imul(n,16777619); }
  return (n>>>0).toString(36);
}
function weakLookup(category,id,type,direction) {
  let item=null;
  if(category==='vocabulary') {
    const cards=typeof catalog==='function'?catalog():((typeof VOC!=='undefined'?VOC:[]).concat(state.custom||[]));
    const v=cards.find(x=>String(x.id)===id);
    if(v) {
      const enToDe=direction!=='de';
      const alternatives=enToDe?[]:String(v.en||'').split(/[;/]/).map(s=>s.trim()).filter(Boolean);
      return {
        q:enToDe?'Übersetze ins Deutsche: '+v.en:'What does this German expression mean? '+v.de,
        a:enToDe?v.de:v.en, alternatives,
        why:[v.form&&v.form!=='—'?'Forms: '+v.form:'',v.example?'Example: '+v.example:'',v.chunk?'Useful phrase: '+v.chunk:''].filter(Boolean).join(' · '),
        unit:v.u,tag:typeof unitName==='function'?unitName(v.u):'Wortschatz'
      };
    }
  } else if(category==='grammar'&&(type==='concept'||type==='drill'||/^c-\d+-\d+-\d+$/.test(id))) {
    const match=id.match(/^c-(\d+-\d+)-(\d+)$/);
    if(match&&typeof DRILLBANK!=='undefined') {
      item=DRILLBANK[match[1]]?.[Number(match[2])];
      if(item) return {...item,tag:typeof topicName==='function'?topicName(match[1]):'Grammatikübung',unit:Number(match[1].split('-')[0])};
    }
  } else {
    let list=category==='reading'&&typeof READ!=='undefined'?READ:
      category==='listening'&&typeof LISTEN!=='undefined'?LISTEN:
      category==='grammar'&&typeof GRAMMAR!=='undefined'?GRAMMAR:[];
    item=list.find(x=>String(x.id)===id)||(typeof mockFindItem==='function'?mockFindItem(category,id):null);
    if(item) return {...item,unit:item.u,tag:item.tag||(typeof unitName==='function'?unitName(item.u):WEAK_CATEGORIES[category])};
  }
  return null;
}
function weakStringList(values) {
  if(!Array.isArray(values)) return [];
  return values.map(v=>typeof v==='string'||typeof v==='number'?String(v):
    (v&&typeof v==='object'?String(v.text??v.label??v.answer??v.value??''):'')).filter(Boolean);
}
function weakPrepare(attempt) {
  if(!attempt || typeof attempt.ok!=='boolean') return null;
  const rawType=String(attempt.type||attempt.skill||attempt.category||'').toLowerCase();
  const category=weakCategory(rawType,attempt.category||attempt.skill)||weakCategory(rawType);
  if(!category) return null;
  const direction=category==='vocabulary'?(attempt.direction==='de'?'de':'en'):'';
  const id=String(attempt.id??attempt.questionId??attempt.itemId??'');
  const sourceId=id||weakHash(JSON.stringify([attempt.q??attempt.prompt??'',attempt.a??attempt.correctAnswer??'']));
  const family=category==='grammar'&&(rawType==='concept'||rawType==='drill'||/^c-\d+-\d+-\d+$/.test(id))?'concept':category;
  const key=family+':'+sourceId+(direction?':'+direction:'');
  const original=weakLookup(category,sourceId,family,direction)||{};
  const nested=attempt.question&&typeof attempt.question==='object'?attempt.question:{};
  const get=(...values)=>values.find(v=>v!==undefined&&v!==null&&v!=='');
  const q=String(get(attempt.q,attempt.prompt,nested.q,nested.prompt,original.q,'')??'');
  let a=get(attempt.a,attempt.correctAnswer,nested.a,nested.correctAnswer,original.a,'');
  const options=weakStringList(get(attempt.options,nested.options,original.options,[]));
  if(Array.isArray(a)) a=a.join(' / ');
  a=String(a??'');
  /* If an exam attempts uses A/B/C or a numeric option index as its key, convert
     it only if the answer is not already a literal displayed option. */
  if(options.length&&!options.includes(a)){
    if(/^[A-Z]$/.test(a)&&a.charCodeAt(0)-65<options.length) a=options[a.charCodeAt(0)-65];
    else if(/^\d+$/.test(a)&&Number(a)<options.length) a=options[Number(a)];
  }
  const alternatives=[...new Set(weakStringList(get(attempt.alternatives,nested.alternatives,original.alternatives,[])))];
  const text=String(get(attempt.text,attempt.passage,attempt.transcript,nested.text,nested.passage,original.text,'')??'');
  const why=String(get(attempt.why,attempt.explanation,nested.why,nested.explanation,original.why,'')??'');
  const rawAudio=get(attempt.audio,attempt.audioSrc,nested.audio,nested.audioSrc,original.audio,original.audioSrc);
  const audio=rawAudio|| (category==='listening'&&/^[\w.-]+$/.test(sourceId)?'audio/'+sourceId+'.mp3':'');
  return {
    key,id:sourceId,type:family,category,direction,q,a,alternatives,options,text,why,
    audio:String(audio||''),unit:get(attempt.unit,attempt.u,nested.u,original.unit),
    tag:String(get(attempt.tag,attempt.topic,nested.tag,original.tag,WEAK_CATEGORIES[category])||WEAK_CATEGORIES[category]),
    at:weakTimestamp(attempt.time??attempt.timestamp)
  };
}
function weakApplyAttempt(spots, attempt, now=Date.now()) {
  const d=weakPrepare(attempt);
  if(!d)return false;
  const at=d.at;
  let previous=spots[d.key];
  /* An ordinary successful answer need not create an error record. */
  if(!previous&&attempt.ok)return false;
  if(!previous&&d.q===''&&d.a===''&&!attempt.id)return false;
  if(previous&&Number(previous.lastAttemptAt)>at)return false;
  let item = previous||{
    key:d.key,id:d.id,type:d.type,category:d.category,direction:d.direction,
    createdAt:at,misses:0,corrects:0,spacedCorrect:0,status:'active',dueAt:at+WEAK_DAY
  };
  /* Richer later snapshots can restore missing old data without stripping the
     original explanation or options. Stable key and category remain fixed. */
  for(const field of ['q','a','text','why','audio','tag']){
    if(d[field]||!item[field])item[field]=d[field]||'';
  }
  for(const field of ['options','alternatives']){
    if(d[field]?.length||!item[field])item[field]=d[field]||[];
  }
  if(d.unit!==undefined)item.unit=d.unit;
  item.lastAttemptAt=at;
  item.lastAnswer=String(attempt.answer??attempt.response??attempt.chosen??attempt.userAnswer??attempt.typed??'');
  if(!attempt.ok){
    item.status='active';
    item.misses=(item.misses||0)+1;
    item.spacedCorrect=0;
    item.lastMissAt=at;
    item.dueAt=at+WEAK_DAY;
    item.clearedAt=null;
    item.lastOutcome='miss';
  } else {
    item.corrects=(item.corrects||0)+1;
    item.lastCorrectAt=at;
    if(item.status==='cleared'||item.dueAt==null){
      item.lastOutcome='correct';
    } else if(at<item.dueAt){
      item.lastOutcome='early-correct';
      /* The immediate retry may be useful practice, but cannot show retention. */
    } else if(item.status==='maintenance') {
      item.status='cleared';
      item.dueAt=null;
      item.maintenanceAt=at;
      item.lastOutcome='maintenance';
    } else {
      item.spacedCorrect=(item.spacedCorrect||0)+1;
      item.lastSpacedCorrectAt=at;
      if(item.spacedCorrect>=2){
        /* Two correct reviews, each after a real delay, clear the active issue.
           A further seven-day check is maintenance, not another active error. */
        item.spacedCorrect=2;
        item.status='maintenance';
        item.clearedAt=at;
        item.dueAt=at+7*WEAK_DAY;
        item.lastOutcome='cleared';
      } else {
        item.status='active';
        item.dueAt=at+3*WEAK_DAY;
        item.lastOutcome='spaced-correct';
      }
    }
  }
  spots[d.key]=item;
  return true;
}
function ensureWeakSpots(excludeAttempt){
  const valid=!!state.weakSpots&&typeof state.weakSpots==='object'&&!Array.isArray(state.weakSpots);
  if(!valid)state.weakSpots={};
  if(valid&&state.weakSpotsVersion===WEAK_VERSION)return state.weakSpots;
  const prior=Array.isArray(state.attempts)?state.attempts.slice():[];
  const rebuilt={};
  prior.map((a,i)=>({a,i,time:weakTimestamp(a?.time??a?.timestamp)})).sort((x,y)=>x.time-y.time||x.i-y.i)
    .forEach(({a,time})=>weakApplyAttempt(rebuilt,{...a,time}));
  /* Earlier versions recorded vocabulary ratings separately. Carry over cards
     only where the latest stored stage is a known miss;
     direction was not stored, so migrate them as English→German only. */
  for(const [id,card] of Object.entries(state.cards||{})){
    if(excludeAttempt&&weakCategory(excludeAttempt.type,excludeAttempt.category)==='vocabulary'&&String(excludeAttempt.id)===id)continue;
    if(card&&Number(card.wrong)>0&&(Number(card.stage)===-1||card.lastGrade==='again'||card.lastGrade==='hard')){
      const key='vocabulary:'+id+':en';
      if(!rebuilt[key]){
        weakApplyAttempt(rebuilt,{type:'vocabulary',id,direction:'en',ok:false,time:weakTimestamp(card.last),tag:'Importierte Karteikarte'});
        if(rebuilt[key])rebuilt[key].imported=true;
      }
    }
  }
  state.weakSpots={...rebuilt,...state.weakSpots};
  state.weakSpotsVersion=WEAK_VERSION;
  if(typeof save==='function')save();
  return state.weakSpots;
}
function logLearningAttempt(attempt){
  if(!attempt||typeof attempt!=='object')return null;
  const spots=ensureWeakSpots(attempt);
  const time=weakTimestamp(attempt.time??attempt.timestamp), day=attempt.day||(typeof today==='function'?today():new Date(time).toISOString().slice(0,10));
  const record={...attempt,time,day};
  if(!Array.isArray(state.attempts))state.attempts=[];
  state.attempts.push(record);
  weakApplyAttempt(spots,record,time);
  if(typeof save==='function')save();
  const p=weakPrepare(record);
  return p?spots[p.key]||null:null;
}
function weakRecords(){
  return Object.values(ensureWeakSpots()).filter(x=>x&&WEAK_CATEGORIES[x.category]&&x.key)
    .sort((a,b)=>(a.dueAt??Infinity)-(b.dueAt??Infinity)||(b.lastMissAt||0)-(a.lastMissAt||0));
}
function weakStats(records=weakRecords(),now=Date.now()){
  const active=records.filter(x=>x.status==='active');
  const maintenance=records.filter(x=>x.status==='maintenance');
  return {
    active:active.length,due:active.filter(x=>x.dueAt<=now).length,
    maintenance:maintenance.length,maintenanceDue:maintenance.filter(x=>x.dueAt<=now).length,
    cleared:records.filter(x=>x.status==='maintenance'||x.status==='cleared').length
  };
}
function weakTimeLabel(stamp,now=Date.now()){
  if(stamp==null)return 'Abgeschlossen';
  if(stamp<=now)return 'Jetzt fällig';
  const localDate=t=>new Intl.DateTimeFormat('de-DE',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(t));
  let dayLabel=localDate(stamp)===localDate(now)?'Heute':localDate(stamp)===localDate(now+WEAK_DAY)?'Morgen':
    new Intl.DateTimeFormat('de-DE',{day:'numeric',month:'short'}).format(new Date(stamp));
  const time=new Intl.DateTimeFormat('de-DE',{hour:'2-digit',minute:'2-digit'}).format(new Date(stamp));
  return dayLabel+' · '+time;
}
function weakEligible(records=weakRecords(),now=Date.now()){
  return records.filter(x=>x.status!=='cleared'&&x.dueAt!=null&&x.dueAt<=now);
}
function weakFiltered(){return weakRecords().filter(x=>weakFilter==='all'||x.category===weakFilter)}
function weakShuffle(items){
  const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;
}
function weakOpen(key){
  if(typeof document!=='undefined') document.querySelectorAll('.weak-audio audio').forEach(audio=>{try{audio.pause()}catch(e){}});
  const item=ensureWeakSpots()[key];
  if(!item||item.status==='cleared'){weakRun=null;return;}
  weakRun={key,shown:false,ok:null,typed:'',chosen:null,options:weakShuffle(item.options||[])};
}
function weakSafeAudio(value){
  const s=String(value||'');
  return /^audio\/[a-zA-Z0-9._\/-]+\.(?:mp3|wav|ogg|m4a)$/i.test(s)&&!s.includes('..')?s:'';
}
function weakSpotsCard(){
  const stats=weakStats();
  return '<div class="weak-dashboard"><div class="weak-card-copy"><div class="weak-kicker">GEZIELT WIEDERHOLEN</div><h3>Schwächen wiederholen</h3><p lang="en">Practise the exact questions you missed across every skill.</p><div class="weak-dashboard-meta"><span><strong>'+stats.due+'</strong> fällig</span><span><strong>'+stats.active+'</strong> offen</span><span><strong>'+stats.cleared+'</strong> gemeistert</span></div></div><div class="weak-dashboard-actions"><button class="primary" data-go="weak">Fehler trainieren</button>'+ (stats.maintenanceDue?'<small>'+stats.maintenanceDue+' Langzeit-Check'+(stats.maintenanceDue===1?'':'s')+' fällig</small>':'')+'</div></div>';
}
function weakStatusText(item){
  if(item.status==='maintenance')return 'Gemeistert · Langzeit-Check';
  if(item.status==='cleared')return 'Abgeschlossen';
  return item.spacedCorrect===1?'1 von 2 richtig':'0 von 2 richtig';
}
function weakItemRow(x){
  const isDue=x.status!=='cleared'&&x.dueAt<=Date.now();
  const good=(x.status==='cleared'||x.status==='maintenance');
  return '<div class="weak-item"><div class="weak-item-main"><div class="weak-item-tag"><span>'+weakEscape(WEAK_CATEGORIES[x.category])+'</span><span>'+weakEscape(x.tag||'')+'</span></div><strong>'+weakEscape(x.q||('Aufgabe '+x.id))+'</strong><small>'+weakEscape(weakStatusText(x))+' · '+(x.misses||0)+' '+(x.misses===1?'Fehler':'Fehler')+'</small></div><div class="weak-item-side"><span class="weak-due '+(isDue?'is-due':good?'is-cleared':'')+'">'+weakEscape(weakTimeLabel(x.dueAt))+'</span>'+(x.status==='cleared'?'':'<button class="ghost mini" data-weak-action="open" data-weak-key="'+weakEscape(x.key)+'">'+(isDue?'Üben':'Vorzeitig üben')+'</button>')+'</div></div>';
}
function weakFeedback(item,run){
  let message='';
  if(run.ok){
    if(item.lastOutcome==='cleared')message='Two spaced reviews were correct. This weak spot is cleared. A maintenance check is scheduled in 7 days.';
    else if(item.lastOutcome==='spaced-correct')message='One spaced review is complete. The second is due in 3 days.';
    else if(item.lastOutcome==='maintenance')message='The 7-day maintenance check was correct. No further review is scheduled unless you miss this again.';
    else if(item.lastOutcome==='early-correct')message='Correct, but this was earlier than the scheduled review. It does not advance your spaced-review streak.';
    else message='Correct.';
  } else message='This question is back in your error queue for 24 hours from now. Review the explanation and try again if you want.';
  return '<div class="weak-feedback '+(run.ok?'weak-feedback-ok':'weak-feedback-bad')+'" role="status"><strong>'+(run.ok?'✓ Richtig':'Nicht ganz richtig')+'</strong>'+(run.typed?'<p>Deine Antwort: '+weakEscape(run.typed)+'</p>':'')+(item.a?'<p>Richtige Antwort: <b>'+weakEscape(item.a)+'</b></p>':'')+(item.why?'<p lang="en">'+(item.category==='grammar'&&dtzTurkish()?dtzGrammarFeedback(item,item.type==='concept'?String(item.id).match(/^c-(\d+-\d+)-/)?.[1]:grammarQuestionKey(item)):weakEscape(dtzSupport(item.why)))+'</p>':'')+'<p class="weak-retention" lang="en">'+weakEscape(dtzSupport(message))+'</p><div class="weak-next-actions"><button class="primary" data-weak-action="next">Nächster Fehler</button>'+(item.status!=='cleared'?'<button class="ghost" data-weak-action="retry">Noch einmal jetzt</button>':'')+'</div></div>';
}
function weakReviewHTML(item,run){
  if(!item)return '';
  item=dtzWeakDisplay(item);
  const audio=item.category==='listening'?weakSafeAudio(item.audio):'';
  const question=item.q||('Wiederhole die Aufgabe: '+item.id);
  const choices=run.options||[];
  const hasChoices=choices.length>1&&!!item.a;
  const isTyped=!hasChoices&&!!item.a;
  const isManual=!hasChoices&&!isTyped;
  const choiceButtons=choices.map((option,i)=>{
    const selected=run.shown&&run.chosen===i;
    const correct=run.shown&&[item.a,...(item.alternatives||[])].some(a=>weakNorm(a)===weakNorm(option));
    return '<button class="weak-option '+(correct?'weak-option-right':selected?'weak-option-wrong':'')+'" data-weak-choice="'+i+'" '+(run.shown?'disabled':'')+'><span>'+String.fromCharCode(65+i)+'</span>'+weakEscape(option)+'</button>';
  }).join('');
  return '<section class="weak-review" aria-label="Fehler wiederholen"><div class="weak-review-top"><div><div class="weak-kicker">'+weakEscape(WEAK_CATEGORIES[item.category])+'</div><h2>'+weakEscape(item.tag||'Aktive Wiederholung')+'</h2></div><span class="weak-due '+(item.dueAt<=Date.now()?'is-due':'')+'">'+weakEscape(weakTimeLabel(item.dueAt))+'</span></div>'+
    (item.dueAt>Date.now()&&!run.shown?'<p class="weak-schedule-note" lang="en">This is early practice. A correct answer now will not count as a spaced review.</p>':'')+
    (item.category==='reading'&&item.text?'<div class="weak-passage">'+weakEscape(item.text)+'</div>':'')+
    (item.category==='listening'?'<div class="weak-audio"><span>AUFNAHME</span>'+(audio?'<audio controls preload="metadata" playsinline src="'+weakEscape(audio)+'">Audio wird nicht unterstützt.</audio><a href="'+weakEscape(audio)+'" target="_blank" rel="noopener">MP3 direkt öffnen</a>':'<p lang="en">No audio file is attached to this older attempt. Use the original exercise if possible.</p>')+(item.text&&run.shown?'<details><summary>Transkript anzeigen</summary><p class="weak-passage">'+weakEscape(item.text)+'</p></details>':'')+'</div>':'')+
    (item.category==='vocabulary'?'<span class="weak-direction">'+(item.direction==='de'?'DEUTSCH → '+dtzLanguageName():dtzLanguageName()+' → DEUTSCH · MIT ARTIKEL')+'</span>':'')+
    '<div class="weak-question">'+weakEscape(question)+'</div>'+
    (hasChoices?'<div class="weak-options">'+choiceButtons+'</div>':isTyped?
      '<form class="weak-form" data-weak-form="true"><label for="weakAnswer">Deine Antwort</label><input id="weakAnswer" name="answer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Antwort eingeben" value="'+weakEscape(run.typed)+'" '+(run.shown?'disabled':'')+'><div class="weak-form-actions"><button type="submit" class="primary" '+(run.shown?'disabled':'')+'>Antwort prüfen</button><button type="button" class="ghost" data-weak-action="reveal" '+(run.shown?'disabled':'')+'>Lösung anzeigen</button></div></form>':
      isManual?'<div class="weak-manual"><p lang="en">This older attempt has no stored answer. Try the original exercise first, then rate your independent answer honestly.</p><div class="weak-form-actions"><button class="primary" data-weak-action="self-correct" '+(run.shown?'disabled':'')+'>Richtig gelöst</button><button class="ghost" data-weak-action="self-wrong" '+(run.shown?'disabled':'')+'>Noch schwierig</button></div></div>':'')+
    (run.shown?weakFeedback(item,run):'<button class="text-btn weak-skip" data-weak-action="next">Überspringen</button>')+'</section>';
}
function weakSpotsView(){
  const records=weakRecords(),stats=weakStats(records);
  const shown=records.filter(x=>weakFilter==='all'||x.category===weakFilter);
  const due=weakEligible(shown).filter(x=>!weakSkipped.has(x.key));
  if(weakRun&&!shown.some(x=>x.key===weakRun.key))weakRun=null;
  if(!weakRun&&due.length)weakOpen(due[0].key);
  const selected=weakRun?ensureWeakSpots()[weakRun.key]:null;
  const categories=Object.entries(WEAK_CATEGORIES).map(([k,label])=>{
    const count=records.filter(x=>x.category===k&&x.status==='active').length;
    return '<button class="weak-filter '+(weakFilter===k?'active':'')+'" data-weak-filter="'+k+'" '+(weakFilter===k?'aria-pressed="true"':'aria-pressed="false"')+'>'+weakEscape(label)+' <b>'+count+'</b></button>';
  }).join('');
  const pending=shown.filter(x=>x.status!=='cleared');
  const leftDue=weakEligible(shown);
  const skippedRemaining=leftDue.length&&leftDue.every(x=>weakSkipped.has(x.key));
  const finished=shown.filter(x=>x.status==='cleared');
  return '<div class="weak-screen"><div class="weak-intro"><div class="weak-kicker">FEHLERANALYSE · ACTIVE RECALL</div><h2>Meine Schwächen</h2><p lang="en">Every missed answer becomes a personalised review item. Recall the solution without looking, then check why it works.</p><div class="weak-metrics"><div><strong>'+stats.due+'</strong><small>Heute fällig</small></div><div><strong>'+stats.active+'</strong><small>Offene Fehler</small></div><div><strong>'+stats.cleared+'</strong><small>Gemeistert</small></div><div><strong>'+stats.maintenanceDue+'</strong><small>Langzeit-Checks</small></div></div></div>'+
    '<div class="weak-filters" aria-label="Nach Lernbereich filtern"><button class="weak-filter '+(weakFilter==='all'?'active':'')+'" data-weak-filter="all" aria-pressed="'+(weakFilter==='all')+'">Alle <b>'+stats.active+'</b></button>'+categories+'</div>'+
    '<div class="weak-layout"><div class="weak-content">'+(selected&&weakRun?weakReviewHTML(selected,weakRun):'<section class="weak-empty"><span aria-hidden="true">✓</span><h2>'+(skippedRemaining?'Übungsrunde beendet':'Keine fälligen Fehler')+'</h2><p lang="en">'+(skippedRemaining?'You skipped some due reviews. You can return to them in a new round.':pending.length?'Your next reviews are scheduled. You can practise early below, but early success will not advance the schedule.':'Missed answers in vocabulary, grammar, reading and listening will automatically appear here.')+'</p>'+(skippedRemaining?'<button class="primary" data-weak-action="restart">Neue Runde</button>':pending.length?'<button class="ghost" data-weak-action="open" data-weak-key="'+weakEscape(pending[0].key)+'">Vorzeitig üben</button>':'<button class="primary" data-go="practice">Zur Prüfung</button>')+'</section>')+
    '<section class="weak-queue"><div class="weak-queue-heading"><h3>Warteliste</h3><small>'+pending.length+' Aufgaben</small></div>'+
    (pending.length?pending.map(weakItemRow).join(''):'<p class="weak-queue-empty">Noch keine offenen Schwächen in diesem Bereich.</p>')+
    (finished.length?'<details class="weak-history"><summary>'+finished.length+' abgeschlossene Langzeit-Checks</summary>'+finished.map(weakItemRow).join('')+'</details>':'')+'</section></div>'+
    '<aside class="weak-guide"><h3>So wiederholst du</h3><ol><li><b>1 Tag</b><span lang="en">A wrong answer is due again after 24 hours.</span></li><li><b>3 Tage</b><span lang="en">A correct, due review schedules the next review 72 hours later.</span></li><li><b>7 Tage</b><span lang="en">A second correct, due review clears the active weakness and schedules a 168-hour maintenance check.</span></li></ol><p lang="en">Two spaced correct answers in a row are required. Immediate retries are valuable practice but do not count towards clearing. Any wrong answer resets the schedule to 1 day.</p><p class="weak-schedule-note" lang="en">The times shown use your device time. This is a practical review schedule, not an official exam score.</p></aside></div></div>';
}
function weakCleanup(){
  if(typeof document!=='undefined')document.querySelectorAll('.weak-audio audio').forEach(audio=>{try{audio.pause()}catch(e){}});
  weakRun=null;weakSkipped.clear();
}
function weakRender(focus=false){
  if(typeof render==='function')render();
  if(focus&&typeof document!=='undefined')setTimeout(()=>document.getElementById('weakAnswer')?.focus({preventScroll:true}),0);
}
function weakSubmit(value,choice=null,force=null){
  if(!weakRun||weakRun.shown)return;
  const item=ensureWeakSpots()[weakRun.key];
  if(!item)return;
  const displayItem=dtzWeakDisplay(item);
  if(force===null&&!String(value??'').trim()){
    if(typeof notify==='function')notify('Gib deine Antwort ein oder zeige die Lösung an.');
    return;
  }
  const candidate=String(value??'').trim();
  const ok=force===null?[displayItem.a,...(displayItem.alternatives||[])].some(a=>displayItem.category==='vocabulary'&&displayItem.direction==='de'?dtzRecallMatches(candidate,a):weakNorm(a)===weakNorm(candidate)):Boolean(force);
  weakRun.shown=true;weakRun.ok=ok;weakRun.typed=candidate;weakRun.chosen=choice;
  logLearningAttempt({id:item.id,type:item.type,category:item.category,direction:item.direction,tag:item.tag,
    q:item.q,a:item.a,alternatives:item.alternatives,options:item.options,text:item.text,why:item.why,audio:item.audio,unit:item.unit,
    ok,time:Date.now(),answer:candidate,source:'weak-review'});
  weakRender();
}
function weakNext(){
  const previous=weakRun?.key;
  if(previous)weakSkipped.add(previous);
  const due=weakEligible(weakFiltered()).filter(x=>!weakSkipped.has(x.key));
  weakRun=null;
  if(due.length)weakOpen(due[0].key);
  weakRender();
}
if(typeof document!=='undefined'){
  document.addEventListener('submit',event=>{
    if(!event.target.matches?.('[data-weak-form]'))return;
    event.preventDefault();
    weakSubmit(new FormData(event.target).get('answer'));
  });
  document.addEventListener('click',event=>{
    const t=event.target.closest?.('[data-weak-action],[data-weak-choice],[data-weak-filter]');
    if(!t)return;
    if(t.dataset.weakFilter!==undefined){
      weakFilter=t.dataset.weakFilter;weakRun=null;weakSkipped.clear();weakRender();return;
    }
    if(t.dataset.weakChoice!==undefined){
      const index=Number(t.dataset.weakChoice);
      if(weakRun&&Number.isInteger(index)&&weakRun.options[index]!==undefined)weakSubmit(weakRun.options[index],index);return;
    }
    switch(t.dataset.weakAction){
      case 'open':weakSkipped.delete(t.dataset.weakKey);weakOpen(t.dataset.weakKey);weakRender();break;
      case 'next':weakNext();break;
      case 'restart':weakSkipped.clear();weakRun=null;weakRender();break;
      case 'retry':if(weakRun){weakOpen(weakRun.key);weakRender(true)}break;
      case 'reveal':weakSubmit('',null,false);break;
      case 'self-correct':weakSubmit('',null,true);break;
      case 'self-wrong':weakSubmit('',null,false);break;
    }
  });
}
