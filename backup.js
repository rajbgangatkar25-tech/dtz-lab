'use strict';
/* DTZ Lab: portable progress backups and opt-in offline audio.
 * The file is loaded before app.js. Functions that read app state run only
 * after the application has initialized. The site never sends progress to
 * a service worker or a third-party service. */
const DTZ_BACKUP_LIMIT = 16 * 1024 * 1024;
const DTZ_BACKUP_FORBIDDEN = new Set(['__proto__', 'prototype', 'constructor']);
const DTZ_BACKUP_BASE = {
  cards:{}, attempts:[], custom:[], drafts:{}, checks:{}, completed:{},
  coursePos:{}, drillResults:{}, readingMode:'paper', visualTheme:'tropical',
  lastCourseUnit:null, lastUnit:'all'
};
/* Only approved app state fields are restored. An unknown field is a
 * compatibility error, not silently discarded data. */
const DTZ_BACKUP_OPTIONAL = {
  weakSpots:'record', weakSpotsVersion:'version', examSession:'recordOrNull', examHistory:'array', examScoreInputs:'record',
  productive:'record', mockStudy:'record',
  lastBackup:'dateOrNull'
};
let dtzPendingBackup = null;
let dtzBackupNotice = '';
let dtzBackupBusy = false;
let dtzBackupFileToken = 0;
let dtzPWARegistration = null;
let dtzPWAStarted = false;
let dtzPWAInstallEvent = null;
let dtzPWAState = {supported:true,ready:false,shell:false,shellDone:0,shellTotal:0,audioDone:0,audioTotal:0,audioBytes:0,version:'',busy:false,error:'',update:false};

function dtzBackupError(message) { throw new Error(message); }
function dtzBackupRecord(x) {
  return x !== null && typeof x === 'object' && !Array.isArray(x) &&
    (Object.getPrototypeOf(x)===Object.prototype || Object.getPrototypeOf(x)===null);
}
function dtzBackupCheckTree(value) {
  let nodes=0;
  function walk(x,depth) {
    if (++nodes>600000 || depth>35) dtzBackupError('Die Sicherung ist zu groß oder verschachtelt.');
    if (x===null || typeof x==='boolean') return;
    if (typeof x==='number') { if (!Number.isFinite(x)) dtzBackupError('Ungültige Zahl.'); return; }
    if (typeof x==='string') { if (x.length>200000) dtzBackupError('Ein Text ist zu lang.'); return; }
    if (Array.isArray(x)) { if(x.length>200000)dtzBackupError('Zu viele Einträge.'); for(const item of x)walk(item,depth+1); return; }
    if(!dtzBackupRecord(x))dtzBackupError('Ungültige Datenstruktur.');
    for (const [k,v] of Object.entries(x)) {
      if(DTZ_BACKUP_FORBIDDEN.has(k) || k.length>200 || /[\u0000-\u001f]/.test(k))dtzBackupError('Unsicherer Feldname.');
      walk(v,depth+1);
    }
  }
  walk(value,0);
}
function dtzBackupString(x,label,limit=200000,nonempty=false){
  if(typeof x!=='string'||x.length>limit||(nonempty&&!x.trim()))dtzBackupError('Ungültiges Feld: '+label+'.');
  return x;
}
function dtzBackupInt(x,label,min=0,max=Number.MAX_SAFE_INTEGER){
  if(!Number.isSafeInteger(x)||x<min||x>max)dtzBackupError('Ungültiges Zahlenfeld: '+label+'.');
  return x;
}
function dtzBackupBool(x,label){
  if(typeof x!=='boolean')dtzBackupError('Ungültiges Feld: '+label+'.');
  return x;
}
function dtzBackupObject(x,label){
  if(!dtzBackupRecord(x))dtzBackupError('Ungültiges Objekt: '+label+'.');
  return x;
}
function dtzBackupArray(x,label){
  if(!Array.isArray(x))dtzBackupError('Ungültige Liste: '+label+'.');
  return x;
}
function dtzBackupKey(x,label){
  dtzBackupString(x,label,160,true);
  if(DTZ_BACKUP_FORBIDDEN.has(x)||/[\u0000-\u001f]/.test(x))dtzBackupError('Ungültiger Schlüssel: '+label+'.');
  return x;
}
function dtzBackupIdentifier(x,label) {
  dtzBackupKey(x,label);
  if(!/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,159}$/.test(x))dtzBackupError('Ungültige ID: '+label+'.');
  return x;
}
function dtzBackupUnit(x,label,allowAll=true,allowNull=false){
  if(x===null&&allowNull)return null;
  if((typeof x!=='string'&&typeof x!=='number')||!/^([0-9]|10|all)$/.test(String(x))||(!allowAll&&String(x)==='all'))dtzBackupError('Ungültige Lektion: '+label+'.');
  return String(x);
}
function dtzBackupDate(x,label){
  if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/.test(x)||!Number.isFinite(Date.parse(x)))dtzBackupError('Ungültiges Datum: '+label+'.');
  return new Date(x).toISOString();
}
function dtzBackupOwn(x,k){return Object.prototype.hasOwnProperty.call(x,k)}
function dtzBackupFields(obj,allowed,label){
  for(const k of Object.keys(obj))if(!allowed.includes(k))dtzBackupError('Unbekanntes Feld in '+label+': '+k+'.');
}
function dtzBackupMap(x,label,validator){
  dtzBackupObject(x,label);
  const out={};
  for(const [k,v] of Object.entries(x)){dtzBackupKey(k,label);out[k]=validator(v,k);}
  return out;
}
/* Keep new nested feature records forward-compatible but reject types that
 * would crash the application or corrupt identifiable study progress. */
function dtzValidateFeature(k,value){
  const each=(obj,label,validate)=>{dtzBackupObject(obj,label);for(const [id,v] of Object.entries(obj)){dtzBackupKey(id,label);validate(v,id);}};
  const strings=(items,label)=>dtzBackupArray(items,label).forEach(item=>dtzBackupString(item,label));
  const enumeration=(v,allowed,label)=>{if(!allowed.includes(v))dtzBackupError('Ungültiger Wert: '+label+'.');};
  const optional=(obj,field,validate)=>{if(dtzBackupOwn(obj,field))validate(obj[field]);};
  const stamps=(obj,fields)=>fields.forEach(field=>optional(obj,field,v=>{if(v!==null)dtzBackupInt(v,field,0,8640000000000000);}));
  const kind=v=>enumeration(v,['listening','reading','grammar'],'Prüfungstyp');
  const status=v=>enumeration(v,['active','finished'],'Prüfungsstatus');
  const writing=v=>{
    dtzBackupObject(v,'Schreibprüfung');status(v.status);
    const choices=dtzBackupArray(v.taskChoices,'Schreibaufgaben');
    if(choices.length!==2)dtzBackupError('Ungültige Schreibaufgaben.');
    choices.forEach(n=>dtzBackupUnit(n,'Schreibaufgabe',false));
    if(v.taskId!==null&&!choices.includes(v.taskId))dtzBackupError('Ungültige gewählte Schreibaufgabe.');
    dtzBackupString(v.answer,'Schreibantwort');
    stamps(v,['startedAt','deadline','finishedAt']);
    dtzBackupInt(v.startedAt,'Prüfungsbeginn');dtzBackupInt(v.deadline,'Prüfungsende');
  };
  if(k==='weakSpots')each(value,'Schwachstellen',(spot,id)=>{
    dtzBackupObject(spot,'Schwachstelle');
    optional(spot,'key',v=>{if(v!==id)dtzBackupError('Ungültiger Schwachstellen-Schlüssel.');});
    enumeration(spot.category,['grammar','reading','listening','vocabulary','writing','speaking'],'Schwachstellen-Kategorie');
    enumeration(spot.status,['active','maintenance','cleared'],'Schwachstellen-Status');
    for(const f of ['id','type','direction','q','a','text','why','audio','tag','lastAnswer','lastOutcome'])optional(spot,f,v=>{if(v!==null)dtzBackupString(v,f);});
    for(const f of ['options','alternatives'])optional(spot,f,v=>strings(v,f));
    for(const f of ['misses','corrects','spacedCorrect'])optional(spot,f,v=>dtzBackupInt(v,f));
    stamps(spot,['createdAt','lastAttemptAt','lastMissAt','lastCorrectAt','dueAt','clearedAt','maintenanceAt','lastSpacedCorrectAt']);
  });
  if(k==='mockStudy')each(value,'Übungssätze',(s,id)=>{
    dtzBackupObject(s,'Übungssatz');enumeration(s.kind,['reading','listening'],'Übungstyp');dtzBackupInt(s.number,'Satz',1,8);
    if(id!==s.kind+':'+s.number)dtzBackupError('Ungültiger Übungssatz-Schlüssel.');
    const total=s.kind==='reading'?25:20;dtzBackupInt(s.index,'Aufgabenindex',0,total-1);stamps(s,['startedAt','finishedAt']);
    each(s.answers,'Antworten',(v,idx)=>{dtzBackupInt(Number(idx),'Aufgabenindex',0,total-1);dtzBackupString(v,'Antwort');});
  });
  if(k==='examSession'&&value!==null){
    const s=value;kind(s.kind);status(s.status);dtzBackupIdentifier(s.id,'Prüfungs-ID');optional(s,'mockSet',v=>dtzBackupInt(v,'Satz',1,8));
    const items=dtzBackupArray(s.items,'Prüfungsaufgaben');
    if(items.length!==(s.kind==='reading'?25:20))dtzBackupError('Ungültige Anzahl Prüfungsaufgaben.');
    dtzBackupInt(s.index,'Aufgabenposition',0,items.length-1);
    dtzBackupInt(s.startedAt,'Prüfungsbeginn');dtzBackupInt(s.deadline,'Prüfungsende');
    const ids=new Set();
    items.forEach(item=>{
      dtzBackupObject(item,'Prüfungsaufgabe');dtzBackupIdentifier(item.id,'Aufgaben-ID');
      if(ids.has(item.id))dtzBackupError('Doppelte Prüfungsaufgabe.');ids.add(item.id);
      for(const f of ['q','a','text','why','tag','format'])optional(item,f,v=>dtzBackupString(v,f));
      optional(item,'clip',v=>dtzBackupIdentifier(v,'Audio-ID'));optional(item,'number',v=>dtzBackupInt(v,'Aufgabennummer',1,45));optional(item,'part',v=>dtzBackupInt(v,'Teil',1,5));dtzBackupString(item.q,'Frage',200000,true);dtzBackupString(item.a,'Lösung',200000,true);
      strings(item.options,'Antwortoptionen');
      if(!item.options.includes(item.a))dtzBackupError('Ungültige Aufgabenantwort.');
    });
    const checkIndex=id=>dtzBackupInt(Number(id),'Aufgabenindex',0,items.length-1);
    each(s.answers,'Antworten',(v,id)=>{checkIndex(id);dtzBackupString(v,'Antwort');});
    each(s.plays,'Wiedergaben',(v,id)=>{checkIndex(id);dtzBackupInt(v,'Wiedergaben',0,1);});
    optional(s,'logged',o=>each(o,'Protokoll',(v,id)=>{checkIndex(id);dtzBackupBool(v,'Protokoll');}));
    stamps(s,['finishedAt']);
    for(const f of ['correct','answered'])optional(s,f,v=>dtzBackupInt(v,f,0,items.length));
  }
  if(k==='examHistory')value.forEach(item=>{
    dtzBackupObject(item,'Prüfungsergebnis');kind(item.kind);
    dtzBackupIdentifier(item.id,'Prüfungs-ID');optional(item,'mockSet',v=>dtzBackupInt(v,'Satz',1,8));dtzBackupInt(item.count,'Aufgabenzahl',1,1000);
    dtzBackupInt(item.score,'Punkte',0,item.count);dtzBackupInt(item.answered,'Antwortzahl',0,item.count);
    stamps(item,['finishedAt','startedAt']);
  });
  if(k==='examScoreInputs'){
    optional(value,'mockSet',v=>dtzBackupInt(v,'Satz',1,8));
    for(const f of ['listening','reading','writing','speaking','mode'])optional(value,f,v=>dtzBackupString(v,f,100));
    optional(value,'levels',o=>each(o,'Sprachniveaus',(v,id)=>dtzBackupString(v,id,100)));
  }
  if(k==='productive'){
    optional(value,'rubrics',o=>each(o,'Bewertungsraster',r=>{
      dtzBackupObject(r,'Bewertungsraster');
      optional(r,'expanded',v=>dtzBackupBool(v,'Bewertung geöffnet'));
      optional(r,'checks',v=>each(v,'Bewertungspunkte',x=>dtzBackupBool(x,'Bewertungspunkt')));
      optional(r,'scores',v=>each(v,'Selbstbewertung',x=>dtzBackupInt(x,'Punkte',0,5)));
    }));
    optional(value,'writingExam',v=>{if(v!==null)writing(v);});
    optional(value,'writingHistory',v=>dtzBackupArray(v,'Schreibverlauf').forEach(writing));
    optional(value,'speakingExam',v=>{
      if(v===null)return;
      dtzBackupObject(v,'Sprechprüfung');status(v.status);
      dtzBackupInt(v.startedAt,'Prüfungsbeginn');stamps(v,['finishedAt']);
      dtzBackupInt(v.part,'Prüfungsteil',1,3);
      for(const f of ['picture','planUnit','planStep'])dtzBackupInt(v[f],f,0,1000);
      each(v.parts,'Prüfungsteile',(o,id)=>{
        enumeration(id,['1','2','3'],'Prüfungsteil');dtzBackupObject(o,id);
        stamps(o,['startedAt','deadline']);
      });
    });
  }
}
/* Validation is pure: it never changes localStorage or the running state. */
function dtzValidateBackup(raw){
  dtzBackupCheckTree(raw);
  dtzBackupObject(raw,'Sicherung');
  dtzBackupFields(raw,['version','state','exportedAt','app'],'Sicherung');
  if(raw.version!==1&&raw.version!==2)dtzBackupError('Dieses Sicherungsformat wird nicht unterstützt.');
  if(raw.app!==undefined&&raw.app!=='DTZ Lab')dtzBackupError('Das ist keine DTZ-Lab-Sicherung.');
  const source=dtzBackupObject(raw.state,'Lernstand');
  const keys=[...Object.keys(DTZ_BACKUP_BASE),...Object.keys(DTZ_BACKUP_OPTIONAL)];
  dtzBackupFields(source,keys,'Lernstand');
  if(!Object.keys(source).length||!['cards','attempts','custom','drafts','completed','drillResults','examHistory'].some(k=>dtzBackupOwn(source,k)))dtzBackupError('Die Datei enthält keinen erkennbaren Lernstand.');
  const next=JSON.parse(JSON.stringify(DTZ_BACKUP_BASE));
  if(dtzBackupOwn(source,'cards')){
    next.cards=dtzBackupMap(source.cards,'Karten',(v,id)=>{
      dtzBackupIdentifier(id,'Karte');
      const o=dtzBackupObject(v,'Karte '+id);
      dtzBackupFields(o,['seen','wrong','stage','next','first','last','lastGrade'],'Karte '+id);
      const c={};
      for(const field of ['seen','wrong'])if(dtzBackupOwn(o,field))c[field]=dtzBackupInt(o[field],field);
      if(dtzBackupOwn(o,'stage'))c.stage=dtzBackupInt(o.stage,'stage',-1,5);
      for(const field of ['next','last'])if(dtzBackupOwn(o,field))c[field]=dtzBackupInt(o[field],field,0,8640000000000000);
      if(dtzBackupOwn(o,'lastGrade')){if(!['again','hard','good','easy'].includes(o.lastGrade))dtzBackupError('Ungültige Kartenbewertung.');c.lastGrade=o.lastGrade;}
      if(dtzBackupOwn(o,'first'))c.first=dtzBackupString(o.first,'first',64,true);
      return c;
    });
  }
  if(dtzBackupOwn(source,'attempts')){
    next.attempts=dtzBackupArray(source.attempts,'Versuche').map((v,i)=>{
      const o=dtzBackupObject(v,'Versuch '+(i+1));
      // Retain approved extra JSON metadata created by newer practice modes;
      // core values are still validated for the existing statistics UI.
      dtzBackupIdentifier(o.id,'Versuch-ID');
      dtzBackupKey(o.type,'Übungstyp');
      dtzBackupBool(o.ok,'Ergebnis');
      if(dtzBackupOwn(o,'tag')&&o.tag!=='')dtzBackupKey(o.tag,'Thema');
      if(dtzBackupOwn(o,'day'))dtzBackupString(o.day,'Lerntag',64,true);
      if(dtzBackupOwn(o,'time'))dtzBackupInt(o.time,'Zeit',0,8640000000000000);
      for(const k of ['q','a'])if(dtzBackupOwn(o,k))dtzBackupString(o[k],k,200000);
      return o;
    });
  }
  if(dtzBackupOwn(source,'custom')){
    const ids=new Set();
    next.custom=dtzBackupArray(source.custom,'Eigene Karten').map((v,i)=>{
      const o=dtzBackupObject(v,'Eigene Karte '+(i+1));
      dtzBackupFields(o,['id','u','de','en','tr','form','example','chunk','page'],'Eigene Karte');
      const id=dtzBackupIdentifier(o.id,'Eigene Karte-ID');
      if(ids.has(id)||/^(v|b)\d+$/.test(id))dtzBackupError('Doppelte oder reservierte Karten-ID.');
      ids.add(id);
      const c={id,u:Number(dtzBackupUnit(o.u??0,'Eigene Karte',false)),de:dtzBackupString(o.de,'Deutsch',1000,true),en:dtzBackupString(o.en,'Englisch',2000,true)};
      if(dtzBackupOwn(o,'tr'))c.tr=dtzBackupString(o.tr,'Türkisch',2000);
      for(const k of ['form','example','chunk']) c[k]=dtzBackupOwn(o,k)?dtzBackupString(o[k],k,10000):'';
      if(dtzBackupOwn(o,'page')){if(typeof o.page==='number')c.page=dtzBackupInt(o.page,'Seite',1,9999);else c.page=dtzBackupString(o.page,'Seite',100);}
      return c;
    });
  }
  if(dtzBackupOwn(source,'drafts'))next.drafts=dtzBackupMap(source.drafts,'Entwürfe',v=>dtzBackupString(v,'Entwurf'));
  if(dtzBackupOwn(source,'checks'))next.checks=dtzBackupMap(source.checks,'Checklisten',(v,k)=>dtzBackupMap(v,k,x=>dtzBackupBool(x,'Checkliste')));
  if(dtzBackupOwn(source,'completed'))next.completed=dtzBackupMap(source.completed,'Lektionen',v=>dtzBackupBool(v,'Abgeschlossen'));
  if(dtzBackupOwn(source,'coursePos'))next.coursePos=dtzBackupMap(source.coursePos,'Kursposition',(v)=>{
    const o=dtzBackupObject(v,'Kursposition');
    dtzBackupFields(o,['tab','concept'],'Kursposition');
    if(!['start','grammar','vocab','dtz','A','B','C','D','E'].includes(o.tab))dtzBackupError('Ungültiger Lernschritt.');
    return {tab:o.tab,concept:dtzBackupInt(o.concept??0,'Grammatikthema',0,1000)};
  });
  if(dtzBackupOwn(source,'drillResults'))next.drillResults=dtzBackupMap(source.drillResults,'Übungsergebnisse',(v,k)=>dtzBackupMap(v,k,x=>dtzBackupBool(x,'Übungsergebnis')));
  if(dtzBackupOwn(source,'lastUnit'))next.lastUnit=dtzBackupUnit(source.lastUnit,'Letzte Lektion');
  if(dtzBackupOwn(source,'lastCourseUnit'))next.lastCourseUnit=dtzBackupUnit(source.lastCourseUnit,'Letzte Kurslektion',false,true);
  if(dtzBackupOwn(source,'readingMode')){
    if(!['paper','night'].includes(source.readingMode))dtzBackupError('Ungültiger Lesemodus.');
    next.readingMode=source.readingMode;
  }
  if(dtzBackupOwn(source,'visualTheme')){
    if(!['paper','tropical'].includes(source.visualTheme))dtzBackupError('Ungültiges Erscheinungsbild.');
    next.visualTheme=source.visualTheme;
  }
  for(const [k,kind] of Object.entries(DTZ_BACKUP_OPTIONAL)){
    if(!dtzBackupOwn(source,k))continue;
    const value=source[k];
    if(kind==='version'){if(value!==1)dtzBackupError('Nicht unterstützte Datenversion: '+k);}
    else if(kind==='record')dtzBackupObject(value,k);
    else if(kind==='array')dtzBackupArray(value,k);
    else if(kind==='recordOrNull'&&value!==null)dtzBackupObject(value,k);
    else if(kind==='dateOrNull'&&value!==null){ next[k]=dtzBackupDate(value,k); continue; }
    dtzValidateFeature(k,value);
    next[k]=value;
  }
  const exportedAt=dtzBackupOwn(raw,'exportedAt')?dtzBackupDate(raw.exportedAt,'Exportdatum'):next.lastBackup||null;
  // Old backups did not include display or feature settings. Preserve defaults
  // for absent fields, not settings from the device being replaced.
  return {state:next,exportedAt,version:raw.version};
}

function dtzBackupFormatDate(iso){
  if(!iso)return 'Noch nicht dokumentiert';
  try{return new Intl.DateTimeFormat('de-DE',{dateStyle:'medium',timeStyle:'short'}).format(new Date(iso))}
  catch(e){return 'Unbekannt'}
}
function dtzBackupEsc(x){return String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function dtzBackupSummary(s){
  const cards=Object.keys(s.cards||{}).length, attempts=s.attempts?.length||0,custom=s.custom?.length||0,drafts=Object.values(s.drafts||{}).filter(x=>x.trim()).length;
  return cards+' Karten · '+attempts+' Antworten · '+custom+' eigene Wörter · '+drafts+' Entwürfe';
}
function dtzBackupImportPreview(){
  if(!dtzPendingBackup)return '';
  return '<div class="backup-confirm" role="group" aria-labelledby="backupConfirmTitle"><h3 id="backupConfirmTitle">Sicherung prüfen</h3><p><strong>Datei:</strong> '+dtzBackupEsc(dtzPendingBackup.name)+'</p><p><strong>Datum:</strong> '+dtzBackupEsc(dtzBackupFormatDate(dtzPendingBackup.exportedAt))+'</p><p>'+dtzBackupEsc(dtzBackupSummary(dtzPendingBackup.state))+'</p><p class="backup-warning"><strong>Achtung:</strong> Der aktuelle Lernstand dieses Geräts wird vollständig ersetzt, nicht zusammengeführt. Exportiere ihn zuerst, wenn du ihn behalten möchtest.</p><div class="actions"><button type="button" class="primary" data-backup-action="confirm-import">Ja, aktuellen Lernstand ersetzen</button><button type="button" class="ghost" data-backup-action="cancel-import">Abbrechen</button></div></div>';
}
function backupPanel(){
  const last=state.lastBackup?dtzBackupFormatDate(state.lastBackup):'Noch kein Export dokumentiert';
  return '<section class="panel dtz-backup-panel" aria-labelledby="backupTitle"><h2 id="backupTitle">Sicherung und Übertragung</h2><p>Deine Lernkarten, Fehler, Texte, Einstellungen und Prüfungsdaten bleiben in diesem Browser. Sie werden nicht automatisch zwischen Geräten synchronisiert. Mit einer Sicherung kannst du auf einem anderen Gerät weiterlernen.</p><p class="backup-meta"><strong>Letzter Export:</strong> <span data-backup-last>'+dtzBackupEsc(last)+'</span></p><div class="actions"><button type="button" class="primary" data-backup-action="export">Lernstand exportieren</button><button type="button" class="secondary" data-backup-action="choose-import">Sicherung importieren</button><input id="dtzBackupFile" type="file" accept=".json,application/json" hidden></div><p class="backup-status" data-backup-status role="status" aria-live="polite">'+dtzBackupEsc(dtzBackupNotice)+'</p><div data-backup-preview>'+dtzBackupImportPreview()+'</div><p class="backup-note">Die JSON-Datei enthält deinen persönlichen Lernstand, auch eigene Texte und Antworten. Speichere sie sicher. Sie enthält keine Lizenzdaten oder Passwörter.</p></section>'+
  '<section class="panel dtz-backup-panel" aria-labelledby="offlineTitle"><h2 id="offlineTitle">App und Offline-Lernen</h2><p>Du kannst DTZ Lab als Web-App zum Startbildschirm hinzufügen. Der Kurs und die Texte können offline gespeichert werden. Audiodateien werden erst auf deinen Wunsch als vollständiges Paket geladen.</p><div data-backup-offline>'+dtzPWAMarkup()+'</div><p class="backup-note">Offline-Daten und Lernstand sind getrennt. Das Löschen von Audio entfernt keine Lernfortschritte; das Leeren von Browserdaten kann jedoch beides löschen.</p></section>';
}
function dtzBackupUI() {
  const status=document.querySelector('[data-backup-status]');
  if(status)status.textContent=dtzBackupNotice;
  const preview=document.querySelector('[data-backup-preview]');
  if(preview)preview.innerHTML=dtzBackupImportPreview();
  const last=document.querySelector('[data-backup-last]');
  if(last)last.textContent=state.lastBackup?dtzBackupFormatDate(state.lastBackup):'Noch kein Export dokumentiert';
  const choose=document.querySelector('[data-backup-action="choose-import"]');
  if(choose)choose.disabled=dtzBackupBusy;
}
function dtzBackupFilename(iso){return 'dtz-lab-backup-'+iso.slice(0,10)+'.json'}
function dtzExportBackup(){
  try{
    const exportedAt=new Date().toISOString();
    const snapshot=JSON.parse(JSON.stringify(state));
    snapshot.lastBackup=exportedAt;
    const checked=dtzValidateBackup({version:1,app:'DTZ Lab',exportedAt,state:snapshot});
    const bytes=JSON.stringify({version:1,app:'DTZ Lab',exportedAt,state:checked.state},null,2);
    const blob=new Blob([bytes],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;a.download=dtzBackupFilename(exportedAt);
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),2000);
    // Browser download completion cannot be observed. Label generation, not a
    // confirmed write to the user's files.
    try{
      localStorage.setItem(KEY,JSON.stringify(snapshot));
      state.lastBackup=exportedAt;
      dtzBackupNotice='Export erstellt. Bewahre die JSON-Datei sicher auf.';
    }catch(e){dtzBackupNotice='Export erstellt. Das Exportdatum konnte lokal nicht gespeichert werden.';}
  }catch(e){dtzBackupNotice='Export konnte nicht erstellt werden: '+e.message;}
  dtzBackupUI();
}
async function dtzReadBackup(file){
  if(!file)return;
  const token=++dtzBackupFileToken;
  dtzPendingBackup=null;dtzBackupBusy=true;dtzBackupNotice='Datei wird geprüft …';dtzBackupUI();
  try{
    if(file.size===0||file.size>DTZ_BACKUP_LIMIT)dtzBackupError('Die Datei ist leer oder größer als 16 MB.');
    let raw;
    try{raw=JSON.parse(await file.text())}catch(e){dtzBackupError('Die Datei ist kein gültiges JSON.');}
    const checked=dtzValidateBackup(raw);
    if(token!==dtzBackupFileToken)return;
    dtzPendingBackup={...checked,name:file.name};
    dtzBackupNotice='Die Datei ist gültig. Prüfe den Inhalt, bevor du den Lernstand ersetzt.';
  }catch(e){
    if(token!==dtzBackupFileToken)return;
    dtzPendingBackup=null;dtzBackupNotice='Import nicht möglich: '+e.message+' Dein aktueller Lernstand wurde nicht geändert.';
  }finally{
    if(token===dtzBackupFileToken){dtzBackupBusy=false;dtzBackupUI();}
  }
}
function dtzCommitBackup(){
  if(!dtzPendingBackup||dtzBackupBusy)return;
  const next=dtzPendingBackup.state;
  if(dtzPendingBackup.exportedAt&&!next.lastBackup)next.lastBackup=dtzPendingBackup.exportedAt;
  // Save before assigning the global state: if storage is unavailable or full,
  // localStorage.setItem throws and neither the old state nor UI is replaced.
  try{
    const serialized=JSON.stringify(next);
    localStorage.setItem(KEY,serialized);
  }catch(e){dtzBackupNotice='Nicht gespeichert: Der Browser verweigert den Speicher oder er ist voll. Dein bisheriger Lernstand bleibt unverändert. Exportiere ihn zuerst und versuche es erneut.';dtzBackupUI();return;}
  state=next;
  dtzPendingBackup=null;
  dtzBackupNotice='Lernstand importiert und lokal gespeichert.';
  // Reset the app's in-memory practice queues so that the new saved state
  // becomes the single source of truth.
  if(typeof unit!=='undefined')unit=String(next.lastUnit??'all');
  if(typeof drillRuns!=='undefined')drillRuns={};
  try{document.dispatchEvent(new CustomEvent('dtz-backup-imported'))}catch(e){}
  if(typeof setPage==='function')setPage('progress');else dtzBackupUI();
  if(typeof notify==='function')notify('Lernstand erfolgreich importiert.');
}
function dtzPWAMarkup(){
  const s=dtzPWAState;
  const installed=window.matchMedia?.('(display-mode: standalone)').matches||window.navigator.standalone===true;
  const install=installed?'<p class="backup-meta">✓ App-Ansicht aktiv</p>':dtzPWAInstallEvent?'<button type="button" class="secondary" data-backup-action="install-app">App installieren</button>':'<p class="backup-note">Installieren: Auf dem iPhone/iPad in Safari das Teilen-Menü öffnen und „Zum Home-Bildschirm“ wählen. Auf anderen Geräten kann der Browser „App installieren“ anbieten.</p>';
  const total=s.audioTotal||983, done=s.audioDone||0, pct=total?Math.round(done/total*100):0;
  const size=s.audioBytes?Math.round(s.audioBytes/1024/1024)+' MB':'ca. 35 MB';
  const status=!s.supported?'Offline-Speichern ist in diesem Browser nicht verfügbar.':s.error?s.error:s.busy?'Audio wird gespeichert … ('+done+'/'+total+')':!s.ready?'Offline-Speicher wird vorbereitet …':s.shell?'✓ Texte und Kursmaterial offline verfügbar.':'Kursmaterial konnte nicht vollständig offline gespeichert werden.';
  const pack=s.ready?(done>=total?'✓ Vollständiges Audio-Paket offline verfügbar.':done+' von '+total+' Audiodateien gespeichert.'):'Audiodateien können nach erfolgreicher Vorbereitung geladen werden.';
  return install+'<div class="backup-offline-box"><p role="status" aria-live="polite" data-pwa-status><strong>'+dtzBackupEsc(status)+'</strong></p><p data-pwa-pack>'+dtzBackupEsc(pack)+'</p><progress max="100" value="'+pct+'" aria-label="Audio-Download" data-pwa-progress>'+pct+'%</progress><div class="actions"><button type="button" class="primary" data-backup-action="cache-audio" '+(!s.ready||s.busy||done>=total?'disabled':'')+'>'+(done===0?'Audio offline speichern':'Audio-Download fortsetzen')+' ('+dtzBackupEsc(size)+')</button><button type="button" class="ghost" data-backup-action="clear-audio" '+(!s.ready||s.busy||done===0?'disabled':'')+'>Nur Offline-Audio löschen</button><button type="button" class="ghost" data-backup-action="refresh-offline" '+(!s.supported||s.busy?'disabled':'')+'>Status prüfen</button></div><p class="backup-note">Am besten im WLAN laden. Die App bleibt online nutzbar, auch wenn Offline-Speichern nicht klappt. Dein Browser kann gespeicherte Dateien bei Speicherknappheit entfernen.</p>'+(s.update?'<button type="button" class="secondary" data-backup-action="update-app">Neue App-Version laden</button>':'')+'</div>';
}
function dtzPWAUI(){
  const el=document.querySelector('[data-backup-offline]');
  if(el)el.innerHTML=dtzPWAMarkup();
  if(dtzPWAState.update&&!document.getElementById('dtzPWAUpdate')){
    const notice=document.createElement('div');notice.id='dtzPWAUpdate';notice.className='dtz-update-banner';notice.setAttribute('role','status');notice.innerHTML='<span>Neue App-Version bereit. Lade sie nach deiner Übung.</span><button type="button" class="secondary" data-backup-action="update-app">Neu laden</button>';
    document.querySelector('#notification')?.before(notice);
  }
}
function dtzPWAApply(message){
  if(!message||typeof message!=='object')return;
  for(const k of ['shellDone','shellTotal','audioDone','audioTotal','audioBytes'])if(Number.isFinite(message[k]))dtzPWAState[k]=Math.max(0,message[k]);
  if(typeof message.shell==='boolean')dtzPWAState.shell=message.shell;
  if(typeof message.version==='string')dtzPWAState.version=message.version;
  if(typeof message.busy==='boolean')dtzPWAState.busy=message.busy;
  if(typeof message.error==='string')dtzPWAState.error=message.error;
  dtzPWAState.ready=true;dtzPWAUI();
}
function dtzPWAWaitActive(){
  const worker=dtzPWARegistration?.active||navigator.serviceWorker.controller;
  if(worker)return Promise.resolve(worker);
  return Promise.race([
    navigator.serviceWorker.ready.then(reg=>reg.active),
    new Promise((_,reject)=>setTimeout(()=>reject(new Error('Offline-Speicher ist noch nicht bereit.')),15000))
  ]);
}
async function dtzPWAMessage(type){
  try{
    if(!dtzPWARegistration){await initPWA();if(!dtzPWARegistration)throw new Error('Offline-Speichern ist nicht verfügbar.');}
    const worker=await dtzPWAWaitActive();
    if(!worker)throw new Error('Offline-Speicher ist noch nicht bereit.');
    const channel=new MessageChannel();
    let timeout;
    channel.port1.onmessage=e=>{
      clearTimeout(timeout);
      dtzPWAApply(e.data);
      if(e.data?.type==='PROGRESS'){timeout=setTimeout(()=>{
        channel.port1.close();dtzPWAState.busy=false;dtzPWAState.error='Der Download meldet keinen Fortschritt mehr. Du kannst den Status prüfen und fortsetzen.';dtzPWAUI();
      },60000);}else{channel.port1.close();}
    };
    timeout=setTimeout(()=>{channel.port1.close();dtzPWAState.busy=false;dtzPWAState.error='Offline-Speicher antwortet nicht. Bitte später erneut prüfen.';dtzPWAUI();},60000);
    worker.postMessage({type},[channel.port2]);
  }catch(e){dtzPWAState.busy=false;dtzPWAState.error=e.message;dtzPWAUI();}
}
async function initPWA(){
  if(dtzPWAStarted)return dtzPWARegistration;
  dtzPWAStarted=true;
  if(!('serviceWorker'in navigator)||!window.isSecureContext){dtzPWAState.supported=false;dtzPWAUI();return null;}
  try{
    let existingController=!!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(existingController){dtzPWAState.update=true;dtzPWAUI();}
      existingController=true;
      if(dtzPWARegistration)dtzPWAMessage('GET_STATUS');
    });
    dtzPWARegistration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
    // A changed worker activates immediately; show a refresh button instead of
    // reloading mid-exercise. Network-first shell loading avoids old pages
    // being permanently trapped in an older application cache.
    dtzPWARegistration.update().catch(()=>{});
    await dtzPWAMessage('GET_STATUS');
    return dtzPWARegistration;
  }catch(e){
    dtzPWAState.ready=false;dtzPWAState.error='Offline-Speicher konnte nicht eingerichtet werden. Die App funktioniert weiterhin online.';
    dtzPWAUI();return null;
  }
}
if(typeof window!=='undefined'&&typeof document!=='undefined'){
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dtzPWAInstallEvent=e;dtzPWAUI();});
  window.addEventListener('appinstalled',()=>{dtzPWAInstallEvent=null;dtzPWAUI();});
  document.addEventListener('click',async e=>{
    const button=e.target.closest?.('[data-backup-action]');
    if(!button||button.disabled)return;
    const action=button.dataset.backupAction;
    if(action==='export'){dtzExportBackup();return;}
    if(action==='choose-import'){document.querySelector('#dtzBackupFile')?.click();return;}
    if(action==='cancel-import'){dtzPendingBackup=null;dtzBackupNotice='Import abgebrochen. Dein Lernstand wurde nicht verändert.';dtzBackupUI();return;}
    if(action==='confirm-import'){dtzCommitBackup();return;}
    if(action==='cache-audio'){
      dtzPWAState.busy=true;dtzPWAState.error='';dtzPWAUI();await dtzPWAMessage('CACHE_AUDIO');return;
    }
    if(action==='clear-audio'){
      dtzConfirm('Dein Lernstand bleibt erhalten.',async()=>{dtzPWAState.busy=true;dtzPWAState.error='';dtzPWAUI();await dtzPWAMessage('CLEAR_AUDIO')},{title:'Offline-Audio löschen?',accept:'Audio löschen'});return;
    }
    if(action==='refresh-offline'){
      dtzPWAState.error='';dtzPWAUI();await dtzPWAMessage('GET_STATUS');return;
    }
    if(action==='update-app'){window.location.reload();return;}
    if(action==='install-app'&&dtzPWAInstallEvent){
      try{await dtzPWAInstallEvent.prompt();await dtzPWAInstallEvent.userChoice;}
      catch(e){}
      dtzPWAInstallEvent=null;dtzPWAUI();
    }
  });
  document.addEventListener('change',e=>{
    if(e.target.id!=='dtzBackupFile')return;
    const file=e.target.files?.[0];
    e.target.value='';
    if(!dtzBackupBusy)dtzReadBackup(file);
  });
}
