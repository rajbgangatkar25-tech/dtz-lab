/* Grammar learning index and direct question → lesson navigation.
 * Historical question and drill IDs are retained for progress and weak-spot records. */
const GRAMMAR_QUESTION_KEYS=[
 '0-2','0-2','0-2','0-2','0-2','0-3','0-3','0-3',
 '0-1','0-1','0-1','0-0','0-0','0-5','0-0','0-5','0-1',
 '0-4','0-4','0-4','0-4','0-4','0-2','0-0',
 '1-0','1-1','1-2','1-2','2-0','2-1','2-1','2-2',
 '3-0','3-0','3-1','3-2','4-0','4-0','4-1','4-2',
 '5-1','5-1','5-2','5-0','6-0','6-1','6-2','6-2',
 '7-0','7-1','7-2','7-2','8-1','8-0','8-1','8-2',
 '9-0','9-0','9-1','9-2','10-0','10-1','10-1','10-2'
];
let grammarReturn=null;
function grammarQuestionKey(q){
 if(!q||!/^g\d+$/.test(q.id))return null;
 return GRAMMAR_QUESTION_KEYS[Number(q.id.slice(1))]||null;
}
function grammarLessonLink(q){
 const key=grammarQuestionKey(q);if(!key)return '';
 return '<div class="grammar-lesson-link"><button type="button" class="ghost" data-learn-topic="'+esc(key)+'">Thema lernen: '+esc(topicName(key))+'</button>'+(q.id==='g15'?'<button type="button" class="ghost" data-learn-topic="0-1">Auch lernen: Artikel und Adjektivendungen</button>':'')+'</div>';
}
function grammarOpenTopic(key){
 if(!/^\d+-\d+$/.test(key))return;
 const [u,i]=key.split('-');if(!lessonData(u)?.sections?.[+i])return;
 if(page==='grammar')grammarReturn={unit,quiz};
 unit=String(u);state.coursePos??={};state.coursePos[u]={tab:'grammar',concept:+i};save();setPage('course');
}
function grammarResumeQuiz(){
 if(!grammarReturn){unit='all';setPage('grammar');return;}
 const old=grammarReturn;grammarReturn=null;unit=old.unit;setPage('grammar');quiz=old.quiz;render();
}
function grammarIndexRows(){
 const groups=[{title:'Grundlagen',note:'Sicher mit den wichtigsten Formen umgehen.',topics:FOUNDATION.slice(0,7).map((s,i)=>({s,key:'0-'+i}))},
 {title:'Zusatzgrammatik A2–B1',note:'Wichtige Ergänzungen außerhalb des Kursbuchaufbaus.',topics:FOUNDATION.slice(7).map((s,i)=>({s,key:'0-'+(i+7)}))},
 ...LESSONS.map(l=>({title:'Lektion '+l.u+' · '+unitName(l.u),note:'Kursbuchbezogene Grammatik und Anwendung',topics:l.sections.map((s,i)=>({s,key:l.u+'-'+i}))}))];
 return groups.filter(g=>g.topics.length).map(g=>'<section class="grammar-index-group"><div class="list-heading"><h3>'+esc(g.title)+'</h3></div><p class="small muted">'+esc(g.note)+'</p><div class="quick-list">'+g.topics.map(({s,key})=>{
 const d=drillStats(key),search=[s.title,s.explanation,s.examples.map(e=>e.de).join(' '),g.title].join(' ').toLocaleLowerCase('de');
 return '<button class="quick-link grammar-topic-row" data-learn-topic="'+key+'" data-grammar-search="'+esc(search)+'"><span class="quick-icon">'+navIcon('grammar')+'</span><span><strong>'+esc(s.title)+'</strong><small>'+d.correct+'/'+d.total+' richtig · '+d.total+' Übungen</small></span><span class="row-arrow" aria-hidden="true">›</span></button>';
 }).join('')+'</div></section>').join('');
}
function grammarLearnView(){
 const total=FOUNDATION.length+LESSONS.reduce((sum,l)=>sum+l.sections.length,0);
 const count=Object.values(DRILLBANK).reduce((sum,list)=>sum+list.length,0);
 return '<div class="view-intro"><h2>Grammatik lernen</h2><p lang="en">Find a rule, study the examples and practise it before taking a mixed test.</p><div class="actions"><button class="primary" data-go="grammar" data-unit="all">Grammatiktest</button><button class="ghost" data-go="course" data-unit="all">Alle Lektionen</button></div><p class="small muted">'+total+' Themen · '+count+' gezielte Übungen</p></div><label class="grammar-search-label" for="grammarSearch">Thema suchen</label><input id="grammarSearch" type="search" placeholder="z. B. Dativ, Passiv, weil …" autocomplete="off" class="grammar-search" /><div id="grammarIndex">'+grammarIndexRows()+'</div><p id="grammarNoResults" hidden>Keine passenden Themen. Versuche ein anderes Stichwort.</p>';
}
document.addEventListener('input',e=>{
 if(e.target.id!=='grammarSearch')return;
 let q=e.target.value.trim().toLocaleLowerCase('de'),n=0;
 document.querySelectorAll('.grammar-index-group').forEach(g=>{let count=0;g.querySelectorAll('.grammar-topic-row').forEach(row=>{let visible=!q||row.dataset.grammarSearch.includes(q);row.hidden=!visible;if(visible)count++;});g.hidden=!count;n+=count;});
 const empty=document.getElementById('grammarNoResults');if(empty)empty.hidden=!!n;
});

function grammarRelatedLinks(key){
 const byKey={'0-0':['personal','fixed','two-way','nouns'],'0-1':['nouns'],'0-2':['negation','questions','dass','temporal'],'0-3':['modal','imperative'],'0-4':['passive'],'0-5':['personal'],'0-6':['personal'],'3-1':['modal'],'4-2':['fixed-verbs','da-wo'],'4-3':['passive'],'6-0':['modal'],'6-3':['modal','two-way'],'7-0':['comparison'],'8-3':['imperative','passive'],'9-0':['negation'],'10-1':['modal','passive']};
 const related=byKey[key]||[];
 if(!related.length)return '';
 return '<div class="grammar-related"><h3 class="subheading">Passende Zusatzthemen</h3><div class="actions">'+related.map(slug=>{const target=SUPPLEMENT_KEYS[slug];return '<button class="ghost" data-learn-topic="'+esc(target)+'">'+esc(topicName(target))+'</button>'}).join('')+'</div></div>';
}
