// iLIVE GENERAL MARKET - TEST OFFICE - UPDATED MERGED v2
// Past + Present Combined - Owns ONLY: Office / Post Forms / Join Club / Profile / Notifications / Auth Pages
// Keys / Buy Keys / Unlock are OWNED by test-keys.js - Office calls them, does NOT duplicate them
function getOfficeUser(){ return (typeof currentUser!=='undefined' && currentUser) ? currentUser : null; }
function getOfficeKeys(){ try{ if(typeof getKeys==='function') return getKeys(); }catch(e){} try{ return parseInt(localStorage.getItem('ilive_test_keys')||'2'); }catch(e){ return 2; } }
function setOfficeKeys(n){ try{ if(typeof setKeys==='function'){ setKeys(n); return; } }catch(e){} localStorage.setItem('ilive_test_keys', String(n)); if(typeof updateKeysUI==='function') updateKeysUI(); }
function officeToast(m){ if(typeof toast==='function') toast(m); else alert(m); }
function openPostForm(type){
  var sep=document.getElementById('sepMenu'); if(!sep) return officeToast('Office not ready');
  sep.innerHTML=''; sep.classList.remove('hidden');
  var isSell = (type==='Sell Property' || type==='Sell Product' || type==='Sell Products');
  var priceLabel = isSell ? 'Price ₦' : 'Budget ₦';
  var titleLabel = (type==='Rent Me' || type==='Hire Me') ? 'Your Skill / Title' : 'Title';
  sep.innerHTML='<div class="sepHead"><button onclick="buildOfficeFallback()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">📝 '+type+'</h3></div>'
  +'<div style="flex:1;padding:0 12px"><div class="card">'
  +'<label class="lbl">'+titleLabel+'</label><input id="postTitle" placeholder="e.g. '+(type==='Post Vacancy'?'Need Plumber in Ikeja':type==='Sell Property'?'2 Bedroom Flat Lekki':type==='Rent Me'?'Driver for Day':'Professional Tailor')+'">'
  +'<label class="lbl">Location</label><input id="postLoc" placeholder="e.g. Ikeja, Lagos / Wuse 2, Abuja">'
  +'<label class="lbl">'+priceLabel+'</label><input id="postPrice" type="number" placeholder="e.g. 15000">'
  +'<label class="lbl">Description</label><textarea id="postDesc" rows="3" placeholder="Describe the work, product or property..."></textarea>'
  +'<label class="lbl">Phone / WhatsApp</label><input id="postPhone" placeholder="e.g. 08031234567">'
  +'</div><button class="btnGold" onclick="submitPostForm(\''+type+'\')">✅ Post '+type+' → Live Market</button><button class="btnOutline" onclick="buildOfficeFallback()">← Back to Office</button></div>';
}
function submitPostForm(type){
  var title=(document.getElementById('postTitle').value||'').trim();
  var loc=(document.getElementById('postLoc').value||'').trim();
  var price=(document.getElementById('postPrice').value||'').trim();
  var desc=(document.getElementById('postDesc').value||'').trim();
  var phone=(document.getElementById('postPhone').value||'').trim();
  if(!title||!loc||!price) return officeToast('Fill Title + Location + Price');
  if(!confirm('Post '+type+'?\n'+title+'\n'+loc+' • ₦'+price+'\nGoes to Live Market now.')) return;
  var job={id:Date.now(), cat:type, title:title, loc:loc, price:'₦'+Number(price).toLocaleString(), poster:(typeof getDisplayName==='function'?getDisplayName():'You'), desc:desc||title, time:'Just now', online:true, photo:localStorage.getItem('ilive_test_profile_photo')||'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80', phone:phone};
  if(typeof addNewJobToMarket==='function'){ addNewJobToMarket(job); }
  else { try{ if(typeof jobs!=='undefined' && jobs) jobs.unshift(job); else window.jobs=[job]; }catch(e){ window.jobs=[job]; } try{ var saved=JSON.parse(localStorage.getItem('ilive_test_jobs')||'[]'); saved.unshift(job); localStorage.setItem('ilive_test_jobs', JSON.stringify(saved)); }catch(e){} }
  if(typeof addAdminLog==='function') addAdminLog({type:'POST '+type, from:(typeof getDisplayName==='function'?getDisplayName():'You')+' ('+(typeof getProfileId==='function'?getProfileId():'')+')', to:'Live Market', task:title, cost:'0 K', status:'POSTED'});
  officeToast('✅ Posted! Now in Live Market.');
  if(typeof closeSepMenu==='function') closeSepMenu();
  if(typeof goLive==='function') goLive();
}
function openKeyShopFallback(){ openBuyKeys('Key Shop — Buy Keys'); }
function openBuyKeys(msg){
  if(typeof window._keysOpenBuyKeys==='function') return window._keysOpenBuyKeys(msg);
  var sep=document.getElementById('sepMenu'); if(!sep) return officeToast('Key Shop not ready');
  sep.innerHTML=''; sep.classList.remove('hidden');
  var bal=getOfficeKeys();
  sep.innerHTML='<div class="sepHead"><button onclick="buildOfficeFallback()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">🔑 Key Shop</h3></div>'
  +'<div style="flex:1;padding:0 12px"><div class="card" style="text-align:center"><h3><span>🔑</span> K '+bal+' KEYS</h3><p class="small">'+(msg||'Buy Keys to Unlock Chat, Recommend, Add Member')+'</p><p class="small" style="text-align:left">Uses: 1 K = Unlock Chat • 1 K = Recommend • 1 K = Add Member • Rent Username = Days × CEO price</p></div>'
  +'<div class="card"><b>Buy Keys — Office Packs (Past Kept)</b>'
  +'<button class="officeBtn" onclick="buyKeysPack(1,1000)"><span>🔑</span> 1 Key — ₦1,000</button>'
  +'<button class="officeBtn" onclick="buyKeysPack(5,4500)"><span>🔑</span> 5 Keys — ₦4,500 — Save ₦500</button>'
  +'<button class="officeBtn" onclick="buyKeysPack(10,8000)"><span>🔑</span> 10 Keys — ₦8,000 — Save ₦2,000</button>'
  +'<button class="officeBtn" onclick="buyKeysPack(20,15000)"><span>🔑</span> 20 Keys — ₦15,000 — Save ₦5,000</button></div>'
  +'<button class="btnOutline" onclick="buildOfficeFallback()">← Back to Office</button></div>';
}
function buyKeysPack(n, price){
  if(typeof window._keysBuyPack==='function') return window._keysBuyPack(n, price);
  if(!confirm('Buy '+n+' Key(s) for ₦'+price.toLocaleString()+'?\nDemo: Keys added instantly. Live: Paystack / Bank Transfer.')) return;
  setOfficeKeys(getOfficeKeys()+n);
  if(typeof addKeysLog==='function') addKeysLog({type:'BUY', amount:'+'+n+' K', reason:'Bought '+n+' Keys — ₦'+price+' (Office Pack)'});
  if(typeof addAdminLog==='function') addAdminLog({type:'BUY KEYS', from:(typeof getDisplayName==='function'?getDisplayName():'You')+' ('+(typeof getProfileId==='function'?getProfileId():'')+')', to:'Key Shop', task:n+' Keys', cost:'₦'+price, status:'PAID - Demo'});
  officeToast('✅ +'+n+' Keys added! Balance: '+(getOfficeKeys())+' K');
  if(typeof openBuyKeys==='function') openBuyKeys('Keys added!');
     }function openJoinClubFallback(){ openJoinClub(); }
function openJoinClub(){
  var sep=document.getElementById('sepMenu'); if(!sep) return officeToast('Join Club not ready');
  sep.innerHTML=''; sep.classList.remove('hidden');
  var g=(typeof getGender==='function')?getGender():'';
  sep.innerHTML='<div class="sepHead"><button onclick="buildOfficeFallback()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">👥 Join Club</h3></div>'
  +'<div style="flex:1;padding:0 12px"><p class="small" style="text-align:left">You appear as: <b>'+(typeof getDisplayName==='function'?getDisplayName():'You')+'</b> • Gender: '+(g||'Not set')+' • Photo same as profile</p>'
  +'<div class="card"><b>🏷️ Rent Username — Inside Join Club Only</b><p class="small" style="text-align:left">Type username, Days Min 1, Cost = Days × CEO price. Gender + Photo never change.</p><input id="rentUserInput" placeholder="e.g. AbujaPlumber"><input id="rentDays" type="number" min="1" value="1"><button class="btnGold" onclick="confirmRentUsername()">🏷️ Rent Username →</button></div>'
  +'<div class="card"><b>Club Rooms — Gender Controlled</b>'
  +'<button class="officeBtn" onclick="openClubRoom(\'Men\')"><span>👨</span> Men\'s Room — Male only</button>'
  +'<button class="officeBtn" onclick="openClubRoom(\'Women\')" style="margin-top:8px"><span>👩</span> Women\'s Room — Female only</button>'
  +'<button class="officeBtn" onclick="openClubRoom(\'Mixed\')" style="margin-top:8px"><span>👥</span> Mixed Room — Everyone</button></div>'
  +'<button class="btnOutline" onclick="buildOfficeFallback()">← Back to Office</button></div>';
}
function confirmRentUsername(){ confirmRentUsernameFallback(); }
function confirmRentUsernameFallback(){
  var name=(document.getElementById('rentUserInput').value||'').trim().replace(/^@/,'');
  var days=parseInt(document.getElementById('rentDays').value||'1');
  if(!name||days<1) return officeToast('Type username + Min 1 day');
  if(typeof rentUsernameWithKeys==='function') { var ok=rentUsernameWithKeys(name, days); if(ok) openJoinClub(); return; }
  var per=1; try{ per=parseInt(localStorage.getItem('ilive_username_per_day')||'1'); }catch(e){}
  var total=days*per;
  if(getOfficeKeys()<total) return openBuyKeys('Need '+total+' K to rent @'+name);
  if(!confirm('Rent @'+name+' for '+days+' day(s)? Cost: '+total+' K. Gender + Photo stay same.')) return;
  setOfficeKeys(getOfficeKeys()-total);
  localStorage.setItem('ilive_rented_username', JSON.stringify({name:name, days:days, cost:total, expiresAt:Date.now()+days*86400000}));
  if(typeof addAdminLog==='function') addAdminLog({type:'RENT USERNAME', from:(typeof getDisplayName==='function'?getDisplayName():'You')+' ('+(typeof getProfileId==='function'?getProfileId():'')+')', to:'@'+name, task:'Rent '+days+' day(s)', cost:total+' K', status:'RENTED'});
  officeToast('✅ Rented @'+name+' for '+days+' day(s). -'+total+' K');
  openJoinClub();
}
function openClubRoomFallback(room){ openClubRoom(room); }
function openClubRoom(room){
  var g=(typeof getGender==='function')?getGender():'';
  if(room==='Men' && g!=='Male') return officeToast('⛔ Men\'s Room — Male only');
  if(room==='Women' && g!=='Female') return officeToast('⛔ Women\'s Room — Female only');
  var sep=document.getElementById('sepMenu'); sep.innerHTML=''; sep.classList.remove('hidden');
  var msgs=[]; try{ msgs=JSON.parse(localStorage.getItem('ilive_club_'+room)||'[]'); }catch(e){}
  if(!msgs.length) msgs=[{name:'Amina T.', text:'Welcome to '+room+' Room 👋', time:'Now'}];
  sep.innerHTML='<div class="sepHead"><button onclick="openJoinClub()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">'+room+' Room</h3><span style="font-size:11px;background:#0A7A4A;padding:4px 8px;border-radius:999px;color:#fff">🟢 128 online</span></div>'
  +'<div style="padding:8px;text-align:center;font-size:11px">You are: <b>'+(typeof getDisplayName==='function'?getDisplayName():'You')+'</b> • Gender: '+g+'</div>'
  +'<div style="flex:1;padding:12px" id="clubMsgs">'+msgs.map(function(m){ return '<div style="background:#222;border-radius:12px;padding:10px;margin-bottom:8px"><b>'+m.name+'</b><p class="small" style="text-align:left;color:#fff">'+m.text+'</p></div>'; }).join('')+'</div>'
  +'<div style="display:flex;gap:6px;padding:10px"><input id="clubInput" placeholder="Type a message..." style="flex:1"><button onclick="sendClubMsg(\''+room+'\')" style="width:50px;background:#fff;color:#000">➤</button></div>';
}
function sendClubMsg(room){
  var inp=document.getElementById('clubInput'); if(!inp) return; var txt=(inp.value||'').trim(); if(!txt) return;
  var msgs=[]; try{ msgs=JSON.parse(localStorage.getItem('ilive_club_'+room)||'[]'); }catch(e){}
  msgs.push({name:(typeof getDisplayName==='function'?getDisplayName():'You'), text:txt, time:'Now'});
  localStorage.setItem('ilive_club_'+room, JSON.stringify(msgs));
  inp.value=''; openClubRoom(room); officeToast('✅ Posted as '+(typeof getDisplayName==='function'?getDisplayName():'You'));
}
function openBackgroundUpdateOffice(){ if(typeof openBackgroundUpdate==='function') return openBackgroundUpdate(); officeToast('🖼️ Background Update'); }function openOfficeProfile(){
  var u=getOfficeUser(); if(!u) return officeToast('🔐 Login first');
  var sep=document.getElementById('sepMenu'); sep.innerHTML=''; sep.classList.remove('hidden');
  var photo=localStorage.getItem('ilive_test_profile_photo')||'';
  var g=(typeof getGender==='function')?getGender():'';
  sep.innerHTML='<div class="sepHead"><button onclick="buildOfficeFallback()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">👤 Profile</h3></div>'
  +'<div style="flex:1;padding:0 12px"><div class="card" style="text-align:center">'
  +(photo?'<img src="'+photo+'" style="width:110px;height:110px;border-radius:50%;object-fit:cover;display:block;margin:0 auto">':'<div style="width:110px;height:110px;border-radius:50%;background:#fff;color:#000;font-size:40px;font-weight:900;display:flex;align-items:center;justify-content:center;margin:0 auto">'+(u.first||'U').charAt(0)+'</div>')
  +'<h3>'+(u.first||'')+' '+(u.surname||'')+'</h3><p class="small">'+(u.phone||'')+' • '+(u.state||'')+' • '+(u.lga||'')+' • Gender: '+(g||'Not set')+'</p>'
  +'<p style="font-weight:900">Profile ID: '+(typeof getProfileId==='function'?getProfileId():'')+'</p>'
  +'<p class="keysText" onclick="openBuyKeys()"><span>🔑</span> K '+getOfficeKeys()+' KEYS</p>'
  +'<label style="display:inline-block;padding:8px 12px;font-size:12px;cursor:pointer">📷 Change Photo<input type="file" accept="image/*" onchange="changeProfilePhotoOffice(this)" style="display:none"></label></div>'
  +'<button class="btnOutline" onclick="buildOfficeFallback()">← Back to Office</button></div>';
}
function changeProfilePhotoOffice(inp){ if(!inp.files[0]) return; var r=new FileReader(); r.onload=function(e){ localStorage.setItem('ilive_test_profile_photo', e.target.result); if(typeof buildOfficeFallback==='function') buildOfficeFallback(); officeToast('✅ Photo updated'); }; r.readAsDataURL(inp.files[0]); }
function changeProfilePhotoFallback(inp){ changeProfilePhotoOffice(inp); }
function unlockJob(jobId){
  if(typeof window._keysUnlockJob==='function') return window._keysUnlockJob(jobId);
  if(getOfficeKeys()<1) return openBuyKeys('Need 1 K to Unlock Chat.');
  if(!confirm('Unlock Chat for this job?\nCost: 1 K\nYou will chat directly with poster.')) return;
  setOfficeKeys(getOfficeKeys()-1);
  try{ var un=JSON.parse(localStorage.getItem('ilive_test_unlocked')||'[]'); if(un.indexOf(Number(jobId))===-1) un.push(Number(jobId)); localStorage.setItem('ilive_test_unlocked', JSON.stringify(un)); }catch(e){}
  if(typeof addAdminLog==='function') addAdminLog({type:'UNLOCK CHAT', from:(typeof getDisplayName==='function'?getDisplayName():'You')+' ('+(typeof getProfileId==='function'?getProfileId():'')+')', to:'Job '+jobId, task:'Unlock Chat', cost:'1 K', status:'UNLOCKED'});
  officeToast('✅ Chat Unlocked! -1 K. Balance: '+getOfficeKeys()+' K');
  if(typeof openChatDirect==='function') openChatDirect(jobId); else if(typeof openChat==='function') openChat(jobId);
}
function openNotif(){
  var sep=document.getElementById('sepMenu'); if(!sep) return officeToast('🔔 No notifications');
  sep.innerHTML=''; sep.classList.remove('hidden');
  var notifs=[]; try{ notifs=JSON.parse(localStorage.getItem('ilive_test_notifs')||'[]'); }catch(e){}
  if(!notifs.length) notifs=[{t:'👋 Welcome to iLIVE GENERAL MARKET', d:'No One Is Invisible. Post Work, Hire Me, Sell, Rent Me — all in My Office.'}];
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();goBack()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">🔔 Notifications</h3></div><div style="flex:1;padding:0 12px">'+notifs.map(function(n){ return '<div class="card"><b>'+n.t+'</b><p class="small" style="text-align:left">'+n.d+'</p></div>'; }).join('')+'<button class="btnOutline" onclick="closeSepMenu();goBack()">← Back</button></div>';
}
function inviteFriend(){ officeToast('👥 Invite Friend — Send link: https://ilive-market.vercel.app/test-index.html'); }
function showContactUsOffice(){ if(typeof showContactUs==='function') return showContactUs(); }
function showUsesOfKeysOffice(){ officeToast('🔑 Uses: 1 K = Unlock Chat, 1 K = Recommend, 1 K = Add Member, Rent Username = Days × CEO price'); }
function getAdminLogOffice(){ try{ return JSON.parse(localStorage.getItem('ilive_admin_log')||'[]'); }catch(e){ return []; } }
function isApproved(){ var u=getOfficeUser(); if(!u) return false; return (u.status==='APPROVED' || u.status==='Approved'); }
function afterLogin(){
  if(typeof updateLoginUI==='function') updateLoginUI();
  if(typeof showPage==='function') showPage('homeBox');
  if(typeof renderHome==='function') renderHome();
                                                                             }function renderAuthPages(){
  var w=document.getElementById('welcomeBox'); if(w && !w.innerHTML.trim()){
    w.innerHTML='<div style="text-align:center;padding:20px 0"><div style="width:90px;height:90px;border-radius:50%;background:#FFC107;color:#000;font-size:36px;font-weight:900;display:flex;align-items:center;justify-content:center;margin:0 auto">iL</div><h1 style="margin:10px 0 4px">iLIVE GENERAL MARKET</h1><p class="small">Organized Nigerian LIVE Market<br><b style="color:#FFC107">No One Is Invisible.</b><br>Real Work. Real People. Real Pay.<br>Every Skill Counts.</p><div style="display:flex;gap:8px;justify-content:center;margin:12px 0"><div class="card" style="flex:1"><b>🔍 Find Work</b><p class="small">Jobs near you</p></div><div class="card" style="flex:1"><b>💼 Post Work</b><p class="small">Hire trusted</p></div><div class="card" style="flex:1"><b>🛡️ Prove Trust</b><p class="small">ID verified</p></div></div><button class="btnGold" onclick="showPage(\'signupBox\')">Get Started →</button><button class="btnWhite" onclick="showPage(\'loginBox\')">I Have Account — Login</button><p class="small">By continuing you agree to NDPC Terms. We never sell your data.</p></div>';
  }
  var s=document.getElementById('signupBox'); if(s && !s.innerHTML.trim()){
    s.innerHTML='<div class="card"><h3>📝 Create Account</h3><label class="lbl">Phone *</label><input id="suPhone" placeholder="e.g. 08031234567"><label class="lbl">Surname *</label><input id="suSurname" placeholder="Surname"><label class="lbl">First Name *</label><input id="suFirst" placeholder="First Name"><label class="lbl">Middle Name</label><input id="suMiddle" placeholder="Middle Name"><label class="lbl">Email</label><input id="suEmail" placeholder="Email"><label class="lbl">Gender</label><select id="suGender"><option value="Male">Male</option><option value="Female">Female</option></select><label class="lbl">State *</label><select id="suState"><option value="">Select State</option><option>Abia</option><option>Adamawa</option><option>Akwa Ibom</option><option>Anambra</option><option>Bauchi</option><option>Bayelsa</option><option>Benue</option><option>Borno</option><option>Cross River</option><option>Delta</option><option>Ebonyi</option><option>Edo</option><option>Ekiti</option><option>Enugu</option><option>FCT - Abuja</option><option>Gombe</option><option>Imo</option><option>Jigawa</option><option>Kaduna</option><option>Kano</option><option>Katsina</option><option>Kebbi</option><option>Kogi</option><option>Kwara</option><option>Lagos</option><option>Nasarawa</option><option>Niger</option><option>Ogun</option><option>Ondo</option><option>Osun</option><option>Oyo</option><option>Plateau</option><option>Rivers</option><option>Sokoto</option><option>Taraba</option><option>Yobe</option><option>Zamfara</option></select><label class="lbl">LGA *</label><input id="suLga" placeholder="e.g. Ikeja"><label class="lbl">ID Type *</label><select id="suIdType"><option value="">Select ID</option><option>NIN</option><option>Voter Card</option><option>Driver Licence</option><option>Passport</option></select><label class="lbl">Upload ID Photo *</label><input type="file" id="suIdFile" accept="image/*"><label class="lbl">Take Live Selfie *</label><input type="file" id="suSelfieFile" accept="image/*" capture="user"><label class="lbl">Password * Min 6</label><input type="password" id="suPass" placeholder="Password"><label class="lbl">Confirm Password *</label><input type="password" id="suPass2" placeholder="Confirm Password"><button class="btnGold" onclick="doSignup()">✅ Create Account →</button><button class="btnOutline" onclick="goBack()">← Back to Welcome</button></div>';
  }
  var l=document.getElementById('loginBox'); if(l && !l.innerHTML.trim()){
    l.innerHTML='<div class="card"><h3>🔐 Login</h3><p class="small">Login with Phone + Password.</p><p class="small" id="loginMsg"></p><label class="lbl">Phone Number</label><input id="loginPhone" placeholder="e.g. 08031234567"><label class="lbl">Password</label><input type="password" id="loginPass" placeholder="Password"><button class="btnGold" onclick="doLogin()">🔐 Login</button><button class="btnWhite" onclick="if(typeof approveMeDemo===\'function\') approveMeDemo(); else toast(\'✅ Approved for Test\'); if(currentUser){ currentUser.status=\'APPROVED\'; localStorage.setItem(\'ilive_test_user\', JSON.stringify(currentUser)); }">✅ Approve Me For Test — Demo Admin</button><button class="btnOutline" onclick="goBack()">← Back to Welcome</button><button class="btnWhite" onclick="showPage(\'signupBox\')">No account? Create Account →</button></div>';
  }
}
// End of test-office.js - Merged Past + Present
