/**
 * QAQC Department System
 * Uses only the NEW QAQC MONITORING DATABASE.
 * Transfer ID links every QC allocation to its parent transfer.
 */
const DATABASE_ID = '1pcXfWZFIcM00EG5_VzDGLK7ERrCL0WOkvjMx-Y2aBSI';
const JO_SHEET = 'JO Register';
const JO_OVERRIDE_SHEET = 'JO Register Overrides';
const JO_SOURCE_ID = '1QZ7_R2e2Kl5ylC6ag1Va9KPUQdg02wVvKLiFEJGy2is';
const JO_SOURCE_GID = 1597956270;
const JO_SOURCE_START_ROW = 2273;
const FGTS_SOURCE_ID = '1he8ext1x_5p8BROaxoaHQkEV7eBBSI09nIZoQeDRe54';
const FGTS_SOURCE_GID = 91015752;
const FGTS_SOURCE_START_ROW = 6;
const FGTS_HEADERS = ['Classification','Lead Days','Date Received','Date Finish','S.O. no.','Client','Item no.','Panel Name','Qty','FGTS no.','QC-In Charge','Remarks','Category'];
const JO_OVERRIDE_HEADERS = ['Source Row','Updated At','CLASSIFICATION','J.O','S.O','Received','Delivery Date','Client','Item No.','Panel Name','Qty','Unit','Transferred','Balance','FGTS No.','Date Served','Remarks','Status','Timeliness'];
const TRANSFER_SHEET = 'Transfer Monitoring';
const ALLOCATION_SHEET = 'QC Allocation Details';
const REWORK_SHEET = 'Rework Monitoring';
const PUNCHLIST_SHEET = 'Punchlist Monitoring';
const NCR_SHEET = 'NCR Monitoring';
const COMPLAINT_SHEET = 'Complaint Monitoring';
const COMPLAINT_FORM_RESPONSE_GID = 1008711048;
const PDI_SHEET = 'PDI Monitoring';
const COMPLAINT_HEADERS = ['Complaint ID','Complaint Ref. No.','Date','Company','Client','Name of Complainant','J.O','S.O','Item','Panel Name','Qty','Complaint Description','Person Responsible','Control','Investigation','Status','Created At','Updated At','Items JSON','Attachment URL','Submitted By Username'];
const PDI_HEADERS = ["Requestor's Email","Requestor's Name",'Company','J.O','S.O','Client','Date of PDI','Time','Representative Name','Contact Number','Scope of Inspection','Comments or Special Request','QC in Charge','Status','Remarks','PDI Reference No','Date of Request','Request Type'];
const NCR_HEADERS = ['Reference','Date','Prepared by','Section','Person In Charge','Description of Issue','Corrective Action','Status','Date Closed'];
const PUNCHLIST_HEADERS = ['Punchlist ID','Created At','Updated At','Date Issue','J.O','S.O','Client','Item','Panel Name','Qty','Category','Classification','Description of Punchlist','Concern Section','Target Date','Received By','Received Date','Closed By','Closed Date','Status','Ref. No.'];
const REWORK_HEADERS = ['Date Issue','S.O','J.O','Client Name','Item no.','Panel Name','Qty','Description of Rework','Person In-Charge','Concern Section','QC - in - Charge','Date Received','Lead Time','Status','Rework or Back Job','Category Issue','Corrective Action / Resolution'];
const REWORK_MAIN_SHEET = 'Rework Main';
const REWORK_DETAILS_SHEET = 'Rework Details';
const REWORK_ASSIGNMENTS_SHEET = 'Rework Assignments';
const REWORK_MAIN_HEADERS = ['Rework ID','Created At','Updated At','Date Issue','S.O','J.O','Client Name','Item no.','Panel Name','Qty','Date Received','QC - in - Charge','Date Finished','Ref. No.','Attachments JSON']; // Reference is appended to preserve all existing column positions.
const REWORK_DETAILS_HEADERS = ['Detail ID','Rework ID','Created At','Updated At','Description of Rework','QC - in - Charge','Lead Time','Status','Rework or Back Job','Category Issue','Corrective Action / Resolution','Concern Section','Closed At','Date Finished','Item no.','Panel Name','Qty','Item ID'];
const REWORK_ASSIGNMENT_HEADERS = ['Assignment ID','Detail ID','Person In-Charge','Concern Section','Created At','Updated At'];
const REWORK_CONCERN_SECTIONS = ['Engineering','Machineries','Fabrication','PC','Busbarring','Final Assy','Warehouse','Wiring'];
const REWORK_STATUS_OPTIONS = ['Closed','Open'];
const REWORK_TYPE_OPTIONS = ['Rework','Backjob'];
const REWORK_CATEGORY_OPTIONS = ['Installation / Workmanship Error','Lacking / Incomplete Components, Parts & Materials','Wrong Component / Incorrect Installation','Damaged / Defective Component','Process / Verification Non-Compliance','Drawing / Engineering Error'];
const REWORK_CORRECTIVE_OPTIONS = ['To Correct Workmanship','To Complete Missing Components / Breaker','To Correct Installation','To Replace Defective Breaker / Component','To Repeat Process Until Verified','Engineering Review / Document Revision','Followed Approved Shop Drawing','To Correct Rating of Breaker / Component'];

const JO_HEADERS = ['Record ID','Created At','Updated At','J.O No','S.O No','Customer','Item No','Description','Quantity','Date Received','Target Date','Status','Remarks'];
const TRANSFER_HEADERS = ['Record ID','Created At','Updated At','Transfer ID','Date Received','Time Received','Section','Transfer No.','J.O','S.O','Client','Item No.','Panel Name','Qty','Location','Status','Done Qty','Remaining Qty','QC In Charge','FGTS No.','Date Finished','Status Remark','Remarks','Reminders','Allocation Pool Qty','Remaining For Record ID','Mounting','Category'];
const ALLOCATION_HEADERS = ['Allocation ID','Transfer ID','QC In Charge','FGTS No.','Qty','Date Finished','Allocation Remarks','Created At','Updated At','Category','Transfer Record ID'];
const FGTS_TRANSFER_SHEET = 'FGTS Transfer Allocation';
const FGTS_TRANSFER_HEADERS = ['Allocation ID','Transfer Record ID','Transfer ID','FGTS Number','J.O. Number','S.O. Number','Client Name','Item Number','Panel Name','Transfer Quantity','QC In Charge','Allocated Quantity','Remaining Quantity','Date Assigned','Date Received','Date Finished','Remarks','Created At','Created By','Updated At','Updated By','Category','Transfer Status'];
const TRANSFER_FIELDS = ['Date Received','Time Received','Section','Transfer No.','J.O','S.O','Client','Item No.','Panel Name','Qty','Location','Status','Status Remark','Remarks'];
const JO_FIELDS = ['J.O No','S.O No','Customer','Item No','Description','Quantity','Date Received','Target Date','Status','Remarks'];
const REMINDER_AFTER_DAYS = 3;

const ACCOUNT_SHEET = 'System Accounts';
const ACCOUNT_HEADERS = ['Full Name','Department','Position','Username','Password Hash','Role','Created At'];
function accountHash_(password) {
  const bytes=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,String(password),Utilities.Charset.UTF_8);
  return bytes.map(b=>('0'+((b+256)%256).toString(16)).slice(-2)).join('');
}
function createAccount(fullName,department,position,username,password) {
  fullName=String(fullName||'').trim(); department=String(department||'').trim();
  position=String(position||'').trim(); username=String(username||'').trim();
  password=String(password||'');
  if(!fullName||!department||!position||!username||!password)throw new Error('Please complete all required fields.');
  if(password.length<8)throw new Error('Password must be at least 8 characters.');
  if(!/^[A-Za-z0-9._-]{3,30}$/.test(username))throw new Error('Username must be 3-30 characters and use letters, numbers, dot, underscore, or hyphen.');
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try {
    const ss=SpreadsheetApp.openById(DATABASE_ID);
    let sh=ss.getSheetByName(ACCOUNT_SHEET);
    if(!sh){sh=ss.insertSheet(ACCOUNT_SHEET);sh.getRange(1,1,1,ACCOUNT_HEADERS.length).setValues([ACCOUNT_HEADERS]);sh.setFrozenRows(1);}
    const values=sh.getDataRange().getDisplayValues();
    const normalized=username.toLowerCase();
    if(values.slice(1).some(r=>String(r[3]||'').toLowerCase()===normalized))throw new Error('Username already exists.');
    const isAdmin=normalized==='assocadmin' && fullName.toLowerCase()==='aprillyn de guia';
    if(normalized==='assocadmin'&&!isAdmin)throw new Error('This username is reserved for the system administrator.');
    sh.appendRow([fullName,department,position,username,accountHash_(password),isAdmin?'Admin':'User',new Date()]);
    return {ok:true,message:'Account created successfully. You can now log in.'};
  } finally {lock.releaseLock();}
}
function loginAccount(username,password) {
  username=String(username||'').trim();password=String(password||'');
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(ACCOUNT_SHEET);
  if(!sh||sh.getLastRow()<2)return {ok:false,message:'Invalid username or password.'};
  const rows=sh.getDataRange().getValues(),hash=accountHash_(password);
  for(let i=1;i<rows.length;i++)if(String(rows[i][3]||'').toLowerCase()===username.toLowerCase()&&String(rows[i][4]||'')===hash){const accountUsername=String(rows[i][3]||'');return {ok:true,fullName:String(rows[i][0]||''),department:String(rows[i][1]||''),position:String(rows[i][2]||''),username:accountUsername,role:String(rows[i][5]||'User')};}
  return {ok:false,message:'Invalid username or password.'};
}
function updateAccountCredentials(currentUsername,currentPassword,newUsername,newPassword) {
  currentUsername=String(currentUsername||'').trim();
  currentPassword=String(currentPassword||'');
  newUsername=String(newUsername||'').trim();
  newPassword=String(newPassword||'');
  if(!currentUsername||!currentPassword||!newUsername)throw new Error('Username and current password are required.');
  if(!/^[A-Za-z0-9._-]{3,30}$/.test(newUsername))throw new Error('Username must be 3-30 characters and use letters, numbers, dot, underscore, or hyphen.');
  if(newPassword&&newPassword.length<8)throw new Error('New password must be at least 8 characters.');
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try {
    const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(ACCOUNT_SHEET);
    if(!sh||sh.getLastRow()<2)throw new Error('Account was not found.');
    const rows=sh.getDataRange().getValues(),hash=accountHash_(currentPassword);
    let rowNumber=0,rowData=null;
    for(let i=1;i<rows.length;i++)if(String(rows[i][3]||'').toLowerCase()===currentUsername.toLowerCase()&&String(rows[i][4]||'')===hash){rowNumber=i+1;rowData=rows[i];break;}
    if(!rowNumber)throw new Error('Current password is incorrect. No changes were made.');
    const normalized=newUsername.toLowerCase();
    for(let i=1;i<rows.length;i++)if(i+1!==rowNumber&&String(rows[i][3]||'').toLowerCase()===normalized)throw new Error('Username already exists. Please choose another username.');
    const isAdmin=String(rowData[5]||'User')==='Admin';
    if(normalized==='assocadmin'&&(!isAdmin||String(rowData[0]||'').toLowerCase()!=='aprillyn de guia'))throw new Error('This username is reserved for the system administrator.');
    sh.getRange(rowNumber,4).setValue(newUsername);
    if(newPassword)sh.getRange(rowNumber,5).setValue(accountHash_(newPassword));
    return {ok:true,username:newUsername,message:'Account settings updated successfully.'};
  } finally {lock.releaseLock();}
}


function doGet(e) {
  const page=String(e&&e.parameter&&e.parameter.page||'').toLowerCase();
  const publicComplaint=page==='complaint',publicPdi=page==='pdi';
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle(publicPdi?'PDI Request Form':publicComplaint?'Submit a Complaint | QAQC':'QAQC Department System')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

// Short-lived compressed cache for read-heavy monitoring modules. Cache failures are non-fatal.
function readModuleCache_(key){
  try{const packed=CacheService.getScriptCache().get(key);if(!packed)return null;const bytes=Utilities.base64Decode(packed);const json=Utilities.ungzip(Utilities.newBlob(bytes)).getDataAsString('UTF-8');return JSON.parse(json);}catch(e){return null;}
}
function writeModuleCache_(key,value,ttlSeconds){
  try{const packed=Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(JSON.stringify(value),'application/json')).getBytes());if(packed.length<95000)CacheService.getScriptCache().put(key,packed,Math.max(1,Number(ttlSeconds)||20));}catch(e){}
}

// Persistent source snapshots live in the QAQC database spreadsheet, not CacheService.
// The archive is append-only: source deletions/changes never erase the last known good records.
const SOURCE_SNAPSHOT_SHEET_='QAQC Source Cache';
const SOURCE_ARCHIVE_SHEET_='QAQC Source Archive';
function ensureSourceSnapshotSheet_(){
  const ss=SpreadsheetApp.openById(DATABASE_ID);
  let sh=ss.getSheetByName(SOURCE_SNAPSHOT_SHEET_);
  if(!sh){sh=ss.insertSheet(SOURCE_SNAPSHOT_SHEET_);sh.getRange(1,1,1,4).setValues([['Module','Record JSON','Synced At','Record Index']]);sh.setFrozenRows(1);}
  return sh;
}
function ensureSourceArchiveSheet_(){
  const ss=SpreadsheetApp.openById(DATABASE_ID);
  let sh=ss.getSheetByName(SOURCE_ARCHIVE_SHEET_);
  if(!sh){sh=ss.insertSheet(SOURCE_ARCHIVE_SHEET_);sh.getRange(1,1,1,6).setValues([['Module','Record JSON','Archived At','Reason','Original Snapshot Synced At','Record Key']]);sh.setFrozenRows(1);}
  return sh;
}
function sourceRecordKey_(moduleName,record){
  const stableId=String(record&&record['_QAQC Record ID']||'').trim();
  if(stableId)return stableId;
  if(moduleName==='J.O Register')return String(record&&record['Record ID']||'').trim()||JSON.stringify(record||{});
  // Use identifying fields only. Date Finish, Qty, Client, Remarks and Category
  // are editable values and must not create a second identity when changed.
  const fgts=String(record&&record['FGTS no.']||'').trim().toUpperCase();
  const so=String(record&&record['S.O. no.']||'').trim().toUpperCase();
  const item=String(record&&record['Item no.']||'').trim().toUpperCase();
  const qc=String(record&&record['QC-In Charge']||'').trim().toUpperCase();
  const received=String(record&&record['Date Received']||'').trim().toUpperCase();
  const identity=[fgts,so,item,qc,received];
  return identity.some(Boolean)?JSON.stringify(identity):JSON.stringify(record||{});
}
function fgtsSourceRowDeletionKey_(record){
  const stableId=String(record&&record['_QAQC Record ID']||'').trim();
  if(!stableId.startsWith('FGTS_SOURCE_ROW_'))return '';
  const norm=value=>String(value==null?'':value).trim().toUpperCase().replace(/\s+/g,' ');
  const exactFields=['FGTS no.','S.O. no.','Item no.','QC-In Charge','Date Received','Client','Panel Name','Qty'];
  return 'FGTS_SOURCE_ROW_EXACT|'+stableId+'|'+JSON.stringify(exactFields.map(name=>norm(record[name])));
}
function sourceRecordIdentityKeys_(moduleName,record){
  const keys=new Set();
  if(!record||typeof record!=='object')return keys;
  const stableId=String(record['_QAQC Record ID']||'').trim();
  if(stableId)keys.add(stableId);
  const legacy=Object.assign({},record);
  delete legacy['_QAQC Record ID'];
  const legacyKey=sourceRecordKey_(moduleName,legacy);
  if(legacyKey)keys.add(legacyKey);
  if(moduleName==='FGTS Monitoring'){
    const norm=value=>String(value==null?'':value).trim().toUpperCase().replace(/\s+/g,' ');
    const exactFields=['FGTS no.','S.O. no.','Item no.','QC-In Charge','Date Received','Client','Panel Name','Qty'];
    const exactKey='FGTS_EXACT_ROW|'+JSON.stringify(exactFields.map(name=>norm(record[name])));
    if(exactFields.some(name=>norm(record[name])))keys.add(exactKey);
  }
  return keys;
}
function sourceRecordDeletionIdentityKeys_(moduleName,record){
  if(moduleName==='FGTS Monitoring'&&String(record&&record['_QAQC Record ID']||'').trim().startsWith('FGTS_SOURCE_ROW_')){
    const keys=new Set(),rowKey=fgtsSourceRowDeletionKey_(record);
    if(rowKey)keys.add(rowKey);
    return keys;
  }
  return sourceRecordIdentityKeys_(moduleName,record);
}
function isPermanentlyDeletedSourceRecord_(moduleName,record,deletedKeys){
  const keys=sourceRecordDeletionIdentityKeys_(moduleName,record);
  for(const key of keys)if(deletedKeys.has(key))return true;
  return false;
}
function getPermanentlyDeletedSourceKeys_(moduleName){
  const keys=new Set();
  try{
    const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(SOURCE_ARCHIVE_SHEET_);
    if(!sh||sh.getLastRow()<2)return keys;
    const rows=sh.getRange(2,1,sh.getLastRow()-1,6).getValues();
    rows.forEach(r=>{
      if(String(r[0])!==moduleName||String(r[3])!=='Permanently deleted in QAQC')return;
      const marker=String(r[5]||''),prefix=moduleName+'|';
      if(!marker.startsWith(prefix)||!marker.endsWith('|PERMANENT'))return;
      const markerKey=marker.slice(prefix.length,-'|PERMANENT'.length);
      if(moduleName==='FGTS Monitoring'){
        try{
          const archived=JSON.parse(String(r[1]||'{}'));
          const rowKey=fgtsSourceRowDeletionKey_(archived);
          if(rowKey){keys.add(rowKey);return;}
        }catch(e){}
      }
      keys.add(markerKey);
    });
  }catch(e){console.error('Unable to read permanent deletion markers: '+String(e&&e.message||e));}
  return keys;
}
function readSourceSnapshot_(moduleName){
  try{
    const ss=SpreadsheetApp.openById(DATABASE_ID);
    const sh=ss.getSheetByName(SOURCE_SNAPSHOT_SHEET_);
    if(!sh||sh.getLastRow()<2)return null;
    const values=sh.getRange(2,1,sh.getLastRow()-1,4).getValues(),records=[],activeKeys=new Set(),deletedKeys=getPermanentlyDeletedSourceKeys_(moduleName);
    let syncedAt=null,fields=[];
    values.forEach(r=>{
      if(String(r[0])!==moduleName)return;
      syncedAt=r[2]||syncedAt;
      try{
        const parsed=JSON.parse(String(r[1]||'{}'));
        if(Number(r[3])===0)fields=parsed.fields||[];
        else {const key=sourceRecordKey_(moduleName,parsed);if(!isPermanentlyDeletedSourceRecord_(moduleName,parsed,deletedKeys)){records.push(parsed);sourceRecordIdentityKeys_(moduleName,parsed).forEach(k=>activeKeys.add(k));}}
      }catch(e){}
    });
    if(!syncedAt)return null;

    // Deleted source rows remain part of the permanent Monitoring dataset.
    // Only true removals are restored; old revisions of edited rows stay in
    // the archive for history and are not duplicated in the active view.
    const archive=ss.getSheetByName(SOURCE_ARCHIVE_SHEET_);
    if(archive&&archive.getLastRow()>1){
      archive.getRange(2,1,archive.getLastRow()-1,6).getValues().forEach(r=>{
        if(String(r[0])!==moduleName||String(r[3])!=='Removed from source')return;
        try{
          const archived=JSON.parse(String(r[1]||'{}')),key=sourceRecordKey_(moduleName,archived);
          const identities=sourceRecordIdentityKeys_(moduleName,archived);
          if(!isPermanentlyDeletedSourceRecord_(moduleName,archived,deletedKeys)&&![...identities].some(k=>activeKeys.has(k))){records.push(archived);identities.forEach(k=>activeKeys.add(k));}
        }catch(e){}
      });
    }
    return {ok:true,records:records,fields:fields,_snapshot:true,_syncedAt:syncedAt};
  }catch(e){return null;}
}
function archiveRemovedSourceRecords_(moduleName,oldRecords,newRecords,syncedAt,forcedReason){
  const archive=ensureSourceArchiveSheet_(),last=archive.getLastRow(),existing=new Set();
  if(last>1)archive.getRange(2,6,last-1,1).getDisplayValues().forEach(r=>existing.add(String(r[0]||'')));
  const currentByKey=new Map();
  (newRecords||[]).forEach(record=>currentByKey.set(sourceRecordKey_(moduleName,record),JSON.stringify(record||{})));
  const now=new Date(),rows=[];
  (oldRecords||[]).forEach(record=>{
    const key=sourceRecordKey_(moduleName,record),oldJson=JSON.stringify(record||{}),currentJson=currentByKey.get(key);
    if(currentJson===oldJson)return;
    const reason=forcedReason||(currentJson===undefined?'Removed from source':'Changed in source');
    const signature=moduleName+'|'+key+'|'+oldJson;
    if(existing.has(signature))return;
    rows.push([moduleName,oldJson,now,reason,syncedAt||'',signature]);
    existing.add(signature);
  });
  if(rows.length)archive.getRange(archive.getLastRow()+1,1,rows.length,6).setValues(rows);
  return rows.length;
}
function restoreReappearedSourceDeletionMarkers_(moduleName,sourceRecords){
  if(!Array.isArray(sourceRecords)||!sourceRecords.length)return 0;
  const keys=new Set();
  sourceRecords.forEach(record=>{
    if(moduleName==='FGTS Monitoring')sourceRecordDeletionIdentityKeys_(moduleName,record).forEach(key=>keys.add(key));
    else keys.add(sourceRecordKey_(moduleName,record));
  });
  const archive=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(SOURCE_ARCHIVE_SHEET_);
  if(!archive||archive.getLastRow()<2)return 0;
  const range=archive.getRange(2,1,archive.getLastRow()-1,6),rows=range.getValues();
  let released=0;
  rows.forEach(row=>{
    if(String(row[0])!==moduleName||String(row[3])!=='Permanently deleted in QAQC')return;
    const marker=String(row[5]||''),prefix=moduleName+'|';
    if(!marker.startsWith(prefix)||!marker.endsWith('|PERMANENT'))return;
    let matches=false;
    if(moduleName==='FGTS Monitoring'){
      try{
        const archived=JSON.parse(String(row[1]||'{}'));
        sourceRecordDeletionIdentityKeys_(moduleName,archived).forEach(key=>{if(keys.has(key))matches=true;});
      }catch(e){}
    }else{
      const key=marker.slice(prefix.length,-'|PERMANENT'.length);
      matches=keys.has(key);
    }
    if(matches)return;
    row[3]='Source row absent after QAQC deletion';
    released++;
  });
  if(released)range.setValues(rows);
  return released;
}
function writeSourceSnapshot_(moduleName,result){
  if(!result||!result.ok||!Array.isArray(result.records))return false;
  // Reappearance in the live source supersedes a prior QAQC-only deletion marker.
  // Preserve the archive row, changing only its reason so the new source row can sync.
  // QAQC permanent-deletion tombstones are intentionally never auto-released.
  const sh=ensureSourceSnapshotSheet_(),last=sh.getLastRow(),stamp=new Date(),kept=[],oldRecords=[],deletedKeys=getPermanentlyDeletedSourceKeys_(moduleName);
  let oldSyncedAt=null;
  if(last>1){
    sh.getRange(2,1,last-1,4).getValues().forEach(row=>{
      if(String(row[0])!==moduleName){kept.push(row);return;}
      oldSyncedAt=row[2]||oldSyncedAt;
      try{const parsed=JSON.parse(String(row[1]||'{}'));if(Number(row[3])!==0)oldRecords.push(parsed);}catch(e){}
    });
  }
  const ordered=sortModuleRecordsNewestFirst_(moduleName,result.records||[]).filter(record=>!isPermanentlyDeletedSourceRecord_(moduleName,record,deletedKeys));
  // An unexpectedly empty source must never wipe a previously populated snapshot.
  if(oldRecords.length>0&&ordered.length===0){
    archiveRemovedSourceRecords_(moduleName,oldRecords,[],oldSyncedAt);
    console.error('QAQC source snapshot protected: '+moduleName+' returned zero records; existing snapshot was retained.');
    return false;
  }
  archiveRemovedSourceRecords_(moduleName,oldRecords,ordered,oldSyncedAt);
  if(last>1)sh.getRange(2,1,last-1,4).clearContent();
  const rows=kept.concat([[moduleName,JSON.stringify({fields:result.fields||[]}),stamp,0]]);
  ordered.forEach((record,index)=>rows.push([moduleName,JSON.stringify(record),stamp,index+1]));
  if(rows.length)sh.getRange(2,1,rows.length,4).setValues(rows);
  return true;
}
function invalidateSourceSnapshots_(names){
  try{
    const affected={};
    names.forEach(name=>{
      if(name==='J.O Register')affected['J.O Register']=true;
      if(name==='FGTS Monitoring'||name==='Transfer Monitoring'){affected['FGTS Monitoring']=true;affected['J.O Register']=true;}
    });
    const keys=Object.keys(affected);if(!keys.length)return;
    const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(SOURCE_SNAPSHOT_SHEET_);
    if(!sh||sh.getLastRow()<2)return;
    const last=sh.getLastRow(),all=sh.getRange(2,1,last-1,4).getValues(),byModule={};
    all.forEach(r=>{
      const module=String(r[0]||'');if(!affected[module])return;
      if(!byModule[module])byModule[module]={records:[],syncedAt:null};
      byModule[module].syncedAt=r[2]||byModule[module].syncedAt;
      try{const parsed=JSON.parse(String(r[1]||'{}'));if(Number(r[3])!==0)byModule[module].records.push(parsed);}catch(e){}
    });
    // Keep the current snapshot available as an offline fallback. The scheduled
    // background sync refreshes it with the latest source data on its next run.
    Object.keys(byModule).forEach(module=>archiveRemovedSourceRecords_(module,byModule[module].records,[],byModule[module].syncedAt,'Snapshot invalidated; retained as recovery copy'));
  }catch(e){console.error('QAQC source snapshot archive during invalidation failed: '+String(e&&e.message||e));}
}
// Public one-time setup entry point. Run this from the Apps Script editor to
// authorize and install the background snapshot trigger; private helpers ending
// in an underscore are intentionally hidden from the Run dropdown.
function installSourceSnapshotTrigger(){
  ensureSourceSnapshotTrigger_();
  const installed=ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='syncSourceSnapshotsEveryTwoMinutes_');
  if(!installed)throw new Error('The source snapshot trigger was not installed. Check Apps Script authorization and trigger permissions.');
  return {ok:true,message:'Source snapshot trigger installed successfully.'};
}
function ensureSourceSnapshotTrigger_(){
  const exists=ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='syncSourceSnapshotsEveryTwoMinutes_');
  if(!exists)ScriptApp.newTrigger('syncSourceSnapshotsEveryTwoMinutes_').timeBased().everyMinutes(1).create();
}
function syncSourceSnapshotsEveryTwoMinutes_(){
  // Use the project lock only to claim a short-lived sync lease. Do not hold
  // the global lock while reading FGTS/J.O source sheets or writing snapshots:
  // Transfer ID reservation and other monitoring saves also use ScriptLock.
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(1000))return;
  const props=PropertiesService.getScriptProperties(),now=Date.now();
  const last=Number(props.getProperty('qaqc_source_snapshot_last_sync')||0);
  const inProgress=Number(props.getProperty('qaqc_source_snapshot_sync_started')||0);
  if(now-last<115000||(inProgress&&now-inProgress<240000)){
    lock.releaseLock();
    return;
  }
  props.setProperty('qaqc_source_snapshot_sync_started',String(now));
  lock.releaseLock();

  let savedAny=false;
  try{
    syncFGTSTransferAllocations_();
    const cache=CacheService.getScriptCache();
    // Sync each source independently. One deleted/unavailable spreadsheet must
    // not block collection of new records from the other source.
    try{
      const fgts=getFGTSMonitoringRecords_('',true);
      if(fgts&&fgts.ok&&writeSourceSnapshot_('FGTS Monitoring',fgts)){
        cache.remove('qaqc_module_v3_FGTS_Monitoring');savedAny=true;
      }
    }catch(e){console.error('FGTS source sync skipped; retained QAQC records were preserved: '+String(e&&e.message||e));}
    try{
      const jo=getExternalJORecords_('');
      if(jo&&jo.ok&&writeSourceSnapshot_('J.O Register',jo)){
        cache.remove('qaqc_module_v3_J_O_Register');savedAny=true;
      }
    }catch(e){console.error('J.O source sync skipped; retained QAQC records were preserved: '+String(e&&e.message||e));}
  }catch(e){
    console.error('QAQC source snapshot sync failed; retained records were preserved: '+String(e&&e.message||e));
  }finally{
    // Reacquire only for the tiny property update and lease cleanup.
    if(lock.tryLock(5000)){
      try{
        if(savedAny)props.setProperty('qaqc_source_snapshot_last_sync',String(Date.now()));
        props.deleteProperty('qaqc_source_snapshot_sync_started');
      }finally{lock.releaseLock();}
    }else{
      // A later run may safely reclaim this lease after its four-minute expiry.
      console.warn('Could not clear source snapshot sync lease; it will expire automatically.');
    }
  }
}

function invalidateModuleCache_(){
  try{
    const cache=CacheService.getScriptCache(),names=arguments.length?Array.from(arguments):['Transfer Monitoring','J.O Register','FGTS Monitoring'];
    names.forEach(name=>{const key=String(name).replace(/[^a-z0-9]/gi,'_');cache.remove('qaqc_module_v2_'+key);cache.remove('qaqc_module_v3_'+key);});
    if(!arguments.length||names.some(name=>['Transfer Monitoring','FGTS Monitoring'].includes(String(name))))cache.remove('qaqc_fgts_report_source_v1');
    invalidateSourceSnapshots_(names);
  }catch(e){}
}

function getSystemStatus() {
  try {
    const ss = SpreadsheetApp.openById(DATABASE_ID);
    return {ok:true,databaseName:ss.getName(),existingSheets:ss.getSheets().map(s=>s.getName()),
      requiredSheets:[JO_SHEET,JO_OVERRIDE_SHEET,TRANSFER_SHEET,ALLOCATION_SHEET,FGTS_TRANSFER_SHEET,REWORK_SHEET,REWORK_MAIN_SHEET,REWORK_DETAILS_SHEET,REWORK_ASSIGNMENTS_SHEET,PUNCHLIST_SHEET,NCR_SHEET,COMPLAINT_SHEET,PDI_SHEET]};
  } catch (e) { return {ok:false,message:String(e.message||e)}; }
}

function setupDatabase() {
  const ss = SpreadsheetApp.openById(DATABASE_ID);
  const created = [];
  [[JO_SHEET,JO_HEADERS],[JO_OVERRIDE_SHEET,JO_OVERRIDE_HEADERS],[TRANSFER_SHEET,TRANSFER_HEADERS],[ALLOCATION_SHEET,ALLOCATION_HEADERS],[FGTS_TRANSFER_SHEET,FGTS_TRANSFER_HEADERS],[REWORK_SHEET,REWORK_HEADERS],[REWORK_MAIN_SHEET,REWORK_MAIN_HEADERS],[REWORK_DETAILS_SHEET,REWORK_DETAILS_HEADERS],[REWORK_ASSIGNMENTS_SHEET,REWORK_ASSIGNMENT_HEADERS],[PUNCHLIST_SHEET,PUNCHLIST_HEADERS],[NCR_SHEET,NCR_HEADERS],[COMPLAINT_SHEET,COMPLAINT_HEADERS],[PDI_SHEET,PDI_HEADERS]].forEach(pair=>{
    let sh=ss.getSheetByName(pair[0]);
    if (!sh) { sh=ss.insertSheet(pair[0]); created.push(pair[0]); }
    if (sh.getLastRow()===0) {
      sh.getRange(1,1,1,pair[1].length).setValues([pair[1]]);
      sh.setFrozenRows(1);
      sh.getRange(1,1,1,pair[1].length).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');
    } else {
      const existing=sh.getRange(1,1,1,Math.max(sh.getLastColumn(),1)).getDisplayValues()[0];
      if (existing.indexOf(pair[1][0])<0) throw new Error('The sheet "'+pair[0]+'" already contains a different layout. No data was changed; please check the headers before continuing.');
      pair[1].forEach(header=>{if(existing.indexOf(header)<0){const expectedCol=pair[1].indexOf(header)+1;const col=!String(existing[expectedCol-1]||'').trim()?expectedCol:sh.getLastColumn()+1;sh.getRange(1,col).setValue(header).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');existing[col-1]=header;}});
    }
  });
  let formSyncMessage='Google Form sync trigger is not yet installed.';
  try{
    ensureGoogleFormComplaintTrigger_();
    const imported=importGoogleFormComplaints_();
    ensureGoogleFormPdiTrigger_();
    const pdiImported=importGoogleFormPdiRequests_();
    formSyncMessage='Complaint sync is active ('+imported.imported+' imported); PDI sync is active ('+pdiImported.imported+' imported).';
  }catch(formSyncError){
    console.error('Google Form complaint sync setup failed: '+String(formSyncError&&formSyncError.message||formSyncError));
    formSyncMessage='Google Form sync setup needs authorization: '+String(formSyncError&&formSyncError.message||formSyncError);
  }
  return {ok:true,created:created,message:(created.length?'Database tabs are ready.':'Database tabs already exist; existing records were preserved.')+' '+formSyncMessage};
}


function getFGTSReportData(selectedYear, comparisonYear, selectedPeriod, fromMonth, toMonth, comparisonPeriod, rangeStartYear, rangeEndYear) {
  // Reports only read FGTS data; allocation synchronization already runs on Transfer save/update.
  const reportSourceCacheKey='qaqc_fgts_report_source_v1';
  let source=readModuleCache_(reportSourceCacheKey);
  if(!source||!source.ok){
    source=getFGTSMonitoringRecords_('',true);
    if(source&&source.ok)writeModuleCache_(reportSourceCacheKey,source,60);
  }
  if(!source||!source.ok)throw new Error('Unable to load FGTS source records.');
  const all=source.records||[],months=Array.from({length:12},(_,i)=>i+1);
  const parseDate=value=>{
    const s=String(value||'').trim(),m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if(m)return {year:Number(m[1]),month:Number(m[2]),day:Number(m[3])};
    const d=value instanceof Date?value:new Date(value);
    return isNaN(d.getTime())?null:{year:d.getFullYear(),month:d.getMonth()+1,day:d.getDate()};
  };
  const dated=all.map(r=>({record:r,date:parseDate(r['Date Finish'])})).filter(x=>x.date);
  const years=[...new Set(dated.map(x=>x.date.year))].sort((a,b)=>b-a);
  const year=Number(selectedYear)||years[0]||new Date().getFullYear();
  const compare=Number(comparisonYear)||(years.find(y=>y!==year)||year);
  const period=['H1','H2','Q1','Q2','Q3','Q4','MONTH','CUSTOM'].includes(String(selectedPeriod||'').toUpperCase())?String(selectedPeriod).toUpperCase():'FULL';
  const periodB=String(comparisonPeriod||'SAME').toUpperCase()==='SAME'?period:(['H1','H2','Q1','Q2','Q3','Q4','MONTH','CUSTOM'].includes(String(comparisonPeriod||'').toUpperCase())?String(comparisonPeriod).toUpperCase():'FULL');
  const from= Math.min(12,Math.max(1,Number(fromMonth)||1)),to=Math.min(12,Math.max(1,Number(toMonth)||12));
  const inPeriod=(p,m,lo=from,hi=to)=>p==='FULL'||(p==='H1'&&m<=6)||(p==='H2'&&m>=7)||(p==='Q1'&&m<=3)||(p==='Q2'&&m>=4&&m<=6)||(p==='Q3'&&m>=7&&m<=9)||(p==='Q4'&&m>=10)||(p==='MONTH'&&m===lo)||(p==='CUSTOM'&&m>=Math.min(lo,hi)&&m<=Math.max(lo,hi));
  const qty=r=>{const n=Number(String(r.Qty??0).replace(/,/g,''));return isFinite(n)?n:0;};
  const clean=v=>{
    let label=String(v||'').trim().replace(/\s+/g,' ').replace(/\s*\/\s*/g,'/');
    if(!label)return 'Unassigned';
    if(label.toLowerCase()==='other'||label.toLowerCase()==='others')return 'Others';
    label=label.toLowerCase();
    label=label.charAt(0).toUpperCase()+label.slice(1);
    return label.replace(/\b(ecb|ats|mts|qc)\b/gi,token=>token.toUpperCase());
  };
  const build=(targetYear,targetPeriod,rangeFrom=from,rangeTo=to)=>{
    const selected=dated.filter(x=>x.date.year===targetYear&&inPeriod(targetPeriod,x.date.month,rangeFrom,rangeTo));
    const monthlyQty=months.map(m=>({month:m,qty:0}));
    const monthlyLead=months.map(m=>({month:m,total:0,count:0,average:null}));
    const dimensions={qc:Object.create(null),category:Object.create(null),classification:Object.create(null),qcLead:Object.create(null)};
    selected.forEach(x=>{
      const m=x.date.month-1,r=x.record,q=qty(r);
      monthlyQty[m].qty+=q;
      const lead=Number(String(r['Lead Days']??'').replace(/,/g,''));
      if(String(r['Lead Days']??'').trim()!==''&&isFinite(lead)){monthlyLead[m].total+=lead;monthlyLead[m].count++;}
      [['qc',String(r['QC-In Charge']||'').trim()||'Unassigned'],['category',clean(r.Category)],['classification',clean(r.Classification)]].forEach(([key,label])=>{
        const bucket=dimensions[key];
        if(!bucket[label])bucket[label]=months.map(()=>0);
        bucket[label][m]+=q;
      });
      const qcName=String(r['QC-In Charge']||'').trim()||'Unassigned';
      const leadValue=Number(String(r['Lead Days']??'').replace(/,/g,''));
      if(String(r['Lead Days']??'').trim()!==''&&isFinite(leadValue)){
        if(!dimensions.qcLead[qcName])dimensions.qcLead[qcName]=months.map(()=>({total:0,count:0}));
        dimensions.qcLead[qcName][m].total+=leadValue;
        dimensions.qcLead[qcName][m].count++;
      }
    });
    monthlyLead.forEach(x=>{x.average=x.count?Number((x.total/x.count).toFixed(2)):null;});
    const dimensionRows=bucket=>Object.keys(bucket).sort((a,b)=>a.localeCompare(b)).map(name=>({name,monthly:bucket[name],total:bucket[name].reduce((a,b)=>a+b,0)}));
    const qcLeadRows=Object.keys(dimensions.qcLead).sort((a,b)=>a.localeCompare(b)).map(name=>{
      const monthly=dimensions.qcLead[name],total=monthly.reduce((sum,x)=>sum+x.total,0),count=monthly.reduce((sum,x)=>sum+x.count,0);
      return {name,total:count?Number((total/count).toFixed(2)):0,count,monthly:monthly.map(x=>x.count?Number((x.total/x.count).toFixed(2)):null)};
    });
    const leadValues=selected.map(x=>Number(String(x.record['Lead Days']??'').replace(/,/g,''))).filter((n,i)=>String(selected[i].record['Lead Days']??'').trim()!==''&&isFinite(n));
    const leadTotal=leadValues.reduce((a,b)=>a+b,0);
    return {year:targetYear,recordCount:selected.length,leadCount:leadValues.length,totalQty:monthlyQty.reduce((a,x)=>a+x.qty,0),totalLeadDays:leadTotal,
      averageLeadDays:leadValues.length?Number((leadTotal/leadValues.length).toFixed(2)):null,
      monthlyQty,monthlyLead,qc:dimensionRows(dimensions.qc),qcLead:qcLeadRows,category:dimensionRows(dimensions.category),classification:dimensionRows(dimensions.classification)};
  };
  const yearlyBuckets=Object.create(null);
  dated.forEach(x=>{
    const y=x.date.year;
    if(!yearlyBuckets[y])yearlyBuckets[y]={qty:0,leadTotal:0,leadCount:0,recordCount:0};
    const bucket=yearlyBuckets[y],r=x.record;
    bucket.qty+=qty(r);bucket.recordCount++;
    const lead=Number(String(r['Lead Days']??'').replace(/,/g,''));
    if(String(r['Lead Days']??'').trim()!==''&&isFinite(lead)){bucket.leadTotal+=lead;bucket.leadCount++;}
  });
  const yearlyTrend=years.slice().sort((a,b)=>a-b).map(y=>{
    const x=yearlyBuckets[y];
    return {year:y,totalQty:x.qty,averageLeadDays:x.leadCount?Number((x.leadTotal/x.leadCount).toFixed(2)):null,recordCount:x.recordCount};
  });
  const primary=build(year,period),comparison=build(compare,periodB);
  const rangeStart=Number(rangeStartYear),rangeEnd=Number(rangeEndYear);
  const reportMode=String(arguments.length>8?arguments[8]:'').toUpperCase();
  const quarterFrom=Math.min(4,Math.max(1,Number(arguments.length>9?arguments[9]:1)||1));
  const quarterTo=Math.min(4,Math.max(1,Number(arguments.length>10?arguments[10]:4)||4));
  const halfSelection=String(arguments.length>11?arguments[11]:'BOTH').toUpperCase();
  const firstYear=Math.min(rangeStart||year,rangeEnd||year),lastYear=Math.max(rangeStart||year,rangeEnd||year);
  const selectedYears=Array.from({length:Math.min(40,lastYear-firstYear+1)},(_,i)=>firstYear+i);
  const yearRangeData=rangeStart&&rangeEnd?selectedYears.map(y=>build(y,'FULL')):[];
  const periodBuckets=[];
  if(reportMode==='YEAR'){
    selectedYears.forEach(y=>{const x=build(y,'FULL');periodBuckets.push(Object.assign({},x,{key:String(y),label:String(y),periodType:'Year'}));});
  }else if(reportMode==='MONTH'){
    selectedYears.forEach(y=>{for(let m=from;m<=to;m++){const x=build(y,'MONTH',m,m);periodBuckets.push(Object.assign({},x,{key:y+'-'+String(m).padStart(2,'0'),label:months[m-1]+' '+y,year:y,periodType:'Month',periodIndex:m}));}});
  }else if(reportMode==='QUARTER'){
    selectedYears.forEach(y=>{for(let q=quarterFrom;q<=quarterTo;q++){const x=build(y,'Q'+q);periodBuckets.push(Object.assign({},x,{key:y+'-Q'+q,label:'Q'+q+' '+y,year:y,periodType:'Quarter',periodIndex:q}));}});
  }else if(reportMode==='HALF'){
    const halves=halfSelection==='H1'?['H1']:halfSelection==='H2'?['H2']:['H1','H2'];
    selectedYears.forEach(y=>halves.forEach(h=>{const x=build(y,h);periodBuckets.push(Object.assign({},x,{key:y+'-'+h,label:(h==='H1'?'1st Half ':'2nd Half ')+y,year:y,periodType:'Half Year',periodIndex:h==='H1'?1:2}));}));
  }
  return Object.assign({ok:true,year,comparisonYear:compare,years,period,comparisonPeriod:periodB,comparison,yearlyTrend,yearRangeData,periodBuckets,reportMode,rangeStartYear:firstYear,rangeEndYear:lastYear},primary);
}

function deleteRetainedSourceRecord(moduleName,record){
  if(!['J.O Register','FGTS Monitoring'].includes(String(moduleName)))throw new Error('Only J.O Register and FGTS Monitoring records can be deleted here.');
  if(!record||typeof record!=='object')throw new Error('No record was supplied.');
  const key=sourceRecordKey_(moduleName,record);
  if(!key)throw new Error('Unable to identify this record.');
  // Older snapshots may predate stable source-row IDs. Keep a legacy key too.
  const legacyRecord=Object.assign({},record);
  delete legacyRecord['_QAQC Record ID'];
  const legacyKey=sourceRecordKey_(moduleName,legacyRecord);
  const identityKeys=Array.from(sourceRecordDeletionIdentityKeys_(moduleName,record));
  const isFgtsSourceRow=moduleName==='FGTS Monitoring'&&String(record['_QAQC Record ID']||'').startsWith('FGTS_SOURCE_ROW_');
  const tombstoneKeys=isFgtsSourceRow?identityKeys:Array.from(new Set([key,legacyKey,...identityKeys].filter(Boolean)));
  const lock=LockService.getScriptLock();
  if(!lock.tryLock(5000))throw new Error('FGTS data is being synchronized. Please wait a few seconds and try Delete again.');
  try{
    const ss=SpreadsheetApp.openById(DATABASE_ID),snapshot=ss.getSheetByName(SOURCE_SNAPSHOT_SHEET_),archive=ensureSourceArchiveSheet_();
    let removedCount=0;
    if(snapshot&&snapshot.getLastRow()>1){
      const rows=snapshot.getRange(2,1,snapshot.getLastRow()-1,4).getValues(),kept=[];
      rows.forEach(row=>{
        if(String(row[0])!==moduleName){kept.push(row);return;}
        try{
          const parsed=JSON.parse(String(row[1]||'{}'));
          const savedKey=sourceRecordKey_(moduleName,parsed);
          const savedIdentities=sourceRecordDeletionIdentityKeys_(moduleName,parsed);
          const matchesTombstone=tombstoneKeys.includes(savedKey)||[...savedIdentities].some(identity=>tombstoneKeys.includes(identity));
          if(Number(row[3])===0||!matchesTombstone)kept.push(row);
          else removedCount++;
        }catch(e){kept.push(row);}
      });
      snapshot.getRange(2,1,Math.max(snapshot.getLastRow()-1,1),4).clearContent();
      if(kept.length)snapshot.getRange(2,1,kept.length,4).setValues(kept);
    }
    // Persist tombstones even if the saved snapshot is stale or does not yet
    // contain this row. Both identities prevent old and newly-ID'd copies
    // from reappearing on the next source synchronization.
    const existingMarkers=new Set();
    if(archive.getLastRow()>1)archive.getRange(2,1,archive.getLastRow()-1,6).getDisplayValues().forEach(r=>{
      if(String(r[0])===moduleName&&String(r[3])==='Permanently deleted in QAQC')existingMarkers.add(String(r[5]||''));
    });
    const newRows=[];
    tombstoneKeys.forEach(tombstone=>{
      const marker=moduleName+'|'+tombstone+'|PERMANENT';
      if(!existingMarkers.has(marker))newRows.push([moduleName,JSON.stringify(record),new Date(),'Permanently deleted in QAQC','',marker]);
    });
    if(newRows.length)archive.getRange(archive.getLastRow()+1,1,newRows.length,6).setValues(newRows);
    const cache=CacheService.getScriptCache();
    cache.remove('qaqc_module_v3_'+moduleName.replace(/[^a-z0-9]/gi,'_'));
    cache.remove('qaqc_module_v2_'+moduleName.replace(/[^a-z0-9]/gi,'_'));
    if(moduleName==='FGTS Monitoring')cache.remove('qaqc_fgts_report_source_v1');
    return {ok:true,deletedCount:removedCount,message:'Record permanently deleted from QAQC active records.'};
  }finally{lock.releaseLock();}
}

function getModuleData(moduleName, searchText, pageNumber, pageSize, returnAll, forceRefresh) {
  if (!['Transfer Monitoring','J.O Register','FGTS Monitoring','Rework Monitoring','Punchlist Monitoring','NCR Monitoring','Complaint Monitoring','PDI Monitoring'].includes(moduleName)) throw new Error('Unsupported monitoring module: '+moduleName+'.');
  const query=String(searchText||'').trim();
  const isSourceModule=moduleName==='J.O Register'||moduleName==='FGTS Monitoring';
  const cacheKey='qaqc_module_v3_'+moduleName.replace(/[^a-z0-9]/gi,'_');
  let result=null,loadedFromCache=false,sourceError=null;

  // A forced refresh must bypass both the short-lived cache and saved
  // snapshot; otherwise FGTS silent refresh can repeatedly return stale data.
  if(forceRefresh!==true&&!query&&moduleName!=='PDI Monitoring'){
    result=readModuleCache_(cacheKey);
    loadedFromCache=!!(result&&result.ok);
  }

  // Normal loads use the permanent QAQC snapshot. Explicit forced refreshes
  // read the current source and rebuild the snapshot below.
  if(forceRefresh!==true&&isSourceModule&&!loadedFromCache&&moduleName!=='FGTS Monitoring'){
    const saved=readSourceSnapshot_(moduleName);
    if(saved&&saved.ok){
      result={ok:true,records:saved.records||[],fields:saved.fields||[]};
      if(query){
        const q=query.toLowerCase();
        result.records=result.records.filter(record=>Object.values(record||{}).join(' ').toLowerCase().includes(q));
      }else{
        writeModuleCache_(cacheKey,result,600);
      }
      loadedFromCache=true;
    }
  }

  // Only do a live source read if no cache or permanent snapshot exists yet.
  if(!result){
    try{
      if(moduleName==='Transfer Monitoring')result=getTransferRecords(query);
      else if(moduleName==='J.O Register')result=getExternalJORecords_(query);
      else if(moduleName==='Rework Monitoring')result=getReworkRecords_(query);
      else if(moduleName==='Punchlist Monitoring')result=getPunchlistRecords_(query);
      else if(moduleName==='NCR Monitoring')result=getNcrRecords_(query);
      else if(moduleName==='Complaint Monitoring')result=getComplaintRecords_(query);
      else if(moduleName==='PDI Monitoring')result=getPdiRecords_(query);
      else result=getFGTSMonitoringRecords_(query);
    }catch(err){
      sourceError=String(err&&err.message||err);
      if(!isSourceModule)throw err;
      return {ok:false,message:'Original source is unavailable and no saved QAQC snapshot was found. '+sourceError};
    }
  }

  if(!result||!result.ok)return result;
  if(!loadedFromCache){
    result.records=sortModuleRecordsNewestFirst_(moduleName,result.records||[]);
    if(!query){
      writeModuleCache_(cacheKey,result,(isSourceModule||moduleName==='Transfer Monitoring')?600:20);
      if(isSourceModule)writeSourceSnapshot_(moduleName,result);
    }
  }
  if(isSourceModule){try{ensureSourceSnapshotTrigger_();}catch(e){}}
  if(returnAll===true)return result;
  const page=Math.max(1,parseInt(pageNumber,10)||1);
  const size=Math.min(100,Math.max(1,parseInt(pageSize,10)||50));
  const total=result.records.length,start=(page-1)*size;
  return Object.assign({},result,{
    records:result.records.slice(start,start+size),
    pagination:{page:page,pageSize:size,totalRecords:total,totalPages:Math.max(1,Math.ceil(total/size))}
  });
}

function reworkDateOnlyUtc_(value) {
  if(value instanceof Date && !isNaN(value.getTime())) return Date.UTC(value.getFullYear(),value.getMonth(),value.getDate());
  const s=String(value==null?'':value).trim();
  if(!s)return null;
  const iso=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if(iso)return Date.UTC(Number(iso[1]),Number(iso[2])-1,Number(iso[3]));
  const parsed=joParseDate_(s);
  return parsed instanceof Date&&!isNaN(parsed.getTime())?Date.UTC(parsed.getFullYear(),parsed.getMonth(),parsed.getDate()):null;
}

function reworkRefDateKey_(value) {
  if(value instanceof Date && !isNaN(value.getTime())) return Utilities.formatDate(value,'Asia/Manila','yyMMdd');
  const raw=String(value==null?'':value).trim();
  if(!raw)return '';
  const iso=raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if(iso){
    const y=Number(iso[1]),m=Number(iso[2]),d=Number(iso[3]);
    const check=new Date(Date.UTC(y,m-1,d));
    if(check.getUTCFullYear()!==y||check.getUTCMonth()!==m-1||check.getUTCDate()!==d)return '';
    return String(y).slice(-2)+String(m).padStart(2,'0')+String(d).padStart(2,'0');
  }
  const parsed=joParseDate_(raw);
  return parsed instanceof Date&&!isNaN(parsed.getTime())?Utilities.formatDate(parsed,'Asia/Manila','yyMMdd'):'';
}
function reworkRefColumn_(sheet) {
  const headers=sheet.getRange(1,1,1,Math.max(sheet.getLastColumn(),1)).getDisplayValues()[0].map(v=>String(v||'').trim());
  let index=headers.indexOf('Ref. No.');
  if(index<0){index=sheet.getLastColumn();sheet.getRange(1,index+1).setValue('Ref. No.').setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');}
  return index;
}
function nextReworkReferenceNo_(sheet,dateKey,refIndex) {
  if(!dateKey)throw new Error('Date Issue is required to generate the Rework Ref. No.');
  const used=new Set(),last=sheet.getLastRow();
  if(last>1){
    sheet.getRange(2,refIndex+1,last-1,1).getDisplayValues().forEach(r=>{
      const m=String(r[0]||'').trim().match(/^RW-(\d{6})-(\d+)$/);
      if(m&&m[1]===dateKey){const n=Number(m[2]);if(n>0)used.add(n);}
    });
  }
  let sequence=1;while(used.has(sequence))sequence++;
  return 'RW-'+dateKey+'-'+String(sequence).padStart(3,'0');
}
function compactReworkReferencesForDate_(sheet,dateKey,refIndex) {
  if(!dateKey||sheet.getLastRow()<2)return;
  const range=sheet.getRange(2,refIndex+1,sheet.getLastRow()-1,1),values=range.getDisplayValues();
  const matches=[];
  values.forEach((r,i)=>{
    const ref=String(r[0]||'').trim(),m=ref.match(/^RW-(\d{6})-(\d+)$/);
    if(m&&m[1]===dateKey)matches.push({row:i+2,sequence:Number(m[2])});
  });
  matches.sort((a,b)=>a.sequence-b.sequence||a.row-b.row);
  matches.forEach((item,i)=>{
    const next='RW-'+dateKey+'-'+String(i+1).padStart(3,'0');
    if(String(values[item.row-2][0]||'').trim()!==next)sheet.getRange(item.row,refIndex+1).setValue(next);
  });
}

function reworkLeadTimeDays_(dateIssue,dateClosed) {
  const start=reworkDateOnlyUtc_(dateIssue),end=reworkDateOnlyUtc_(dateClosed);
  return start==null||end==null?'':Math.round((end-start)/86400000)+1;
}

function ensureMonitoringReferenceNumbers_(sheet,headerName,prefix,reserveNext){
 const lock=LockService.getScriptLock();lock.waitLock(15000);
 try{
  if(!sheet)throw new Error('Monitoring sheet is missing.');
  let headers=sheet.getRange(1,1,1,Math.max(sheet.getLastColumn(),1)).getDisplayValues()[0].map(v=>String(v||'').trim());
  let index=headers.indexOf(headerName);
  if(index<0){index=sheet.getLastColumn();sheet.getRange(1,index+1).setValue(headerName).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');headers[index]=headerName;}
  const lastRow=sheet.getLastRow();let max=0;
  if(lastRow>1){
   const values=sheet.getRange(2,1,lastRow-1,headers.length).getValues();
   const pattern=new RegExp('^'+prefix+'-27-([0-9]+)$');
   values.forEach(row=>{const m=String(row[index]||'').trim().match(pattern);if(m)max=Math.max(max,Number(m[1])||0);});
   values.forEach((row,i)=>{if(String(row[index]||'').trim())return;max++;sheet.getRange(i+2,index+1).setValue(prefix+'-27-'+String(max).padStart(3,'0'));});
  }
  const props=PropertiesService.getScriptProperties(),key='qaqc_monitoring_ref_sequence_'+prefix;
  const stored=Number(props.getProperty(key)||0);
  const next=Math.max(max+1,stored+1);
  props.setProperty(key,String(reserveNext?next:Math.max(max,stored)));
  return {index:index,next:next};
 }finally{lock.releaseLock();}
}

function migrateLegacyReworkReferences_(sheet,headers) {
  const refIndex=headers.indexOf('Ref. No.');
  const dateIndex=headers.indexOf('Date Issue');
  if(refIndex<0||dateIndex<0||sheet.getLastRow()<2)return;
  const lastRow=sheet.getLastRow();
  const rows=sheet.getRange(2,1,lastRow-1,Math.max(refIndex,dateIndex)+1).getValues();
  const hasLegacy=rows.some(row=>/^RW-\d{2}-\d+$/.test(String(row[refIndex]||'').trim()));
  if(!hasLegacy)return;
  const lock=LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const groups=Object.create(null);
    rows.forEach((row,i)=>{
      const dateKey=reworkRefDateKey_(row[dateIndex]);
      if(!dateKey)return;
      (groups[dateKey]||(groups[dateKey]=[])).push(i+2);
    });
    Object.keys(groups).forEach(dateKey=>{
      groups[dateKey].forEach((rowNumber,index)=>{
        const next='RW-'+dateKey+'-'+String(index+1).padStart(3,'0');
        if(String(rows[rowNumber-2][refIndex]||'').trim()!==next)
          sheet.getRange(rowNumber,refIndex+1).setValue(next);
      });
    });
  } finally {
    lock.releaseLock();
  }
}

function getReworkRecords_(searchText) {
  const ss=SpreadsheetApp.openById(DATABASE_ID);
  const main=ss.getSheetByName(REWORK_MAIN_SHEET),details=ss.getSheetByName(REWORK_DETAILS_SHEET),assignments=ss.getSheetByName(REWORK_ASSIGNMENTS_SHEET);
  if(!main)return {ok:true,records:[],fields:REWORK_MAIN_HEADERS};
  if(main.getLastRow()<2)return {ok:true,records:[],fields:REWORK_MAIN_HEADERS};
  const detailHeaders=details&&details.getLastColumn()>0?details.getRange(1,1,1,details.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()):[];
  const detailIndex=name=>detailHeaders.indexOf(name);
  const mainHeaders=main.getRange(1,1,1,main.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
  migrateLegacyReworkReferences_(main,mainHeaders);
  const mainIndex=name=>mainHeaders.indexOf(name);
  const mainRows=main.getDataRange().getValues().slice(1);
  const refIndex=mainIndex('Ref. No.');
  const detailRows=details&&details.getLastRow()>1?details.getDataRange().getValues().slice(1):[];
  const assignmentRows=assignments&&assignments.getLastRow()>1?assignments.getDataRange().getValues().slice(1):[];
  const peopleByDetail=Object.create(null);
  assignmentRows.forEach(a=>{
    const id=String(a[1]||'');if(!id)return;
    (peopleByDetail[id]||(peopleByDetail[id]=[])).push({'Assignment ID':String(a[0]||''),'Person In-Charge':String(a[2]||''),'Concern Section':String(a[3]||'')});
  });
  const detailsByCase=Object.create(null);
  detailRows.forEach(d=>{
    const caseId=String(d[1]||'');if(!caseId)return;
    const people=peopleByDetail[String(d[0]||'')]||[];
    const item={
      'Detail ID':String(d[0]||''),
      'Item ID':String(d[detailIndex('Item ID')]||''),
      'Description of Rework':String(d[4]||''),
      'QC - in - Charge':String(d[5]||''),
      'Lead Time':String(d[6]||''),
      Status:String(d[7]||'Open'),
      'Rework or Back Job':String(d[8]||'Rework'),
      'Category Issue':String(d[9]||''),
      'Corrective Action / Resolution':String(d[10]||''),
      'Concern Section':String(d[11]||'')||(people.map(a=>a['Concern Section']).filter(Boolean)[0]||''),
      'Closed At':formatCell_(d[detailIndex('Closed At')]||(String(d[7]||'').trim().toLowerCase()==='closed'?d[3]:'')),
      'Date Finished':formatCell_(d[detailIndex('Date Finished')]),
      'Item no.':String(d[detailIndex('Item no.')]||''),'Panel Name':String(d[detailIndex('Panel Name')]||''),'Qty':detailIndex('Qty')<0?'':(d[detailIndex('Qty')]==null?'':String(d[detailIndex('Qty')])),
      Assignments:people
    };
    (detailsByCase[caseId]||(detailsByCase[caseId]=[])).push(item);
  });
  const query=String(searchText||'').trim().toLowerCase(),records=[];
  mainRows.forEach(r=>{
    const id=String(r[0]||'');if(!id)return;
    const detailList=detailsByCase[id]||[];
    detailList.forEach(d=>{const isClosed=String(d.Status||'Open').trim().toLowerCase()==='closed';d['Lead Time']='';});
    const sectionGroups=Object.create(null);detailList.forEach(d=>{const section=String(d['Concern Section']||'Unassigned');(sectionGroups[section]||(sectionGroups[section]=[])).push(d)});
    Object.keys(sectionGroups).forEach(section=>{const group=sectionGroups[section],finished=String(group.map(d=>d['Date Finished']||'').find(Boolean)||'');const allClosed=group.length>0&&group.every(d=>String(d.Status||'Open').trim().toLowerCase()==='closed');const lead=allClosed&&finished?reworkLeadTimeDays_(r[3],finished):'';group.forEach(d=>{d['Date Finished']=finished;d['Lead Time']=lead;});});
    const qc=String(r[11]||detailList.map(d=>d['QC - in - Charge']).find(Boolean)||'');
    const allClosed=detailList.length>0&&detailList.every(d=>String(d.Status||'Open').trim().toLowerCase()==='closed');
    const closureDates=allClosed?detailList.map(d=>String(d['Closed At']||'')).filter(Boolean).sort():[];
    const finishedDate=formatCell_(r[12]||(closureDates.length?closureDates[closureDates.length-1]:''));
    const leadTime=allClosed&&finishedDate?reworkLeadTimeDays_(r[3],finishedDate):'';
    let attachments=[];const attachmentsCol=mainIndex('Attachments JSON');if(attachmentsCol>=0&&r[attachmentsCol]){try{const parsed=JSON.parse(String(r[attachmentsCol]));if(Array.isArray(parsed))attachments=parsed;}catch(e){}}
    const obj={
      'Rework ID':id,'Ref. No.':String(r[refIndex]||''),'Created At':formatCell_(r[1]),'Updated At':formatCell_(r[2]),'Attachments':attachments,
      'Date Issue':formatCell_(r[3]),'S.O':String(r[4]||''),'J.O':String(r[5]||''),
      'Client Name':String(r[6]||''),'Item no.':String(r[7]||''),'Panel Name':String(r[8]||''),
      'Qty':r[9]==null?'':String(r[9]),'Date Received':'',
      'QC - in - Charge':qc,'Date Finished':'','Lead Time':'','Details':detailList,
      'Description Summary':detailList.map(d=>d['Description of Rework']).filter(Boolean).join(' | '),
      'Concern Section Summary':[...new Set(detailList.map(d=>d['Concern Section']||((d.Assignments||[]).map(a=>a['Concern Section']).filter(Boolean)[0]||'')).filter(Boolean))].join(', '),
      'Status Summary':detailList.length&&detailList.every(d=>String(d.Status||'Open').trim().toLowerCase()==='closed')?'Closed':detailList.length?'Open':'No details',
      'Detail Count':detailList.length
    };
    const searchValue=[obj['Date Issue'],obj['S.O'],obj['J.O'],obj['Client Name'],obj['Item no.'],obj['Panel Name'],obj.Qty,obj['Description Summary'],obj['Status Summary'],obj['QC - in - Charge'],obj['Concern Section Summary'],obj['Lead Time'],...detailList.flatMap(d=>[d['Description of Rework'],d['QC - in - Charge'],d['Lead Time'],d.Status,d['Rework or Back Job'],d['Category Issue'],d['Corrective Action / Resolution'],d['Concern Section'],...d.Assignments.flatMap(a=>[a['Person In-Charge'],a['Concern Section']])])].join(' ').toLowerCase();
    if(!query||searchValue.includes(query))records.push(obj);
  });
  return {ok:true,records:records,fields:REWORK_MAIN_HEADERS};
}

function sortModuleRecordsNewestFirst_(moduleName, records) {
  const dateField=moduleName==='J.O Register'?'Received':moduleName==='Rework Monitoring'?'Date Issue':moduleName==='NCR Monitoring'?'Date':moduleName==='Complaint Monitoring'?'Date':moduleName==='PDI Monitoring'?'Date of PDI':'Date Received';
  return (records||[]).map((record,index)=>({record:record,index:index,date:joParseDate_(record&&record[dateField])}))
    .sort((a,b)=>{
      const at=a.date?a.date.getTime():-Infinity,bt=b.date?b.date.getTime():-Infinity;
      if(at!==bt)return bt-at;
      return a.index-b.index;
    }).map(item=>item.record);
}


function ensureNcrSchema_(sh){if(!sh)throw new Error('NCR Monitoring database is not prepared yet.');const last=Math.max(sh.getLastColumn(),1),headers=sh.getRange(1,1,1,last).getDisplayValues()[0].map(v=>String(v||'').trim());if(!headers.includes('Attachments JSON')){const col=sh.getLastColumn()+1;sh.getRange(1,col).setValue('Attachments JSON').setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');headers.push('Attachments JSON')}return headers}
function saveNcr_(input){
 if(!input)throw new Error('No NCR data received.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(NCR_SHEET);
 if(!sh)throw new Error('Click Prepare Database first to create the NCR Monitoring tab.');
 ensureNcrSchema_(sh);
 const required=['Date','Prepared by','Section','Person In Charge','Description of Issue'];
 required.forEach(h=>{if(!String(input[h]||'').trim())throw new Error(h+' is required.')});
 const status=String(input.Status||'Open').trim();
 if(!['Open','Closed'].includes(status))throw new Error('Status must be Open or Closed.');
 if(status==='Closed'&&!String(input['Date Closed']||'').trim())throw new Error('Date Closed is required when Status is Closed.');
 const lock=LockService.getScriptLock();lock.waitLock(30000);
 try{
  const data=sh.getDataRange().getValues(),headers=data[0].map(String),now=new Date();
  const suppliedRef=String(input.Reference||'').trim();
  let ref=suppliedRef,row=-1;const refCol=headers.indexOf('Reference');
  if(refCol<0)throw new Error('NCR Reference column is missing.');
  if(suppliedRef){for(let i=1;i<data.length;i++)if(String(data[i][refCol]).trim()===suppliedRef){row=i+1;break}}
  if(!ref){
   const dateValue=String(input.Date||'').trim();
   if(!/^\d{4}-\d{2}-\d{2}$/.test(dateValue))throw new Error('A valid NCR Date is required to generate the reference.');
   const dateKey=dateValue.replace(/-/g,'');
   const prefix='NCR-'+dateKey+'-';
   let maxSequence=0;
   for(let i=1;i<data.length;i++){
    const existing=String(data[i][refCol]||'').trim();
    if(existing.indexOf(prefix)===0){const n=Number(existing.slice(prefix.length));if(Number.isInteger(n)&&n>maxSequence)maxSequence=n;}
   }
   ref=prefix+String(maxSequence+1).padStart(3,'0');
  }
  const rec=Object.assign({},input,{Reference:ref,Status:status}),out=headers.map(h=>rec[h]===undefined?'':rec[h]);
  if(row>0)sh.getRange(row,1,1,out.length).setValues([out]);else sh.appendRow(out);
  invalidateModuleCache_('NCR Monitoring');
  return {ok:true,recordId:ref,message:row>0?'NCR record updated.':'NCR record saved.'};
 }finally{lock.releaseLock()}
}
function startNcrAttachmentUpload(reference,fileName,mimeType,fileSize){
 const ref=String(reference||'').trim(),name=String(fileName||'attachment').trim(),mime=String(mimeType||'application/octet-stream'),size=Number(fileSize||0);
 if(!/^NCR-\d{8}-\d{3,}$/.test(ref))throw new Error('Invalid NCR Reference Number.');
 if(!name||!size||size>200*1024*1024)throw new Error('Invalid attachment name or size. Maximum total size is 200 MB.');
 const roots=DriveApp.getFoldersByName('QAQC NCR Attachments'),root=roots.hasNext()?roots.next():DriveApp.createFolder('QAQC NCR Attachments');
 const folders=root.getFoldersByName(ref),folder=folders.hasNext()?folders.next():root.createFolder(ref);
 const metadata={name:name,mimeType:mime,parents:[folder.getId()]};
 const response=UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,mimeType,webViewLink',{method:'post',contentType:'application/json; charset=UTF-8',payload:JSON.stringify(metadata),headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken(),'X-Upload-Content-Type':mime,'X-Upload-Content-Length':String(size)},muteHttpExceptions:true,followRedirects:false});
 const code=response.getResponseCode(),headers=response.getHeaders(),sessionUrl=headers.Location||headers.location||'';
 if(code!==200||!sessionUrl)throw new Error('Google Drive could not start the NCR attachment upload. HTTP '+code+'.');
 const token=Utilities.getUuid().replace(/-/g,'');CacheService.getScriptCache().put('ncr_upload_'+token,sessionUrl,3600);
 return {ok:true,uploadToken:token,folderUrl:folder.getUrl()};
}
function uploadNcrAttachmentChunk(uploadToken,base64Chunk,start,end,total,mimeType){
 const token=String(uploadToken||''),sessionUrl=CacheService.getScriptCache().get('ncr_upload_'+token);if(!sessionUrl)throw new Error('NCR attachment upload session expired. Please select the files again.');
 const from=Number(start),to=Number(end),size=Number(total),mime=String(mimeType||'application/octet-stream');if(!isFinite(from)||!isFinite(to)||!isFinite(size)||from<0||to<=from||to>size||to-from>8*1024*1024)throw new Error('Invalid NCR attachment chunk range.');
 const bytes=Utilities.base64Decode(String(base64Chunk||''));if(bytes.length!==to-from)throw new Error('NCR attachment chunk size did not match the requested range.');
 const response=UrlFetchApp.fetch(sessionUrl,{method:'put',contentType:mime,payload:bytes,headers:{'Content-Range':'bytes '+from+'-'+(to-1)+'/'+size},muteHttpExceptions:true,followRedirects:false});const code=response.getResponseCode();if(code===308)return {ok:true,done:false};
 if(code===200||code===201){const file=JSON.parse(response.getContentText()||'{}');CacheService.getScriptCache().remove('ncr_upload_'+token);if(!file.id)throw new Error('Google Drive completed the NCR attachment upload but did not return a file ID.');const driveFile=DriveApp.getFileById(file.id);file.webViewLink=driveFile.getUrl();return {ok:true,done:true,file:file}}
 throw new Error('Google Drive NCR attachment upload failed. HTTP '+code+': '+response.getContentText().slice(0,300));
}
function saveNcrAttachments(reference,attachments){
 const ref=String(reference||'').trim(),list=Array.isArray(attachments)?attachments:[];if(!/^NCR-\d{8}-\d{3,}$/.test(ref)||!list.length)throw new Error('Invalid NCR attachment details.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(NCR_SHEET);if(!sh)throw new Error('NCR Monitoring database is not prepared.');const headers=ensureNcrSchema_(sh),refCol=headers.indexOf('Reference'),jsonCol=headers.indexOf('Attachments JSON');if(refCol<0||jsonCol<0)throw new Error('NCR attachment columns are missing.');
 const data=sh.getDataRange().getValues();let row=-1;for(let i=1;i<data.length;i++)if(String(data[i][refCol]||'').trim()===ref){row=i+1;break}if(row<0)throw new Error('NCR record '+ref+' was not found. Save the NCR before uploading files.');
 const roots=DriveApp.getFoldersByName('QAQC NCR Attachments');if(!roots.hasNext())throw new Error('NCR Drive folder was not found.');const folders=roots.next().getFoldersByName(ref);if(!folders.hasNext())throw new Error('The NCR Reference folder was not found in Drive.');const folder=folders.next();
 let existing=[];try{existing=JSON.parse(String(sh.getRange(row,jsonCol+1).getValue()||'[]'))}catch(e){}if(!Array.isArray(existing))existing=[];
 const safe=list.map(item=>{const id=String(item.fileId||'').trim();if(!id)throw new Error('An uploaded NCR file is missing its Drive ID.');const file=DriveApp.getFileById(id),parents=file.getParents();let belongs=false;while(parents.hasNext())if(parents.next().getId()===folder.getId()){belongs=true;break}if(!belongs)throw new Error('An uploaded file does not belong to NCR '+ref+'.');return {fileId:id,fileName:file.getName(),mimeType:file.getMimeType(),size:file.getSize(),url:file.getUrl(),folderUrl:folder.getUrl()}});
 sh.getRange(row,jsonCol+1).setValue(JSON.stringify(existing.concat(safe)));invalidateModuleCache_('NCR Monitoring');return {ok:true,count:existing.length+safe.length,folderUrl:folder.getUrl()};
}
function updateNcrStatus(reference,status,dateClosed){
 const ref=String(reference||'').trim(),next=String(status||'').trim(),closedDate=String(dateClosed||'').trim();
 if(!ref)throw new Error('Missing NCR Reference.');
 if(!['Open','Closed'].includes(next))throw new Error('Status must be Open or Closed.');
 if(next==='Closed'&&!closedDate)throw new Error('Date Closed is required.');
 const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(NCR_SHEET);
 if(!sh||sh.getLastRow()<2)throw new Error('NCR record was not found.');
 const data=sh.getDataRange().getValues(),headers=data[0].map(String),refCol=headers.indexOf('Reference');
 if(refCol<0)throw new Error('Reference column is missing.');
 let row=-1;for(let i=1;i<data.length;i++)if(String(data[i][refCol]).trim()===ref){row=i+1;break}
 if(row<0)throw new Error('NCR record was not found. Refresh and try again.');
 const statusCol=headers.indexOf('Status'),dateCol=headers.indexOf('Date Closed');
 if(statusCol<0||dateCol<0)throw new Error('NCR Status or Date Closed column is missing.');
 sh.getRange(row,statusCol+1).setValue(next);
 sh.getRange(row,dateCol+1).setValue(next==='Closed'?closedDate:'');
 invalidateModuleCache_('NCR Monitoring');
 return {ok:true,recordId:ref,status:next,dateClosed:next==='Closed'?closedDate:'',message:next==='Closed'?'NCR closed.':'NCR reopened.'};
}
function deleteNcr(reference){
 const ref=String(reference||'').trim();if(!ref)throw new Error('Missing NCR Reference.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(NCR_SHEET);
 if(!sh||sh.getLastRow()<2)throw new Error('NCR record was not found.');
 const data=sh.getDataRange().getValues(),headers=data[0].map(String),col=headers.indexOf('Reference');
 if(col<0)throw new Error('Reference column is missing.');
 let row=-1;for(let i=1;i<data.length;i++)if(String(data[i][col]).trim()===ref){row=i+1;break}
 if(row<0)throw new Error('NCR record was not found. Refresh and try again.');
 sh.deleteRow(row);invalidateModuleCache_('NCR Monitoring');return {ok:true,recordId:ref,message:'NCR record deleted.'};
}

function invalidateComplaintCache_(){try{CacheService.getScriptCache().remove('qaqc_module_v3_Complaint_Monitoring');}catch(e){}}
function complaintDateKey_(value){
 const tz=Session.getScriptTimeZone()||'Asia/Manila';
 if(value instanceof Date&&!isNaN(value.getTime()))return Utilities.formatDate(value,tz,'yyyyMMdd');
 const raw=String(value||'').trim();
 const iso=raw.match(/^(\d{4})[-/]?(\d{2})[-/]?(\d{2})/);
 if(iso)return iso[1]+iso[2]+iso[3];
 const parsed=new Date(raw);
 return !isNaN(parsed.getTime())?Utilities.formatDate(parsed,tz,'yyyyMMdd'):Utilities.formatDate(new Date(),tz,'yyyyMMdd');
}
function nextComplaintReference_(sh,headers,dateValue){
 const key=complaintDateKey_(dateValue),refCol=headers.indexOf('Complaint Ref. No.')+1;
 let max=0;
 if(sh.getLastRow()>1&&refCol>0){
  const refs=sh.getRange(2,refCol,sh.getLastRow()-1,1).getDisplayValues();
  refs.forEach(row=>{const m=String(row[0]||'').trim().match(/^CC-(\d{8})-(\d{3})$/);if(m&&m[1]===key)max=Math.max(max,Number(m[2])||0);});
 }
 return 'CC-'+key+'-'+String(max+1).padStart(3,'0');
}
function ensureComplaintAttachmentFolder_(referenceNo){
 const name=String(referenceNo||'').trim();if(!name)throw new Error('Missing Complaint Reference Number for attachment folder.');
 const rootName='QAQC Complaint Attachments',roots=DriveApp.getFoldersByName(rootName),root=roots.hasNext()?roots.next():DriveApp.createFolder(rootName);
 const matches=root.getFoldersByName(name);return matches.hasNext()?matches.next():root.createFolder(name);
}
function storeComplaintAttachmentsInFolder_(urls,referenceNo){
 const folder=ensureComplaintAttachmentFolder_(referenceNo);
 return (urls||[]).map((url,index)=>{
  const sourceUrl=String(url||'').trim(),match=sourceUrl.match(/(?:[?&]id=|\/d\/)([A-Za-z0-9_-]{10,})/);
  if(!match)return {fileName:'Google Form attachment '+(index+1),mimeType:'',url:sourceUrl,folderName:String(referenceNo)};
  try{
   const original=DriveApp.getFileById(match[1]),copy=original.makeCopy(original.getName(),folder);
   return {fileName:copy.getName(),mimeType:copy.getMimeType(),fileId:copy.getId(),url:copy.getUrl(),folderName:String(referenceNo),folderUrl:folder.getUrl()};
  }catch(error){
   return {fileName:'Google Form attachment '+(index+1),mimeType:'',url:sourceUrl,sourceFileId:match[1],folderName:String(referenceNo),folderUrl:folder.getUrl(),copyError:String(error&&error.message||error)};
  }
 });
}

function ensureComplaintSchema_(sh){
 if(!sh||!sh.getLastColumn())throw new Error('Complaint Monitoring database is not prepared yet.');
 const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
 [['QC In-Charge','Person Responsible'],['Cause','Investigation']].forEach(([oldName,newName])=>{const oldIndex=headers.indexOf(oldName),newIndex=headers.indexOf(newName);if(oldIndex>=0&&newIndex<0){sh.getRange(1,oldIndex+1).setValue(newName);headers[oldIndex]=newName;}});
 ['Complaint Ref. No.','Person Responsible','Control','Investigation','Submitted By Username','Attachments JSON','Google Form Response Key'].forEach(name=>{if(!headers.includes(name)){const col=sh.getLastColumn()+1;sh.getRange(1,col).setValue(name).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');headers.push(name);}});
 const responseKeyCol=headers.indexOf('Google Form Response Key')+1;if(responseKeyCol>0)try{sh.hideColumns(responseKeyCol);}catch(e){}
 const refCol=headers.indexOf('Complaint Ref. No.')+1,dateCol=headers.indexOf('Date')+1,createdCol=headers.indexOf('Created At')+1,lastRow=sh.getLastRow();
 if(lastRow>1&&refCol>0){
  const refs=sh.getRange(2,refCol,lastRow-1,1).getDisplayValues();
  const dates=dateCol>0?sh.getRange(2,dateCol,lastRow-1,1).getValues():[];
  const created=createdCol>0?sh.getRange(2,createdCol,lastRow-1,1).getValues():[];
  const counters={};
  refs.forEach(row=>{const m=String(row[0]||'').trim().match(/^CC-(\d{8})-(\d{3})$/);if(m)counters[m[1]]=Math.max(counters[m[1]]||0,Number(m[2])||0);});
  let changed=false;
  refs.forEach((row,index)=>{
   const current=String(row[0]||'').trim();
   if(!current||/^CC-\d{2}-\d{3}$/.test(current)||/^\d{8}-\d{3}$/.test(current)){
    const dateValue=dates[index]&&dates[index][0]||created[index]&&created[index][0];
    const key=complaintDateKey_(dateValue);counters[key]=(counters[key]||0)+1;
    row[0]='CC-'+key+'-'+String(counters[key]).padStart(3,'0');changed=true;
   }
  });
  if(changed)sh.getRange(2,refCol,refs.length,1).setValues(refs);
 }
 return headers;
}
function saveComplaint_(input){
 if(!input)throw new Error('No complaint data received.');
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(COMPLAINT_SHEET);
  if(!sh)throw new Error('Click Prepare Database first to create the Complaint Monitoring tab.');
  const headers=ensureComplaintSchema_(sh),data=sh.getDataRange().getValues(),now=new Date();
  const required=['Date','Company','Client','J.O','S.O','Complaint Description'];
  required.forEach(h=>{if(!String(input[h]||'').trim())throw new Error(h+' is required.')});
  if(!['GEMCOR','GPI'].includes(String(input.Company||'').trim().toUpperCase()))throw new Error('Company must be GEMCOR or GPI.');
  const qty=String(input.Qty||'').trim();
  if(qty&&(!isFinite(Number(qty))||Number(qty)<=0))throw new Error('Qty must be greater than zero.');
  const status=String(input.Status||'Open').trim();
  if(!['Open','In Progress','Closed'].includes(status))throw new Error('Invalid complaint status.');
  const id=String(input['Complaint ID']||'').trim()||('CMP-'+Utilities.getUuid().slice(0,8).toUpperCase());
  const rec=Object.assign({},input,{'Complaint ID':id,Status:status,'Updated At':now});
  let row=-1;const idCol=headers.indexOf('Complaint ID'),refCol=headers.indexOf('Complaint Ref. No.'),createdCol=headers.indexOf('Created At');
  if(input['Complaint ID']&&idCol>=0)for(let i=1;i<data.length;i++)if(String(data[i][idCol]).trim()===id){
   row=i+1;if(createdCol>=0)rec['Created At']=data[i][createdCol]||now;
   rec['Complaint Ref. No.']=String(data[i][refCol]||'').trim()||nextComplaintReference_(sh,headers,input.Date);
   ['Attachments JSON','Attachment URL'].forEach(name=>{const col=headers.indexOf(name);if(col>=0&&rec[name]===undefined)rec[name]=data[i][col]||'';});
   break;
  }
  if(row<0)rec['Complaint Ref. No.']=nextComplaintReference_(sh,headers,input.Date);
  ensureComplaintAttachmentFolder_(rec['Complaint Ref. No.']);
  rec['Created At']=rec['Created At']||now;
  const out=headers.map(h=>rec[h]===undefined?'':rec[h]);
  if(row>0)sh.getRange(row,1,1,out.length).setValues([out]);else sh.appendRow(out);
  invalidateComplaintCache_();
  return {ok:true,recordId:id,referenceNo:rec['Complaint Ref. No.'],message:row>0?'Complaint updated.':'Complaint saved.'};
 }finally{lock.releaseLock();}
}


/**
 * Imports Google Form responses from the linked response tab into Complaint Monitoring.
 * The response-row key makes imports idempotent: a row is imported only once.
 */
function isGoogleFormComplaintResponseSheet_(sheet){
  if(!sheet)return false;
  const headers=sheet.getRange(1,1,1,Math.max(sheet.getLastColumn(),1)).getDisplayValues()[0].map(v=>String(v||'').trim());
  const required=['Timestamp','Company','Client/Project','Name of Complainant','Complain Description'];
  return required.every(name=>headers.indexOf(name)>=0);
}
function findGoogleFormComplaintResponseSheet_(ss){
  const sheets=ss.getSheets();
  const byGid=sheets.find(sh=>sh.getSheetId()===COMPLAINT_FORM_RESPONSE_GID);
  if(byGid&&isGoogleFormComplaintResponseSheet_(byGid))return byGid;
  return sheets.find(isGoogleFormComplaintResponseSheet_)||null;
}
function ensureGoogleFormComplaintTrigger_(){
  const triggers=ScriptApp.getProjectTriggers();
  const matching=triggers.filter(t=>t.getHandlerFunction()==='handleGoogleFormComplaintSubmit_');
  if(!matching.length)ScriptApp.newTrigger('handleGoogleFormComplaintSubmit_').forSpreadsheet(DATABASE_ID).onFormSubmit().create();
  matching.slice(1).forEach(t=>ScriptApp.deleteTrigger(t));
}
function handleGoogleFormComplaintSubmit_(event){
  if(!event||!event.range)return;
  const source=event.range.getSheet();
  if(!isGoogleFormComplaintResponseSheet_(source))return;
  importGoogleFormComplaintRow_(source,event.range.getRow());
}
function importGoogleFormComplaints_(){
  const ss=SpreadsheetApp.openById(DATABASE_ID);
  const source=findGoogleFormComplaintResponseSheet_(ss);
  if(!source)throw new Error('CLIENT COMPLAINTS FORM response tab was not found. The response tab must contain the Timestamp, Company, Client/Project, Name of Complainant, and Complain Description headers.');
  let imported=0;
  for(let row=2;row<=source.getLastRow();row++){
    if(importGoogleFormComplaintRow_(source,row))imported++;
  }
  return {ok:true,imported:imported,sourceSheet:source.getName(),sourceGid:source.getSheetId(),sourceRows:Math.max(0,source.getLastRow()-1)};
}
function syncGoogleFormComplaintsNow(){
  ensureGoogleFormComplaintTrigger_();
  return importGoogleFormComplaints_();
}
function importGoogleFormComplaintRow_(source,rowNumber){
  const lock=LockService.getScriptLock();
  lock.waitLock(20000);
  try{
    const responseHeaders=source.getRange(1,1,1,source.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
    const values=source.getRange(rowNumber,1,1,source.getLastColumn()).getValues()[0];
    const pick=(...names)=>{for(const name of names){const i=responseHeaders.indexOf(name);if(i>=0)return values[i];}return '';};
    const timestamp=pick('Timestamp');
    if(!timestamp)return false;
    const ss=SpreadsheetApp.openById(DATABASE_ID),target=ss.getSheetByName(COMPLAINT_SHEET);
    if(!target)throw new Error('Complaint Monitoring sheet is missing. Run Prepare Database first.');
    const headers=ensureComplaintSchema_(target),key='GID-'+source.getSheetId()+'-ROW-'+rowNumber,keyCol=headers.indexOf('Google Form Response Key')+1;
    if(keyCol<1)throw new Error('Google Form Response Key column is missing.');
    if(target.getLastRow()>1){
      const existing=target.getRange(2,keyCol,target.getLastRow()-1,1).getDisplayValues().flat();
      if(existing.includes(key))return false;
    }
    const company=String(pick('Company')||'').trim().toUpperCase();
    const client=String(pick('Client/Project','Client')||'').trim();
    const complainant=String(pick('Name of Complainant')||'').trim();
    const jo=String(pick('J.O Number','J.O')||'').trim();
    const so=String(pick('S.O Number','S.O')||'').trim();
    const item=String(pick('Item no.','Item No.','Item')||'').trim();
    const qty=String(pick('Quantity','Qty')||'').trim();
    const panel=String(pick('Panel Name')||'').trim();
    const description=String(pick('Complain Description','Complaint Description','Description')||'').trim();
    if(!['GEMCOR','GPI'].includes(company))throw new Error('Invalid Company in Google Form response row '+rowNumber+'.');
    if(!client||!complainant||!jo||!so||!description)throw new Error('Required complaint information is missing in Google Form response row '+rowNumber+'.');
    if(qty&&(!isFinite(Number(qty))||Number(qty)<=0))throw new Error('Invalid Quantity in Google Form response row '+rowNumber+'.');
    const rawAttachment=String(pick('Attachment (Optional)','Attachment')||'').trim();
    const urls=rawAttachment.match(/https?:\/\/[^,\s]+/g)||[];
    const now=new Date(),id='CMP-'+Utilities.getUuid().slice(0,8).toUpperCase(),referenceNo=nextComplaintReference_(target,headers,timestamp);
    const attachments=storeComplaintAttachmentsInFolder_(urls,referenceNo);
    const record={
      'Complaint ID':id,'Complaint Ref. No.':referenceNo,'Date':timestamp,'Company':company,'Client':client,
      'Name of Complainant':complainant,'J.O':jo,'S.O':so,'Item':item,'Panel Name':panel,'Qty':qty,
      'Complaint Description':description,'Person Responsible':'','Investigation':'','Status':'Open',
      'Created At':now,'Updated At':now,'Items JSON':JSON.stringify([{Item:item,'Panel Name':panel,Qty:qty,'Complaint Description':description}]),
      'Attachment URL':attachments[0]&&attachments[0].url||urls[0]||'','Attachments JSON':JSON.stringify(attachments),'Submitted By Username':'Google Form',
      'Google Form Response Key':key
    };
    target.appendRow(headers.map(h=>record[h]===undefined?'':record[h]));
    invalidateComplaintCache_();
    return true;
  }finally{lock.releaseLock();}
}

function startReworkAttachmentUpload(fileName,mimeType,fileSize,joNumber,soNumber){
 const name=String(fileName||'picture').trim(),mime=String(mimeType||''),size=Number(fileSize||0),jo=String(joNumber||'').trim(),so=String(soNumber||'').trim();
 if(!name||!size||size>200*1024*1024)throw new Error('Invalid picture name or size. Maximum picture size is 200 MB.');
 if(!/^image\/(jpeg|png|gif|webp)$/.test(mime))throw new Error('Only JPG, PNG, GIF, and WEBP pictures are allowed.');
 if(!jo||!so)throw new Error('J.O. and S.O. are required before uploading pictures.');
 const clean=value=>String(value||'').replace(/[\\/:*?"<>|#%{}~&]/g,'-').replace(/\s+/g,' ').trim().slice(0,80)||'Not Set';
 const rootName='QAQC Rework Attachments',roots=DriveApp.getFoldersByName(rootName),root=roots.hasNext()?roots.next():DriveApp.createFolder(rootName);
 const stamp=Utilities.formatDate(new Date(),Session.getScriptTimeZone(),'yyyyMMdd-HHmmss'),folderName='JO '+clean(jo)+' - SO '+clean(so)+' - Picture '+stamp+'-'+Utilities.getUuid().slice(0,6);
 const pictureFolder=root.createFolder(folderName),metadata={name:name,mimeType:mime,parents:[pictureFolder.getId()]};
 const response=UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,mimeType,webViewLink',{
  method:'post',contentType:'application/json; charset=UTF-8',payload:JSON.stringify(metadata),
  headers:{Authorization:'Bearer '+ScriptApp.getOAuthToken(),'X-Upload-Content-Type':mime,'X-Upload-Content-Length':String(size)},
  muteHttpExceptions:true,followRedirects:false
 });
 const code=response.getResponseCode(),headers=response.getHeaders(),sessionUrl=headers.Location||headers.location||'';
 if(code!==200||!sessionUrl)throw new Error('Google Drive could not start the Rework picture upload. HTTP '+code+'.');
 const token=Utilities.getUuid().replace(/-/g,'');CacheService.getScriptCache().put('rework_upload_'+token,sessionUrl,3600);
 return {ok:true,uploadToken:token,folderName:folderName};
}
function uploadReworkAttachmentChunk(uploadToken,base64Chunk,start,end,total,mimeType){
 const token=String(uploadToken||''),sessionUrl=CacheService.getScriptCache().get('rework_upload_'+token);
 if(!sessionUrl)throw new Error('Rework picture upload session expired. Please select the pictures again.');
 const from=Number(start),to=Number(end),size=Number(total),mime=String(mimeType||'');
 if(!isFinite(from)||!isFinite(to)||!isFinite(size)||from<0||to<=from||to>size||to-from>8*1024*1024)throw new Error('Invalid picture upload chunk range.');
 const bytes=Utilities.base64Decode(String(base64Chunk||''));
 if(bytes.length!==to-from)throw new Error('Picture chunk size did not match the requested range.');
 const response=UrlFetchApp.fetch(sessionUrl,{method:'put',contentType:mime,payload:bytes,headers:{'Content-Range':'bytes '+from+'-'+(to-1)+'/'+size},muteHttpExceptions:true,followRedirects:false});
 const code=response.getResponseCode();if(code===308)return {ok:true,done:false};
 if(code===200||code===201){const file=JSON.parse(response.getContentText()||'{}');CacheService.getScriptCache().remove('rework_upload_'+token);if(!file.id)throw new Error('Google Drive completed the picture upload but did not return a file ID.');const uploadedFile=DriveApp.getFileById(file.id);uploadedFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK,DriveApp.Permission.VIEW);file.webViewLink=uploadedFile.getUrl();return {ok:true,done:true,file:file}}
 throw new Error('Google Drive Rework picture upload failed. HTTP '+code+': '+response.getContentText().slice(0,300));
}





/**
 * Google Form -> PDI Monitoring integration.
 * Response tab is discovered by its exact header set so no guessed GID is required.
 */
function isGoogleFormPdiResponseSheet_(sheet){
 if(!sheet||sheet.getLastColumn()<1)return false;
 const headers=sheet.getRange(1,1,1,sheet.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
 const required=['Timestamp','Company','Requestor Email','Requestor Name','J.O Number','S.O Number','Client','Date of PDI','Time','Representative Name','Contact Number','Comments or Special Requests'];
 return required.every(name=>headers.includes(name)) &&
   (headers.includes('Scope of Inspection')||headers.includes('Comments or Special Requests'));
}
function findGoogleFormPdiResponseSheet_(ss){
 const matches=ss.getSheets().filter(isGoogleFormPdiResponseSheet_);
 if(matches.length>1)throw new Error('More than one PDI Google Form response tab was found. Keep only one tab with the PDI response headers.');
 return matches[0]||null;
}
function ensureGoogleFormPdiTrigger_(){
 const triggers=ScriptApp.getProjectTriggers();
 const matching=triggers.filter(t=>t.getHandlerFunction()==='handleGoogleFormPdiSubmit_');
 if(!matching.length)ScriptApp.newTrigger('handleGoogleFormPdiSubmit_').forSpreadsheet(DATABASE_ID).onFormSubmit().create();
 matching.slice(1).forEach(t=>ScriptApp.deleteTrigger(t));
}
function handleGoogleFormPdiSubmit_(event){
 if(!event||!event.range)return;
 const source=event.range.getSheet();
 if(!isGoogleFormPdiResponseSheet_(source))return;
 importGoogleFormPdiRow_(source,event.range.getRow());
}
function importGoogleFormPdiRequests_(){
 const ss=SpreadsheetApp.openById(DATABASE_ID),source=findGoogleFormPdiResponseSheet_(ss);
 if(!source)throw new Error('PDI Google Form response tab was not found. Check that the linked response sheet contains the PDI form headers, including Scope of Inspection.');
 let imported=0;
 for(let row=2;row<=source.getLastRow();row++)if(importGoogleFormPdiRow_(source,row))imported++;
 return {ok:true,imported:imported,sourceSheet:source.getName(),sourceGid:source.getSheetId(),sourceRows:Math.max(0,source.getLastRow()-1)};
}
function syncGoogleFormPdiRequestsNow(){
 ensureGoogleFormPdiTrigger_();
 return importGoogleFormPdiRequests_();
}
function importGoogleFormPdiRow_(source,rowNumber){
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const responseHeaders=source.getRange(1,1,1,source.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
  const values=source.getRange(rowNumber,1,1,source.getLastColumn()).getValues()[0];
  const pick=(...names)=>{for(const name of names){const i=responseHeaders.indexOf(name);if(i>=0)return values[i];}return '';};
  const timestamp=pick('Timestamp');if(!timestamp)return false;
  const ss=SpreadsheetApp.openById(DATABASE_ID),target=ss.getSheetByName(PDI_SHEET);
  if(!target)throw new Error('PDI Monitoring sheet is missing. Run Prepare Database first.');
  const tracking=ensurePdiTrackingColumns_(target),headers=tracking.headers;
  const key='GID-'+source.getSheetId()+'-ROW-'+rowNumber,keyCol=headers.indexOf('Google Form Response Key')+1;
  if(keyCol<1)throw new Error('PDI Google Form Response Key column is missing.');
  if(target.getLastRow()>1){
   const existing=target.getRange(2,keyCol,target.getLastRow()-1,1).getDisplayValues().flat();
   if(existing.includes(key))return false;
  }
  const company=String(pick('Company')||'').trim().toUpperCase();
  const email=String(pick('Requestor Email')||'').trim();
  const name=String(pick('Requestor Name')||'').trim();
  const jo=String(pick('J.O Number','J.O')||'').trim();
  const so=String(pick('S.O Number','S.O')||'').trim();
  const client=String(pick('Client')||'').trim();
  const pdiDate=pick('Date of PDI'),time=pick('Time');
  if(!['GEMCOR','GPI'].includes(company))throw new Error('Invalid Company in PDI Google Form response row '+rowNumber+'.');
  if(!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!name||!jo||!so||!client||!pdiDate||!time)
   throw new Error('Required PDI request information is missing or invalid in Google Form response row '+rowNumber+'.');
  const requestDate=timestamp instanceof Date?Utilities.formatDate(timestamp,'Asia/Manila','yyyy-MM-dd'):Utilities.formatDate(new Date(timestamp),'Asia/Manila','yyyy-MM-dd');
  const dateValue=pdiDate instanceof Date?Utilities.formatDate(pdiDate,'Asia/Manila','yyyy-MM-dd'):String(pdiDate).trim();
  const timeValue=time instanceof Date?Utilities.formatDate(time,'Asia/Manila','HH:mm'):String(time).trim();
  const referenceNo=nextPdiReferenceNo_(target,headers,requestDate);
  const record={
   "Requestor's Email":email,"Requestor's Name":name,Company:company,'J.O':jo,'S.O':so,Client:client,
   'Date of PDI':dateValue,Time:timeValue,'Representative Name':String(pick('Representative Name')||'').trim(),
   'Contact Number':String(pick('Contact Number')||'').trim(),'Scope of Inspection':String(pick('Scope of Inspection')||'').trim(),
   'Comments or Special Request':String(pick('Comments or Special Requests','Comments or Special Request')||'').trim(),
   'QC in Charge':'',Status:'Pending',Remarks:'','PDI Reference No':referenceNo,'Date of Request':requestDate,
   'Request Type':'With Request','Google Form Response Key':key
  };
  target.appendRow(headers.map(h=>record[h]===undefined?'':record[h]));
  try{CacheService.getScriptCache().remove('qaqc_module_v3_PDI_Monitoring');}catch(e){}
  return true;
 }finally{lock.releaseLock();}
}

function normalizePdiRequestDate_(value,fallbackDate){
 const normalize=value=>{
  if(value instanceof Date&&!isNaN(value.getTime()))return Utilities.formatDate(value,'Asia/Manila','yyyy-MM-dd');
  const raw=String(value||'').trim();
  if(/^\d{4}-\d{2}-\d{2}$/.test(raw))return raw;
  if(raw){
   const m=raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
   if(m)return m[3]+'-'+String(m[1]).padStart(2,'0')+'-'+String(m[2]).padStart(2,'0');
   const parsed=new Date(raw);
   if(!isNaN(parsed.getTime()))return Utilities.formatDate(parsed,'Asia/Manila','yyyy-MM-dd');
  }
  return '';
 };
 return normalize(value)||normalize(fallbackDate)||Utilities.formatDate(new Date(),'Asia/Manila','yyyy-MM-dd');
}
function nextPdiReferenceNoFromValues_(referenceValues,requestDate){
 const dateKey=normalizePdiRequestDate_(requestDate).replace(/-/g,'');
 const year=dateKey.slice(0,4);
 let sequence=0;
 (referenceValues||[]).forEach(value=>{
  const ref=String(Array.isArray(value)?value[0]:value||'').trim();
  const match=ref.match(/^PDI-(\d{8})-(\d{3})$/i);
  if(match&&match[1].slice(0,4)===year)sequence=Math.max(sequence,Number(match[2])||0);
 });
 return 'PDI-'+dateKey+'-'+String(sequence+1).padStart(3,'0');
}
function nextPdiReferenceNo_(sh,headers,requestDate){
 const refCol=headers.indexOf('PDI Reference No')+1;
 if(refCol<1)throw new Error('PDI Reference No column is missing.');
 const lastRow=sh.getLastRow();
 const refs=lastRow>1?sh.getRange(2,refCol,lastRow-1,1).getDisplayValues():[];
 return nextPdiReferenceNoFromValues_(refs,requestDate);
}
function ensurePdiTrackingColumns_(sh){
 let headers=sh.getRange(1,1,1,Math.max(sh.getLastColumn(),1)).getDisplayValues()[0].map(v=>String(v||'').trim());
 let schemaChanged=false;
 ['Company','PDI Reference No','Date of Request','Request Type',"Requestor's Salutation",'Decision Reason','Rescheduled Date','Rescheduled Time','Google Form Response Key'].forEach(name=>{
  if(!headers.includes(name)){
   const newCol=sh.getLastColumn()+1;
   sh.getRange(1,newCol).setValue(name).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');
   headers.push(name);
   schemaChanged=true;
  }
 });
 const refCol=headers.indexOf('PDI Reference No')+1;
 const dateCol=headers.indexOf('Date of Request')+1;
 const pdiDateCol=headers.indexOf('Date of PDI')+1;
 const lastRow=sh.getLastRow();
 const rowCount=Math.max(0,lastRow-1);
 const refs=rowCount?sh.getRange(2,refCol,rowCount,1).getDisplayValues():[];
 const requestDates=rowCount?sh.getRange(2,dateCol,rowCount,1).getValues():[];
 const pdiDates=rowCount&&pdiDateCol>0?sh.getRange(2,pdiDateCol,rowCount,1).getValues():[];
 const pending=[];
 const maxByYear={};
 for(let i=0;i<refs.length;i++){
  const current=String(refs[i][0]||'').trim();
  const valid=current.match(/^PDI-(\d{8})-(\d{3})$/i);
  if(valid){
   const yr=valid[1].slice(0,4);
   maxByYear[yr]=Math.max(maxByYear[yr]||0,Number(valid[2])||0);
  }else{
   const date=normalizePdiRequestDate_(requestDates[i]&&requestDates[i][0],pdiDates[i]&&pdiDates[i][0]);
   pending.push({index:i,date:date});
  }
 }
 pending.sort((a,b)=>a.date.localeCompare(b.date)||a.index-b.index);
 pending.forEach(item=>{
  const dateKey=item.date.replace(/-/g,'');
  const yr=dateKey.slice(0,4);
  maxByYear[yr]=(maxByYear[yr]||0)+1;
  refs[item.index][0]='PDI-'+dateKey+'-'+String(maxByYear[yr]).padStart(3,'0');
 });
 const refsChanged=pending.length>0;
 if(refsChanged)sh.getRange(2,refCol,refs.length,1).setValues(refs);
 if(schemaChanged||refsChanged){
  try{CacheService.getScriptCache().remove('qaqc_module_v3_PDI_Monitoring');}catch(e){}
 }
 return {headers:headers,lastSequence:0};
}
function submitPdiRequest(payload){
 const required=["Requestor's Email","Requestor's Name",'Company','J.O','S.O','Client','Date of PDI','Time'];
 if(!payload||typeof payload!=='object')throw new Error('Please complete the PDI request form.');
 required.forEach(k=>{if(!String(payload[k]||'').trim())throw new Error(k+' is required.');});
 const email=String(payload["Requestor's Email"]).trim();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error('Please enter a valid requestor email address.');
 const date=String(payload['Date of PDI']).trim(),time=String(payload.Time).trim();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date))throw new Error('Please select a valid Date of PDI.');
 if(!/^\d{2}:\d{2}$/.test(time))throw new Error('Please select a valid inspection time.');
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(PDI_SHEET);
  if(!sh)throw new Error('PDI Monitoring database is not prepared. Please contact QA/QC.');
  const tracking=ensurePdiTrackingColumns_(sh);
  const requestDate=Utilities.formatDate(new Date(),'Asia/Manila','yyyy-MM-dd');
  const referenceNo=nextPdiReferenceNo_(sh,tracking.headers,requestDate),editToken=Utilities.getUuid();
  const record=Object.assign({},payload,{'PDI Reference No':referenceNo,'Date of Request':requestDate,'Request Type':'With Request','QC in Charge':'',Status:'Pending',Remarks:''});
  sh.appendRow(tracking.headers.map(h=>record[h]===undefined?'':record[h]));
  CacheService.getScriptCache().put('qaqc_pdi_edit_'+referenceNo,editToken,21600);
  try{CacheService.getScriptCache().remove('qaqc_module_v3_PDI_Monitoring');}catch(e){}
  return {ok:true,referenceNo:referenceNo,editToken:editToken,message:'Your PDI request has been submitted successfully. Reference No: '+referenceNo};
 }finally{lock.releaseLock();}
}

function updatePdiRequest(payload,referenceNo,editToken){
 if(!payload||typeof payload!=='object')throw new Error('Please complete the PDI request form.');
 const ref=String(referenceNo||'').trim(),token=String(editToken||'').trim();
 if(!ref||!token||CacheService.getScriptCache().get('qaqc_pdi_edit_'+ref)!==token)throw new Error('This PDI request can no longer be edited from this session.');
 const required=["Requestor's Email","Requestor's Name",'Company','J.O','S.O','Client','Date of PDI','Time'];
 required.forEach(k=>{if(!String(payload[k]||'').trim())throw new Error(k+' is required.');});
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(payload["Requestor's Email"]).trim()))throw new Error('Please enter a valid requestor email address.');
 if(!['GEMCOR','GPI'].includes(String(payload.Company).trim().toUpperCase()))throw new Error('Please select GEMCOR or GPI.');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(String(payload['Date of PDI']).trim()))throw new Error('Please select a valid Date of PDI.');
 if(!/^\d{2}:\d{2}$/.test(String(payload.Time).trim()))throw new Error('Please select a valid inspection time.');
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(PDI_SHEET);if(!sh)throw new Error('PDI Monitoring database is not prepared.');
  const tracking=ensurePdiTrackingColumns_(sh),refCol=tracking.headers.indexOf('PDI Reference No');if(refCol<0)throw new Error('PDI reference column is missing.');
  const rows=sh.getDataRange().getValues();let row=-1;for(let i=1;i<rows.length;i++)if(String(rows[i][refCol]||'').trim()===ref){row=i+1;break;}
  if(row<0)throw new Error('PDI request not found. Refresh the history and try again.');
  const allowed=["Requestor's Email","Requestor's Name","Requestor's Salutation",'Company','J.O','S.O','Client','Date of PDI','Time','Representative Name','Contact Number','Scope of Inspection','Comments or Special Request'];
  allowed.forEach(name=>{const col=tracking.headers.indexOf(name);if(col>=0)sh.getRange(row,col+1).setValue(payload[name]||'');});
  const col=tracking.headers.indexOf('Updated At');if(col>=0)sh.getRange(row,col+1).setValue(new Date());
  CacheService.getScriptCache().remove('qaqc_module_v3_PDI_Monitoring');
  return {ok:true,referenceNo:ref,message:'PDI request updated successfully.'};
 }finally{lock.releaseLock();}
}

function buildPdiDecisionEmailHtml_(plainText){
 const escapeHtml=value=>String(value==null?'':value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
 const lines=String(plainText||'').split(/\r?\n/);
 let html='<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:#222;">',inList=false;
 const closeList=()=>{if(inList){html+='</ul>';inList=false;}};
 lines.forEach((line,index)=>{
  const value=String(line||'').trim();
  if(!value){closeList();return;}
  if(index===0&&/^Good day,/i.test(value)){html+='<p style="margin:0 0 18px;">'+escapeHtml(value)+'</p>';return;}
  if(value==='Request Details:'||value==='New PDI Schedule:'){
   closeList();html+='<p style="margin:18px 0 6px;"><strong>'+escapeHtml(value)+'</strong></p>';return;
  }
  const match=value.match(/^(PDI Ref\. No\.|J\.O Number|S\.O Number|Client|Assigned QC In Charge|Date|Time):\s*(.*)$/);
  if(match){
   if(!inList){html+='<ul style="margin:0 0 16px;padding-left:24px;">';inList=true;}
   html+='<li style="margin:2px 0;"><strong>'+escapeHtml(match[1])+':</strong> '+escapeHtml(match[2])+'</li>';return;
  }
  closeList();
  if(value.startsWith('Reason for Declining:')){
   const parts=value.split(/:(.*)/s);html+='<p style="margin:12px 0;"><strong>Reason for Declining:</strong> '+escapeHtml((parts[1]||'').trim())+'</p>';return;
  }
  if(value==='Best regards,'){html+='<p style="margin:22px 0 0;">Best regards,</p>';return;}
  if(value==='QA/QC Department'){html+='<p style="margin:0;"><strong>QA/QC Department</strong></p>';return;}
  const statusLine=value.match(/^(.*?has been )(APPROVED|DECLINED|RESCHEDULED)([.!]?)$/i);
  if(statusLine){html+='<p style="margin:0 0 14px;">'+escapeHtml(statusLine[1])+'<strong>'+escapeHtml(statusLine[2].toUpperCase())+'</strong>'+escapeHtml(statusLine[3])+'</p>';return;}
  html+='<p style="margin:0 0 14px;">'+escapeHtml(value)+'</p>';
 });
 closeList();
 html+='</div>';
 return html;
}

function updatePdiStatusAndNotify(referenceNo,decisionData,requestHtml){
 const ref=String(referenceNo||'').trim(),data=decisionData||{},status=String(data.status||'').trim();
 if(!ref)throw new Error('Missing PDI reference number.');
 if(!['Pending','Approved','Declined','Rescheduled'].includes(status))throw new Error('Select a valid PDI decision.');
 if(status==='Approved'&&!String(data.qcInCharge||'').trim())throw new Error('Assigned QC In Charge is required.');
 if(status==='Declined'&&!String(data.reason||'').trim())throw new Error('Reason for Declining is required.');
 if(status==='Rescheduled'){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(String(data.newDate||'')))throw new Error('Select a valid new PDI date.');
  if(!/^\d{2}:\d{2}$/.test(String(data.newTime||'')))throw new Error('Select a valid new PDI time.');
 }
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(PDI_SHEET);if(!sh)throw new Error('PDI Monitoring database is not prepared.');
  const tracking=ensurePdiTrackingColumns_(sh),headers=tracking.headers,refCol=headers.indexOf('PDI Reference No');
  if(refCol<0)throw new Error('PDI Reference No column is missing.');
  const rows=sh.getDataRange().getDisplayValues();let row=-1;
  for(let i=1;i<rows.length;i++)if(String(rows[i][refCol]||'').trim()===ref){row=i+1;break;}
  if(row<0)throw new Error('PDI request not found. Refresh and try again.');
  const get=name=>{const c=headers.indexOf(name);return c<0?'':String(rows[row-1][c]||'').trim();};
  const requestType=get('Request Type').toLowerCase(),email=get("Requestor's Email"),name=get("Requestor's Name");
  const isWithout=requestType==='without request';
  const shouldEmail=status!=='Pending'&&!isWithout&&!!email;
  if(shouldEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error('The requestor email address is invalid.');
  if(shouldEmail&&!String(requestHtml||'').startsWith('<!DOCTYPE html>'))throw new Error('Unable to prepare the PDI Request PDF attachment. Please try again.');
  const jo=get('J.O'),so=get('S.O'),client=get('Client'),qc=String(data.qcInCharge||'').trim();
  const firstName=(name||'Requestor').trim().split(/\s+/)[0]||'Requestor';
  const greeting="Good day, Ma'am/Sir "+firstName+'!';
  let subject='',body='';
  if(status==='Approved'){
   subject='PDI Request Approved – '+ref;
   body=greeting+'\n\nWe are pleased to inform you that your Pre-Delivery Inspection (PDI) Request has been APPROVED.\n\nRequest Details:\nPDI Ref. No.: '+ref+'\nJ.O Number: '+jo+'\nS.O Number: '+so+'\nClient: '+client+'\nAssigned QC In Charge: '+qc+'\n\nPlease be guided accordingly and coordinate with the assigned QC personnel for the inspection.\nAttached is the approved PDI Request Form for your reference.\n\nBest regards,\nQA/QC Department';
  }else if(status==='Declined'){
   subject='PDI Request Declined – '+ref;
   body=greeting+'\n\nWe regret to inform you that your Pre-Delivery Inspection (PDI) Request has been DECLINED.\n\nRequest Details:\nPDI Ref. No.: '+ref+'\nJ.O Number: '+jo+'\nS.O Number: '+so+'\nClient: '+client+'\n\nReason for Declining: '+String(data.reason||'').trim()+'\n\nPlease take note of the remarks provided and coordinate with the concerned personnel for the necessary action.\nAttached is the PDI Request Form indicating the declined status for your reference.\n\nBest regards,\nQA/QC Department';
  }else if(status==='Rescheduled'){
   subject='PDI Request Rescheduled – '+ref;
   const newDate=String(data.newDate||''),newTime=String(data.newTime||'');
   body=greeting+'\n\nPlease be informed that your Pre-Delivery Inspection (PDI) Request has been RESCHEDULED.\n\nRequest Details:\nPDI Ref. No.: '+ref+'\nJ.O Number: '+jo+'\nS.O Number: '+so+'\nClient: '+client+'\n\nNew PDI Schedule:\nDate: '+newDate+'\nTime: '+newTime+'\n\nKindly take note of the revised inspection schedule and make the necessary arrangements.\nAttached is the updated PDI Request Form indicating the rescheduled status.\n\nBest regards,\nQA/QC Department';
  }
  if(shouldEmail){
   const pdf=HtmlService.createHtmlOutput(String(requestHtml)).getBlob().getAs(MimeType.PDF).setName('PDI Request - '+ref+' - '+status+'.pdf');
   MailApp.sendEmail({to:email,subject:subject,body:body,htmlBody:buildPdiDecisionEmailHtml_(body),attachments:[pdf],name:'QA/QC Department'});
  }
  const set=(key,value)=>{const c=headers.indexOf(key);if(c>=0)sh.getRange(row,c+1).setValue(value);};
  set('Status',status);
  if(status==='Approved')set('QC in Charge',qc);
  if(status==='Declined')set('Decision Reason',String(data.reason||'').trim());
  if(status==='Rescheduled'){set('Date of PDI',String(data.newDate));set('Time',String(data.newTime));set('Rescheduled Date',String(data.newDate));set('Rescheduled Time',String(data.newTime));}
  const updated=headers.indexOf('Updated At');if(updated>=0)sh.getRange(row,updated+1).setValue(new Date());
  CacheService.getScriptCache().remove('qaqc_module_v3_PDI_Monitoring');
  return {ok:true,referenceNo:ref,emailSent:shouldEmail,message:shouldEmail?'PDI decision saved and email sent to the requestor.':(isWithout?'PDI decision saved. No email was sent for a manually recorded entry.':'PDI decision saved. No requestor email is available, so no email was sent.')};
 }finally{lock.releaseLock();}
}

function updatePdiMonitoringRecord(referenceNo,payload){
 const ref=String(referenceNo||'').trim();if(!ref||!payload||typeof payload!=='object')throw new Error('Missing PDI reference or update data.');
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(PDI_SHEET);if(!sh)throw new Error('PDI Monitoring database is not prepared.');
  const tracking=ensurePdiTrackingColumns_(sh),headers=tracking.headers,refCol=headers.indexOf('PDI Reference No');
  if(refCol<0)throw new Error('PDI Reference No column is missing.');
  const rows=sh.getDataRange().getDisplayValues();let row=-1;
  for(let i=1;i<rows.length;i++)if(String(rows[i][refCol]||'').trim()===ref){row=i+1;break;}
  if(row<0)throw new Error('PDI request not found. Refresh and try again.');
  const allowed=["Requestor's Email","Requestor's Name",'Company','J.O','S.O','Client','Date of PDI','Time','Representative Name','Contact Number','Scope of Inspection','Comments or Special Request','QC in Charge','Status','Remarks'];
  const email=String(payload["Requestor's Email"]||'').trim();
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error('Please enter a valid requestor email address.');
  if(payload.Company&&!['GEMCOR','GPI'].includes(String(payload.Company).trim().toUpperCase()))throw new Error('Please select GEMCOR or GPI.');
  allowed.forEach(key=>{const col=headers.indexOf(key);if(col>=0&&Object.prototype.hasOwnProperty.call(payload,key))sh.getRange(row,col+1).setValue(payload[key]||'');});
  const updatedCol=headers.indexOf('Updated At');if(updatedCol>=0)sh.getRange(row,updatedCol+1).setValue(new Date());
  CacheService.getScriptCache().remove('qaqc_module_v3_PDI_Monitoring');
  return {ok:true,referenceNo:ref,message:'PDI monitoring record updated successfully.'};
 }finally{lock.releaseLock();}
}

function saveManualPdiRequest(payload){
 if(!payload||typeof payload!=='object')throw new Error('Please complete the manual PDI request form.');
 if(String(payload.Company||'').trim()&&!['GEMCOR','GPI'].includes(String(payload.Company).trim().toUpperCase()))throw new Error('Please select GEMCOR or GPI.');
 if(String(payload['Date of PDI']||'').trim()&&!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(payload['Date of PDI']).trim()))throw new Error('Please enter a valid Date of PDI.');
 if(String(payload.Time||'').trim()&&!/^\\d{2}:\\d{2}$/.test(String(payload.Time).trim()))throw new Error('Please enter a valid inspection time.');
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(PDI_SHEET);
  if(!sh)throw new Error('PDI Monitoring database is not prepared. Please contact QA/QC.');
  const tracking=ensurePdiTrackingColumns_(sh);
  const requestDate=Utilities.formatDate(new Date(),'Asia/Manila','yyyy-MM-dd');
  const referenceNo=nextPdiReferenceNo_(sh,tracking.headers,requestDate);
  const record=Object.assign({},payload,{"Requestor's Email":'','PDI Reference No':referenceNo,'Date of Request':requestDate,'Request Type':'Without Request','QC in Charge':'',Status:'Pending',Remarks:'Manually recorded by QA/QC'});
  sh.appendRow(tracking.headers.map(h=>record[h]===undefined?'':record[h]));
  try{CacheService.getScriptCache().remove('qaqc_module_v3_PDI_Monitoring')}catch(e){}
  return {ok:true,referenceNo:referenceNo,message:'Manual PDI request saved as Without Request. Reference No: '+referenceNo};
 }finally{lock.releaseLock();}
}
function deletePdiRequest(referenceNo){
 const ref=String(referenceNo||'').trim();if(!ref)throw new Error('Missing PDI Reference No.');
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(PDI_SHEET);
  if(!sh||sh.getLastRow()<2)throw new Error('PDI request was not found.');
  const tracking=ensurePdiTrackingColumns_(sh),refCol=tracking.headers.indexOf('PDI Reference No');
  if(refCol<0)throw new Error('PDI Reference No column is missing.');
  const rows=sh.getDataRange().getDisplayValues();let row=-1;
  for(let i=1;i<rows.length;i++)if(String(rows[i][refCol]||'').trim()===ref){row=i+1;break;}
  if(row<0)throw new Error('PDI request was not found. Refresh and try again.');
  sh.deleteRow(row);
  try{CacheService.getScriptCache().remove('qaqc_module_v3_PDI_Monitoring');}catch(e){}
  return {ok:true,recordId:ref,message:'PDI request deleted.'};
 }finally{lock.releaseLock();}
}

function getPdiRecords_(searchText){
 const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(PDI_SHEET);
 if(!sh)return {ok:true,records:[],fields:PDI_HEADERS};
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 let tracking;
 try{tracking=ensurePdiTrackingColumns_(sh);}finally{lock.releaseLock();}
 if(sh.getLastRow()<2)return {ok:true,records:[],fields:PDI_HEADERS};
 const headers=tracking.headers;
 const records=sh.getRange(2,1,sh.getLastRow()-1,sh.getLastColumn()).getValues().map(row=>{
  const rec={};
  headers.forEach((name,i)=>rec[name]=name==='Time'?formatPdiTimeCell_(row[i]):formatCell_(row[i]));
  if(!rec.Status)rec.Status='Pending';
  return rec;
 });
 const q=String(searchText||'').trim().toLowerCase();
 return {ok:true,records:q?records.filter(rec=>Object.values(rec).some(v=>String(v||'').toLowerCase().includes(q))):records,fields:PDI_HEADERS};
}

function getComplaintRecords_(searchText){
 const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(COMPLAINT_SHEET);
 if(!sh||sh.getLastRow()<2)return {ok:true,records:[],fields:COMPLAINT_HEADERS};
 const headers=ensureComplaintSchema_(sh);
 const records=sh.getRange(2,1,sh.getLastRow()-1,sh.getLastColumn()).getValues().map(row=>{const rec={};headers.forEach((h,i)=>rec[h]=formatCell_(row[i]));if(!rec.Status)rec.Status='Open';return rec;});
 const q=String(searchText||'').trim().toLowerCase();
 return {ok:true,records:q?records.filter(rec=>Object.values(rec).some(v=>String(v||'').toLowerCase().includes(q))):records,fields:COMPLAINT_HEADERS};
}
function updateComplaintStatus(id,status,personResponsible,investigation){
 const key=String(id||'').trim(),next=String(status||'').trim();
 if(!key)throw new Error('Missing Complaint ID.');
 if(!['Open','In Progress','Closed'].includes(next))throw new Error('Invalid complaint status.');
 const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(COMPLAINT_SHEET);
 if(!sh||sh.getLastRow()<2)throw new Error('Complaint record was not found.');
 const headers=ensureComplaintSchema_(sh),data=sh.getDataRange().getValues(),idCol=headers.indexOf('Complaint ID');
 let row=-1;for(let i=1;i<data.length;i++)if(String(data[i][idCol]).trim()===key){row=i+1;break;}
 if(row<0)throw new Error('Complaint record was not found. Refresh and try again.');
 [['Status',next],['Person Responsible',String(personResponsible||'').trim()],['Investigation',String(investigation||'').trim()],['Updated At',new Date()]].forEach(([name,value])=>{const col=headers.indexOf(name);if(col>=0)sh.getRange(row,col+1).setValue(value);});
 invalidateModuleCache_('Complaint Monitoring');
 return {ok:true,recordId:key,message:'Complaint updated.'};
}

function updateComplaintAssignment(id,personResponsible,control,investigation){
 const key=String(id||'').trim();
 if(!key)throw new Error('Missing Complaint ID.');
 const person=String(personResponsible||'').trim(),controlValue=String(control||'').trim(),details=String(investigation||'').trim();
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(COMPLAINT_SHEET);
  if(!sh||sh.getLastRow()<2)throw new Error('Complaint record was not found.');
  const headers=ensureComplaintSchema_(sh),data=sh.getDataRange().getValues(),idCol=headers.indexOf('Complaint ID');
  let row=-1;for(let i=1;i<data.length;i++)if(String(data[i][idCol]).trim()===key){row=i+1;break}
  if(row<0)throw new Error('Complaint record was not found. Refresh and try again.');
  const personCol=headers.indexOf('Person Responsible'),controlCol=headers.indexOf('Control'),investigationCol=headers.indexOf('Investigation'),updatedCol=headers.indexOf('Updated At');
  if(personCol<0||controlCol<0||investigationCol<0)throw new Error('Complaint assignment columns are missing.');
  sh.getRange(row,personCol+1).setValue(person);
  sh.getRange(row,controlCol+1).setValue(controlValue);
  sh.getRange(row,investigationCol+1).setValue(details);
  if(updatedCol>=0)sh.getRange(row,updatedCol+1).setValue(new Date());
  invalidateComplaintCache_();
  return {ok:true,recordId:key,message:'Person Responsible, Control, and Investigation updated.'};
 }finally{lock.releaseLock();}
}

function deleteComplaint(id){
 const key=String(id||'').trim();if(!key)throw new Error('Missing Complaint ID.');
 const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(COMPLAINT_SHEET);
 if(!sh||sh.getLastRow()<2)throw new Error('Complaint record was not found.');
 const data=sh.getDataRange().getValues(),headers=data[0].map(String),col=headers.indexOf('Complaint ID');
 for(let i=1;i<data.length;i++)if(String(data[i][col]).trim()===key){sh.deleteRow(i+1);invalidateComplaintCache_();return {ok:true,message:'Complaint deleted.'};}
 throw new Error('Complaint record was not found. Refresh and try again.');
}

function getNcrRecords_(searchText){
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(NCR_SHEET);
 if(!sh)return {ok:true,records:[],fields:NCR_HEADERS};
 ensureNcrSchema_(sh);
 if(sh.getLastRow()<2)return {ok:true,records:[],fields:NCR_HEADERS};
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const data=sh.getDataRange().getValues(),headers=data[0].map(String);
  const refCol=headers.indexOf('Reference'),dateCol=headers.indexOf('Date');
  if(refCol<0||dateCol<0)throw new Error('NCR Reference or Date column is missing.');
  const counters={},updates=[];
  for(let i=1;i<data.length;i++){
   const rawDate=data[i][dateCol];let dateKey='';
   if(rawDate instanceof Date&&!isNaN(rawDate.getTime()))dateKey=Utilities.formatDate(rawDate,Session.getScriptTimeZone(),'yyyyMMdd');
   else{
    const value=String(rawDate||'').trim();let m=value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if(m)dateKey=m[1]+m[2]+m[3];
    else{m=value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);if(m)dateKey=m[3]+String(m[1]).padStart(2,'0')+String(m[2]).padStart(2,'0');}
   }
   if(!dateKey)continue;
   counters[dateKey]=(counters[dateKey]||0)+1;
   const expected='NCR-'+dateKey+'-'+String(counters[dateKey]).padStart(3,'0');
   if(String(data[i][refCol]||'').trim()!==expected)updates.push({row:i+1,value:expected});
  }
  updates.forEach(item=>sh.getRange(item.row,refCol+1).setValue(item.value));
  const fresh=sh.getDataRange().getValues();
  const records=fresh.slice(1).map(row=>{const rec={};headers.forEach((h,i)=>rec[h]=formatCell_(row[i]));if(!String(rec.Status||'').trim())rec.Status=String(rec['Date Closed']||'').trim()?'Closed':'Open';return rec;});
  const q=String(searchText||'').trim().toLowerCase();
  return {ok:true,records:q?records.filter(rec=>Object.values(rec).some(v=>String(v||'').toLowerCase().includes(q))):records,fields:NCR_HEADERS};
 }finally{lock.releaseLock()}
}
function nextPunchlistReferenceNo_(sheet,dateIssue){
 const dateKey=reworkRefDateKey_(dateIssue);
 if(!dateKey)throw new Error('Date Issue is required to generate the Punchlist Ref. No.');
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  const headers=sheet.getRange(1,1,1,Math.max(sheet.getLastColumn(),1)).getDisplayValues()[0].map(v=>String(v||'').trim());
  const refIndex=headers.indexOf('Ref. No.');
  if(refIndex<0)throw new Error('Punchlist Ref. No. column is missing.');
  const used=new Set(),last=sheet.getLastRow();
  if(last>1)sheet.getRange(2,refIndex+1,last-1,1).getDisplayValues().forEach(r=>{
   const m=String(r[0]||'').trim().match(/^PL-(\d{6})-(\d+)$/);
   if(m&&m[1]===dateKey)used.add(Number(m[2]));
  });
  let sequence=1;while(used.has(sequence))sequence++;
  return 'PL-'+dateKey+'-'+String(sequence).padStart(3,'0');
 }finally{lock.releaseLock();}
}
function ensurePunchlistReferencesByJO_(sh){
 const lock=LockService.getScriptLock();lock.waitLock(20000);
 try{
  if(!sh)throw new Error('Punchlist sheet is missing.');
  const headers=sh.getRange(1,1,1,Math.max(sh.getLastColumn(),1)).getDisplayValues()[0].map(v=>String(v||'').trim());
  let refIndex=headers.indexOf('Ref. No.');
  if(refIndex<0){refIndex=sh.getLastColumn();sh.getRange(1,refIndex+1).setValue('Ref. No.').setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');headers.push('Ref. No.');}
  const last=sh.getLastRow();if(last<2)return {index:refIndex,next:1};
  const data=sh.getRange(2,1,last-1,sh.getLastColumn()).getValues(),joIndex=headers.indexOf('J.O'),dateIndex=headers.indexOf('Date Issue');
  const usedByDate=new Map(),groups=new Map();
  data.forEach(row=>{
   const ref=String(row[refIndex]||'').trim(),m=ref.match(/^PL-(\d{6})-(\d+)$/);
   if(m){if(!usedByDate.has(m[1]))usedByDate.set(m[1],new Set());usedByDate.get(m[1]).add(Number(m[2]));}
  });
  data.forEach((row,i)=>{
   const jo=joIndex>=0?String(row[joIndex]||'').trim():'';const key=jo?'JO:'+jo.toUpperCase():'ROW:'+(i+2);
   if(!groups.has(key))groups.set(key,{rows:[],ref:'',date:dateIndex>=0?row[dateIndex]:''});
   const g=groups.get(key);g.rows.push(i+2);if(!g.ref&&String(row[refIndex]||'').trim())g.ref=String(row[refIndex]).trim();
  });
  groups.forEach(g=>{
   if(!g.ref||/^PL-27-\d+$/.test(g.ref)){
    const dateKey=reworkRefDateKey_(g.date);
    if(!dateKey)throw new Error('Date Issue is required to generate the Punchlist Ref. No.');
    if(!usedByDate.has(dateKey))usedByDate.set(dateKey,new Set());
    const used=usedByDate.get(dateKey);let seq=1;while(used.has(seq))seq++;used.add(seq);
    g.ref='PL-'+dateKey+'-'+String(seq).padStart(3,'0');
   }
   g.rows.forEach(row=>sh.getRange(row,refIndex+1).setValue(g.ref));
  });
  return {index:refIndex,next:1};
 }finally{lock.releaseLock();}
}
function getPunchlistRecords_(searchText){
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(PUNCHLIST_SHEET);
 if(sh&&sh.getLastColumn()>0){const h=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());if(!h.includes('Classification'))sh.getRange(1,sh.getLastColumn()+1).setValue('Classification').setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');}
 if(!sh)return {ok:true,records:[],fields:PUNCHLIST_HEADERS};
 ensurePunchlistReferencesByJO_(sh);
 if(sh.getLastRow()<2)return {ok:true,records:[],fields:PUNCHLIST_HEADERS};
 const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(String);
 const records=sh.getRange(2,1,sh.getLastRow()-1,sh.getLastColumn()).getValues().map(row=>{const o={};headers.forEach((h,i)=>o[h]=formatCell_(row[i]));return o;});
 const q=String(searchText||'').trim().toLowerCase();
 return {ok:true,records:q?records.filter(o=>Object.values(o).some(v=>String(v||'').toLowerCase().includes(q))):records,fields:PUNCHLIST_HEADERS};
}
function savePunchlist_(input){
 if(!input)throw new Error('No punchlist data received.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(PUNCHLIST_SHEET);
 if(!sh)throw new Error('Click Prepare Database first to create the Punchlist Monitoring tab.');
 if(sh.getLastColumn()>0){const existing=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());if(!existing.includes('Classification'))sh.getRange(1,sh.getLastColumn()+1).setValue('Classification').setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');}
 const refInfo=ensurePunchlistReferencesByJO_(sh);
 const id=String(input['Punchlist ID']||'').trim(),now=new Date(),data=sh.getDataRange().getValues(),headers=data[0].map(String);
 let rowIndex=-1;
 if(id)for(let i=1;i<data.length;i++)if(String(data[i][headers.indexOf('Punchlist ID')])===id){rowIndex=i+1;break;}
 const oldRef=rowIndex>0?String(data[rowIndex-1][headers.indexOf('Ref. No.')]||''):'';
 const oldJO=rowIndex>0?String(data[rowIndex-1][headers.indexOf('J.O')]||'').trim().toUpperCase():'';
 const joKey=String(input['J.O']||'').trim().toUpperCase(),joRefRow=joKey?data.find((row,i)=>i>0&&String(row[headers.indexOf('J.O')]||'').trim().toUpperCase()===joKey):null;
 const joRef=joRefRow?String(joRefRow[headers.indexOf('Ref. No.')]||''):'';
 const rec=Object.assign({},input,{'Punchlist ID':id||('PL-'+Utilities.getUuid().slice(0,8).toUpperCase()),'Ref. No.':joRef||(oldJO===joKey?oldRef:'')||nextPunchlistReferenceNo_(sh,input['Date Issue']),'Created At':rowIndex>0?data[rowIndex-1][headers.indexOf('Created At')]:now,'Updated At':now,'Status':String(input.Status||'Open')});
 if(!String(rec['J.O']||'').trim())throw new Error('J.O is required.');
 if(!String(rec.Item||'').trim())throw new Error('Item No. is required.');
 if(!String(rec.Qty||'').trim()||!isFinite(Number(rec.Qty))||Number(rec.Qty)<=0)throw new Error('Qty is required and must be greater than zero.');
 if(!String(rec['Description of Punchlist']||'').trim())throw new Error('Punchlist Description is required.');
 if(!String(rec['Concern Section']||'').trim())throw new Error('Concern Section is required.');
 if(!['A','B','C'].includes(String(rec.Category||'')))throw new Error('Choose Category A, B, or C.');
 if(!['Open','Closed'].includes(String(rec.Status)))throw new Error('Status must be Open or Closed.');
 const out=headers.map(h=>rec[h]===undefined?'':rec[h]);
 if(rowIndex>0)sh.getRange(rowIndex,1,1,out.length).setValues([out]);else sh.appendRow(out);
 invalidateModuleCache_('Punchlist Monitoring');
 return {ok:true,recordId:rec['Punchlist ID'],message:rowIndex>0?'Punchlist updated.':'Punchlist saved.'};
}

function closePunchlist(id,closedBy,closedDate){
 const key=String(id||'').trim(),by=String(closedBy||'').trim(),date=String(closedDate||'').trim();
 if(!key)throw new Error('Missing Punchlist ID.');
 if(!by||!date)throw new Error('Closed By and Close Date are required.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(PUNCHLIST_SHEET);
 if(!sh||sh.getLastRow()<2)throw new Error('Punchlist record was not found.');
 const data=sh.getDataRange().getValues(),headers=data[0].map(String),idCol=headers.indexOf('Punchlist ID');
 if(idCol<0)throw new Error('Punchlist ID column is missing.');
 let row=-1;for(let i=1;i<data.length;i++)if(String(data[i][idCol])===key){row=i+1;break;}
 if(row<0)throw new Error('Punchlist record was not found. Refresh and try again.');
 const set=(name,value)=>{const col=headers.indexOf(name);if(col>=0)sh.getRange(row,col+1).setValue(value)};
 set('Closed By',by);set('Closed Date',date);set('Status','Closed');set('Updated At',new Date());
 invalidateModuleCache_('Punchlist Monitoring');return {ok:true,recordId:key,message:'Punchlist closed.'};
}
function reopenPunchlist(id){
 const key=String(id||'').trim();if(!key)throw new Error('Missing Punchlist ID.');
 const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(PUNCHLIST_SHEET);
 if(!sh||sh.getLastRow()<2)throw new Error('Punchlist record was not found.');
 const data=sh.getDataRange().getValues(),headers=data[0].map(String),idCol=headers.indexOf('Punchlist ID');
 if(idCol<0)throw new Error('Punchlist ID column is missing.');
 let row=-1;for(let i=1;i<data.length;i++)if(String(data[i][idCol])===key){row=i+1;break;}
 if(row<0)throw new Error('Punchlist record was not found. Refresh and try again.');
 ['Closed By','Closed Date'].forEach(name=>{const col=headers.indexOf(name);if(col>=0)sh.getRange(row,col+1).clearContent();});
 const statusCol=headers.indexOf('Status'),updatedCol=headers.indexOf('Updated At');
 if(statusCol>=0)sh.getRange(row,statusCol+1).setValue('Open');if(updatedCol>=0)sh.getRange(row,updatedCol+1).setValue(new Date());
 invalidateModuleCache_('Punchlist Monitoring');return {ok:true,recordId:key,message:'Punchlist reopened.'};
}
function deletePunchlistByJO(jo){
 const jobOrder=String(jo||'').trim();if(!jobOrder)throw new Error('Missing J.O. number.');
 const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(PUNCHLIST_SHEET);
 if(!sh||sh.getLastRow()<2)throw new Error('No punchlist records were found.');
 const data=sh.getDataRange().getValues(),headers=data[0].map(v=>String(v||'').trim()),joCol=headers.indexOf('J.O');
 if(joCol<0)throw new Error('J.O. column is missing from Punchlist Monitoring.');
 const rows=[];for(let i=1;i<data.length;i++)if(String(data[i][joCol]||'').trim()===jobOrder)rows.push(i+1);
 if(!rows.length)throw new Error('No punchlist entries found for J.O. '+jobOrder+'.');
 const deletedCount=rows.length;rows.reverse().forEach(row=>sh.deleteRow(row));invalidateModuleCache_('Punchlist Monitoring');
 return {ok:true,deletedCount,message:'Deleted '+deletedCount+' punchlist entr'+(deletedCount===1?'y':'ies')+' under J.O. '+jobOrder+'.'};
}
function deletePunchlist(id){
 const key=String(id||'').trim();if(!key)throw new Error('Missing Punchlist ID.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(PUNCHLIST_SHEET);
 if(!sh||sh.getLastRow()<2)throw new Error('Punchlist record was not found.');
 const data=sh.getDataRange().getValues(),headers=data[0].map(String),idCol=headers.indexOf('Punchlist ID');
 if(idCol<0)throw new Error('Punchlist ID column is missing.');
 let row=-1;for(let i=1;i<data.length;i++)if(String(data[i][idCol])===key){row=i+1;break;}
 if(row<0)throw new Error('Punchlist record was not found. Refresh and try again.');
 sh.deleteRow(row);invalidateModuleCache_('Punchlist Monitoring');return {ok:true,recordId:key,message:'Punchlist description deleted.'};
}
function saveRecord(moduleName,input) {
  if(moduleName==='NCR Monitoring') return saveNcr_(input);
  if(moduleName==='Complaint Monitoring') return saveComplaint_(input);
  if(moduleName==='Rework Monitoring') return saveReworkCase_(input);
  if(moduleName==='Punchlist Monitoring') return savePunchlist_(input);
  if(moduleName==='Transfer Monitoring') return saveTransfer(input);
  if(moduleName==='J.O Register') return saveJOOverride_(input);
  throw new Error('Unsupported module.');
  if(!input) throw new Error('No record data received.');
  const ss=SpreadsheetApp.openById(DATABASE_ID), sh=ss.getSheetByName(JO_SHEET);
  if(!sh) throw new Error('Click Prepare Database first.');
  const data=sh.getDataRange().getValues(), id=String(input['Record ID']||''), now=new Date();
  let row=-1;
  if(id){for(let i=1;i<data.length;i++)if(String(data[i][0])===id){row=i+1;break;}if(row<0)throw new Error('Record not found. Refresh and try again.');}
  const old=row>0?data[row-1]:null, recordId=id||Utilities.getUuid();
  const out=JO_HEADERS.map(h=>h==='Record ID'?recordId:h==='Created At'?(old?old[1]:now):h==='Updated At'?now:(input[h]??''));
  if(row>0)sh.getRange(row,1,1,out.length).setValues([out]);else sh.appendRow(out);
  return {ok:true,recordId:recordId,message:row>0?'J.O record updated.':'J.O record saved.'};
}


function getExternalJORecords_(searchText) {
  const source=SpreadsheetApp.openById(JO_SOURCE_ID);
  const sourceSheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
  if(!sourceSheet) throw new Error('Could not find source sheet tab gid '+JO_SOURCE_GID+'.');
  const last=sourceSheet.getLastRow();
  if(last<JO_SOURCE_START_ROW) return {ok:true,records:[],fields:JO_OVERRIDE_HEADERS.slice(2)};
  const sourceRows=sourceSheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,14).getDisplayValues();
  const db=SpreadsheetApp.openById(DATABASE_ID), overrideSheet=db.getSheetByName(JO_OVERRIDE_SHEET);
  const saved=overrideSheet&&overrideSheet.getLastRow()>1?overrideSheet.getDataRange().getDisplayValues().slice(1):[];
  const overrides={}; saved.forEach(r=>{if(r[0])overrides[String(r[0])]=r;});

  // Build J.O transfer summaries by S.O. + Item No. (FGTS source has no J.O number).
  // FGTS source rows and internal QC allocations are merged, with cross-source
  // duplicate protection so the same allocation is not counted twice.
  const summaryByJob={};
  const allocationSeenByJob={};
  const ensureSummary=(key)=>{
    if(!summaryByJob[key])summaryByJob[key]={transferred:0,fgts:new Set(),dates:[]};
    if(!allocationSeenByJob[key])allocationSeenByJob[key]=new Set();
    return summaryByJob[key];
  };
  const addAllocation=(key,fgts,qc,qty,date,uniqueHint)=>{
    if(!key) return;
    const summary=ensureSummary(key);
    const fgtsText=String(fgts||'').trim();
    const qcText=String(qc||'').trim().toUpperCase();
    const qtyNum=Number(String(qty||0).replace(/,/g,''))||0;
    const dateText=formatCell_(date);
    // With an FGTS number, dedupe the same FGTS/QC/Qty/finish-date allocation
    // across the external FGTS sheet and internal Transfer Monitoring.
    // Without an FGTS number, keep separate source rows/allocations distinct.
    const identity=fgtsText
      ?JSON.stringify([fgtsText.toUpperCase(),qcText,qtyNum,dateText])
      :JSON.stringify(['NO-FGTS',qcText,qtyNum,dateText,String(uniqueHint||'')]);
    if(allocationSeenByJob[key].has(identity))return;
    allocationSeenByJob[key].add(identity);
    summary.transferred+=qtyNum;
    if(fgtsText)summary.fgts.add(fgtsText);
    if(dateText)summary.dates.push(dateText);
  };

  // External FGTS Monitoring is the primary record source for FGTS allocations.
  // If that spreadsheet has been removed, use its retained QAQC snapshot so
  // the J.O source can continue refreshing independently.
  let fgtsRows=[];
  try{
    const fgtsSS=SpreadsheetApp.openById(FGTS_SOURCE_ID);
    const fgtsSheet=fgtsSS.getSheets().find(s=>s.getSheetId()===FGTS_SOURCE_GID);
    if(!fgtsSheet)throw new Error('Could not find FGTS source sheet tab gid '+FGTS_SOURCE_GID+'.');
    if(fgtsSheet.getLastRow()>=FGTS_SOURCE_START_ROW)
      fgtsRows=fgtsSheet.getRange(FGTS_SOURCE_START_ROW,1,fgtsSheet.getLastRow()-FGTS_SOURCE_START_ROW+1,14).getValues();
  }catch(sourceError){
    const retained=readSourceSnapshot_('FGTS Monitoring');
    if(retained&&retained.records)fgtsRows=retained.records.map(r=>[null,null,r['Date Received'],r['Date Finish'],r['S.O. no.'],r.Client,r['Item no.'],r['Panel Name'],r.Qty,r['FGTS no.'],r['QC-In Charge']]);
    else console.error('J.O source sync could not read FGTS source or its retained snapshot: '+String(sourceError&&sourceError.message||sourceError));
  }
  fgtsRows.forEach((r,i)=>{
    const so=String(r[4]||'').trim(),item=String(r[6]||'').trim();
    if(!so||!item)return;
    if(!String(r[9]||'').trim()&&!String(r[10]||'').trim()&&!String(r[8]||'').trim())return;
    const key=fgtsJobKey_(so,item);
    addAllocation(key,r[9],r[10],r[8],r[3],'FGTS-ROW-'+i);
  });

  // Passed Transfer rows are published into the durable internal FGTS transfer
  // sheet. Include those rows in the J.O summary too, so their quantities,
  // FGTS numbers, and completion dates flow through by S.O. + Item No.
  // addAllocation() deduplicates a row already present in the external FGTS source.
  const derivedFgts=db.getSheetByName(FGTS_TRANSFER_SHEET);
  if(derivedFgts&&derivedFgts.getLastRow()>1){
    const dh=derivedFgts.getRange(1,1,1,derivedFgts.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
    const di=name=>dh.indexOf(name);
    derivedFgts.getRange(2,1,derivedFgts.getLastRow()-1,derivedFgts.getLastColumn()).getValues().forEach((r,i)=>{
      const so=String(r[di('S.O. Number')]||'').trim(),item=String(r[di('Item Number')]||'').trim();
      if(!so||!item)return;
      const fgts=r[di('FGTS Number')],qc=r[di('QC In Charge')],qty=r[di('Allocated Quantity')],finished=r[di('Date Finished')];
      if(!String(fgts||'').trim()&&!String(qc||'').trim()&&!String(qty||'').trim())return;
      addAllocation(fgtsJobKey_(so,item),fgts,qc,qty,finished,'TRANSFER-FGTS-'+String(r[di('Allocation ID')]||i));
    });
  }

  // Include internal allocations as well, but skip any allocation already
  // represented by the same FGTS/QC/Qty/finish-date combination above.
  const transferSheet=db.getSheetByName(TRANSFER_SHEET), allocSheet=db.getSheetByName(ALLOCATION_SHEET);
  // Ensure legacy allocation rows have their parent Transfer Record ID where it
  // can be identified unambiguously. Never fall back to Transfer ID because one
  // Transfer ID may contain multiple item records.
  if(transferSheet&&allocSheet)migrateAllocationRecordIds_(transferSheet,allocSheet);
  const transferRows=transferSheet&&transferSheet.getLastRow()>1
    ?transferSheet.getRange(2,1,transferSheet.getLastRow()-1,TRANSFER_HEADERS.length).getDisplayValues():[];
  const allocHeaders=allocSheet&&allocSheet.getLastRow()>0
    ?allocSheet.getRange(1,1,1,allocSheet.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()):[];
  const allocs=allocSheet&&allocSheet.getLastRow()>1
    ?allocSheet.getRange(2,1,allocSheet.getLastRow()-1,allocSheet.getLastColumn()).getValues():[];
  const allocRecordIdIndex=allocHeaders.indexOf('Transfer Record ID');
  const allocsByRecord={};
  allocs.forEach(a=>{
    const recordId=allocRecordIdIndex>=0?String(a[allocRecordIdIndex]||''):'';
    if(!recordId)return;
    if(!allocsByRecord[recordId])allocsByRecord[recordId]=[];
    allocsByRecord[recordId].push(a);
  });
  const recordIdIndex=TRANSFER_HEADERS.indexOf('Record ID');
  const soIndex=TRANSFER_HEADERS.indexOf('S.O'),itemIndex=TRANSFER_HEADERS.indexOf('Item No.');
  transferRows.forEach(t=>{
    const recordId=String(t[recordIdIndex]||''),linked=allocsByRecord[recordId]||[];
    if(!linked.length)return;
    const so=String(t[soIndex]||'').trim(),item=String(t[itemIndex]||'').trim();
    if(!so||!item)return;
    const key=fgtsJobKey_(so,item);
    linked.forEach((a,i)=>addAllocation(key,a[3],a[2],a[4],a[5],'ALLOC-'+recordId+'-'+i));
  });

  const q=String(searchText||'').trim().toLowerCase(), records=[];
  sourceRows.forEach((r,i)=>{
    const row=JO_SOURCE_START_ROW+i, jo=String(r[0]||'').trim(); if(!jo)return;
    const key='SRC-'+row, qty=Number(String(r[3]||'').replace(/,/g,''))||0;
    const o={'Record ID':key,'CLASSIFICATION':r[6]||'','J.O':jo,'S.O':r[1]||'','Received':joDate_(r[10]),'Delivery Date':joDate_(r[13]),'Client':r[7]||'','Item No.':r[8]||'','Panel Name':r[9]||'','Qty':qty,'Unit':r[4]||'','Transferred':0,'Balance':qty,'FGTS No.':'','Date Served':'','Remarks':'','Status':'Not Served','Timeliness':'Pending'};
    const summary=summaryByJob[fgtsJobKey_(o['S.O'],o['Item No.'])];
    if(summary){
      o.Transferred=summary.transferred;
      o.Balance=Math.max(0,qty-o.Transferred);
      o['FGTS No.']=[...summary.fgts].join(', ');
      summary.dates.sort();
      o['Date Served']=summary.dates.length?summary.dates[summary.dates.length-1]:'';
    }
    if(qty>0&&o.Balance<=0)o.Status='Finished';else if(o.Transferred>0)o.Status='Partial';
    const due=joParseDate_(o['Delivery Date']), served=joParseDate_(o['Date Served']);
    if(served&&due)o.Timeliness=served.getTime()<=due.getTime()?'On Time':'Delayed';
    else o.Timeliness='Pending';
    const ov=overrides[key];
    if(ov)JO_OVERRIDE_HEADERS.slice(2).forEach((h,j)=>{
      const overrideValue=ov[j+2];
      if(h==='FGTS No.'&&String(overrideValue||'').trim()==='-'&&String(o['FGTS No.']||'').trim())return;
      if(h!=='Timeliness'&&overrideValue!==''&&overrideValue!=null)o[h]=overrideValue;
    });
    ['Qty','Transferred','Balance'].forEach(h=>o[h]=Number(String(o[h]||0).replace(/,/g,''))||0);
    // J.O Register Date Completion is item-specific and appears only after
    // the transferred quantity reaches that exact source item's required Qty.
    if((o.Qty<=0||o.Transferred<o.Qty)&&o.Status!=='Finished')o['Date Served']='';
    // If a completion date exists but no FGTS number is linked, show a dash.
    // Preserve any real FGTS number from the live FGTS integration.
    if(String(o['Date Served']||'').trim()&&!String(o['FGTS No.']||'').trim())o['FGTS No.']='-';
    const finalDue=joParseDate_(o['Delivery Date']), finalServed=joParseDate_(o['Date Served']);
    o.Timeliness=finalServed&&finalDue?(finalServed.getTime()<=finalDue.getTime()?'On Time':'Delayed'):'Pending';
    if(!q||Object.values(o).join(' ').toLowerCase().includes(q))records.push(o);
  });
  return {ok:true,records:records,fields:JO_OVERRIDE_HEADERS.slice(2)};
}

/**
 * FGTS Monitoring reads the external FGTS sheet. Classification is looked up
 * from the J.O Register source using S.O + Item No. Source data is not modified.
 */

function syncFGTSTransferAllocations_() {
  // Serialize every rebuild of the derived FGTS allocation sheet. A page read
  // must never trigger a competing rebuild while Transfer saves or the timer
  // trigger is already rebuilding the same sheet.
  const lock=LockService.getScriptLock();
  lock.waitLock(20000);
  try{return syncFGTSTransferAllocationsUnlocked_();}
  finally{lock.releaseLock();}
}

function syncFGTSTransferAllocationsUnlocked_() {
  const ss=SpreadsheetApp.openById(DATABASE_ID),transfer=ss.getSheetByName(TRANSFER_SHEET);
  let target=ss.getSheetByName(FGTS_TRANSFER_SHEET);if(!target)target=ss.insertSheet(FGTS_TRANSFER_SHEET);
  let th=target.getLastColumn()>0?target.getRange(1,1,1,target.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()):[];
  if(!th.length||!th[0]){target.getRange(1,1,1,FGTS_TRANSFER_HEADERS.length).setValues([FGTS_TRANSFER_HEADERS]);target.setFrozenRows(1);target.getRange(1,1,1,FGTS_TRANSFER_HEADERS.length).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');}
  else FGTS_TRANSFER_HEADERS.forEach(h=>{if(!th.includes(h)){const col=target.getLastColumn()+1;target.getRange(1,col).setValue(h).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');th[col-1]=h;}});
  const tHeaders=transfer&&transfer.getLastRow()>0?transfer.getRange(1,1,1,transfer.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()):[],ti=n=>tHeaders.indexOf(n);
  // Transfer Monitoring is the source of truth for every derived FGTS row.
  // Rebuild only from currently Passed parent rows. If a parent is deleted or
  // no longer Passed, its derived row must disappear instead of being retained
  // as an orphan snapshot. Original FGTS source rows live elsewhere and are
  // never modified by this projection rebuild.
  const out=[],now=new Date();
  if(transfer&&transfer.getLastRow()>1){
    transfer.getRange(2,1,transfer.getLastRow()-1,transfer.getLastColumn()).getValues().forEach(p=>{
      const recordId=String(p[ti('Record ID')]||'').trim();
      if(!recordId||String(p[ti('Status')]||'').trim().toLowerCase()!=='passed')return;
      const created=p[ti('Created At')]||now,updated=p[ti('Updated At')]||created,qty=Number(p[ti('Qty')])||0;
      const row={'Allocation ID':'TRANSFER_'+recordId,'Transfer Record ID':recordId,'Transfer ID':p[ti('Transfer ID')],'FGTS Number':p[ti('FGTS No.')],'J.O. Number':p[ti('J.O')],'S.O. Number':p[ti('S.O')],'Client Name':p[ti('Client')],'Item Number':p[ti('Item No.')],'Panel Name':p[ti('Panel Name')],'Transfer Quantity':qty,'QC In Charge':p[ti('QC In Charge')],'Allocated Quantity':qty,'Remaining Quantity':Number(p[ti('Remaining Qty')])||0,'Date Assigned':created,'Date Received':p[ti('Date Received')],'Date Finished':p[ti('Date Finished')]||'','Remarks':p[ti('Remarks')]||'','Created At':created,'Created By':'System','Updated At':updated,'Updated By':'System','Category':p[ti('Category')]||'','Transfer Status':p[ti('Status')]};
      out.push(FGTS_TRANSFER_HEADERS.map(h=>row[h]??''));
    });
  }
  if(out.length)target.getRange(2,1,out.length,FGTS_TRANSFER_HEADERS.length).setValues(out);
  const previousDataRows=Math.max(0,target.getLastRow()-1);
  if(previousDataRows>out.length)target.getRange(2+out.length,1,previousDataRows-out.length,target.getLastColumn()).clearContent();
  SpreadsheetApp.flush();
  return {ok:true,count:out.length};
}

function getFGTSMountingLookup_(){
  const lookup=Object.create(null);
  try{
    const ss=SpreadsheetApp.openById(DATABASE_ID),transfer=ss.getSheetByName(TRANSFER_SHEET);
    if(!transfer||transfer.getLastRow()<2)return lookup;
    const th=transfer.getRange(1,1,1,transfer.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()),ti=n=>th.indexOf(n);
    const rows=transfer.getRange(2,1,transfer.getLastRow()-1,transfer.getLastColumn()).getDisplayValues();
    const put=(fgts,so,item,mounting)=>{
      fgts=String(fgts||'').trim();so=String(so||'').trim();item=String(item||'').trim();mounting=String(mounting||'').trim();
      if(!fgts||!so||!item||!mounting)return;
      const key=JSON.stringify([fgts.toUpperCase(),so.toUpperCase(),item.toUpperCase()]);
      if(!lookup[key])lookup[key]=mounting;
    };
    rows.forEach(t=>put(t[ti('FGTS No.')],t[ti('S.O')],t[ti('Item No.')],t[ti('Mounting')]));
  }catch(e){console.error('Unable to build FGTS Mounting lookup from Transfer Monitoring: '+String(e&&e.message||e));}
  return lookup;
}
function fgtsMountingKey_(fgts,so,item){return JSON.stringify([String(fgts||'').trim().toUpperCase(),String(so||'').trim().toUpperCase(),String(item||'').trim().toUpperCase()]);}

function getFGTSMonitoringRecords_(searchText, skipAllocationSync) {
  const query=String(searchText||'').trim().toLowerCase(),records=[],mountingLookup=getFGTSMountingLookup_();
  const fgtsSS=SpreadsheetApp.openById(FGTS_SOURCE_ID),fgtsSheet=fgtsSS.getSheets().find(s=>s.getSheetId()===FGTS_SOURCE_GID);
  if(!fgtsSheet)throw new Error('Could not find FGTS source sheet tab gid '+FGTS_SOURCE_GID+'.');
  const last=fgtsSheet.getLastRow(),rows=last>=FGTS_SOURCE_START_ROW?fgtsSheet.getRange(FGTS_SOURCE_START_ROW,1,last-FGTS_SOURCE_START_ROW+1,14).getValues():[];
  const classByJob={},joRows=[];
  const classificationStartRow=Math.min(2272,JO_SOURCE_START_ROW);
  try{
    const joSS=SpreadsheetApp.openById(JO_SOURCE_ID),joSheet=joSS.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
    if(joSheet&&joSheet.getLastRow()>=classificationStartRow)
      joRows.push(...joSheet.getRange(classificationStartRow,1,joSheet.getLastRow()-classificationStartRow+1,14).getDisplayValues());
    joRows.forEach(r=>{
      const so=String(r[1]||'').trim(),item=String(r[8]||'').trim();
      if(!so||!item)return;
      const key=fgtsJobKey_(so,item);
      if(!classByJob[key]&&String(r[6]||'').trim())classByJob[key]=String(r[6]).trim();
    });
    const db=SpreadsheetApp.openById(DATABASE_ID),overrideSheet=db.getSheetByName(JO_OVERRIDE_SHEET);
    if(overrideSheet&&overrideSheet.getLastRow()>1)overrideSheet.getDataRange().getDisplayValues().slice(1).forEach(o=>{
      const m=String(o[0]||'').match(/^SRC-(\d+)$/),classification=String(o[2]||'').trim();
      if(!m||!classification)return;
      const idx=Number(m[1])-classificationStartRow;
      if(idx<0||idx>=joRows.length)return;
      const r=joRows[idx],so=String(r[1]||'').trim(),item=String(r[8]||'').trim();
      if(so&&item)classByJob[fgtsJobKey_(so,item)]=classification;
    });
  }catch(sourceError){
    const retained=readSourceSnapshot_('J.O Register');
    (retained&&retained.records||[]).forEach(r=>{
      const so=String(r.S_O||r['S.O']||'').trim(),item=String(r['Item No.']||'').trim();
      const classification=String(r.CLASSIFICATION||'').trim();
      if(so&&item&&classification)classByJob[fgtsJobKey_(so,item)]=classification;
    });
    console.error('FGTS classification is using retained J.O records: '+String(sourceError&&sourceError.message||sourceError));
  }
  rows.forEach((r,rowIndex)=>{
    const so=String(r[4]||'').trim(),item=String(r[6]||'').trim(),received=joDate_(formatCell_(r[2])),finished=joDate_(formatCell_(r[3]));
    if(!so&&!item&&!String(r[9]||'').trim()&&!String(r[10]||'').trim())return;
    const rd=joParseDate_(received),fd=joParseDate_(finished),leadDays=rd&&fd?Math.max(1,Math.round((fd.getTime()-rd.getTime())/86400000)+1):'';
    const rec={'_QAQC Record ID':'FGTS_SOURCE_ROW_'+FGTS_SOURCE_GID+'_'+(FGTS_SOURCE_START_ROW+rowIndex),'Classification':classByJob[fgtsJobKey_(so,item)]||'Others','Lead Days':leadDays,'Date Received':received,'Date Finish':finished,'S.O. no.':so,'Client':r[5]||'','Item no.':item,'Panel Name':r[7]||'','Qty':Number(String(r[8]||'').replace(/,/g,''))||r[8]||'','FGTS no.':r[9]||'','QC-In Charge':r[10]||'','Remarks':r[11]||'','Category':r[13]||'','Mounting':mountingLookup[fgtsMountingKey_(r[9],so,item)]||''};
    if(!query||Object.values(rec).join(' ').toLowerCase().includes(query))records.push(rec);
  });
  // FGTS page reads are read-only. Transfer save/update/delete actions and
  // the scheduled snapshot job rebuild the derived allocation sheet; running
  // another rebuild during a refresh caused transient empty/partial totals.

  const db=SpreadsheetApp.openById(DATABASE_ID),derived=db.getSheetByName(FGTS_TRANSFER_SHEET);
  if(derived&&derived.getLastRow()>1){
    // Match the source sheet's natural FGTS identity before appending derived
    // Transfer allocations. Stable row IDs differ by source, so compare the
    // same business key used by the retained-source fallback identity.
    const sourceIdentityKeys=new Set(records.map(record=>{
      const copy=Object.assign({},record);delete copy['_QAQC Record ID'];
      return sourceRecordKey_('FGTS Monitoring',copy);
    }));
    const h=derived.getRange(1,1,1,derived.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()),ix=n=>h.indexOf(n);
    derived.getDataRange().getValues().slice(1).forEach(r=>{
      const so=String(r[ix('S.O. Number')]||'').trim(),item=String(r[ix('Item Number')]||'').trim(),received=joDate_(formatCell_(r[ix('Date Received')])),finished=joDate_(formatCell_(r[ix('Date Finished')]));
      const rd=joParseDate_(received),fd=joParseDate_(finished),leadDays=rd&&fd?Math.max(1,Math.round((fd.getTime()-rd.getTime())/86400000)+1):'';
      const rec={'_QAQC Record ID':'FGTS_TRANSFER_ALLOCATION_'+String(r[ix('Allocation ID')]||'').trim(),'Classification':classByJob[fgtsJobKey_(so,item)]||'Others','Lead Days':leadDays,'Date Received':received,'Date Finish':finished,'S.O. no.':so,'Client':r[ix('Client Name')]||'','Item no.':item,'Panel Name':r[ix('Panel Name')]||'','Qty':Number(r[ix('Allocated Quantity')])||0,'FGTS no.':r[ix('FGTS Number')]||'','QC-In Charge':r[ix('QC In Charge')]||'','Remarks':r[ix('Remarks')]||'','Category':r[ix('Category')]||'','Mounting':mountingLookup[fgtsMountingKey_(r[ix('FGTS Number')],so,item)]||''};
      const identityCopy=Object.assign({},rec);delete identityCopy['_QAQC Record ID'];
      const identityKey=sourceRecordKey_('FGTS Monitoring',identityCopy);
      if(sourceIdentityKeys.has(identityKey))return;
      if(!query||Object.values(rec).join(' ').toLowerCase().includes(query))records.push(rec);
    });
  }
  // Reconcile old broad business-key tombstones against a complete live source read.
  // The source-row ID remains the deletion identity while that exact row exists;
  // legacy/fingerprint markers are released so sibling or newly appended identical rows can appear.
  if(!query)restoreReappearedSourceDeletionMarkers_('FGTS Monitoring',records.filter(record=>String(record['_QAQC Record ID']||'').startsWith('FGTS_SOURCE_ROW_')));
  // Enforce permanent QAQC deletions on live reads too, not only on snapshots.
  const deletedKeys=getPermanentlyDeletedSourceKeys_('FGTS Monitoring');
  const activeRecords=records.filter(record=>!isPermanentlyDeletedSourceRecord_('FGTS Monitoring',record,deletedKeys));
  activeRecords.reverse();return {ok:true,records:activeRecords,fields:FGTS_HEADERS};
}
function fgtsJobKey_(so,item){return JSON.stringify([String(so||'').trim().toUpperCase(),String(item||'').trim().toUpperCase()]);}

function deleteReworkCase(reworkId) {
  const id=String(reworkId||'').trim();
  if(!id)throw new Error('Missing Rework ID.');
  const lock=LockService.getScriptLock();lock.waitLock(15000);
  try {
    const ss=SpreadsheetApp.openById(DATABASE_ID);
    const main=ss.getSheetByName(REWORK_MAIN_SHEET),details=ss.getSheetByName(REWORK_DETAILS_SHEET),assignments=ss.getSheetByName(REWORK_ASSIGNMENTS_SHEET);
    if(!main||!details||!assignments)throw new Error('Rework database tabs are missing.');
    const mainRows=main.getDataRange().getValues();let mainRow=-1,deletedDateKey='';
    const refIndex=reworkRefColumn_(main);
    for(let i=1;i<mainRows.length;i++)if(String(mainRows[i][0])===id){mainRow=i+1;deletedDateKey=reworkRefDateKey_(mainRows[i][3]);break;}
    if(mainRow<0)throw new Error('Rework case not found. Refresh and try again.');
    const detailRows=details.getLastRow()>1?details.getDataRange().getValues():[];
    const detailIds=[];for(let i=1;i<detailRows.length;i++)if(String(detailRows[i][1])===id)detailIds.push(String(detailRows[i][0]));
    const detailSet=Object.create(null);detailIds.forEach(v=>detailSet[v]=true);
    const assignmentRows=assignments.getLastRow()>1?assignments.getDataRange().getValues():[];
    for(let i=assignmentRows.length-1;i>=1;i--)if(detailSet[String(assignmentRows[i][1])])assignments.deleteRow(i+1);
    for(let i=detailRows.length-1;i>=1;i--)if(String(detailRows[i][1])===id)details.deleteRow(i+1);
    main.deleteRow(mainRow);
    compactReworkReferencesForDate_(main,deletedDateKey,refIndex);
    invalidateModuleCache_('Rework Monitoring');
    return {ok:true,message:'Rework case and linked descriptions/assignments deleted. Reference numbers for the same Date Issue were renumbered.'};
  } finally {lock.releaseLock();}
}

function getReworkJOLookup(joNumber){
  const query=String(joNumber||'').trim();
  if(!query)return {ok:false,message:'Enter a J.O. number.'};
  try{
    // Use the same full J.O Register data loader as the monitoring page so
    // the lookup works with either the permanent snapshot, prepared cache,
    // or the live source when no snapshot has been prepared yet.
    const source=getModuleData('J.O Register','',1,100,true,false);
    if(!source||!source.ok||!Array.isArray(source.records))
      return {ok:false,message:source&&source.message||'Unable to load J.O Register records.'};
    const normalize=value=>String(value==null?'':value).replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ').toUpperCase();
    const matches=source.records.filter(record=>normalize(record['J.O'])===normalize(query));
    if(!matches.length)return {ok:false,message:'J.O. '+query+' was not found in the current J.O Register records.'};
    const first=matches[0],items=[],seen=new Set();
    matches.forEach(record=>{
      const itemNo=String(record['Item No.']||'').trim(),panel=String(record['Panel Name']||'').trim();
      const key=normalize(itemNo)+'¦'+normalize(panel);
      if(!itemNo||seen.has(key))return;
      seen.add(key);items.push({'Item No.':itemNo,'Panel Name':panel,Qty:record.Qty==null?'':String(record.Qty)});
    });
    return {ok:true,jo:query,so:String(first['S.O']||''),client:String(first.Client||''),items:items};
  }catch(error){
    console.error('Rework J.O lookup failed: '+String(error&&error.stack||error));
    return {ok:false,message:'Unable to read J.O Register: '+String(error&&error.message||error)};
  }
}

function saveReworkCase_(input) {
  if(!input)throw new Error('No rework information received.');
  const lock=LockService.getScriptLock();lock.waitLock(15000);
  try {
  const ss=SpreadsheetApp.openById(DATABASE_ID);
  const main=ss.getSheetByName(REWORK_MAIN_SHEET),details=ss.getSheetByName(REWORK_DETAILS_SHEET),assignments=ss.getSheetByName(REWORK_ASSIGNMENTS_SHEET);
  if(!main||!details||!assignments)throw new Error('Rework database tabs are missing. Use Prepare Database after this feature is deployed.');
  let mainHeaders=main.getRange(1,1,1,Math.max(main.getLastColumn(),REWORK_MAIN_HEADERS.length)).getDisplayValues()[0].map(v=>String(v||'').trim());
  REWORK_MAIN_HEADERS.forEach((header,i)=>{if(!mainHeaders[i])main.getRange(1,i+1).setValue(header).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');});
  mainHeaders=main.getRange(1,1,1,main.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
  let detailHeader=details.getRange(1,1,1,Math.max(details.getLastColumn(),1)).getDisplayValues()[0].map(v=>String(v||'').trim());
  REWORK_DETAILS_HEADERS.forEach(header=>{if(!detailHeader.includes(header)){const col=details.getLastColumn()+1;details.getRange(1,col).setValue(header).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');detailHeader[col-1]=header;}});
  detailHeader=details.getRange(1,1,1,details.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
  const id=String(input['Rework ID']||''),now=new Date();
  const mainRows=main.getDataRange().getValues();let mainRow=-1,oldMain=null;
  if(id){for(let i=1;i<mainRows.length;i++)if(String(mainRows[i][0])===id){mainRow=i+1;oldMain=mainRows[i];break;}if(mainRow<0)throw new Error('Rework record not found. Refresh and try again.');}
  const detailsInput=Array.isArray(input.Details)?input.Details:[];
  if(!detailsInput.length)throw new Error('Add at least one Rework Description.');
  detailsInput.forEach((d,i)=>{
    if(!String(d['Description of Rework']||'').trim())throw new Error('Description of Rework is required for detail '+(i+1)+'.');
    if(!['Open','Closed'].includes(String(d.Status||'Open')))throw new Error('Choose a valid Status for detail '+(i+1)+'.');
    if(!['Rework','Backjob'].includes(String(d['Rework or Back Job']||'Rework')))throw new Error('Choose Rework or Backjob for detail '+(i+1)+'.');
    if(!REWORK_CONCERN_SECTIONS.includes(String(d['Concern Section']||'')))throw new Error('Choose a valid Concern Section for description '+(i+1)+'.');
    if(!Array.isArray(d.Assignments)||!d.Assignments.length||d.Assignments.some(a=>!String(a['Person In-Charge']||'').trim()))throw new Error('Each description needs at least one Person In-Charge.');
  });
  const caseId=id||Utilities.getUuid();
  const allDetailsClosed=detailsInput.length>0&&detailsInput.every(d=>String(d.Status||'Open').trim().toLowerCase()==='closed');
  const caseClosedAt=oldMain&&oldMain[12]?oldMain[12]:'';
  const refIndex=mainHeaders.indexOf('Ref. No.');
  const existingRef=oldMain&&refIndex>=0?String(oldMain[refIndex]||'').trim():'';
  const issueDateKey=reworkRefDateKey_(input['Date Issue']);
  const refNo=existingRef||nextReworkReferenceNo_(main,issueDateKey,refIndex);
  const attachmentsCol=mainHeaders.indexOf('Attachments JSON');let previousAttachments=[];if(oldMain&&attachmentsCol>=0&&oldMain[attachmentsCol]){try{const parsed=JSON.parse(String(oldMain[attachmentsCol]));if(Array.isArray(parsed))previousAttachments=parsed;}catch(e){}}
  const savedAttachments=Array.isArray(input.Attachments)?input.Attachments:previousAttachments;
  const mainRecord={'Rework ID':caseId,'Ref. No.':refNo,'Created At':oldMain?oldMain[1]:now,'Updated At':now,'Date Issue':input['Date Issue']||'','S.O':input['S.O']||'','J.O':input['J.O']||'','Client Name':input['Client Name']||'','Item no.':(detailsInput[0]&&detailsInput[0]['Item no.'])||input['Item no.']||'','Panel Name':(detailsInput[0]&&detailsInput[0]['Panel Name'])||input['Panel Name']||'','Qty':(detailsInput[0]&&detailsInput[0].Qty)||input.Qty||'','Date Received':oldMain?oldMain[10]:'','QC - in - Charge':String(input['QC - in - Charge']||'').trim(),'Date Finished':caseClosedAt,'Attachments JSON':JSON.stringify(savedAttachments)};
  const mainOut=REWORK_MAIN_HEADERS.map(h=>mainRecord[h]??'');
  const oldDetailRows=details.getLastRow()>1?details.getDataRange().getValues().slice(1):[];
  const oldAssignmentRows=assignments.getLastRow()>1?assignments.getDataRange().getValues().slice(1):[];
  const existingDetails=oldDetailRows.filter(r=>String(r[1])===caseId);
  const existingDetailMap=Object.create(null);existingDetails.forEach(r=>existingDetailMap[String(r[0])]=r);
  const allDetailById=Object.create(null);oldDetailRows.forEach(r=>{const key=String(r[0]||'');if(key)allDetailById[key]=r;});
  const allAssignmentById=Object.create(null);oldAssignmentRows.forEach(r=>{const key=String(r[0]||'');if(key)allAssignmentById[key]=r;});
  // Validate submitted child IDs before any database writes. Existing IDs must belong to this case/detail.
  const seenDetailIds=Object.create(null),seenAssignmentIds=Object.create(null);
  detailsInput.forEach((d,i)=>{
    const suppliedDetailId=String(d['Detail ID']||'').trim();
    if(suppliedDetailId&&seenDetailIds[suppliedDetailId])
      throw new Error('The same Detail ID was submitted more than once. Refresh the record and try again.');
    if(suppliedDetailId)seenDetailIds[suppliedDetailId]=true;
    if(suppliedDetailId&&(!allDetailById[suppliedDetailId]||String(allDetailById[suppliedDetailId][1])!==caseId))
      throw new Error('Detail '+(i+1)+' has an invalid Detail ID. Refresh the record and try again.');
    const detailId=suppliedDetailId||'';
    (Array.isArray(d.Assignments)?d.Assignments:[]).forEach((a,j)=>{
      const suppliedAssignmentId=String(a['Assignment ID']||'').trim();
      if(suppliedAssignmentId&&seenAssignmentIds[suppliedAssignmentId])
        throw new Error('The same Assignment ID was submitted more than once. Refresh the record and try again.');
      if(suppliedAssignmentId)seenAssignmentIds[suppliedAssignmentId]=true;
      if(suppliedAssignmentId){
        const oldAssignment=allAssignmentById[suppliedAssignmentId];
        if(!detailId||!existingDetailMap[detailId]||!oldAssignment||String(oldAssignment[1])!==detailId)
          throw new Error('Assignment '+(j+1)+' in detail '+(i+1)+' has an invalid Assignment ID. Refresh the record and try again.');
      }
    });
  });
  if(mainRow>0)main.getRange(mainRow,1,1,mainOut.length).setValues([mainOut]);else main.appendRow(mainOut);
  const caseLeadTime=allDetailsClosed&&caseClosedAt?reworkLeadTimeDays_(input['Date Issue'],caseClosedAt):'';
  const savedDetailIds=[],detailOutput=[],assignmentOutput=[];
  detailsInput.forEach((d,detailIndex)=>{
    const detailId=String(d['Detail ID']||'')||Utilities.getUuid(),old=existingDetailMap[detailId],status=String(d.Status||'Open').trim();
    savedDetailIds.push(detailId);
    const detailRecord={'Detail ID':detailId,'Rework ID':caseId,'Created At':old?old[2]:now,'Updated At':now,'Description of Rework':String(d['Description of Rework']||'').trim(),'QC - in - Charge':String(input['QC - in - Charge']||'').trim(),'Lead Time':'','Status':status,'Rework or Back Job':String(d['Rework or Back Job']||'Rework'),'Category Issue':String(d['Category Issue']||''),'Corrective Action / Resolution':String(d['Corrective Action / Resolution']||''),'Concern Section':String(d['Concern Section']||''),'Closed At':status.toLowerCase()==='closed'?(old&&old[detailHeader.indexOf('Closed At')]||''):'','Date Finished':old&&detailHeader.indexOf('Date Finished')>=0?old[detailHeader.indexOf('Date Finished')]:'','Item no.':String(d['Item no.']||input['Item no.']||''),'Panel Name':String(d['Panel Name']||input['Panel Name']||''),'Qty':d.Qty==null?(input.Qty||''):d.Qty,'Item ID':String(d['Item ID']||'')};
    detailOutput.push(detailHeader.map(h=>detailRecord[h]??''));
    (Array.isArray(d.Assignments)?d.Assignments:[]).forEach(a=>{
      const assignmentId=String(a['Assignment ID']||'')||Utilities.getUuid();
      const oldAssignment=allAssignmentById[assignmentId];
      assignmentOutput.push([assignmentId,detailId,String(a['Person In-Charge']||'').trim(),'',oldAssignment?oldAssignment[4]:now,now]);
    });
  });
  const keptDetails=oldDetailRows.filter(r=>String(r[1])!==caseId);
  const nextDetails=keptDetails.concat(detailOutput);
  details.getRange(2,1,Math.max(details.getLastRow()-1,1),details.getLastColumn()).clearContent();
  if(nextDetails.length)details.getRange(2,1,nextDetails.length,detailHeader.length).setValues(nextDetails);
  const keptAssignments=oldAssignmentRows.filter(r=>!existingDetails.some(d=>String(d[0])===String(r[1])));
  const nextAssignments=keptAssignments.concat(assignmentOutput);
  assignments.getRange(2,1,Math.max(assignments.getLastRow()-1,1),REWORK_ASSIGNMENT_HEADERS.length).clearContent();
  if(nextAssignments.length)assignments.getRange(2,1,nextAssignments.length,REWORK_ASSIGNMENT_HEADERS.length).setValues(nextAssignments);
  invalidateModuleCache_('Rework Monitoring');
  return {ok:true,recordId:caseId,message:mainRow>0?'Rework record updated.':'Rework record saved.'};
  } finally {lock.releaseLock();}
}


function toggleReworkDetailStatus(reworkId, detailId) {
  const caseId=String(reworkId||'').trim(), targetId=String(detailId||'').trim();
  if(!caseId||!targetId)throw new Error('Missing Rework case or description ID.');
  const ss=SpreadsheetApp.openById(DATABASE_ID);
  const main=ss.getSheetByName(REWORK_MAIN_SHEET),details=ss.getSheetByName(REWORK_DETAILS_SHEET);
  if(!main||!details)throw new Error('Rework database tabs are missing.');
  const mainRows=main.getDataRange().getValues();let mainRow=-1,mainData=null;
  for(let i=1;i<mainRows.length;i++)if(String(mainRows[i][0])===caseId){mainRow=i+1;mainData=mainRows[i];break;}
  if(mainRow<0)throw new Error('Rework case not found. Refresh and try again.');
  const headers=details.getRange(1,1,1,details.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
  const statusCol=headers.indexOf('Status')+1,closedCol=headers.indexOf('Closed At')+1,updatedCol=headers.indexOf('Updated At')+1;
  if(!statusCol||!closedCol)throw new Error('Status or Closed At column is missing.');
  const rows=details.getDataRange().getValues();let targetRow=-1,targetStatus='';
  for(let i=1;i<rows.length;i++)if(String(rows[i][0])===targetId&&String(rows[i][1])===caseId){targetRow=i+1;targetStatus=String(rows[i][statusCol-1]||'Open').trim();break;}
  if(targetRow<0)throw new Error('Rework description not found. Refresh and try again.');
  const nextStatus=targetStatus.toLowerCase()==='closed'?'Open':'Closed',now=new Date();
  details.getRange(targetRow,statusCol).setValue(nextStatus);
  if(nextStatus==='Open')main.getRange(mainRow,13).clearContent();
  details.getRange(targetRow,closedCol).setValue(nextStatus==='Closed'?now:'');
  if(updatedCol)details.getRange(targetRow,updatedCol).setValue(now);
  const updatedRows=details.getDataRange().getValues(),sectionCol=headers.indexOf('Concern Section')+1,finishedCol=headers.indexOf('Date Finished')+1,leadCol=headers.indexOf('Lead Time')+1;
  const dateIssue=mainData[3],section=sectionCol?String(updatedRows[targetRow-1][sectionCol-1]||'Unassigned'):'Unassigned';
  const sectionRows=[];for(let i=1;i<updatedRows.length;i++)if(String(updatedRows[i][1])===caseId&&String(sectionCol?updatedRows[i][sectionCol-1]||'Unassigned':'Unassigned')===section)sectionRows.push({row:i+1,data:updatedRows[i]});
  const allClosed=sectionRows.length>0&&sectionRows.every(x=>String(x.data[statusCol-1]||'Open').trim().toLowerCase()==='closed');
  const finishedDate=finishedCol?sectionRows.map(x=>x.data[finishedCol-1]).find(Boolean)||'':'';
  const leadTime=allClosed&&finishedDate?reworkLeadTimeDays_(dateIssue,finishedDate):'';
  sectionRows.forEach(x=>{if(leadCol)details.getRange(x.row,leadCol).setValue(leadTime);if(!allClosed&&finishedCol)details.getRange(x.row,finishedCol).clearContent();});
  invalidateModuleCache_('Rework Monitoring');
  return {ok:true,status:nextStatus,message:'Description status changed to '+nextStatus+'.'};
}


function updateReworkFinishedDate(reworkId, concernSection, dateValue) {
  const caseId=String(reworkId||'').trim(),section=String(concernSection||'').trim()||'Unassigned';
  if(!caseId)throw new Error('Missing Rework ID.');
  const ss=SpreadsheetApp.openById(DATABASE_ID),main=ss.getSheetByName(REWORK_MAIN_SHEET),details=ss.getSheetByName(REWORK_DETAILS_SHEET);
  if(!main||!details)throw new Error('Rework database tabs are missing.');
  const mainRows=main.getDataRange().getValues();let mainRow=-1,mainData=null;
  for(let i=1;i<mainRows.length;i++)if(String(mainRows[i][0])===caseId){mainRow=i+1;mainData=mainRows[i];break;}
  if(mainRow<0)throw new Error('Rework case not found.');
  const value=String(dateValue||'').trim();
  if(value&&!/^\d{4}-\d{2}-\d{2}$/.test(value))throw new Error('Enter a valid Date Finished.');
  let header=details.getLastColumn()?details.getRange(1,1,1,details.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()):[];
  const findHeader=name=>header.findIndex(v=>v.toLowerCase().replace(/\\s+/g,' ')===name.toLowerCase());
  ['Concern Section','Date Finished','Status','Lead Time'].forEach(name=>{if(findHeader(name)<0){const col=details.getLastColumn()+1;details.getRange(1,col).setValue(name).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');header[col-1]=name;}});
  const sectionCol=findHeader('Concern Section')+1,finishedCol=findHeader('Date Finished')+1,statusCol=findHeader('Status')+1,leadCol=findHeader('Lead Time')+1;
  const rows=details.getDataRange().getValues(),sectionRows=[];
  for(let i=1;i<rows.length;i++)if(String(rows[i][1])===caseId&&String(rows[i][sectionCol-1]||'Unassigned')===section)sectionRows.push({row:i+1,data:rows[i]});
  if(!sectionRows.length)throw new Error('No descriptions found for this Concern Section.');
  const closedAt=new Date();
  sectionRows.forEach(x=>{details.getRange(x.row,finishedCol).setValue(value?new Date(value+'T12:00:00'):'');details.getRange(x.row,statusCol).setValue(value?'Closed':'Open');const closedCol=findHeader('Closed At')+1;if(closedCol)details.getRange(x.row,closedCol).setValue(value?closedAt:'');});
  const allClosed=!!value;
  const leadTime=allClosed?reworkLeadTimeDays_(mainData[3],value):'';
  if(leadCol)sectionRows.forEach(x=>details.getRange(x.row,leadCol).setValue(leadTime));
  invalidateModuleCache_('Rework Monitoring');
  return {ok:true,dateFinished:value,concernSection:section,leadTime:leadTime,message:'Section Date Finished updated.'};
}

function updateJOStatus(recordId,nextStatus,dateCompletion){
  const id=String(recordId||'').trim(),status=String(nextStatus||'').trim();
  if(!/^SRC-\d+$/.test(id))throw new Error('J.O source row key is invalid. Refresh and try again.');
  if(!['Cancelled','Finished'].includes(status))throw new Error('Only Cancelled or Finished status is allowed for this action.');
  let completionDateText='';
  if(status==='Finished'){
    completionDateText=String(dateCompletion||'').trim();
    if(!/^\d{4}-\d{2}-\d{2}$/.test(completionDateText))throw new Error('Please select a valid Date Completion in yyyy-mm-dd format.');
    const parts=completionDateText.split('-').map(Number),check=new Date(parts[0],parts[1]-1,parts[2],12,0,0);
    if(isNaN(check.getTime())||check.getFullYear()!==parts[0]||check.getMonth()!==parts[1]-1||check.getDate()!==parts[2])throw new Error('Please select a valid Date Completion.');
  }

  // Open the database and resolve the sheet schema BEFORE taking the user lock.
  // This keeps slow spreadsheet startup and header reads outside the critical section.
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(JO_OVERRIDE_SHEET);
  if(!sh)throw new Error('Click Prepare Database first.');
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
  const sourceCol=headers.indexOf('Source Row'),statusCol=headers.indexOf('Status'),updatedCol=headers.indexOf('Updated At'),servedCol=headers.indexOf('Date Served'),fgtsCol=headers.indexOf('FGTS No.');
  if(sourceCol<0||statusCol<0||servedCol<0)throw new Error('J.O Register override columns are missing.');

  // Serialize only the actual row upsert. Never hold this lock while patching
  // the source snapshot or clearing caches.
  const lock=LockService.getUserLock();
  if(!lock.tryLock(10000))throw new Error('A J.O save is currently finishing in another tab. Wait a few seconds, then click Save once more.');
  try{
    let target=0,lastRow=sh.getLastRow();
    if(lastRow>1){
      const match=sh.getRange(2,sourceCol+1,lastRow-1,1).createTextFinder(id).matchEntireCell(true).findNext();
      if(match)target=match.getRow();
    }
    const now=new Date();
    if(target){
      const row=sh.getRange(target,1,1,headers.length).getValues()[0];
      row[statusCol]=status;
      if(status==='Finished'){
        row[servedCol]=completionDateText;
        if(fgtsCol>=0)row[fgtsCol]='-';
      }
      if(updatedCol>=0)row[updatedCol]=now;
      sh.getRange(target,1,1,headers.length).setValues([row]);
      if(status==='Finished')sh.getRange(target,servedCol+1).setNumberFormat('@');
    }else{
      const row=headers.map((h,i)=>h==='Source Row'?id:h==='Updated At'?now:h==='Status'?status:h==='Date Served'&&status==='Finished'?completionDateText:h==='FGTS No.'&&status==='Finished'?'-':'');
      const nextRow=Math.max(sh.getLastRow()+1,2);
      sh.getRange(nextRow,1,1,headers.length).setValues([row]);
      if(status==='Finished')sh.getRange(nextRow,servedCol+1).setNumberFormat('@');
    }
    SpreadsheetApp.flush();
  }finally{lock.releaseLock();}

  // Persist outside the lock so snapshot work cannot block another J.O action.
  patchJOSourceSnapshot_(id,status,completionDateText);
  const cache=CacheService.getScriptCache();
  cache.remove('qaqc_module_v2_J_O_Register');
  cache.remove('qaqc_module_v3_J_O_Register');
  return {ok:true,recordId:id,status:status,dateCompletion:completionDateText,message:'J.O status updated to '+status+(completionDateText?' with Date Completion saved.':'.')};
}
function patchJOSourceSnapshot_(recordId,status,completionDateText){
  try{
    const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(SOURCE_SNAPSHOT_SHEET_);
    if(!sh||sh.getLastRow()<2)return false;
    const rows=sh.getRange(2,1,sh.getLastRow()-1,4).getValues();
    let changed=false;
    rows.forEach((row,index)=>{
      if(String(row[0])!=='J.O Register'||Number(row[3])===0)return;
      try{
        const record=JSON.parse(String(row[1]||'{}'));
        if(String(record['Record ID']||'')!==recordId)return;
        record.Status=status;
        if(status==='Finished'&&completionDateText){
          record['Date Served']=completionDateText;
          if(!String(record['FGTS No.']||'').trim())record['FGTS No.']='-';
          const due=joParseDate_(record['Delivery Date']),served=joParseDate_(record['Date Served']);
          record.Timeliness=due&&served?(served.getTime()<=due.getTime()?'On Time':'Delayed'):'Pending';
        }
        sh.getRange(index+2,2).setValue(JSON.stringify(record));
        sh.getRange(index+2,3).setValue(new Date());
        changed=true;
      }catch(e){}
    });
    return changed;
  }catch(e){
    console.error('J.O snapshot patch failed; the saved override remains intact: '+String(e&&e.message||e));
    return false;
  }
}

function saveJOOverride_(input) {
  if(!input)throw new Error('No J.O changes received.');
  const id=String(input['Record ID']||'');
  if(!/^SRC-\d+$/.test(id))throw new Error('J.O source row key is invalid. Refresh and try again.');
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(JO_OVERRIDE_SHEET);
  if(!sh)throw new Error('Click Prepare Database first.');
  const lastRow=sh.getLastRow();let target=0;
  if(lastRow>1){const match=sh.getRange(2,1,lastRow-1,1).createTextFinder(id).matchEntireCell(true).findNext();if(match)target=match.getRow();}
  const now=new Date();
  const out=JO_OVERRIDE_HEADERS.map(h=>h==='Source Row'?id:h==='Updated At'?now:(input[h]??''));
  if(target)sh.getRange(target,1,1,out.length).setValues([out]);else sh.appendRow(out);
  invalidateModuleCache_('J.O Register','FGTS Monitoring');
  return {ok:true,message:'J.O changes saved for source row '+id.slice(4)+'.'};
}
function joDate_(v){const s=String(v||'').trim();if(!s)return '';const d=joParseDate_(s);return d?Utilities.formatDate(d,Session.getScriptTimeZone(),'yyyy-MM-dd'):s;}
function joParseDate_(v){
  if(v instanceof Date&&!isNaN(v.getTime()))return new Date(v.getFullYear(),v.getMonth(),v.getDate());
  const s=String(v||'').trim();if(!s)return null;
  let m=s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if(m){const d=new Date(+m[1],+m[2]-1,+m[3]);return isNaN(d.getTime())?null:d;}
  m=s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if(m){let d=new Date(+m[3],+m[2]-1,+m[1]);if(!isNaN(d.getTime()))return d;d=new Date(+m[3],+m[1]-1,+m[2]);return isNaN(d.getTime())?null:d;}
  const d=new Date(s);return isNaN(d.getTime())?null:new Date(d.getFullYear(),d.getMonth(),d.getDate());
}

function ensureTransferAllocationColumns_(sh) {
  const headers=sh.getRange(1,1,1,Math.max(sh.getLastColumn(),1)).getDisplayValues()[0].map(v=>String(v||'').trim());
  ['Allocation Pool Qty','Remaining For Record ID','Mounting','Category'].forEach(name=>{if(headers.indexOf(name)<0){const col=sh.getLastColumn()+1;sh.getRange(1,col).setValue(name).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');}});
  const allHeaders=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim());
  const poolCol=allHeaders.indexOf('Allocation Pool Qty')+1,qtyCol=allHeaders.indexOf('Qty')+1,last=sh.getLastRow();
  const backfillKey='QAQC_TRANSFER_POOL_BACKFILL_'+sh.getSheetId();
  if(last>1&&poolCol>0&&qtyCol>0&&PropertiesService.getScriptProperties().getProperty(backfillKey)!=='1'){
    const count=last-1,pool=sh.getRange(2,poolCol,count,1).getValues(),qty=sh.getRange(2,qtyCol,count,1).getValues();
    let changed=false;
    for(let i=0;i<count;i++)if(pool[i][0]===''||pool[i][0]==null){pool[i][0]=Number(qty[i][0])||0;changed=true;}
    if(changed)sh.getRange(2,poolCol,count,1).setValues(pool);
    PropertiesService.getScriptProperties().setProperty(backfillKey,'1');
  }
}
function syncRemainingTransferRow_(recordId) {
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(TRANSFER_SHEET),alloc=ss.getSheetByName(ALLOCATION_SHEET);
  if(!sh)return;
  ensureTransferAllocationColumns_(sh);
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()),ix=name=>headers.indexOf(name);
  const data=sh.getDataRange().getValues();let parentIndex=-1;
  for(let i=1;i<data.length;i++)if(String(data[i][ix('Record ID')])===String(recordId)){parentIndex=i;break;}
  if(parentIndex<0)return;
  const parent=data[parentIndex],pool=Number(parent[ix('Allocation Pool Qty')])||Number(parent[ix('Qty')])||0;
  const allocationRows=alloc&&alloc.getLastRow()>1?alloc.getDataRange().getValues().slice(1):[];
  const allocations=allocationRows.filter(a=>String(a[10])===String(recordId));
  const done=allocations.reduce((sum,a)=>sum+(Number(a[4])||0),0),remaining=Math.max(0,pool-done),now=new Date();
  sh.getRange(parentIndex+1,ix('Qty')+1).setValue(done>0?done:pool);
  sh.getRange(parentIndex+1,ix('Allocation Pool Qty')+1).setValue(pool);
  sh.getRange(parentIndex+1,ix('Done Qty')+1).setValue(done);
  sh.getRange(parentIndex+1,ix('Remaining Qty')+1).setValue(remaining);
  sh.getRange(parentIndex+1,ix('Status')+1).setValue(done>0?'Passed':'Ongoing');
  const childRows=[];
  for(let i=1;i<data.length;i++)if(String(data[i][ix('Remaining For Record ID')])===String(recordId))childRows.push(i);
  const childAllocations=rowIndex=>{const childId=String(data[rowIndex][ix('Record ID')]);return allocationRows.filter(a=>String(a[10])===childId);};
  if(done<=0||remaining<=0){
    for(let k=childRows.length-1;k>=0;k--)if(!childAllocations(childRows[k]).length)sh.deleteRow(childRows[k]+1);
    return;
  }
  if(childRows.length){
    const keep=childRows[0],linked=childAllocations(keep);
    if(!linked.length){
      sh.getRange(keep+1,ix('Qty')+1).setValue(remaining);
      sh.getRange(keep+1,ix('Allocation Pool Qty')+1).setValue(remaining);
      sh.getRange(keep+1,ix('Updated At')+1).setValue(now);
    }
    for(let k=childRows.length-1;k>=1;k--)if(!childAllocations(childRows[k]).length)sh.deleteRow(childRows[k]+1);
    return;
  }
  const child={};headers.forEach((h,j)=>child[h]=parent[j]??'');
  const childId=Utilities.getUuid();
  child['Record ID']=childId;child['Created At']=now;child['Updated At']=now;child['Qty']=remaining;child['Allocation Pool Qty']=remaining;child['Remaining For Record ID']=recordId;
  child['Done Qty']=0;child['Remaining Qty']=remaining;child['QC In Charge']='';child['FGTS No.']='';child['Date Finished']='';child['Status']='Ongoing';child['Reminders']='';
  sh.appendRow(headers.map(h=>child[h]??''));
}
function getTransferRecords(searchText) {
  const ss=SpreadsheetApp.openById(DATABASE_ID), sh=ss.getSheetByName(TRANSFER_SHEET), allocSh=ss.getSheetByName(ALLOCATION_SHEET);
  if(!sh) return {ok:true,records:[],fields:TRANSFER_HEADERS};
  ensureTransferAllocationColumns_(sh);
  if(allocSh&&allocSh.getLastRow()>1)migrateAllocationRecordIds_(sh,allocSh);
  const vals=sh.getDataRange().getValues();
  const allocationHeaders=allocSh&&allocSh.getLastColumn()>0?allocSh.getRange(1,1,1,allocSh.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()):[];
  const allocationIndex=name=>allocationHeaders.indexOf(name);
  const allocations=allocSh&&allocSh.getLastRow()>1?allocSh.getDataRange().getValues().slice(1):[];
  const allocationsByRecord=Object.create(null);
  allocations.forEach(a=>{const id=String(a[allocationIndex('Transfer Record ID')]||'');if(id)(allocationsByRecord[id]||(allocationsByRecord[id]=[])).push(a);});
  const query=String(searchText||'').trim().toLowerCase(), records=[];
  for(let i=1;i<vals.length;i++){
    if(!vals[i][0])continue;
    const obj={}; TRANSFER_HEADERS.forEach((h,j)=>obj[h]=h==='Time Received'?formatTimeCell_(vals[i][j]):formatCell_(vals[i][j]));
    const recordId=String(obj['Record ID']||'');
    const linked=allocationsByRecord[recordId]||[];
    const done=linked.reduce((sum,a)=>sum+(Number(a[allocationIndex('Qty')])||0),0);
    obj['Done Qty']=done;
    obj['Remaining Qty']=Math.max(0,(Number(obj['Qty'])||0)-done);
    obj['QC In Charge']=obj['QC In Charge']||[...new Set(linked.map(a=>String(a[allocationIndex('QC In Charge')]||'').trim()).filter(Boolean))].join(', ');
    obj['FGTS No.']=obj['FGTS No.']||[...new Set(linked.map(a=>String(a[allocationIndex('FGTS No.')]||'').trim()).filter(Boolean))].join(', ');
    obj['Date Finished']=obj['Date Finished']||latestFinishedDate_(linked);
    obj.Category=obj.Category||[...new Set(linked.map(a=>String(a[allocationIndex('Category')]||'').trim()).filter(Boolean))].join(', ');
    const allocationRemarks=[...new Set(linked.map(a=>String(a[allocationIndex('Allocation Remarks')]||'').trim()).filter(Boolean))].join(' | ');if(!obj.Remarks&&allocationRemarks)obj.Remarks=allocationRemarks;
    if(!obj.Reminders&&['Ongoing','Hold','For line up'].includes(String(obj.Status)) && obj['Date Received']){
      const received=new Date(obj['Date Received']); const days=Math.floor((new Date().setHours(0,0,0,0)-received.setHours(0,0,0,0))/86400000);
      obj.Reminders=days>=REMINDER_AFTER_DAYS?'Delayed ('+days+' days)':'';
    }
    if(!query||Object.values(obj).join(' ').toLowerCase().includes(query))records.push(obj);
  }
  records.reverse(); return {ok:true,records:records,fields:TRANSFER_HEADERS};
}

function getTransferJOOptions(joNumber) {
  const normalize=value=>String(value==null?'':value).replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ').toUpperCase();
  const jo=normalize(joNumber);if(!jo)return {ok:true,matches:[]};
  const source=SpreadsheetApp.openById(JO_SOURCE_ID);
  const sheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
  if(!sheet)throw new Error('Could not find J.O Register source sheet tab gid '+JO_SOURCE_GID+'.');
  const last=sheet.getLastRow();if(last<JO_SOURCE_START_ROW)return {ok:true,matches:[]};
  const found=sheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,1)
    .createTextFinder(String(joNumber).trim()).matchCase(false).matchEntireCell(true).findAll();
  const seen={};
  found.forEach(cell=>{
    const row=sheet.getRange(cell.getRow(),1,1,8).getDisplayValues()[0];
    if(normalize(row[0])!==jo)return;
    const so=String(row[1]||'').replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ');
    const client=String(row[7]||'').replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ');
    if(!so&&!client)return;
    const key=JSON.stringify([normalize(so),normalize(client)]);
    if(!seen[key])seen[key]={so:so,client:client};
  });
  const pairs=Object.keys(seen).map(key=>seen[key]);
  return {ok:true,matches:pairs.length?[pairs[0]]:[]};
}
/**
 * Punchlist-only J.O. lookup. Scans displayed source values so formatted J.O.
 * numbers are matched consistently without changing Transfer/Rework lookups.
 */
function getPunchlistJOOptions(joNumber) {
  const normalize=value=>String(value==null?'':value).replace(/\\u00a0/g,' ').trim().replace(/\\s+/g,' ').toUpperCase();
  const jo=normalize(joNumber);
  if(!jo)return {ok:true,matches:[]};
  const source=SpreadsheetApp.openById(JO_SOURCE_ID);
  const sheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
  if(!sheet)throw new Error('Could not find J.O Register source sheet tab gid '+JO_SOURCE_GID+'.');
  const last=sheet.getLastRow();
  if(last<JO_SOURCE_START_ROW)return {ok:true,matches:[]};
  const rows=sheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,8).getDisplayValues();
  const seen=new Set(),matches=[];
  rows.forEach(row=>{
    if(normalize(row[0])!==jo)return;
    const so=String(row[1]||'').replace(/\\u00a0/g,' ').trim().replace(/\\s+/g,' ');
    const client=String(row[7]||'').replace(/\\u00a0/g,' ').trim().replace(/\\s+/g,' ');
    if(!so&&!client)return;
    const key=JSON.stringify([normalize(so),normalize(client)]);
    if(!seen.has(key)){seen.add(key);matches.push({so:so,client:client});}
  });
  return {ok:true,matches:matches.length?[matches[0]]:[]};
}

/**
 * Punchlist-only item lookup. Matches J.O., S.O., and Item No. against
 * displayed J.O Register values, then returns the unique Panel Name(s).
 */
function getPunchlistItemDetails(joNumber,soNumber,itemNumber) {
  const normalize=value=>String(value==null?'':value).replace(/\\u00a0/g,' ').trim().replace(/\\s+/g,' ').toUpperCase();
  const jo=normalize(joNumber),so=normalize(soNumber),item=normalize(itemNumber);
  if(!jo||!item)return {ok:true,matches:[]};
  const source=SpreadsheetApp.openById(JO_SOURCE_ID);
  const sheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
  if(!sheet)throw new Error('Could not find J.O Register source sheet tab gid '+JO_SOURCE_GID+'.');
  const last=sheet.getLastRow();
  if(last<JO_SOURCE_START_ROW)return {ok:true,matches:[]};
  const rows=sheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,10).getDisplayValues();
  const seen=new Map();
  rows.forEach(row=>{
    if(normalize(row[0])!==jo||normalize(row[8])!==item)return;
    if(so&&normalize(row[1])!==so)return;
    const panelName=String(row[9]||'').replace(/\\u00a0/g,' ').trim().replace(/\\s+/g,' ');
    if(panelName&&!seen.has(normalize(panelName)))seen.set(normalize(panelName),panelName);
  });
  return {ok:true,matches:Array.from(seen.values()).map(panelName=>({panelName:panelName}))};
}

function validateTransferCopy(record,pendingRows){
 const normalize=value=>String(value==null?'':value).replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ').toUpperCase();
 if(!record||typeof record!=='object')throw new Error('The transfer row to copy was not supplied.');
 const jo=normalize(record['J.O']),item=normalize(record['Item No.']),qty=Number(record.Qty)||0;
 if(!jo||!item||qty<=0)throw new Error('The selected transfer row is missing J.O., Item No., or a valid Qty.');
 const source=SpreadsheetApp.openById(JO_SOURCE_ID),sourceSheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
 if(!sourceSheet)throw new Error('Could not find J.O Register source sheet.');
 const last=sourceSheet.getLastRow();let original=0;
 if(last>=JO_SOURCE_START_ROW)sourceSheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,10).getDisplayValues().forEach(row=>{if(normalize(row[0])===jo&&normalize(row[8])===item)original+=Number(String(row[3]||'').replace(/,/g,''))||0;});
 if(!original)throw new Error('J.O. '+record['J.O']+' / Item '+record['Item No.']+' was not found in the J.O Register.');
 const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(TRANSFER_SHEET);
 if(!sh)throw new Error('Transfer Monitoring database is not prepared.');
 const joIx=TRANSFER_HEADERS.indexOf('J.O'),itemIx=TRANSFER_HEADERS.indexOf('Item No.'),qtyIx=TRANSFER_HEADERS.indexOf('Qty');let committed=0;
 if(sh.getLastRow()>1)sh.getRange(2,1,sh.getLastRow()-1,TRANSFER_HEADERS.length).getDisplayValues().forEach(row=>{if(normalize(row[joIx])===jo&&normalize(row[itemIx])===item)committed+=Number(String(row[qtyIx]||'').replace(/,/g,''))||0;});
 let pending=0;(Array.isArray(pendingRows)?pendingRows:[]).forEach(row=>{if(normalize(row['J.O'])===jo&&normalize(row['Item No.'])===item)pending+=Number(row.Qty)||0;});
 const total=committed+pending+qty,remaining=original-committed-pending;
 if(total>original)return {ok:true,allowed:false,remaining:Math.max(0,remaining),message:'Cannot copy this row. The additional Qty ('+qty+') would make the total transfer Qty ('+total+') exceed the original J.O Register Qty ('+original+') for this same J.O. and Item No.'};
 return {ok:true,allowed:true,remaining:remaining-qty,message:'Row can be copied.'};
}

function getTransferItemDetails(joNumber,soNumber,itemNumber) {
 const normalize=value=>String(value==null?'':value).replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ').toUpperCase();
 const jo=normalize(joNumber),so=normalize(soNumber),item=normalize(itemNumber);
 if(!jo||!item)return {ok:true,matches:[]};
 const source=SpreadsheetApp.openById(JO_SOURCE_ID);
 const sheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
 if(!sheet)throw new Error('Could not find J.O Register source sheet tab gid '+JO_SOURCE_GID+'.');
 const last=sheet.getLastRow();if(last<JO_SOURCE_START_ROW)return {ok:true,matches:[]};
 const found=sheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,1)
   .createTextFinder(String(joNumber).trim()).matchCase(false).matchEntireCell(true).findAll();
 const seen={};
 found.forEach(cell=>{
  const row=sheet.getRange(cell.getRow(),1,1,10).getDisplayValues()[0];
  if(normalize(row[0])!==jo||normalize(row[1])!==so||normalize(row[8])!==item)return;
  const panelName=String(row[9]||'').trim();if(panelName)seen[normalize(panelName)]=panelName;
 });
 return {ok:true,matches:Object.keys(seen).map(key=>({panelName:seen[key]}))};
}
function transferExcessAllowanceKey_(jo) {
 const normalize=value=>String(value==null?'':value).replace(/\\u00a0/g,' ').trim().replace(/\\s+/g,' ').toUpperCase();
 const raw=normalize(jo);
 const digest=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,raw);
 return 'QAQC_TRANSFER_EXCESS_JO_'+Utilities.base64EncodeWebSafe(digest).replace(/=+$/,'');
}
function getTransferApprovedLimit_(jo,item,original) {
 const approved=PropertiesService.getScriptProperties().getProperty(transferExcessAllowanceKey_(jo));
 return approved==='1'?Infinity:(Number(original)||0);
}
function requestTransferExcessApproval_(jo,item,total,original) {
 const approved=getTransferApprovedLimit_(jo,item,original);
 if(Number(total)<=approved)return;
 throw new Error('QAQC_EXCESS_APPROVAL:'+JSON.stringify({jo:String(jo),item:String(item),total:Number(total),original:Number(original),approved:Number(original)||0}));
}
function approveTransferExcessQuantity(jo,item,approvedQty) {
 if(!String(jo||'').trim()||!String(item||'').trim())throw new Error('Invalid excess quantity approval details.');
 const key=transferExcessAllowanceKey_(jo);
 PropertiesService.getScriptProperties().setProperty(key,'1');
 return {ok:true,approvedForJO:String(jo).trim()};
}

function validateTransferBatchQuantities_(items,sh) {
 const normalize=value=>String(value==null?'':value).replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ').toUpperCase();
 const source=SpreadsheetApp.openById(JO_SOURCE_ID),sourceSheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
 if(!sourceSheet)throw new Error('Could not find J.O Register source sheet.');
 const last=sourceSheet.getLastRow(),original={},pending={},prior={};
 if(last>=JO_SOURCE_START_ROW){
  sourceSheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,10).getDisplayValues().forEach(row=>{
   const jo=normalize(row[0]),item=normalize(row[8]);if(!jo||!item)return;
   const key=JSON.stringify([jo,item]);original[key]=(original[key]||0)+(Number(String(row[3]||'').replace(/,/g,''))||0);
  });
 }
 const joIdx=TRANSFER_HEADERS.indexOf('J.O'),itemIdx=TRANSFER_HEADERS.indexOf('Item No.'),qtyIdx=TRANSFER_HEADERS.indexOf('Qty');
 if(sh.getLastRow()>1)sh.getRange(2,1,sh.getLastRow()-1,TRANSFER_HEADERS.length).getDisplayValues().forEach(row=>{
  const jo=normalize(row[joIdx]),item=normalize(row[itemIdx]);if(!jo||!item)return;
  const key=JSON.stringify([jo,item]);prior[key]=(prior[key]||0)+(Number(String(row[qtyIdx]||'').replace(/,/g,''))||0);
 });
 items.forEach((item,i)=>{
  const jo=normalize(item['J.O']),itemNo=normalize(item['Item No.']),qty=Number(item.Qty)||0;
  if(!jo||!itemNo)throw new Error('J.O. and Item No. are required for row '+(i+1)+'.');
  const key=JSON.stringify([jo,itemNo]);
  if(!original[key])throw new Error('J.O. '+item['J.O']+' / Item '+item['Item No.']+' was not found in the J.O Register.');
  pending[key]=(pending[key]||0)+qty;
 });
 Object.keys(pending).forEach(key=>{
  const total=(prior[key]||0)+pending[key],limit=original[key];
  const pair=JSON.parse(key);requestTransferExcessApproval_(pair[0],pair[1],total,limit);
 });
}


function reserveTransferIds_(count,sh) {
 const year='2027',propertyKey='QAQC_TRANSFER_ID_SEQ_'+year,props=PropertiesService.getScriptProperties();
 // Existing IDs are already tracked in Script Properties after the first reservation.
 // Only do the one-time legacy-sheet scan when the counter has not been initialized.
 let sheetMax=Number(props.getProperty(propertyKey)||0)||0;
 if(!sheetMax&&sh&&sh.getLastRow()>1){
  const idx=TRANSFER_HEADERS.indexOf('Transfer ID')+1,last=sh.getLastRow();
  sh.getRange(2,idx,last-1,1).getDisplayValues().forEach(row=>{
   const parts=String(row[0]||'').trim().split('-');
   if(parts.length===3&&parts[0]==='TID'&&parts[1]===year){const seq=Number(parts[2]);if(Number.isFinite(seq))sheetMax=Math.max(sheetMax,seq);}
  });
 }
 const lock=LockService.getScriptLock();
 lock.waitLock(120000);
 try{
  const current=Number(props.getProperty(propertyKey)||0)||0,max=Math.max(current,sheetMax),first=max+1;
  props.setProperty(propertyKey,String(max+count));
  return Array.from({length:count},(_,i)=>'TID-'+year+'-'+String(first+i).padStart(2,'0'));
 }finally{lock.releaseLock();}
}

function validateTransferEditQuantity_(input,recordId,transferSheet) {
 const normalize=value=>String(value==null?'':value).replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ').toUpperCase();
 const jo=normalize(input['J.O']),item=normalize(input['Item No.']),qty=Number(input.Qty)||0;
 if(!jo||!item)return;
 const source=SpreadsheetApp.openById(JO_SOURCE_ID),sourceSheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
 if(!sourceSheet)throw new Error('Could not find J.O Register source sheet.');
 const last=sourceSheet.getLastRow();let original=0;
 if(last>=JO_SOURCE_START_ROW){
  sourceSheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,10).getDisplayValues().forEach(row=>{
   if(normalize(row[0])===jo&&normalize(row[8])===item)original+=Number(String(row[3]||'').replace(/,/g,''))||0;
  });
 }
 if(!original)throw new Error('J.O. '+input['J.O']+' / Item '+input['Item No.']+' was not found in the J.O Register.');
 const headers=TRANSFER_HEADERS,joIdx=headers.indexOf('J.O'),itemIdx=headers.indexOf('Item No.'),qtyIdx=headers.indexOf('Qty'),idIdx=headers.indexOf('Record ID'),parentIdx=headers.indexOf('Remaining For Record ID');
 const rows=transferSheet.getDataRange().getDisplayValues(),family=new Set([String(recordId)]);
 const current=rows.find((r,i)=>i>0&&String(r[idIdx])===String(recordId));
 const parentId=current&&parentIdx>=0?String(current[parentIdx]||''):'';
 if(parentId)family.add(parentId);
 rows.forEach((r,i)=>{if(i>0&&String(r[parentIdx]||'')===String(recordId))family.add(String(r[idIdx]));});
 let prior=0;
 rows.forEach((row,i)=>{
  if(i===0||family.has(String(row[idIdx]))||family.has(String(row[parentIdx]||'')))return;
  if(normalize(row[joIdx])===jo&&normalize(row[itemIdx])===item)prior+=Number(String(row[qtyIdx]||'').replace(/,/g,''))||0;
 });
 requestTransferExcessApproval_(input['J.O'],input['Item No.'],prior+qty,original);
}
function resolveTransferAutofillFields_(input){
 const normalize=value=>String(value==null?'':value).replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ').toUpperCase();
 const jo=normalize(input['J.O']),item=normalize(input['Item No.']);
 if(!jo||!item)return;
 const source=SpreadsheetApp.openById(JO_SOURCE_ID),sheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
 if(!sheet)throw new Error('Could not find J.O Register source sheet.');
 const last=sheet.getLastRow();if(last<JO_SOURCE_START_ROW)throw new Error('J.O. / Item No. was not found in the J.O Register.');
 const rows=sheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,10).getDisplayValues().filter(r=>normalize(r[0])===jo&&normalize(r[8])===item);
 if(!rows.length)throw new Error('J.O. '+input['J.O']+' / Item '+input['Item No.']+' was not found in the J.O Register.');
 const so=String(rows[0][1]||'').trim(),client=String(rows[0][7]||'').trim();
 if(rows.some(r=>normalize(r[1])!==normalize(so)||normalize(r[7])!==normalize(client)))throw new Error('This J.O. and Item No. match more than one S.O./Client. Please verify the J.O Register.');
 const panels=[...new Set(rows.map(r=>String(r[9]||'').trim()).filter(Boolean))];
 input['S.O']=so;input.Client=client;
 if(!String(input['Panel Name']||'').trim())input['Panel Name']=panels[0]||'';
}
function saveTransfer(input) {
  if(!input)throw new Error('No transfer details received.');
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(TRANSFER_SHEET);
  if(!sh)throw new Error('Click Prepare Database first.');
  ensureTransferAllocationColumns_(sh);
  const id=String(input['Record ID']||''), now=new Date(); let row=-1,old=null;
  if(id){const lastRow=sh.getLastRow();if(lastRow>1){const match=sh.getRange(2,1,lastRow-1,1).createTextFinder(id).matchEntireCell(true).findNext();if(match){row=match.getRow();old=sh.getRange(row,1,1,TRANSFER_HEADERS.length).getValues()[0];}}if(row<0)throw new Error('Transfer record not found. Refresh and try again.');}
  const qtyText=String(input.Qty==null?'':input.Qty).trim(),qty=qtyText?Number(qtyText):(old?Number(old[13])||0:0);
  if(!isFinite(qty)||qty<=0)throw new Error('Qty must be greater than zero.');
  if(old)input.Qty=qty;
  const recordId=id||Utilities.getUuid(),transferId=old?String(old[3]):reserveTransferIds_(1,sh)[0];
  const normalizeTransferKey_=v=>String(v||'').trim().replace(/\s+/g,' ').toUpperCase();
  const qtyChanged=!!old&&Number(old[13])!==qty;
  const joChanged=!!old&&normalizeTransferKey_(input['J.O'])!==normalizeTransferKey_(old[8]);
  const itemChanged=!!old&&normalizeTransferKey_(input['Item No.'])!==normalizeTransferKey_(old[11]);
  if(old&&(joChanged||itemChanged))resolveTransferAutofillFields_(input);
  if(old&&(qtyChanged||joChanged||itemChanged))validateTransferEditQuantity_(input,id,sh);
  if(old&&(joChanged||itemChanged)){
    const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(String),joCol=headers.indexOf('J.O'),itemCol=headers.indexOf('Item No.'),idCol=headers.indexOf('Record ID'),parentCol=headers.indexOf('Remaining For Record ID');
    const newJO=normalizeTransferKey_(input['J.O']),newItem=normalizeTransferKey_(input['Item No.']);
    const all=sh.getDataRange().getValues(),family=new Set([id]);
    const parentId=parentCol>=0?String(old[parentCol]||''):'';if(parentId)family.add(parentId);
    for(let i=1;i<all.length;i++)if(String(all[i][parentCol]||'')===id)family.add(String(all[i][idCol]));
    if(newJO&&newItem)for(let i=1;i<all.length;i++)if(!family.has(String(all[i][idCol]))&&!family.has(String(all[i][parentCol]||''))&&normalizeTransferKey_(all[i][joCol])===newJO&&normalizeTransferKey_(all[i][itemCol])===newItem)throw new Error('This J.O. and Item No. already exist in another transfer record.');
  }
  const fgtsProjectionFields=['Date Received','J.O','S.O','Client','Item No.','Panel Name','Date Finished','Remarks'];
  const projectionValue=(name,value)=>(name==='Date Received'||name==='Date Finished')?formatCell_(value):String(value??'').trim();
  const fgtsProjectionChanged=!!old&&fgtsProjectionFields.some(name=>projectionValue(name,input[name])!==projectionValue(name,old[TRANSFER_HEADERS.indexOf(name)]));
  const wasPassed=!!old&&String(old[TRANSFER_HEADERS.indexOf('Status')]||'').trim().toLowerCase()==='passed';
  const needsAllocationRead=!!old&&(qtyChanged||fgtsProjectionChanged||(String(input.Status||'')==='Passed'&&!wasPassed));
  const linkedAllocations=needsAllocationRead?getAllocationRows_(id):[];
  // A row that is already Passed has already satisfied Done Qty. Preserve its
  // saved Done Qty during ordinary detail edits; do not re-check the removed
  // allocation workflow and incorrectly reject the edit.
  const alreadyAllocated=wasPassed&&!qtyChanged
    ?(Number(old[TRANSFER_HEADERS.indexOf('Done Qty')])||0)
    :(needsAllocationRead?linkedAllocations.reduce((sum,a)=>sum+(Number(a[4])||0),0):(old?Number(old[TRANSFER_HEADERS.indexOf('Done Qty')])||0:0));
  if(alreadyAllocated>qty)throw new Error('The new transfer Qty cannot be less than the already allocated quantity ('+alreadyAllocated+').');
  // Passed status is now confirmed by the Passed Details form (FGTS No., QC In Charge, and Date Finished). Do not require legacy Done Qty/allocation totals.
  const inputObj=Object.assign({},input,{'Transfer ID':transferId,'Done Qty':alreadyAllocated,'Remaining Qty':qty-alreadyAllocated,'QC In Charge':Object.prototype.hasOwnProperty.call(input,'QC In Charge')?input['QC In Charge']:(old?old[18]:[...new Set(linkedAllocations.map(a=>String(a[2]||'').trim()).filter(Boolean))].join(', ')),'FGTS No.':Object.prototype.hasOwnProperty.call(input,'FGTS No.')?input['FGTS No.']:(old?old[19]:[...new Set(linkedAllocations.map(a=>String(a[3]||'').trim()).filter(Boolean))].join(', ')),'Date Finished':Object.prototype.hasOwnProperty.call(input,'Date Finished')?input['Date Finished']:(old?old[20]:latestFinishedDate_(linkedAllocations)),'Category':Object.prototype.hasOwnProperty.call(input,'Category')?input.Category:(old?old[TRANSFER_HEADERS.indexOf('Category')]:''),'Status Remark':Object.prototype.hasOwnProperty.call(input,'Status Remark')?input['Status Remark']:(old?old[21]:''),'Remarks':Object.prototype.hasOwnProperty.call(input,'Remarks')?input['Remarks']:(old?old[22]:''),'Reminders':Object.prototype.hasOwnProperty.call(input,'Reminders')?input.Reminders:(old?old[23]:''),'Allocation Pool Qty':qty,'Remaining For Record ID':old?String(old[TRANSFER_HEADERS.indexOf('Remaining For Record ID')]||''):''});
  if(old && !String(input['Time Received']||'').trim()) inputObj['Time Received']=formatTimeCell_(old[5]);
  const out=TRANSFER_HEADERS.map((h,j)=>h==='Record ID'?recordId:h==='Created At'?(old?old[1]:now):h==='Updated At'?now:(inputObj[h]??''));
  if(row>0)sh.getRange(row,1,1,out.length).setValues([out]);else sh.appendRow(out);
  if(old){
    // Transfer row metadata is directly editable. Keep existing QC allocation rows
    // untouched; allocation history remains the source for FGTS quantity accounting.
  }
  const isPassed=String(inputObj.Status||'').trim().toLowerCase()==='passed';
  // Any successful edit to a Passed Transfer row must republish its complete
  // current details to the same durable FGTS projection record. Also rebuild
  // when a row leaves Passed so its derived FGTS row is removed.
  if(old&&(wasPassed||isPassed)){
    if(qtyChanged)syncRemainingTransferRow_(recordId);
    syncFGTSTransferAllocations_();
  }
  if(!old){const last=sh.getLastRow();sh.getRange(last,TRANSFER_HEADERS.indexOf('Allocation Pool Qty')+1).setValue(qty);}
  invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
  return {ok:true,recordId:recordId,transferId:transferId,message:row>0?'Transfer updated.':'Transfer saved.'};
}

function saveTransfersBatch(common, items) {
 if(!common||!Array.isArray(items)||items.length<1)throw new Error('Add at least one J.O. and item row to save.');
 if(String(common['Record ID']||''))throw new Error('Multi-row save is only available when adding a new transfer.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(TRANSFER_SHEET);
 if(!sh)throw new Error('Click Prepare Database first.');
 ensureTransferAllocationColumns_(sh);
 items.forEach((item,i)=>{
  if(!String(item['J.O']||'').trim())throw new Error('J.O. is required for row '+(i+1)+'.');
  if(!String(item['Item No.']||'').trim())throw new Error('Item No. is required for row '+(i+1)+'.');
  if(!isFinite(Number(item.Qty))||Number(item.Qty)<=0)throw new Error('Row '+(i+1)+' Qty must be greater than zero.');
 });
 validateTransferBatchQuantities_(items,sh);
 const now=new Date(),rows=[],transferId=reserveTransferIds_(1,sh)[0];
 const status=String(common.Status||'Ongoing')==='Passed'?'Ongoing':(common.Status||'Ongoing');
 items.forEach(item=>{
  const recordId=Utilities.getUuid();
  const input=Object.assign({},common,item,{'Record ID':recordId,'Created At':now,'Updated At':now,'Transfer ID':transferId,'Status':status,'Done Qty':0,'Remaining Qty':Number(item.Qty)||0,'QC In Charge':'','FGTS No.':'','Date Finished':'','Reminders':'','Allocation Pool Qty':Number(item.Qty)||0,'Remaining For Record ID':''});
  rows.push(TRANSFER_HEADERS.map(header=>input[header]??''));
 });
 sh.getRange(sh.getLastRow()+1,1,rows.length,TRANSFER_HEADERS.length).setValues(rows);
 syncFGTSTransferAllocations_();
 invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
 return {ok:true,count:rows.length,transferId:transferId,message:'Saved '+rows.length+' detail row(s) under '+transferId+'.'};
}


/**
 * Save spreadsheet-style Transfer Monitoring draft rows.
 * Reuses the existing J.O + Item quantity validator and allocation sync.
 * Each row is an independent transfer record with its own Transfer ID.
 */
function checkTransferDraftExcess(joValue,itemValue,qtyValue) {
 const normalize=value=>String(value==null?'':value).replace(/\\u00a0/g,' ').trim().replace(/\\s+/g,' ').toUpperCase();
 const jo=normalize(joValue),item=normalize(itemValue),qty=Number(qtyValue)||0;
 if(!jo||!item||!isFinite(qty)||qty<=0)return {excess:false};
 const source=SpreadsheetApp.openById(JO_SOURCE_ID),sourceSheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
 if(!sourceSheet)throw new Error('Could not find J.O Register source sheet.');
 const last=sourceSheet.getLastRow(),matches=last>=JO_SOURCE_START_ROW?sourceSheet.getRange(JO_SOURCE_START_ROW,1,last-JO_SOURCE_START_ROW+1,10).getValues().filter(r=>normalize(r[0])===jo&&normalize(r[8])===item):[];
 if(!matches.length)return {excess:false};
 const original=matches.reduce((sum,r)=>sum+(Number(String(r[3]||'').replace(/,/g,''))||0),0);
 const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(TRANSFER_SHEET);
 let prior=0;
 if(sh&&sh.getLastRow()>1){
  const joCol=TRANSFER_HEADERS.indexOf('J.O'),itemCol=TRANSFER_HEADERS.indexOf('Item No.'),qtyCol=TRANSFER_HEADERS.indexOf('Qty');
  sh.getRange(2,1,sh.getLastRow()-1,TRANSFER_HEADERS.length).getValues().forEach(r=>{if(normalize(r[joCol])===jo&&normalize(r[itemCol])===item)prior+=Number(String(r[qtyCol]||'').replace(/,/g,''))||0;});
 }
 const total=prior+qty;
 if(total<=getTransferApprovedLimit_(jo,item,original))return {excess:false};
 return {excess:true,jo:String(matches[0][0]),item:String(matches[0][8]),original:original,total:total};
}

function saveTransferRowsBatch(rows) {
 if(!Array.isArray(rows)||!rows.length)throw new Error('Add at least one transfer row before saving.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(TRANSFER_SHEET);
 if(!sh)throw new Error('Click Prepare Database first.');
 ensureTransferAllocationColumns_(sh);
 const source=SpreadsheetApp.openById(JO_SOURCE_ID),sourceSheet=source.getSheets().find(s=>s.getSheetId()===JO_SOURCE_GID);
 if(!sourceSheet)throw new Error('Could not find J.O Register source sheet.');
 const sourceLast=sourceSheet.getLastRow(),sourceRows=sourceLast>=JO_SOURCE_START_ROW?sourceSheet.getRange(JO_SOURCE_START_ROW,1,sourceLast-JO_SOURCE_START_ROW+1,10).getValues():[];
 const normalize=value=>String(value==null?'':value).replace(/\u00a0/g,' ').trim().replace(/\s+/g,' ').toUpperCase();
 const sourceByJobItem=new Map();sourceRows.forEach(src=>{const key=normalize(src[0])+'|'+normalize(src[8]);if(!sourceByJobItem.has(key))sourceByJobItem.set(key,[]);sourceByJobItem.get(key).push(src)});
 rows.forEach((row,i)=>{
  if(String(row.Status||'')==='Passed')throw new Error('A new transfer cannot be marked Passed before QC allocations are completed.');
  if(!String(row['Date Received']||'').trim())throw new Error('Date Received is required for row '+(i+1)+'.');
  if(!String(row['J.O']||'').trim())throw new Error('J.O. is required for row '+(i+1)+'.');
  if(!String(row['Item No.']||'').trim())throw new Error('Item No. is required for row '+(i+1)+'.');
  if(!isFinite(Number(row.Qty))||Number(row.Qty)<=0)throw new Error('Row '+(i+1)+' Qty must be greater than zero.');
  const jo=normalize(row['J.O']),item=normalize(row['Item No.']);
  const matches=sourceByJobItem.get(jo+'|'+item)||[];
  if(!matches.length)throw new Error('Row '+(i+1)+': J.O. '+row['J.O']+' / Item '+row['Item No.']+' was not found in the J.O Register.');
  const so=String(matches[0][1]||'').trim(),client=String(matches[0][7]||'').trim();
  if(matches.some(src=>normalize(src[1])!==normalize(so)||normalize(src[7])!==normalize(client)))throw new Error('Row '+(i+1)+': this J.O. and Item No. match more than one S.O./Client. Please verify the source record.');
  const panels=[...new Set(matches.map(src=>String(src[9]||'').trim()).filter(Boolean))];
  row['S.O']=so;row.Client=client;
  if(!String(row['Panel Name']||'').trim())row['Panel Name']=panels[0]||'';
 });
 // Validate against the source rows and existing transfer rows already indexed
 // for this request. Avoid the second full J.O source read in the old validator.
 const pendingByKey=new Map();
 rows.forEach((row,i)=>{const key=normalize(row['J.O'])+'|'+normalize(row['Item No.']);pendingByKey.set(key,(pendingByKey.get(key)||0)+(Number(row.Qty)||0));});
 const transferLast=sh.getLastRow(),priorByKey=new Map();
 if(transferLast>1){
  const joCol=TRANSFER_HEADERS.indexOf('J.O')+1,itemCol=TRANSFER_HEADERS.indexOf('Item No.')+1,qtyCol=TRANSFER_HEADERS.indexOf('Qty')+1;
  const firstCol=joCol,lastCol=Math.max(joCol,itemCol,qtyCol),width=lastCol-firstCol+1;
  const existing=sh.getRange(2,firstCol,transferLast-1,width).getValues();
  existing.forEach(r=>{const key=normalize(r[joCol-firstCol])+'|'+normalize(r[itemCol-firstCol]);if(key!=='|')priorByKey.set(key,(priorByKey.get(key)||0)+(Number(String(r[qtyCol-firstCol]||'').replace(/,/g,''))||0));});
 }
 pendingByKey.forEach((pending,key)=>{
  const matches=sourceByJobItem.get(key)||[],original=matches.reduce((sum,src)=>sum+(Number(String(src[3]||'').replace(/,/g,''))||0),0);
  if(!original)throw new Error('J.O. / Item '+key.replace('|',' / ')+' was not found in the J.O Register.');
  const total=(priorByKey.get(key)||0)+pending;
  requestTransferExcessApproval_(matches[0][0],matches[0][8],total,original);
 });
 const now=new Date(),ids=reserveTransferIds_(rows.length,sh),out=rows.map((row,i)=>{
  const recordId=Utilities.getUuid(),qty=Number(row.Qty)||0;
  const input=Object.assign({},row,{'Record ID':recordId,'Created At':now,'Updated At':now,'Transfer ID':ids[i],'Status':String(row.Status||''),'Done Qty':0,'Remaining Qty':qty,'QC In Charge':'','FGTS No.':'','Date Finished':'','Reminders':'','Allocation Pool Qty':qty,'Remaining For Record ID':''});
  return TRANSFER_HEADERS.map(header=>input[header]??'');
 });
 sh.getRange(sh.getLastRow()+1,1,out.length,TRANSFER_HEADERS.length).setValues(out);
 // New rows have no QC allocations yet, so the FGTS allocation projection does not need a full rebuild.
 invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
 const savedRecords=out.map(row=>{const rec={};TRANSFER_HEADERS.forEach((header,index)=>rec[header]=formatCell_(row[index]));return rec;});
 return {ok:true,count:out.length,records:savedRecords,message:'Saved '+out.length+' transfer row(s). Each row received a unique Transfer ID.'};
}

function saveAdditionalTransfersBatch(common, items) {
  if(!Array.isArray(items))items=[];
  if(!items.length)items=[{}];
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(TRANSFER_SHEET);
  if(!sh)throw new Error('Click Prepare Database first.');
  ensureTransferAllocationColumns_(sh);
  const now=new Date(),saved=[],reservedIds=reserveTransferIds_(items.length,sh);
  items.forEach((item,index)=>{
    const transferId=reservedIds[index],recordId=Utilities.getUuid();
    const inputObj=Object.assign({},common,item,{'Record ID':recordId,'Created At':now,'Updated At':now,'Transfer ID':transferId,'Done Qty':0,'Remaining Qty':Number(item.Qty)||0,'QC In Charge':'','FGTS No.':'','Date Finished':'','Reminders':'','Status':String(common.Status||'Ongoing'),'Allocation Pool Qty':Number(item.Qty)||0,'Remaining For Record ID':''});
    const out=TRANSFER_HEADERS.map(h=>h==='Record ID'?recordId:h==='Created At'||h==='Updated At'?now:(inputObj[h]??''));
    sh.appendRow(out);saved.push(transferId);
  });
  syncFGTSTransferAllocations_();
  invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
  return {ok:true,count:saved.length,transferIds:saved,message:'Saved '+saved.length+' additional item row(s) in free-form mode.'};
}

function latestFinishedDate_(allocations) {
  const dates=allocations.map(a=>a[5]).filter(v=>v!==''&&v!=null);
  if(!dates.length)return '';
  dates.sort((a,b)=>{
    const da=a instanceof Date?a:new Date(a),db=b instanceof Date?b:new Date(b);
    const ta=da.getTime(),tb=db.getTime();
    if(!isNaN(ta)&&!isNaN(tb))return tb-ta;
    return String(b).localeCompare(String(a));
  });
  return formatCell_(dates[0]);
}

function saveAllocationsBatch(recordId, common, entries) {
  if(!recordId||!common||!Array.isArray(entries))throw new Error('Transfer Record ID and allocation details are required.');
  const ss=SpreadsheetApp.openById(DATABASE_ID),transfer=ss.getSheetByName(TRANSFER_SHEET),sh=ss.getSheetByName(ALLOCATION_SHEET);
  if(!transfer||!sh)throw new Error('Click Prepare Database first.');
  migrateAllocationRecordIds_(transfer,sh);
  const tr=transfer.getDataRange().getValues().find((r,i)=>i>0&&String(r[0])===String(recordId));
  if(!tr)throw new Error('Parent transfer record not found.');
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0],idx=name=>headers.indexOf(name);
  const fgts=String(common['FGTS No.']||'').trim(),category=String(common.Category||'').trim(),remarks=String(common['Allocation Remarks']||'').trim();
  if(!fgts)throw new Error('FGTS No. is required.');
  const rows=sh.getDataRange().getValues();
  if(!entries.length){
    const matches=[];
    for(let i=1;i<rows.length;i++)if(String(rows[i][idx('Transfer Record ID')])===String(recordId))matches.push({row:i+1});
    if(!matches.length)throw new Error('No saved QC allocations were found for this transfer.');
    const now=new Date(),commonValues={'FGTS No.':fgts,'Date Finished':String(common['Date Finished']||'').trim(),'Category':category,'Allocation Remarks':remarks,'Updated At':now};
    Object.keys(commonValues).forEach(name=>{if(idx(name)<0)throw new Error('Missing allocation column: '+name+'. Please run Prepare Database, then try again.');});
    matches.forEach(item=>Object.keys(commonValues).forEach(name=>sh.getRange(item.row,idx(name)+1).setValue(commonValues[name])));
    SpreadsheetApp.flush();
    matches.forEach(item=>{const saved=sh.getRange(item.row,1,1,headers.length).getValues()[0];Object.keys(commonValues).forEach(name=>{const expected=commonValues[name] instanceof Date?Utilities.formatDate(commonValues[name],Session.getScriptTimeZone(),'yyyy-MM-dd'):String(commonValues[name]??'');const actual=saved[idx(name)] instanceof Date?Utilities.formatDate(saved[idx(name)],Session.getScriptTimeZone(),'yyyy-MM-dd'):String(saved[idx(name)]??'');if(expected!==actual)throw new Error('The '+name+' change was not confirmed in the allocation record. Please try saving again.');});});
    syncTransferSummary_(recordId);syncRemainingTransferRow_(recordId);syncFGTSTransferAllocations_();
    invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
    return {ok:true,message:'All FGTS / QC allocation details updated.'};
  }
  const cleaned=entries.map(e=>({id:String(e['Allocation ID']||''),qc:String(e['QC In Charge']||'').trim(),qty:Number(e.Qty)}));
  cleaned.forEach(e=>{if(!e.qc)throw new Error('QC In Charge is required for every row.');if(!isFinite(e.qty)||e.qty<=0)throw new Error('Every QC Qty must be greater than zero.');});
  const keepIds=cleaned.map(e=>e.id).filter(Boolean);
  const existingTotal=rows.slice(1).reduce((sum,r)=>sum+(String(r[idx('Transfer Record ID')])===String(recordId)&&!keepIds.includes(String(r[idx('Allocation ID')]))?(Number(r[idx('Qty')])||0):0),0);
  const incomingTotal=cleaned.reduce((sum,e)=>sum+e.qty,0);
  if(existingTotal+incomingTotal>Number(tr[13]))throw new Error('Total allocated quantity ('+(existingTotal+incomingTotal)+') cannot exceed transfer Qty ('+tr[13]+').');
  const now=new Date();
  cleaned.forEach(e=>{
    let row=-1,old=null;
    if(e.id){for(let i=1;i<rows.length;i++)if(String(rows[i][idx('Allocation ID')])===e.id&&String(rows[i][idx('Transfer Record ID')])===String(recordId)){row=i+1;old=rows[i];break;}if(row<0)throw new Error('Allocation not found. Refresh and try again.');}
    const aid=e.id||Utilities.getUuid();
    const out=headers.map(h=>h==='Allocation ID'?aid:h==='Transfer ID'?tr[3]:h==='Transfer Record ID'?recordId:h==='QC In Charge'?e.qc:h==='FGTS No.'?fgts:h==='Qty'?e.qty:h==='Date Finished'?(common['Date Finished']||''):h==='Allocation Remarks'?remarks:h==='Created At'?(old?old[idx('Created At')]:now):h==='Updated At'?now:h==='Category'?category:'');
    if(row>0)sh.getRange(row,1,1,out.length).setValues([out]);else sh.appendRow(out);
  });
  if(common['Replace All']){for(let i=rows.length-1;i>=1;i--)if(String(rows[i][idx('Transfer Record ID')])===String(recordId)&&!keepIds.includes(String(rows[i][idx('Allocation ID')])))sh.deleteRow(i+1);}
  syncTransferSummary_(recordId);syncRemainingTransferRow_(recordId);syncFGTSTransferAllocations_();
  invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
  return {ok:true,message:common['Replace All']?'QC allocation changes saved.':(keepIds.length?'QC allocation changes saved.':'All QC allocations saved.')};
}

function ensureAllocationCategoryColumn_(sh) {
  const lastCol=Math.max(sh.getLastColumn(),1);
  const headers=sh.getRange(1,1,1,lastCol).getDisplayValues()[0].map(v=>String(v||'').trim());
  ['Category','Transfer Record ID'].forEach(name=>{
    if(headers.indexOf(name)<0){const col=sh.getLastColumn()+1;sh.getRange(1,col).setValue(name).setFontWeight('bold').setBackground('#142b4a').setFontColor('#ffffff');}
  });
}
function migrateAllocationRecordIds_(transfer,alloc) {
  ensureAllocationCategoryColumn_(alloc);
  const t=transfer.getDataRange().getValues(),a=alloc.getDataRange().getValues();
  const transferCol=TRANSFER_HEADERS.indexOf('Transfer ID'),recordCol=TRANSFER_HEADERS.indexOf('Record ID');
  const byTransfer={};
  for(let i=1;i<t.length;i++){const tid=String(t[i][transferCol]||'');if(tid)(byTransfer[tid]||(byTransfer[tid]=[])).push(String(t[i][recordCol]||''));}
  const headers=alloc.getRange(1,1,1,alloc.getLastColumn()).getDisplayValues()[0];
  const recordIdCol=headers.indexOf('Transfer Record ID');
  let migrated=0,ambiguous=0;
  for(let i=1;i<a.length;i++){
    if(String(a[i][recordIdCol]||''))continue;
    const tid=String(a[i][1]||''),matches=byTransfer[tid]||[];
    if(matches.length===1&&matches[0]){alloc.getRange(i+1,recordIdCol+1).setValue(matches[0]);migrated++;}
    else if(matches.length>1)ambiguous++;
  }
  return {migrated:migrated,ambiguous:ambiguous};
}

function updateAllocationRemarksOnly(recordId, remarks) {
  if(!recordId)throw new Error('Transfer Record ID is required.');
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(ALLOCATION_SHEET),transfer=ss.getSheetByName(TRANSFER_SHEET);
  if(!sh||sh.getLastRow()<2)throw new Error('No saved QC allocations were found for this transfer.');
  migrateAllocationRecordIds_(transfer,sh);
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0];
  const recordCol=headers.indexOf('Transfer Record ID'),remarksCol=headers.indexOf('Allocation Remarks'),updatedCol=headers.indexOf('Updated At');
  const values=sh.getDataRange().getValues(),now=new Date();let updated=0;
  for(let i=1;i<values.length;i++){
    if(String(values[i][recordCol])!==String(recordId))continue;
    sh.getRange(i+1,remarksCol+1).setValue(String(remarks||'').trim());
    if(updatedCol>=0)sh.getRange(i+1,updatedCol+1).setValue(now);
    updated++;
  }
  if(!updated)throw new Error('No saved QC allocations were found for this transfer.');
  syncTransferSummary_(recordId);
  syncFGTSTransferAllocations_();
  invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
  return {ok:true,message:'Allocation Remarks updated successfully.'};
}

function getAllocations(recordId) {
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(ALLOCATION_SHEET),transfer=ss.getSheetByName(TRANSFER_SHEET);
  if(!sh||sh.getLastRow()<2)return {ok:true,allocations:[]};
  migrateAllocationRecordIds_(transfer,sh);
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0],idx=name=>headers.indexOf(name);
  const rows=sh.getDataRange().getValues().slice(1).filter(r=>String(r[idx('Transfer Record ID')])===String(recordId));
  return {ok:true,allocations:rows.map(r=>({'Allocation ID':r[idx('Allocation ID')],'Transfer ID':r[idx('Transfer ID')],'QC In Charge':r[idx('QC In Charge')],'FGTS No.':r[idx('FGTS No.')],'Qty':r[idx('Qty')],'Date Finished':formatCell_(r[idx('Date Finished')]),'Allocation Remarks':r[idx('Allocation Remarks')],Category:r[idx('Category')]||''}))};
}

function saveAllocation(recordId,input) {
  if(!recordId||!input)throw new Error('Transfer Record ID and allocation details are required.');
  const ss=SpreadsheetApp.openById(DATABASE_ID),transfer=ss.getSheetByName(TRANSFER_SHEET),sh=ss.getSheetByName(ALLOCATION_SHEET);
  if(!transfer||!sh)throw new Error('Click Prepare Database first.');
  migrateAllocationRecordIds_(transfer,sh);
  const tr=transfer.getDataRange().getValues().find((r,i)=>i>0&&String(r[0])===String(recordId));
  if(!tr)throw new Error('Parent transfer record not found.');
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0],idx=name=>headers.indexOf(name);
  const qc=String(input['QC In Charge']||'').trim(),qty=Number(input.Qty),id=String(input['Allocation ID']||'');
  if(!qc)throw new Error('QC In Charge is required.');
  if(!isFinite(qty)||qty<=0)throw new Error('Allocation Qty must be greater than zero.');
  const rows=sh.getDataRange().getValues();let row=-1;
  if(id){for(let i=1;i<rows.length;i++)if(String(rows[i][idx('Allocation ID')])===id&&String(rows[i][idx('Transfer Record ID')])===String(recordId)){row=i+1;break;}if(row<0)throw new Error('Allocation not found. Refresh and try again.');}
  const existingTotal=rows.slice(1).reduce((sum,r)=>sum+(String(r[idx('Transfer Record ID')])===String(recordId)&&String(r[idx('Allocation ID')])!==id?(Number(r[idx('Qty')])||0):0),0);
  if(existingTotal+qty>Number(tr[13]))throw new Error('Total allocated quantity ('+(existingTotal+qty)+') cannot exceed transfer Qty ('+tr[13]+').');
  const now=new Date(),aid=id||Utilities.getUuid();
  if(row>0){
    // Update every editable allocation field by its actual header position.
    // This avoids a partial-row write silently leaving FGTS/category/date/remarks unchanged.
    const valuesToSave={
      'QC In Charge':qc,
      'Qty':qty,
      'FGTS No.':String(input['FGTS No.']||'').trim(),
      'Date Finished':String(input['Date Finished']||'').trim(),
      'Category':String(input.Category||'').trim(),
      'Allocation Remarks':String(input['Allocation Remarks']||'').trim(),
      'Updated At':now
    };
    Object.keys(valuesToSave).forEach(name=>{
      const col=idx(name);
      if(col<0)throw new Error('Missing allocation column: '+name+'. Please run Prepare Database, then try again.');
      sh.getRange(row,col+1).setValue(valuesToSave[name]);
    });
    SpreadsheetApp.flush();
    const saved=sh.getRange(row,1,1,headers.length).getValues()[0];
    Object.keys(valuesToSave).forEach(name=>{
      const col=idx(name);
      const expected=valuesToSave[name] instanceof Date?Utilities.formatDate(valuesToSave[name],Session.getScriptTimeZone(),'yyyy-MM-dd'):String(valuesToSave[name]??'');
      const actual=saved[col] instanceof Date?Utilities.formatDate(saved[col],Session.getScriptTimeZone(),'yyyy-MM-dd'):String(saved[col]??'');
      if(expected!==actual)throw new Error('The '+name+' change was not confirmed in the allocation record. Please try saving again.');
    });
  }else{
    const fgts=String(input['FGTS No.']||'').trim();if(!fgts)throw new Error('FGTS No. is required for a new allocation.');
    const out=headers.map(h=>h==='Allocation ID'?aid:h==='Transfer ID'?tr[3]:h==='Transfer Record ID'?recordId:h==='QC In Charge'?qc:h==='FGTS No.'?fgts:h==='Qty'?qty:h==='Date Finished'?(input['Date Finished']||''):h==='Allocation Remarks'?(input['Allocation Remarks']||''):h==='Created At'?now:h==='Updated At'?now:h==='Category'?(input.Category||''):'');
    sh.appendRow(out);
  }
  syncTransferSummary_(recordId);syncRemainingTransferRow_(recordId);
  syncFGTSTransferAllocations_();
  invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
  return {ok:true,message:row>0?'QC allocation updated.':'QC allocation saved.'};
}

function deleteAllocation(recordId,allocationId) {
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(ALLOCATION_SHEET),transfer=ss.getSheetByName(TRANSFER_SHEET);
  if(!sh)throw new Error('Allocation sheet not found.');
  migrateAllocationRecordIds_(transfer,sh);
  const rows=sh.getDataRange().getValues(),headers=rows[0].map(v=>String(v||'').trim()),recordCol=headers.indexOf('Transfer Record ID');
  for(let i=1;i<rows.length;i++)if(String(rows[i][0])===String(allocationId)&&String(rows[i][recordCol])===String(recordId)){sh.deleteRow(i+1);syncTransferSummary_(recordId);syncRemainingTransferRow_(recordId);syncFGTSTransferAllocations_();
  invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');return {ok:true,message:'Allocation deleted.'};}
  throw new Error('Allocation not found.');
}

function updateTransferStatusFast(recordId,nextStatus,remark,details){
 const id=String(recordId||'').trim(),status=String(nextStatus||'').trim(),extra=details&&typeof details==='object'?details:{};
 if(!id||!['Ongoing','For line up','Hold','Passed'].includes(status))throw new Error('A valid transfer and status are required.');
 if(status==='Passed'&&(!String(extra.fgtsNo||'').trim()||!String(extra.qcInCharge||'').trim()||!String(extra.dateFinished||'').trim()))throw new Error('FGTS No., QC In Charge, and Date Finished are required before marking Passed.');
 if(status==='Hold'&&!String(remark||'').trim())throw new Error('Status Remark is required before putting a transfer on Hold.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(TRANSFER_SHEET);
 if(!sh||sh.getLastRow()<2)throw new Error('Transfer record not found.');
 const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()),ix=name=>headers.indexOf(name);
 const idCol=ix('Record ID'),statusCol=ix('Status'),remarkCol=ix('Status Remark'),updatedCol=ix('Updated At');
 if(idCol<0||statusCol<0)throw new Error('Transfer status columns are missing.');
 const match=sh.getRange(2,idCol+1,sh.getLastRow()-1,1).createTextFinder(id).matchEntireCell(true).findNext();
 if(!match)throw new Error('Transfer record not found. Refresh and try again.');
 const row=match.getRow(),current=String(sh.getRange(row,statusCol+1).getDisplayValue()||'');
 if(current==='Passed'&&status!=='Passed')throw new Error('A Passed transfer must be reopened through the allocation confirmation.');
 sh.getRange(row,statusCol+1).setValue(status);
 if(remarkCol>=0)sh.getRange(row,remarkCol+1).setValue(String(remark||''));
 if(status==='Passed'){
  [['FGTS No.',extra.fgtsNo],['QC In Charge',extra.qcInCharge],['Date Finished',extra.dateFinished]].forEach(pair=>{const col=ix(pair[0]);if(col>=0)sh.getRange(row,col+1).setValue(pair[1]);});
 }
 if(updatedCol>=0)sh.getRange(row,updatedCol+1).setValue(new Date());
 // A Passed status must immediately publish its QC allocation rows to FGTS Monitoring.
 // Keep this in the same server action so the derived FGTS sheet and its cache are
 // refreshed before the client performs its silent FGTS reload.
 if(status==='Passed')syncFGTSTransferAllocations_();
 invalidateModuleCache_('Transfer Monitoring','FGTS Monitoring');
 return {ok:true,recordId:id,status:status,message:'Status updated.'};
}

function reopenPassedTransfer(recordId,nextStatus){
 const id=String(recordId||'').trim(),next=String(nextStatus||'').trim();
 if(!id||!['Ongoing','For line up'].includes(next))throw new Error('A valid transfer and status are required.');
 const ss=SpreadsheetApp.openById(DATABASE_ID),transfer=ss.getSheetByName(TRANSFER_SHEET),alloc=ss.getSheetByName(ALLOCATION_SHEET);
 if(!transfer||!alloc)throw new Error('Transfer or allocation sheet is missing.');
 ensureTransferAllocationColumns_(transfer);migrateAllocationRecordIds_(transfer,alloc);
 const headers=transfer.getRange(1,1,1,transfer.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()),ix=name=>headers.indexOf(name);
 const values=transfer.getDataRange().getValues();let parentRow=-1,parent=null;
 for(let i=1;i<values.length;i++)if(String(values[i][ix('Record ID')])===id){parentRow=i+1;parent=values[i];break;}
 if(parentRow<0)throw new Error('Transfer record not found. Refresh and try again.');
 if(String(parent[ix('Status')])!=='Passed')throw new Error('This transfer is no longer Passed. Refresh and try again.');
 const allocationHeaders=alloc.getRange(1,1,1,alloc.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()),allocationRecordCol=allocationHeaders.indexOf('Transfer Record ID');
 const childIds=new Set([id]);
 for(let i=1;i<values.length;i++)if(String(values[i][ix('Remaining For Record ID')])===id)childIds.add(String(values[i][ix('Record ID')]));
 if(alloc.getLastRow()>1){const allocationRows=alloc.getDataRange().getValues();for(let i=allocationRows.length-1;i>=1;i--)if(childIds.has(String(allocationRows[i][allocationRecordCol])))alloc.deleteRow(i+1);}
 for(let i=values.length-1;i>=1;i--)if(String(values[i][ix('Remaining For Record ID')])===id)transfer.deleteRow(i+1);
 const pool=Number(parent[ix('Allocation Pool Qty')])||Number(parent[ix('Qty')])||0;
 const set=(name,value)=>{const col=ix(name);if(col>=0)transfer.getRange(parentRow,col+1).setValue(value);};
 set('Qty',pool);set('Allocation Pool Qty',pool);set('Done Qty',0);set('Remaining Qty',pool);
 set('QC In Charge','');set('FGTS No.','');set('Date Finished','');set('Category','');set('Remarks','');set('Status',next);set('Reminders','');
 syncFGTSTransferAllocations_();invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
 return {ok:true,recordId:id,status:next,message:'Transfer status updated and its QC allocation details were cleared.'};
}

function deleteTransfer(recordId) {
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(TRANSFER_SHEET),alloc=ss.getSheetByName(ALLOCATION_SHEET);
  if(!sh)throw new Error('Transfer sheet not found.');
  const rows=sh.getDataRange().getValues();let transferId='',row=-1;
  for(let i=1;i<rows.length;i++)if(String(rows[i][0])===String(recordId)){row=i+1;transferId=String(rows[i][3]);break;}
  if(row<0)throw new Error('Transfer record not found.');
  if(alloc&&alloc.getLastRow()>1){migrateAllocationRecordIds_(sh,alloc);const a=alloc.getDataRange().getValues(),headers=a[0].map(v=>String(v||'').trim()),recordCol=headers.indexOf('Transfer Record ID');for(let i=a.length-1;i>=1;i--)if(String(a[i][recordCol])===String(recordId))alloc.deleteRow(i+1);}
  sh.deleteRow(row);
  // Deletion is committed at this point. A downstream sync failure must not
  // report the delete as failed and cause the UI to restore a deleted row.
  let syncWarning='';
  try{syncFGTSTransferAllocations_();}catch(syncErr){syncWarning=String(syncErr&&syncErr.message||syncErr||'FGTS sync needs attention.');}
  invalidateModuleCache_('Transfer Monitoring','J.O Register','FGTS Monitoring');
  return {ok:true,message:'Transfer record and its linked QC allocations were deleted.'+(syncWarning?' FGTS sync warning: '+syncWarning:'')};
}

function getAllocationRows_(recordId) {
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(ALLOCATION_SHEET),transfer=ss.getSheetByName(TRANSFER_SHEET);
  if(!sh||sh.getLastRow()<2)return [];
  migrateAllocationRecordIds_(transfer,sh);
  const headers=sh.getRange(1,1,1,sh.getLastColumn()).getDisplayValues()[0],recordCol=headers.indexOf('Transfer Record ID');
  return sh.getDataRange().getValues().slice(1).filter(r=>String(r[recordCol])===String(recordId));
}

function syncTransferSummary_(recordId,allocationRows) {
  const ss=SpreadsheetApp.openById(DATABASE_ID),sh=ss.getSheetByName(TRANSFER_SHEET),allocSh=ss.getSheetByName(ALLOCATION_SHEET);
  const lastRow=sh?sh.getLastRow():0;if(lastRow<2)return;
  const match=sh.getRange(2,1,lastRow-1,1).createTextFinder(String(recordId)).matchEntireCell(true).findNext();
  if(!match)return;
  const rowIndex=match.getRow(),tr=sh.getRange(rowIndex,1,1,TRANSFER_HEADERS.length).getValues()[0],allocs=Array.isArray(allocationRows)?allocationRows:getAllocationRows_(recordId);
  const allocHeaders=allocSh&&allocSh.getLastColumn()>0?allocSh.getRange(1,1,1,allocSh.getLastColumn()).getDisplayValues()[0].map(v=>String(v||'').trim()):ALLOCATION_HEADERS;
  const ai=name=>allocHeaders.indexOf(name);
  const done=allocs.reduce((sum,a)=>sum+(Number(a[ai('Qty')])||0),0);
  const qc=[...new Set(allocs.map(a=>String(a[ai('QC In Charge')]||'').trim()).filter(Boolean))].join(', ');
  const fgts=[...new Set(allocs.map(a=>String(a[ai('FGTS No.')]||'').trim()).filter(Boolean))].join(', ');
  const finished=latestFinishedDate_(allocs),qty=Number(tr[13])||0;
  sh.getRange(rowIndex,17,1,5).setValues([[done,Math.max(0,qty-done),qc,fgts,finished]]);
  const allocationRemarks=[...new Set(allocs.map(a=>String(a[ai('Allocation Remarks')]||'').trim()).filter(Boolean))].join(' | ');sh.getRange(rowIndex,23).setValue(allocationRemarks);
  let status=String(tr[15]||''),received=tr[4];
  if(qty>0&&done>=qty){status='Passed';sh.getRange(rowIndex,16).setValue(status);}
  else if(status==='Passed'){status='Ongoing';sh.getRange(rowIndex,16).setValue(status);}
  let reminder='';
  if(['Ongoing','Hold','For line up'].includes(status)&&received){const d=new Date(received);const days=Math.floor((new Date().setHours(0,0,0,0)-d.setHours(0,0,0,0))/86400000);if(days>=REMINDER_AFTER_DAYS)reminder='Delayed ('+days+' days)';}
  sh.getRange(rowIndex,24).setValue(reminder);
}

function deleteJO(recordId) {
  const sh=SpreadsheetApp.openById(DATABASE_ID).getSheetByName(JO_SHEET),rows=sh.getDataRange().getValues();
  for(let i=1;i<rows.length;i++)if(String(rows[i][0])===String(recordId)){sh.deleteRow(i+1);return {ok:true,message:'J.O record deleted.'};}
  throw new Error('J.O record not found.');
}
function formatCell_(v){if(v instanceof Date)return Utilities.formatDate(v,Session.getScriptTimeZone(),'yyyy-MM-dd');return v==null?'':v;}
function formatTimeCell_(v){if(v instanceof Date)return Utilities.formatDate(v,Session.getScriptTimeZone(),'HH:mm');return v==null?'':String(v).trim();}
function formatPdiTimeCell_(v){if(v instanceof Date)return Utilities.formatDate(v,Session.getScriptTimeZone(),'h:mm a');const s=String(v==null?'':v).trim(),m=s.match(/^(\d{1,2}):(\d{2})$/);if(!m)return s;const h=Number(m[1]);return ((h%12)||12)+':'+m[2]+' '+(h>=12?'PM':'AM');}

// Deployment sync marker: persistent FGTS/J.O source snapshots are enabled.
