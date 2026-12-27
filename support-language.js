'use strict';
// The language preference is independent of progress, so older backup files
// remain compatible. Bundled dictionaries never send learner data anywhere.
const DTZ_LANG_KEY='dtz-lab-support-language';
let dtzLanguage='en';
try{if(localStorage.getItem(DTZ_LANG_KEY)==='tr')dtzLanguage='tr'}catch(e){}
function dtzTurkish(){return dtzLanguage==='tr'}
function dtzLanguageCode(){return dtzLanguage.toUpperCase()}
function dtzLanguageName(){return dtzTurkish()?'TÜRKISCH':'ENGLISCH'}
function dtzSupport(s){s=String(s??'');return dtzTurkish()&&Object.hasOwn(DTZ_TR_SUPPORT,s)?DTZ_TR_SUPPORT[s]:s}
function dtzMeaning(v){if(!v)return '';if(!dtzTurkish())return v.en||'';return DTZ_TR_WORDS[v.id]||v.tr||v.en||''}
function dtzMeaningLabel(v){return dtzTurkish()&&(DTZ_TR_WORDS[v?.id]||v?.tr)?'TÜRKISCH':'ENGLISCH'}
function dtzSupportEscape(s){const t=dtzSupport(s);return dtzTurkish()&&t!==String(s??'')?'<span lang="tr">'+esc(t)+'</span>':esc(t)}
function dtzTableText(s){return dtzTurkish()&&Object.hasOwn(DTZ_TR_TABLE,s)?DTZ_TR_TABLE[s]:s}
function dtzPrompt(s){if(!dtzTurkish())return s; if(/^Translate:/i.test(String(s)))return dtzSupport(s); return String(s??'').replace(/\((my|your|his|her|our|their|him|me|them|formal|informal)\)/gi,(m,k)=>'('+({my:'benim',your:'senin/sizin',his:'onun',her:'onun',our:'bizim',their:'onların',him:'onu/ona',me:'beni/bana',them:'onları/onlara',formal:'resmî',informal:'samimi'}[k.toLowerCase()])+')');}
function dtzRecallNorm(s){return String(s??'').normalize('NFC').trim().toLocaleLowerCase(dtzTurkish()?'tr-TR':'en-US').replace(/[.,!?]+$/g,'').replace(/\s+/g,' ')}
function dtzRecallMatches(s, target){const n=dtzTurkish()?dtzRecallNorm:norm;return [target,...String(target).split(/[;/]/).map(x=>x.trim())].some(x=>x&&n(s)===n(x))}
// Translate only explicitly curated static help copy, not German source text,
// answers, passage text, user input, or arbitrary DOM.
function dtzLocalizeStatic(root=document.getElementById('view')){
 if(!dtzTurkish()||!root||!document.createTreeWalker)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode()){
  if(n.parentElement?.closest('input,textarea,script,style,.passage,.exam-solution-text,.weak-passage,.question,.drill-prompt,.recall-front,.recall-back,.word-row,.choice,.mock-study-question h3'))continue;
  const raw=n.nodeValue,clean=raw.trim();
  if(clean&&Object.hasOwn(DTZ_TR_STATIC,clean)){n.nodeValue=raw.replace(clean,DTZ_TR_STATIC[clean]);if(n.parentElement?.lang==='en')n.parentElement.lang='tr'}
 }
}
function dtzLanguageUI(){
 const b=document.getElementById('languageBtn');if(!b)return;
 b.setAttribute('aria-label',dtzTurkish()?'Öğrenme dili: Türkçe. İngilizceye geç.':'Learning language: English. Switch to Turkish.');
 b.setAttribute('title',dtzTurkish()?'Türkçe → English':'English → Türkçe');
 b.setAttribute('aria-pressed',String(dtzTurkish()));
 const label=b.querySelector('.lang-label');if(label)label.textContent=dtzLanguageCode();
 // Don't disrupt a running timed simulation or an active recording.
 b.disabled=Boolean((page==='exam'&&state.examSession?.status!=='finished')||['examwriting','examspeaking'].includes(page));
}
function dtzToggleLanguage(){
 if(document.getElementById('languageBtn')?.disabled)return;
 // Preserve any unsent recall/drill input and the currently revealed item.
 const recall=document.getElementById('recallInput');if(recall)typed=recall.value;
 const activeDrill=document.querySelector('[data-drill-form] input');if(activeDrill){const f=activeDrill.closest('form');if(f&&drillRuns[f.dataset.drillForm])drillRuns[f.dataset.drillForm].typed=activeDrill.value}
 dtzLanguage=dtzTurkish()?'en':'tr';
 try{localStorage.setItem(DTZ_LANG_KEY,dtzLanguage)}catch(e){}
 if(page==='weak')weakRun=null;
 if(page==='review'&&revealed){result=typed&&direction==='de'?(dtzRecallMatches(typed,dtzMeaning(card))?'match':'compare'):result}
 render();
}
document.getElementById('languageBtn')?.addEventListener('click',dtzToggleLanguage);

function dtzWeakDisplay(item){
 if(!dtzTurkish()||item.category!=='vocabulary')return item;
 const v=catalog().find(x=>String(x.id)===String(item.id));
 if(!v)return item;
 const enToDe=item.direction!=='de',meaning=dtzMeaning(v);
 return {...item,q:enToDe?'Übersetze ins Deutsche: '+meaning:'Bu Almanca ifade ne anlama geliyor? '+v.de,
 a:enToDe?v.de:meaning,alternatives:enToDe?[]:String(meaning).split(/[;/]/).map(x=>x.trim()).filter(Boolean),
 why:[v.form&&v.form!=='—'?'Biçimler: '+v.form:'',v.example?'Örnek: '+v.example:'',v.chunk?'Kalıp: '+v.chunk:''].filter(Boolean).join(' · ')};
}
// Grammar feedback always has a reliable Turkish lesson rule, even when the
// machine-assisted rendering of the individual explanation is uncertain.
function dtzGrammarFeedback(q,key){
 if(!dtzTurkish())return esc(q?.why||'');
 const source=String(q?.why||'');
 if(DTZ_TR_REVIEWED.includes(source))return dtzSupportEscape(source);
 const pair=String(key??'').split('-'),section=lessonData(pair[0])?.sections?.[Number(pair[1])];
 const rule=section?.explanation?dtzSupport(section.explanation):'Doğru biçimi örnekle karşılaştır ve ilgili dilbilgisi kuralını yeniden çalış.';
 return '<span lang="tr">'+esc(rule)+'</span>';
}
