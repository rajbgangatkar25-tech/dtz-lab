/* Original DTZ-format practice booklets. Official structure, independently
   authored passages, questions and recordings. This is not a licensed exam. */
const mockReadSets=()=>[...(typeof MOCK_READ_A==='undefined'?[]:MOCK_READ_A),...(typeof MOCK_READ_B==='undefined'?[]:MOCK_READ_B)].sort((a,b)=>a.number-b.number);
const mockListenSets=()=>[...(typeof MOCK_LISTEN_A==='undefined'?[]:MOCK_LISTEN_A),...(typeof MOCK_LISTEN_B==='undefined'?[]:MOCK_LISTEN_B)].sort((a,b)=>a.number-b.number);
const MOCK_PARTS={
 reading:{1:'Orientierung in Verzeichnissen',2:'Anzeigen zuordnen',3:'Mitteilungen und Nachrichten',4:'Informationstext verstehen',5:'Lückentext'},
 listening:{1:'Telefonische Nachrichten',2:'Durchsagen und Radio',3:'Gespräche im Alltag',4:'Meinungen zuordnen'}
};
function mockBook(kind,n){return (kind==='listening'?mockListenSets():mockReadSets()).find(s=>s.number===Number(n))}
function mockClipText(clip){return clip?.turns?.map((t)=>t.text).join('\n\n')||''}
function mockItems(kind,n){
 const s=mockBook(kind,n);if(!s)return [];
 return s.items.map(item=>{const clip=kind==='listening'?s.clips.find(x=>x.id===item.clip):null;return {...item,mockSet:s.number,text:clip?mockClipText(clip):String(item.text||''),audio:clip?'audio/'+clip.id+'.mp3':undefined,clip:clip?.id||undefined}});
}
function mockFindItem(kind,id){
 const m=String(id).match(/^m[hr](\d+)-\d+$/);if(!m)return null;
 return mockItems(kind,Number(m[1])).find(x=>x.id===id)||null
}
function mockGroup(items,i,kind){
 const q=items[i];if(!q)return [i];
 if(kind==='reading'&&q.text)return items.map((x,j)=>x.part===q.part&&x.text===q.text?j:-1).filter(j=>j>=0);
 const key=kind==='listening'&&q.clip?q.clip:null;if(!key)return [i];
 return items.map((x,j)=>x.clip===key?j:-1).filter(j=>j>=0);
}
function mockOptionLabel(item,i,kind){const opt=String(item.options?.[i]||'');if((kind==='reading'&&item.part===2)||(kind==='listening'&&item.part===4)||/^(richtig|falsch)$/i.test(opt))return '';return String.fromCharCode(65+i)}
function mockAudioPath(item){
 const id=String(item?.clip||item?.id||'');
 return /^[A-Za-z0-9_-]+$/.test(id)?'audio/'+id+'.mp3':'';
}
const mockKey=(kind,n)=>kind+':'+n;
function mockProgress(kind,n,strict){
 if(strict){const runs=(state.examHistory||[]).filter(r=>r.kind===kind&&r.mockSet===n);return runs[0]?{done:runs[0].answered,total:runs[0].count,correct:runs[0].score,finished:true}:null}
 const s=state.mockStudy?.[mockKey(kind,n)];if(!s)return null;
 const items=mockItems(kind,n),done=Object.keys(s.answers||{}).length,correct=items.filter((q,i)=>s.answers?.[i]===q.a).length;
 return {done,total:items.length,correct,finished:done===items.length}
}
function mockOverview(strict){
 if(typeof examCheck==='function')examCheck();
 const reading=mockReadSets(),listening=mockListenSets(),numbers=reading.filter(r=>listening.some(l=>l.number===r.number)).map(x=>x.number);
 const active=state.examSession?.status==='active'&&state.examSession.deadline>Date.now(),writingActive=typeof productiveWritingStatus==='function'&&productiveWritingStatus()?.status==='active',speakingActive=typeof examSpeakingInProgress==='function'&&examSpeakingInProgress();
 const next=numbers.find(n=>!mockProgress('listening',n,strict)?.finished||!mockProgress('reading',n,strict)?.finished);
 const combined=n=>{const h=mockProgress('listening',n,strict),r=mockProgress('reading',n,strict);return h?.finished&&r?.finished?'<p class="mock-combined">Hören + Lesen: <strong>'+(h.correct+r.correct)+'/45</strong></p>':''};
 const score=(kind,n)=>{
  const progress=mockProgress(kind,n,strict);if(!progress)return 'Noch nicht begonnen';
  return progress.finished?progress.correct+'/'+progress.total+' richtig':' '+progress.done+'/'+progress.total+' bearbeitet'
 };
 const card=(kind,n)=>{
  const label=kind==='listening'?'Hören':'Lesen',desc=kind==='listening'?'4 Teile · 20 Aufgaben':'5 Teile · 25 Aufgaben',time=kind==='listening'?'25 Min.':'45 Min.';
  const current=state.examSession?.status==='active'&&state.examSession.kind===kind&&state.examSession.mockSet===n;
  const disabled=strict&&(active||writingActive||speakingActive)&&!current;
  return '<div class="mock-skill"><div><strong>'+label+'</strong><span>'+desc+(strict?' · '+time:'')+'</span><small>'+esc(score(kind,n))+'</small></div><button class="'+(strict?'primary':'secondary')+'" '+(strict?'data-exam="'+(current?'resume':'start')+'" data-kind="'+kind+'" data-set="'+n+'"':'data-mock="study" data-kind="'+kind+'" data-set="'+n+'"')+' '+(disabled?'disabled':'')+'>'+(current?'Fortsetzen':(mockProgress(kind,n,strict)?.finished?'Erneut üben':mockProgress(kind,n,strict)?'Fortsetzen':'Starten'))+'</button></div>'
 };
 return '<div class="mock-overview"><div class="view-intro"><span class="mock-kicker">8 ÜBUNGSSÄTZE · A2–B1</span><h2>'+ (strict?'Prüfungssätze':'Lesen und Hören · Übungssätze')+'</h2><p>'+(strict?'Wähle einen vollständigen Prüfungsteil. Die Reihenfolge und Aufgabentypen folgen dem offiziellen DTZ; Lösungen und Transkripte erscheinen erst danach.':'Wähle einen vollständigen Satz. Wiederhole die Aufnahmen nach Bedarf und erhalte direkt Rückmeldungen. Kein Zeitdruck.')+'</p><p class="small muted" lang="en">Eight independent mock booklets, with original everyday German passages and synthetic multi-speaker recordings. The official exam uses a single continuous listening track; this app uses separate clips in one-play exam mode.</p><div class="actions">'+go(strict?'Ohne Zeitdruck üben':'In den Prüfungsmodus',strict?'sets':'examsets','ghost')+go('Zur Übersicht',strict?'examhub':'practice','text-btn')+'</div></div>'+
 (strict&&(active||writingActive||speakingActive)?'<div class="panel"><p>Eine Prüfung läuft bereits. Die Zeit läuft weiter.</p>'+go('Laufende Prüfung',active?'exam':writingActive?'examwriting':'examspeaking','primary')+'</div>':'')+
 '<div class="mock-overview-grid">'+numbers.map(n=>'<article class="mock-set-card"><div class="mock-set-title"><span class="mock-number">'+String(n).padStart(2,'0')+'</span><div><h3>Übungssatz '+n+(n===next?' · Nächster Satz':'')+'</h3><p>45 Aufgaben · 70 Minuten im Prüfungsmodus</p></div></div>'+card('listening',n)+card('reading',n)+combined(n)+'</article>').join('')+'</div><p class="note">Nimm dir einen Satz nach dem anderen vor. Verteile Hören und Lesen bei Bedarf auf verschiedene Tage; wiederhole Fehler mit der Warteliste. Die zwei offiziellen Übungssätze findest du bei <a href="https://www.gast.de/de/forschung-entwicklung/entwicklung/auftraege/deutsch-test-fuer-zuwanderer-dtz/der-dtz-auf-einen-blick" target="_blank" rel="noopener">g.a.s.t.</a>.</p></div>';
}
let mockStudyKey=null;
function mockStudyStart(kind,n){
 const items=mockItems(kind,n);if(!items.length)return;
 state.mockStudy??={};mockStudyKey=mockKey(kind,n);
 const s=state.mockStudy[mockStudyKey];
 if(!s)state.mockStudy[mockStudyKey]={kind,number:Number(n),index:0,answers:{},startedAt:Date.now()};
 save();setPage('mockstudy')
}
function mockStudyCurrent(){return state.mockStudy?.[mockStudyKey]||null;}
function mockStudyItemHTML(q,i,s){
 const chosen=s.answers?.[i],checked=chosen!==undefined,ok=chosen===q.a;
 return '<section class="mock-study-question" id="mock-study-q'+i+'"><div class="mock-q-number">AUFGABE '+q.number+'</div><h3>'+esc(q.q)+'</h3><div class="choice-group '+(s.kind==='reading'&&q.part===2?'mock-match-options':'')+'">'+q.options.map((a,j)=>'<button class="choice '+(checked?(a===q.a?'good':chosen===a?'bad':''):'')+'" data-mock="answer" data-mock-index="'+i+'" data-option="'+j+'" '+(checked?'disabled':'')+'>'+(mockOptionLabel(q,j,s.kind)?'<b>'+mockOptionLabel(q,j,s.kind)+'</b>':'')+'<span>'+esc(a)+'</span></button>').join('')+'</div>'+(checked?'<div class="feedback '+(ok?'':'bad')+'"><strong>'+ (ok?'✓ Richtig':'Richtige Antwort: '+esc(q.a))+'</strong><p lang="en">'+dtzSupportEscape(q.why)+'</p></div>':'')+'</section>';
}
function mockStudyStats(s,items){const done=Object.keys(s.answers||{}).length,correct=items.filter((q,i)=>s.answers[i]===q.a).length;return done+'/'+items.length+' beantwortet · '+correct+' richtig'}
function mockStudyView(){
 let s=mockStudyCurrent();if(!s)return '<div class="panel"><h2>Wähle einen Übungssatz.</h2>'+go('Übungssätze','sets','primary')+'</div>';
 const items=mockItems(s.kind,s.number);if(!items.length)return '<p>Übungssatz nicht verfügbar.</p>';
 const i=Math.max(0,Math.min(items.length-1,Number(s.index)||0)),q=items[i],group=mockGroup(items,i,s.kind),first=group[0],last=group[group.length-1],prev=first>0?first-1:0,next=last+1;
 const complete=Object.keys(s.answers||{}).length===items.length;
 const audio=s.kind==='listening'?'<div class="audio-panel"><h3>Aufnahme anhören</h3><audio controls playsinline preload="metadata" src="'+esc(mockAudioPath(q))+'"></audio><details><summary>Transkript anzeigen</summary><p class="mock-passage">'+esc(q.text)+'</p></details></div>':'<div class="mock-passage">'+esc(q.text)+'</div>';
 return '<div class="mock-study"><div class="view-intro">'+go('‹ Alle Übungssätze','sets','text-btn')+'<span class="mock-kicker">ÜBUNGSSATZ '+s.number+' · '+(s.kind==='listening'?'HÖREN':'LESEN')+'</span><h2>Teil '+q.part+' · '+esc(MOCK_PARTS[s.kind]?.[q.part]||'Übung')+'</h2><p id="mockStudyCount">'+mockStudyStats(s,items)+'</p></div>'+(complete?'<div class="panel"><strong>Satz abgeschlossen!</strong> <button class="text-btn" data-mock="restart">Satz neu beginnen</button></div>':'')+'<div class="mock-study-layout"><article class="panel">'+audio+group.map(j=>mockStudyItemHTML(items[j],j,s)).join('')+'<div class="actions"><button class="ghost" data-mock="jump" data-mock-index="'+prev+'" '+(first===0?'disabled':'')+'>Zurück</button><button class="primary" data-mock="'+(next>=items.length?'overview':'jump')+'" data-mock-index="'+next+'">'+(next>=items.length?'Zur Satzübersicht':'Weiter')+'</button></div></article><aside class="panel"><h3>Aufgabenübersicht</h3><div class="exam-jump-grid">'+items.map((it,j)=>'<button class="exam-jump '+(s.answers[j]!==undefined?'answered ':'')+(group.includes(j)?'current':'')+'" data-mock="jump" data-mock-index="'+j+'" aria-label="Aufgabe '+it.number+'">'+it.number+'</button>').join('')+'</div><p class="small muted">Vollständiger Satz · ohne Zeitdruck. Direktes Feedback nach jeder Antwort.</p></aside></div></div>'
}
function mockStudyAnswer(i,j){
 const s=mockStudyCurrent(),items=mockItems(s?.kind,s?.number),q=items[i],a=q?.options?.[j];
 if(!s||!q||a===undefined||s.answers?.[i]!==undefined)return;
 s.answers??={};s.answers[i]=a;const now=Date.now();if(Object.keys(s.answers).length===items.length)s.finishedAt=now;
 logLearningAttempt({id:q.id,type:s.kind,tag:q.tag,ok:a===q.a,day:today(),time:now,q:q.q,a:q.a,answer:a,options:q.options,text:q.text,why:q.why,audio:q.audio,source:'mock-study'});
 const el=document.getElementById('mock-study-q'+i);if(el){el.outerHTML=mockStudyItemHTML(q,i,s);const cnt=document.getElementById('mockStudyCount');if(cnt)cnt.textContent=mockStudyStats(s,items);document.querySelector('.exam-jump[data-mock-index="'+i+'"]')?.classList.add('answered')}else render();
}
document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-mock]');if(!b||b.disabled)return;e.preventDefault();
 const s=mockStudyCurrent();switch(b.dataset.mock){
 case 'study':mockStudyStart(b.dataset.kind,Number(b.dataset.set));break;
 case 'jump':if(s&&Number(b.dataset.mockIndex)>=0&&Number(b.dataset.mockIndex)<mockItems(s.kind,s.number).length){s.index=Number(b.dataset.mockIndex);save();render();window.scrollTo({top:0,behavior:'instant'})}break;
 case 'answer':mockStudyAnswer(Number(b.dataset.mockIndex),Number(b.dataset.option));break;
 case 'overview':setPage('sets');break;
 case 'restart':if(s)dtzConfirm('Dein Fehlerverlauf bleibt erhalten.',()=>{s.index=0;s.answers={};delete s.finishedAt;s.startedAt=Date.now();save();render()},{title:'Übungssatz neu beginnen?',accept:'Neu beginnen'});break;
 }
});
