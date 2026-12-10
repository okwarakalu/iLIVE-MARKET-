// iLIVE GENERAL MARKET - TEST MARKET - UPDATED MERGED v3
// Past + Video 1 + Video 2 Corrections - Owns ONLY: Live Market / Jobs / Search / Filter / Accept / Recommend
// Compact Card - ONLY 2 Buttons - Accept + Recommend - No Unlock, No View - Images = Nigerian Black African ONLY
var jobs = [];
var BLACK_PHOTOS=[
  'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=200&q=80',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84c8bc631?w=200&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&q=80',
  'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=200&q=80',
  'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=200&q=80',
  'https://images.unsplash.com/photo-1607746882042-4a306df9e0b8?w=200&q=80'
];
function getBlackPhoto(i){ return BLACK_PHOTOS[(i||0)%BLACK_PHOTOS.length]; }
function getDefaultJobs(){
  return [
    {id:1, cat:'Post Vacancy', title:'Need Plumber in Ikeja - Urgent', loc:'Ikeja, Lagos', price:'₦15,000', poster:'Mr. Ade', desc:'Fix kitchen sink + bathroom pipe. Today.', time:'2 min ago', online:true, photo:getBlackPhoto(0)},
    {id:2, cat:'Hire Me', title:'Professional Tailor - Aso Oke & Suits', loc:'Surulere, Lagos', price:'₦8,000', poster:'Aisha T.', desc:'I sew suits, Aso Oke, native wear.', time:'5 min ago', online:true, photo:getBlackPhoto(1)},
    {id:3, cat:'Sell Property', title:'2 Bedroom Flat - Lekki', loc:'Lekki, Lagos', price:'₦2,500,000/yr', poster:'Tunde E.', desc:'Clean flat, water, light, security.', time:'9 min ago', online:false, photo:getBlackPhoto(2)},
    {id:4, cat:'Sell Product', title:'Fresh Yams - Bag of 50', loc:'Mile 12, Lagos', price:'₦45,000', poster:'Mama Nkechi', desc:'Fresh yams from Benue.', time:'12 min ago', online:true, photo:getBlackPhoto(3)},
    {id:5, cat:'Post Errand', title:'Need Someone to Pick Package', loc:'Abuja, FCT', price:'₦3,500', poster:'Chidi O.', desc:'Pick package from Wuse 2 to Garki.', time:'15 min ago', online:true, photo:getBlackPhoto(4)},
    {id:6, cat:'Rent Me', title:'Rent Me - Driver for Day', loc:'Abuja, FCT', price:'₦12,000/day', poster:'Emeka D.', desc:'Experienced driver, knows Abuja well.', time:'18 min ago', online:false, photo:getBlackPhoto(5)},
    {id:7, cat:'Hire Me', title:'Hire Me - Barber - Haircut + Dreadlocks', loc:'Wuse 2, Abuja', price:'₦5,000', poster:'Barber Kings', desc:'Clean fade, dreadlocks, shaving. Home service available.', time:'1 min ago', online:true, photo:getBlackPhoto(6)}
  ];
}
function loadJobs(){
  var saved=[]; try{ saved=JSON.parse(localStorage.getItem('ilive_test_jobs')||'[]'); }catch(e){ saved=[]; }
  saved.forEach(function(j,i){ if(!j.photo || j.photo.indexOf('1507003211169')!==-1) j.photo=getBlackPhoto(i); });
  var defaults=getDefaultJobs();
  var merged=[]; var seen={};
  saved.concat(defaults).forEach(function(j){ if(!seen[j.id]){ seen[j.id]=true; merged.push(j); } });
  merged.sort(function(a,b){ return (b.id||0)-(a.id||0); });
  jobs=merged; window.jobs=jobs;
  return jobs;
}
function saveJobs(){ try{ localStorage.setItem('ilive_test_jobs', JSON.stringify(jobs)); }catch(e){} }
function marketToast(m){ if(typeof toast==='function') toast(m); else alert(m); }
function getJobIcon(j){
  if(j.cat==='Post Vacancy') return '🔧 Plumber';
  if(j.cat==='Hire Me') return '✂️ Tailor';
  if(j.cat==='Sell Property') return '🏠 Agent';
  if(j.cat==='Sell Product' || j.cat==='Sell Products') return '🛍️ Seller';
  if(j.cat==='Post Errand') return '🏃 Runner';
  if(j.cat==='Rent Me') return '🚗 Driver';
  return '💼 Worker';
}
function getAcceptCost(){ return 1; }function renderMarketJobs(){
  loadJobs();
  var h=document.getElementById('homeBox'); if(!h) return;
  h.innerHTML='<div style="display:block">'
  +'<div style="display:flex;justify-content:space-between;align-items:center"><div><h3 style="margin:0">LIVE MARKET 🔴</h3><div class="small" style="text-align:left">Real jobs near you — iLIVE GENERAL MARKET</div></div><div style="background:#FFC107;color:#000;padding:5px 9px;border-radius:999px;font-size:11px;font-weight:900">🔴 '+jobs.length+' New</div></div>'
  +'<div style="display:flex;gap:6px;margin-top:8px"><button class="btnWhite" onclick="openBackgroundUpdate()" style="width:auto;padding:8px 10px;font-size:12px">🖼️ Background</button><button class="btnWhite" onclick="inviteFriend()" style="width:auto;padding:8px 10px;font-size:12px">👥 Invite Friend</button></div>'
  +'<input id="marketSearch" placeholder="🔍 Search skill, name, location..." oninput="searchMarket(this.value)" style="margin-top:8px">'
  +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button onclick="filterMarket(\'All\')" style="width:auto;padding:6px 10px;font-size:12px">All</button><button onclick="filterMarket(\'Post Vacancy\')" style="width:auto;padding:6px 10px;font-size:12px">💼 Post Work</button><button onclick="filterMarket(\'Post Errand\')" style="width:auto;padding:6px 10px;font-size:12px">🏃 Errand</button><button onclick="filterMarket(\'Hire Me\')" style="width:auto;padding:6px 10px;font-size:12px">🤝 Hire Me</button><button onclick="filterMarket(\'Sell Property\')" style="width:auto;padding:6px 10px;font-size:12px">🏠 Property</button><button onclick="filterMarket(\'Sell Product\')" style="width:auto;padding:6px 10px;font-size:12px">🛍️ Products</button><button onclick="filterMarket(\'Rent Me\')" style="width:auto;padding:6px 10px;font-size:12px">⏰ Rent Me</button></div>'
  +'<div class="card"><b>Skilled Workers — Online Now</b><div class="onlineRow">'+jobs.map(function(j){ return '<div class="onlinePerson"><img src="'+j.photo+'"><span>'+getJobIcon(j)+'</span></div>'; }).join('')+'</div></div>'
  +'<div id="jobsList">'+renderJobCards(jobs)+'</div></div>';
}
function renderJobCards(list){
  if(!list || !list.length) return '<p class="small">No jobs found. Post Work in My Office to be first.</p>';
  return list.map(function(j){
    return '<div class="job" style="padding:10px;margin:6px 0"><div class="jobHead"><span class="jobCat">'+j.cat+'</span><span class="small">🔴 '+j.time+'</span></div>'
    +'<div style="display:flex;gap:8px;align-items:center;margin:4px 0"><img src="'+j.photo+'" style="width:40px;height:40px;border-radius:50%;object-fit:cover"><div><b>'+j.title+'</b><div class="row" style="margin:0">'+j.poster+' • '+(j.online?'🟢 Online':'⚪ Offline')+' • '+j.loc+'</div></div></div>'
    +'<p class="small" style="text-align:left;margin:2px 0">'+j.desc+'</p><div class="price" style="margin:2px 0">'+j.price+'</div>'
    +'<div class="jobActions" style="margin-top:2px;padding-top:6px;display:flex;gap:6px"><button onclick="acceptTask('+j.id+')" style="flex:1">✅ Accept Task</button><button onclick="openRecommend('+j.id+')" style="flex:1">💡 Recommend</button></div></div>';
  }).join('');
}
function searchMarket(q){
  loadJobs(); var el=document.getElementById('jobsList'); if(!el) return;
  if(!q){ el.innerHTML=renderJobCards(jobs); return; }
  var list=jobs.filter(function(j){ return (j.title+' '+j.poster+' '+j.loc+' '+j.cat+' '+j.desc).toLowerCase().indexOf(q.toLowerCase())!==-1; });
  el.innerHTML=renderJobCards(list);
}
function filterMarket(cat){
  loadJobs(); var el=document.getElementById('jobsList'); if(!el) return;
  if(cat==='All'){ el.innerHTML=renderJobCards(jobs); return; }
  var list=jobs.filter(function(j){ return j.cat===cat || (cat==='Sell Product' && (j.cat==='Sell Products' || j.cat==='Sell Product')) || (cat==='Sell Products' && j.cat==='Sell Product'); });
  el.innerHTML=renderJobCards(list);
}
function renderJobsFallback(q){ if(!q){ renderMarketJobs(); return; } searchMarket(q); }
function renderHomeFallback(){ renderMarketJobs(); }
function renderJobs(){ renderMarketJobs(); }
function renderHome(){ renderMarketJobs(); }function showJobDetail(id){
  var j=jobs.find(function(x){ return Number(x.id)===Number(id); });
  if(!j) { loadJobs(); j=jobs.find(function(x){ return Number(x.id)===Number(id); }); }
  if(!j) return marketToast('Task not found');
  var sep=document.getElementById('sepMenu'); if(!sep) return;
  sep.innerHTML=''; sep.classList.remove('hidden');
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();goBack()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">'+j.title+'</h3></div>'
  +'<div style="flex:1;padding:0 12px"><div class="card" style="padding:10px"><div style="display:flex;gap:8px;align-items:center"><img src="'+j.photo+'" style="width:56px;height:56px;border-radius:50%;object-fit:cover"><div><b>'+j.title+'</b><p class="small" style="text-align:left;margin:0">👤 '+j.poster+' • '+(j.online?'🟢 Online':'⚪ Offline')+'<br>📍 '+j.loc+'<br>💰 '+j.price+'</p></div></div><p class="small" style="text-align:left;margin-top:6px">'+j.desc+'</p><p class="small" style="text-align:left">Category: '+j.cat+' • Posted: '+j.time+'</p></div>'
  +'<button class="btnGold" onclick="acceptTask('+j.id+')">✅ Accept Task — '+getAcceptCost()+' K</button>'
  +'<button class="btnWhite" onclick="openRecommend('+j.id+')">💡 Recommend — '+((typeof getRecommendCost==='function')?getRecommendCost():1)+' K</button>'
  +'<button class="btnOutline" onclick="closeSepMenu();goBack()">← Back — Previous Page</button></div>';
}
function acceptTask(jobId){
  var j=jobs.find(function(x){ return Number(x.id)===Number(jobId); });
  if(!j) { loadJobs(); j=jobs.find(function(x){ return Number(x.id)===Number(jobId); }); }
  if(!j) return marketToast('Task not found');
  if(typeof isApproved==='function' && !isApproved()) return marketToast('⏳ Waiting Approval. You can VIEW but cannot accept yet.');
  var cost=getAcceptCost();
  var bal=(typeof getKeys==='function')?getKeys():2;
  if(bal<cost){ if(typeof openBuyKeys==='function') return openBuyKeys('Need '+cost+' K to Accept Task. Balance: '+bal+' K'); return marketToast('Need '+cost+' K to Accept Task'); }
  if(!confirm('Accept Task: "'+j.title+'"?\n\nCost: '+cost+' K\nBalance: '+bal+' K\n\nProceed? Chat will open with '+j.poster+'.')) return;
  if(typeof setKeys==='function') setKeys(bal-cost);
  if(typeof addKeysLog==='function') addKeysLog({type:'USE', amount:'-'+cost+' K', reason:'Accept Task — '+j.title});
  try{ var un=JSON.parse(localStorage.getItem('ilive_test_unlocked')||'[]'); if(un.indexOf(Number(jobId))===-1) un.push(Number(jobId)); localStorage.setItem('ilive_test_unlocked', JSON.stringify(un)); }catch(e){}
  if(typeof addAdminLog==='function') addAdminLog({type:'ACCEPT TASK', from:(typeof getDisplayName==='function'?getDisplayName():'You')+' ('+(typeof getProfileId==='function'?getProfileId():'')+')', to:'Poster: '+(j.poster||''), task:j.title, cost:cost+' K', status:'ACCEPTED — Chat Opened'});
  marketToast('✅ Accepted: '+j.title+' — -'+cost+' K. Chat opened.');
  if(typeof updateKeysUI==='function') updateKeysUI();
  if(typeof openChatDirect==='function') openChatDirect(jobId); else if(typeof openChat==='function') openChat(jobId);
}
function unlockJobMarket(jobId){ return acceptTask(jobId); }
function unlockJob(jobId){ return acceptTask(jobId); }function openRecommend(jobId){
  var j=jobs.find(function(x){ return Number(x.id)===Number(jobId); });
  if(!j) { loadJobs(); j=jobs.find(function(x){ return Number(x.id)===Number(jobId); }); }
  if(!j) return marketToast('Task not found');
  var cost=1; try{ if(typeof getRecommendCost==='function') cost=getRecommendCost(); }catch(e){}
  var sep=document.getElementById('sepMenu'); sep.innerHTML=''; sep.classList.remove('hidden');
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();goBack()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">💡 Recommend Someone</h3></div>'
  +'<div style="flex:1;padding:0 12px"><div class="card"><b>'+j.title+'</b><p class="small" style="text-align:left">'+j.loc+' • '+j.price+'<br>Recommend Cost: <b>'+cost+' K</b> — CEO Control Room • Balance: <b>'+((typeof getKeys==='function')?getKeys():2)+' K</b></p>'
  +'<label class="lbl">Username * e.g. @AbujaPlumber</label><input id="recUsername" placeholder="@username">'
  +'<label class="lbl">OR Profile ID * e.g. IL-1234-5678</label><input id="recProfileId" placeholder="IL-XXXX-XXXX">'
  +'<label class="lbl">OR Link / Phone</label><input id="recLink" placeholder="Paste link or phone">'
  +'<label class="lbl">Message</label><textarea id="recMsg" rows="2" placeholder="I recommend you..."></textarea></div>'
  +'<button class="btnGold" onclick="doRecommend('+j.id+')">💡 Send Recommend — '+cost+' K →</button><button class="btnOutline" onclick="closeSepMenu();goBack()">← Back — Previous Page</button></div>';
}
function doRecommend(jobId){
  var uname=(document.getElementById('recUsername').value||'').trim();
  var pid=(document.getElementById('recProfileId').value||'').trim().toUpperCase();
  var link=(document.getElementById('recLink').value||'').trim();
  var msg=(document.getElementById('recMsg').value||'').trim();
  var target=uname||pid||link;
  if(!target) return marketToast('Type username, Profile ID, or link');
  var cost=1; try{ if(typeof getRecommendCost==='function') cost=getRecommendCost(); }catch(e){}
  if(typeof getKeys==='function' && getKeys()<cost) return openBuyKeys('Need '+cost+' K to Recommend.');
  if(!confirm('Recommend '+target+'?\nCost: '+cost+' K\nThey will get direct notification.')) return;
  if(typeof setKeys==='function') setKeys(getKeys()-cost);
  if(typeof addKeysLog==='function') addKeysLog({type:'USE', amount:'-'+cost+' K', reason:'Recommend — Job '+jobId+' → '+target});
  var j=jobs.find(function(x){ return Number(x.id)===Number(jobId); });
  var me=(typeof getDisplayName==='function')?getDisplayName():'You';
  var notifs=[]; try{ notifs=JSON.parse(localStorage.getItem('ilive_test_notifs')||'[]'); }catch(e){}
  notifs.unshift({t:'💡 You were Recommended!', d:'Recommended by '+me+' for: '+(j?j.title:'Task')+' • '+(j?j.loc:'')+' • '+(j?j.price:'')+'. Tap to Accept or Decline. Msg: '+(msg||'No message')});
  localStorage.setItem('ilive_test_notifs', JSON.stringify(notifs));
  if(typeof addAdminLog==='function') addAdminLog({type:'RECOMMEND', from:me+' ('+(typeof getProfileId==='function'?getProfileId():'')+')', to:target, task:j?j.title:jobId, cost:cost+' K', status:'SENT - Waiting Accept/Decline'});
  if(typeof closeSepMenu==='function') closeSepMenu();
  marketToast('✅ Recommended '+target+'! -'+cost+' K. Notification sent. Admin sees it.');
  if(typeof updateKeysUI==='function') updateKeysUI();
}function goLive(){
  if(typeof currentUser==='undefined' || !currentUser){ if(typeof showPage==='function') showPage('welcomeBox'); return; }
  if(typeof closeFolder==='function') closeFolder();
  if(typeof closeSepMenu==='function') closeSepMenu();
  if(typeof showPage==='function') showPage('homeBox');
  setTimeout(function(){ renderMarketJobs(); },50);
}
function addNewJobToMarket(job){
  loadJobs();
  job.id=job.id||Date.now();
  if(!job.photo || job.photo.indexOf('1507003211169')!==-1) job.photo=getBlackPhoto(Math.floor(Math.random()*BLACK_PHOTOS.length));
  jobs.unshift(job); window.jobs=jobs; saveJobs();
  return job;
}
function deleteJob(jobId){
  if(!confirm('Delete this job from Live Market?')) return;
  loadJobs(); jobs=jobs.filter(function(j){ return Number(j.id)!==Number(jobId); }); window.jobs=jobs; saveJobs();
  renderMarketJobs(); marketToast('✅ Job deleted');
}
function getMarketStats(){
  loadJobs();
  var online=jobs.filter(function(j){ return j.online; }).length;
  return {total:jobs.length, online:online, offline:jobs.length-online};
}
function getJobsByCategory(cat){ loadJobs(); if(cat==='All') return jobs; return jobs.filter(function(j){ return j.cat===cat; }); }
function clearMarketFilter(){ renderMarketJobs(); }
loadJobs();
// End of test-market.js - Merged Past + Video 1 + Video 2 - Compact 2 Buttons - Black Photos Only
