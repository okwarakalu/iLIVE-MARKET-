// iLIVE GENERAL MARKET - TEST CHAT - NEW BUILD v1
// Owns ONLY: Direct Chat / Club Chat / Recommend Chat / Chat List
// Storage: ilive_test_chats (object jobId -> messages), ilive_test_chat_list
function chatToast(m){ if(typeof toast==='function') toast(m); else alert(m); }
function getChatUser(){ return (typeof currentUser!=='undefined' && currentUser) ? currentUser : null; }
function getChats(){
  try{ var c=JSON.parse(localStorage.getItem('ilive_test_chats')||'{}'); if(!c || typeof c!=='object') c={}; return c; }catch(e){ return {}; }
}
function saveChats(c){ try{ localStorage.setItem('ilive_test_chats', JSON.stringify(c)); }catch(e){} }
function getChatList(){
  try{ return JSON.parse(localStorage.getItem('ilive_test_chat_list')||'[]'); }catch(e){ return []; }
}
function saveChatList(l){ try{ localStorage.setItem('ilive_test_chat_list', JSON.stringify(l)); }catch(e){} }
function ensureChat(jobId, title, otherName){
  var chats=getChats(); var key=String(jobId);
  if(!chats[key]) chats[key]=[];
  saveChats(chats);
  var list=getChatList();
  var found=list.find(function(x){ return String(x.jobId)===key; });
  if(!found){
    list.unshift({jobId:jobId, title:title||('Chat '+jobId), other:otherName||'Poster', last:'Chat started', time:new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})});
    saveChatList(list);
  }
  return chats[key];
}
function openChat(jobId){ return openChatDirect(jobId); }
function openChatDirect(jobId){
  var job=null;
  if(typeof jobs!=='undefined' && jobs) job=jobs.find(function(j){ return Number(j.id)===Number(jobId); });
  if(!job && typeof loadJobs==='function'){ loadJobs(); job=jobs.find(function(j){ return Number(j.id)===Number(jobId); }); }
  if(!job) job={id:jobId, title:'Chat '+jobId, poster:'Poster', loc:'', price:''};
  if(typeof isUnlocked==='function' && !isUnlocked(jobId)){
    if(typeof isApproved==='function' && !isApproved()) return chatToast('⏳ Waiting Approval. You can VIEW but cannot chat yet.');
    if(typeof unlockJob==='function') return unlockJob(jobId);
  }
  var me=(typeof getDisplayName==='function')?getDisplayName():'You';
  ensureChat(jobId, job.title, job.poster);
  var full=document.getElementById('fullChat');
  if(!full){
    var sep=document.getElementById('sepMenu'); sep.innerHTML=''; sep.classList.remove('hidden');
    renderChatBox(job, sep); return;
  }
  full.classList.remove('hidden');
  renderChatBox(job, full);
}
function renderChatBox(job, container){
  var chats=getChats(); var msgs=chats[String(job.id)]||[];
  if(!msgs.length){
    msgs=[{from:job.poster||'Poster', text:'Hello! Thanks for accepting: '+job.title+'. When can you start?', time:'Now', me:false}];
    chats[String(job.id)]=msgs; saveChats(chats);
  }
  container.innerHTML='<div style="display:flex;flex-direction:column;height:100%"><div class="sepHead"><button onclick="closeChatBox()" style="width:40px;background:#fff;color:#000">←</button><div style="flex:1;color:#fff"><b>'+job.title+'</b><div style="font-size:11px">👤 '+(job.poster||'Poster')+' • '+(job.loc||'')+' • 💰 '+(job.price||'')+'</div></div><span onclick="openNotif()" style="font-size:18px;cursor:pointer">🔔</span></div>'
  +'<div style="flex:1;padding:12px;overflow-y:auto" id="chatMsgs">'+msgs.map(function(m){ return '<div style="max-width:80%;margin-bottom:8px;padding:10px;border-radius:14px;'+(m.me?'background:#FFC107;color:#000;margin-left:auto;text-align:right':'background:#222;color:#fff')+'"><b style="font-size:11px">'+(m.me?'You':m.from)+'</b><p style="margin:2px 0;text-align:left">'+m.text+'</p><span style="font-size:10px;opacity:.7">'+(m.time||'')+'</span></div>'; }).join('')+'</div>'
  +'<div style="display:flex;gap:6px;padding:10px;background:#111"><input id="chatInput" placeholder="Type a message..." style="flex:1" onkeydown="if(event.key===\'Enter\') sendChatMsg('+job.id+')"><button onclick="sendChatMsg('+job.id+')" style="width:50px;background:#fff;color:#000">➤</button></div></div>';
  setTimeout(function(){ var el=document.getElementById('chatMsgs'); if(el) el.scrollTop=el.scrollHeight; var inp=document.getElementById('chatInput'); if(inp) inp.focus(); },100);
}
function closeChatBox(){
  var full=document.getElementById('fullChat'); if(full) full.classList.add('hidden');
  var sep=document.getElementById('sepMenu'); if(sep) sep.classList.add('hidden');
  if(typeof goLive==='function') goLive();
}
function sendChatMsg(jobId){
  var inp=document.getElementById('chatInput'); if(!inp) return; var txt=(inp.value||'').trim(); if(!txt) return;
  var me=(typeof getDisplayName==='function')?getDisplayName():'You';
  var chats=getChats(); var key=String(jobId);
  if(!chats[key]) chats[key]=[];
  chats[key].push({from:me, text:txt, time:new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}), me:true});
  saveChats(chats);
  var list=getChatList(); var f=list.find(function(x){ return String(x.jobId)===key; }); if(f){ f.last=txt; f.time='Now'; saveChatList(list); }
  inp.value='';
  var job=null; if(typeof jobs!=='undefined' && jobs) job=jobs.find(function(j){ return Number(j.id)===Number(jobId); });
  if(!job) job={id:jobId, title:'Chat '+jobId};
  var container=document.getElementById('fullChat');
  if(container && !container.classList.contains('hidden')) renderChatBox(job, container);
  else { var sep=document.getElementById('sepMenu'); if(sep && !sep.classList.contains('hidden')) renderChatBox(job, sep); }
  setTimeout(function(){ autoReplyChat(jobId, job); }, 1200);
}
function autoReplyChat(jobId, job){
  var chats=getChats(); var key=String(jobId);
  var last=chats[key] && chats[key][chats[key].length-1];
  if(!last || !last.me) return;
  var replies=['Okay, thanks! When can you start?','Good, I am available. What is your location?','Please send your phone number, let us talk on WhatsApp.','That works for me. How much is final price?'];
  var reply=replies[Math.floor(Math.random()*replies.length)];
  chats[key].push({from:job.poster||'Poster', text:reply, time:'Now', me:false});
  saveChats(chats);
  var container=document.getElementById('fullChat');
  if(container && !container.classList.contains('hidden')) renderChatBox(job, container);
    }function openChatList(){
  var sep=document.getElementById('sepMenu'); if(!sep) return chatToast('Chat not ready');
  sep.innerHTML=''; sep.classList.remove('hidden');
  var list=getChatList();
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();goLive()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">💬 My Chats</h3><span onclick="openNotif()" style="font-size:18px">🔔</span></div>'
  +'<div style="flex:1;padding:0 12px">'
  +(list.length?list.map(function(c){ return '<div class="card" onclick="openChatDirect('+c.jobId+')" style="cursor:pointer"><b>'+c.title+'</b><p class="small" style="text-align:left">👤 '+(c.other||'Poster')+'<br>'+(c.last||'')+' • '+(c.time||'')+'</p><p style="font-weight:800;color:#4CAF50">💬 Open Chat →</p></div>'; }).join(''):'<div class="card"><b>No chats yet</b><p class="small" style="text-align:left">Unlock a chat (1 K) or Accept a Task to start chatting. Your chats are saved here.</p></div>')
  +'<button class="btnOutline" onclick="closeSepMenu();goLive()">← Back to Live Market</button></div>';
}
function openClubChat(room){
  if(typeof openClubRoom==='function') return openClubRoom(room);
  return chatToast('Club Chat loading...');
}
function openRecommendChat(jobId, target){
  var job=null; if(typeof jobs!=='undefined' && jobs) job=jobs.find(function(j){ return Number(j.id)===Number(jobId); });
  if(!job) job={id:jobId, title:'Recommended Task'};
  ensureChat(jobId, job.title, target);
  chatToast('💡 Recommend sent to '+target+'. Chat opened when they accept.');
  openChatDirect(jobId);
}
function deleteChat(jobId){
  if(!confirm('Delete this chat? Messages will be gone.')) return;
  var chats=getChats(); delete chats[String(jobId)]; saveChats(chats);
  var list=getChatList().filter(function(x){ return String(x.jobId)!==String(jobId); }); saveChatList(list);
  chatToast('✅ Chat deleted');
  openChatList();
}
function getUnreadCount(){ try{ return JSON.parse(localStorage.getItem('ilive_test_notifs')||'[]').length; }catch(e){ return 0; } }
function openNotifChat(){
  var sep=document.getElementById('sepMenu'); if(!sep) return;
  sep.innerHTML=''; sep.classList.remove('hidden');
  var notifs=[]; try{ notifs=JSON.parse(localStorage.getItem('ilive_test_notifs')||'[]'); }catch(e){}
  if(!notifs.length) notifs=[{t:'👋 Welcome', d:'No notifications yet.'}];
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();goLive()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">🔔 Notifications</h3></div><div style="flex:1;padding:0 12px">'+notifs.map(function(n){ return '<div class="card"><b>'+n.t+'</b><p class="small" style="text-align:left">'+n.d+'</p></div>'; }).join('')+'<button class="btnOutline" onclick="closeSepMenu();goLive()">← Back</button></div>';
}
function clearChatNotifications(){ localStorage.setItem('ilive_test_notifs', JSON.stringify([])); chatToast('✅ Notifications cleared'); }function sendClubMessage(room, text){
  if(!text) return;
  var g=(typeof getGender==='function')?getGender():'';
  if(room==='Men' && g!=='Male') return chatToast('⛔ Men\'s Room — Male only');
  if(room==='Women' && g!=='Female') return chatToast('⛔ Women\'s Room — Female only');
  var msgs=[]; try{ msgs=JSON.parse(localStorage.getItem('ilive_club_'+room)||'[]'); }catch(e){}
  msgs.push({name:(typeof getDisplayName==='function'?getDisplayName():'You'), text:text, time:'Now'});
  localStorage.setItem('ilive_club_'+room, JSON.stringify(msgs));
  if(typeof openClubRoom==='function') openClubRoom(room);
  return true;
}
function openDirectChatByPhone(phone, name){
  var jobId='phone-'+String(phone).replace(/\D/g,'').slice(-10);
  ensureChat(jobId, 'Chat with '+(name||phone), name||phone);
  openChatDirect(jobId);
}
function openDirectChatByUsername(username){
  var jobId='user-'+String(username).replace(/^@/,'').toLowerCase();
  ensureChat(jobId, 'Chat with @'+String(username).replace(/^@/,'',), '@'+String(username).replace(/^@/,''));
  openChatDirect(jobId);
}
function reportChat(jobId){
  if(!confirm('Report this chat to Admin?\nAdmin will review messages.')) return;
  if(typeof addAdminLog==='function') addAdminLog({type:'REPORT CHAT', from:(typeof getDisplayName==='function'?getDisplayName():'You'), to:'Job '+jobId, task:'Report Chat', cost:'0 K', status:'REPORTED - Admin Review'});
  chatToast('✅ Reported to Admin. Thank you.');
}
function blockChatUser(jobId){
  if(!confirm('Block this user? You will not receive their messages.')) return;
  var blocked=[]; try{ blocked=JSON.parse(localStorage.getItem('ilive_blocked_users')||'[]'); }catch(e){}
  if(blocked.indexOf(String(jobId))===-1) blocked.push(String(jobId));
  localStorage.setItem('ilive_blocked_users', JSON.stringify(blocked));
  chatToast('✅ User blocked');
  closeChatBox();
}
function getChatMessages(jobId){ var chats=getChats(); return chats[String(jobId)]||[]; }
function getTotalChats(){ return getChatList().length; }function initChat(){
  var full=document.getElementById('fullChat');
  if(full) full.classList.add('hidden');
  var drawer=document.getElementById('drawer');
  if(drawer) drawer.innerHTML='';
}
document.addEventListener('DOMContentLoaded', function(){ initChat(); });
initChat();
// End of test-chat.js - NEW BUILD v1 - Complete
