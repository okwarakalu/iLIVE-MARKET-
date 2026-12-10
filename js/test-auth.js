// iLIVE GENERAL MARKET - TEST AUTH - UPDATED MERGED v4
// Past + Welcome OK + Signup/Login Fixes - ONE STARTER ONLY - This file has NO DOMContentLoaded - Stops double-render / ghosting
// Starter lives ONLY in test-index.html
var currentUser = null;
try{ currentUser = JSON.parse(localStorage.getItem('ilive_test_user') || 'null'); }catch(e){ currentUser = null; }
window.currentUser = currentUser;
var _authRendered = false;
function toast(m){ var t=document.getElementById('toast'); if(!t) return; t.textContent=m; t.style.display='block'; setTimeout(function(){t.style.display='none'},2800); }
function hideAll(){ ['welcomeBox','ndpcBox','signupBox','loginBox','homeBox'].forEach(function(id){ var e=document.getElementById(id); if(e) e.classList.add('hidden'); }); var nav=document.getElementById('bottomNav'); if(nav) nav.style.display='none'; }
function showPage(id){
  hideAll();
  var el=document.getElementById(id); if(el) el.classList.remove('hidden');
  if(id==='homeBox'){ var nav=document.getElementById('bottomNav'); if(nav) nav.style.display='flex'; if(typeof renderJobs==='function') renderJobs(); }
  if(typeof pageHistory!=='undefined'){ if(pageHistory[pageHistory.length-1]!==id) pageHistory.push(id); }
}
function backToWelcome(){ goBack(); }
function goBack(){ if(typeof pageHistory!=='undefined' && pageHistory.length>1){ pageHistory.pop(); var prev=pageHistory[pageHistory.length-1]; pageHistory.pop(); showPage(prev); } else showPage('welcomeBox'); }
function goGetStarted(){ showPage('ndpcBox'); }
function goLogin(){ showPage('loginBox'); }
function agreeNDPC(){ showPage('signupBox'); }
function declineNDPC(){ var m=document.getElementById('ndpcMsg'); if(m) m.textContent='❌ You must agree to continue.'; }
function togglePass(id){ var e=document.getElementById(id); if(e) e.type = e.type==='password' ? 'text' : 'password'; }
function previewID(inp){ if(inp.files[0]){ var p=document.getElementById('idPreview'); if(p){ p.src=URL.createObjectURL(inp.files[0]); p.classList.add('show'); } var f=document.getElementById('idFileName'); if(f) f.classList.add('show'); } }
function previewSelfie(inp){ if(inp.files[0]){ var p=document.getElementById('selfiePreview'); if(p){ p.src=URL.createObjectURL(inp.files[0]); p.classList.add('show'); } var f=document.getElementById('selfieFileName'); if(f) f.classList.add('show'); } }
function skipEmail(){ var e=document.getElementById('suEmail'); if(e) e.value=''; toast('Email skipped — Optional'); }
function cleanPhoneAuth(ph){ return String(ph||'').replace(/\D/g,'').slice(-10); }
function getUsers(){ try{ return JSON.parse(localStorage.getItem('ilive_test_users')||'[]'); }catch(e){ return []; } }
function saveUsers(u){ localStorage.setItem('ilive_test_users', JSON.stringify(u)); }
function findUserByPhone(ph){
  var clean=cleanPhoneAuth(ph);
  var found=getUsers().find(function(u){ return cleanPhoneAuth(u.phone)===clean; });
  if(found) return found;
  if(currentUser && cleanPhoneAuth(currentUser.phone)===clean) return currentUser;
  try{ var old=JSON.parse(localStorage.getItem('ilive_test_user')||'null'); if(old && cleanPhoneAuth(old.phone)===clean) return old; }catch(e){}
  return null;
}
function getProfileId(){
  var id=localStorage.getItem('ilive_test_profile_id');
  if(!id){ id='IL-'+Math.floor(1000+Math.random()*9000)+'-'+Math.floor(1000+Math.random()*9000); localStorage.setItem('ilive_test_profile_id', id); }
  return id;
}
function getGender(){ if(currentUser && currentUser.gender) return currentUser.gender; return localStorage.getItem('ilive_test_gender')||''; }
function getDisplayName(){
  try{ var r=JSON.parse(localStorage.getItem('ilive_rented_username')||'null'); if(r && Date.now()<r.expiresAt) return '@'+r.name; }catch(e){}
  return (currentUser) ? (currentUser.first+' '+currentUser.surname) : 'You';
}
function isApproved(){ return currentUser && currentUser.status==='APPROVED'; }
function getAdminLog(){ try{ return JSON.parse(localStorage.getItem('ilive_admin_log')||'[]'); }catch(e){ return []; } }
function addAdminLog(entry){ var l=getAdminLog(); entry.time=entry.time||new Date().toLocaleString(); l.unshift(entry); localStorage.setItem('ilive_admin_log', JSON.stringify(l.slice(0,200))); }var _selfieStream=null;
function openLiveSelfie(){
  var sep=document.getElementById('sepMenu'); if(!sep) return document.getElementById('suSelfieFile').click();
  sep.innerHTML=''; sep.classList.remove('hidden');
  sep.innerHTML='<div class="sepHead"><button onclick="closeLiveSelfie()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">📷 Take Live Selfie — Open Camera</h3></div><div style="flex:1;padding:0 12px"><div class="card" style="text-align:center"><p class="small">Hold your ID next to your face. Face camera. Tap Capture.</p><video id="selfieVideo" autoplay playsinline style="width:100%;max-height:320px;border-radius:14px;background:#000;object-fit:cover"></video><canvas id="selfieCanvas" style="display:none"></canvas><button class="btnGold" onclick="captureLiveSelfie()">📷 Capture Selfie</button><button class="btnWhite" onclick="document.getElementById(\'suSelfieFile\').click()">📷 Open Camera — Use File Instead</button></div><button class="btnOutline" onclick="closeLiveSelfie()">← Back — Previous Page</button></div>';
  if(navigator.mediaDevices && navigator.mediaDevices.getUserMedia){
    navigator.mediaDevices.getUserMedia({video:{facingMode:'user'}, audio:false}).then(function(s){ _selfieStream=s; var v=document.getElementById('selfieVideo'); if(v) v.srcObject=s; }).catch(function(){ toast('Camera blocked — Tap Open Camera below'); });
  } else { toast('Camera not supported — Tap Open Camera below'); }
}
function closeLiveSelfie(){ if(_selfieStream){ _selfieStream.getTracks().forEach(function(t){ t.stop(); }); _selfieStream=null; } if(typeof closeSepMenu==='function') closeSepMenu(); }
function captureLiveSelfie(){
  var v=document.getElementById('selfieVideo'); var c=document.getElementById('selfieCanvas'); if(!v || !v.videoWidth) return toast('Camera not ready — Wait 2 sec or Tap Open Camera');
  c.width=v.videoWidth; c.height=v.videoHeight; c.getContext('2d').drawImage(v,0,0);
  var data=c.toDataURL('image/jpeg',0.85);
  var p=document.getElementById('selfiePreview'); if(p){ p.src=data; p.classList.add('show'); }
  var f=document.getElementById('selfieFileName'); if(f){ f.classList.add('show'); f.textContent='✅ Live Selfie Captured — Camera'; }
  localStorage.setItem('ilive_test_selfie_data', data);
  toast('✅ Live Selfie Captured'); closeLiveSelfie();
}
function doSignup(){
  var phone=document.getElementById('suPhone').value.trim();
  var sur=document.getElementById('suSurname').value.trim();
  var first=document.getElementById('suFirst').value.trim();
  var pass=document.getElementById('suPass').value;
  var pass2=document.getElementById('suPass2').value;
  var state=document.getElementById('suState').value;
  var lga=document.getElementById('suLga').value.trim();
  var idType=document.getElementById('suIdType').value;
  var genderEl=document.getElementById('suGender'); var gender=genderEl?genderEl.value:'';
  if(!phone||!sur||!first||!pass||!state||!lga||!idType) return toast('Fill all * fields');
  if(!gender) return toast('Select Gender');
  if(gender!=='Male' && gender!=='Female') return toast('Gender must be Male or Female');
  if(pass.length<6) return toast('Password min 6');
  if(pass!==pass2) return toast('Passwords do not match');
  if(!document.getElementById('suIdFile').files[0]) return toast('Upload ID Photo');
  var hasSelfie=(document.getElementById('suSelfieFile').files[0] || localStorage.getItem('ilive_test_selfie_data'));
  if(!hasSelfie) return toast('Take Live Selfie — Tap Open Camera');
  if(findUserByPhone(phone)) return toast('⚠️ This phone already registered. Go to Login.');
  var pid=getProfileId();
  currentUser={phone:phone,surname:sur,first:first,middle:document.getElementById('suMiddle').value.trim(),email:document.getElementById('suEmail').value.trim(),state:state,lga:lga,idType:idType,pass:pass,gender:gender,profileId:pid,status:'PENDING',createdAt:Date.now()};
  var users=getUsers(); users.push(currentUser); saveUsers(users);
  localStorage.setItem('ilive_test_user', JSON.stringify(currentUser));
  localStorage.setItem('ilive_test_gender', gender);
  localStorage.setItem('ilive_test_profile_id', pid);
  window.currentUser=currentUser;
  addAdminLog({type:'SIGNUP', from:first+' '+sur+' ('+pid+')', to:'Admin', task:'New Account — '+gender+' — '+state, cost:'0 K', status:'PENDING APPROVAL'});
  toast('✅ Account Created! ID: '+pid+' Status: PENDING — Admin will approve');
  var lp=document.getElementById('loginPhone'); if(lp) lp.value=phone;
  var lpass=document.getElementById('loginPass'); if(lpass) lpass.value='';
  showPage('loginBox');
}
function doLogin(){
  var ph=document.getElementById('loginPhone').value.trim();
  var pw=document.getElementById('loginPass').value;
  var user=findUserByPhone(ph);
  if(!user || String(user.pass)!==pw){
    var m=document.getElementById('loginMsg'); if(m) m.textContent='❌ Wrong phone or password. Signup first.';
    return toast('Wrong phone or password');
  }
  currentUser=user; window.currentUser=user;
  if(user.gender) localStorage.setItem('ilive_test_gender', user.gender);
  if(user.profileId) localStorage.setItem('ilive_test_profile_id', user.profileId);
  localStorage.setItem('ilive_test_user', JSON.stringify(currentUser));
  toast('Welcome '+currentUser.first+'! Status: '+currentUser.status);
  afterLogin();
}
function afterLogin(){
  showPage('welcomeBox');
  var b=document.getElementById('viewOnlyBanner'); if(b) b.style.display = isApproved() ? 'none' : 'block';
  if(!isApproved()) toast('⏳ VIEW ONLY - Waiting Approval — Tap Live Market to view');
  else toast('✅ Welcome Home — Tap Live Market or My Office');
  if(typeof updateKeysUI==='function') updateKeysUI();
  if(typeof updateLoginUI==='function') updateLoginUI();
}
function approveForTest(){
  var u=findUserByPhone((document.getElementById('loginPhone')||{}).value||(currentUser?currentUser.phone:'')) || currentUser;
  if(!u) { currentUser=JSON.parse(localStorage.getItem('ilive_test_user')||'null'); if(!currentUser) return toast('Signup first'); u=currentUser; }
  u.status='APPROVED'; currentUser=u; window.currentUser=u;
  localStorage.setItem('ilive_test_user', JSON.stringify(currentUser));
  if(u.gender) localStorage.setItem('ilive_test_gender', u.gender);
  var users=getUsers(); var idx=users.findIndex(function(x){ return cleanPhoneAuth(x.phone)===cleanPhoneAuth(u.phone); });
  if(idx!==-1){ users[idx].status='APPROVED'; users[idx].gender=u.gender; saveUsers(users); } else { users.push(u); saveUsers(users); }
  addAdminLog({type:'APPROVE', from:'Demo Admin', to:u.first+' '+u.surname+' ('+(u.profileId||'')+')', task:'Approve For Test', cost:'0 K', status:'APPROVED'});
  toast('✅ Approved For Test'); afterLogin();
}
function approveMeDemo(){ approveForTest(); }function rejectForTest(){
  if(!currentUser) currentUser=JSON.parse(localStorage.getItem('ilive_test_user')||'null');
  if(!currentUser) return toast('Signup first');
  currentUser.status='REJECTED'; window.currentUser=currentUser;
  localStorage.setItem('ilive_test_user', JSON.stringify(currentUser));
  var users=getUsers(); var idx=users.findIndex(function(x){ return cleanPhoneAuth(x.phone)===cleanPhoneAuth(currentUser.phone); });
  if(idx!==-1){ users[idx].status='REJECTED'; saveUsers(users); }
  toast('❌ Rejected For Test'); showPage('welcomeBox');
}
function doLogout(){
  if(typeof closeFolder==='function') closeFolder();
  if(typeof closeDrawer==='function') closeDrawer();
  if(typeof closeSepMenu==='function') closeSepMenu();
  localStorage.removeItem('ilive_test_user');
  currentUser=null; window.currentUser=null;
  document.body.classList.remove('logged-in');
  var nav=document.getElementById('bottomNav'); if(nav) nav.style.display='none';
  if(typeof pageHistory!=='undefined') pageHistory=['welcomeBox'];
  showPage('welcomeBox'); toast('Logged out — Welcome Home');
}
function showSignupFromLogin(){ showPage('signupBox'); }
function setGenderFix(){
  var g=prompt('Set Gender — Type Male or Female');
  if(g!=='Male' && g!=='Female') return toast('Type Male or Female only');
  if(!currentUser) return toast('Login first');
  currentUser.gender=g; window.currentUser=currentUser;
  localStorage.setItem('ilive_test_gender', g);
  localStorage.setItem('ilive_test_user', JSON.stringify(currentUser));
  var users=getUsers(); var idx=users.findIndex(function(x){ return cleanPhoneAuth(x.phone)===cleanPhoneAuth(currentUser.phone); });
  if(idx!==-1){ users[idx].gender=g; saveUsers(users); }
  toast('✅ Gender set: '+g);
  if(typeof buildOfficeFallback==='function') buildOfficeFallback();
}
function toggleFolder(){ var f=document.getElementById('folder'); if(f) f.classList.toggle('open'); }
function closeFolder(){ var f=document.getElementById('folder'); if(f) f.classList.remove('open'); }
function toggleContact(){ var c=document.getElementById('contactSub'); if(c) c.style.display=c.style.display==='none'?'block':'none'; }
function toggleContactSub(){ toggleContact(); }
function openContactLink(t){
  closeFolder();
  if(t==='email'){ window.location.href='mailto:support@ilivegeneralmarket.ng?subject=iLIVE GENERAL MARKET — Help'; toast('✉️ Opening Email...'); }
  if(t==='telegram'){ window.open('https://t.me/iLiveGeneralMarket','_blank'); toast('✈️ Opening Telegram...'); }
  if(t==='google'){ window.open('https://chat.google.com/','_blank'); toast('💬 Opening Google Chat...'); }
}
function openContact(t){ return openContactLink(t); }
function showContactUs(){
  var sep=document.getElementById('sepMenu'); if(!sep) return toast('📞 Contact Us');
  sep.innerHTML=''; sep.classList.remove('hidden');
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();goBack()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">📞 Contact Us — iLIVE GENERAL MARKET</h3></div><div style="flex:1;padding:0 12px"><div class="card"><p class="small" style="text-align:left">Tap any one — It opens directly:</p><button class="btnWhite" onclick="openContactLink(\'email\')" style="text-align:left">✉️ Email — support@ilivegeneralmarket.ng</button><button class="btnWhite" onclick="openContactLink(\'telegram\')" style="text-align:left">✈️ Telegram — @iLiveGeneralMarket</button><button class="btnWhite" onclick="openContactLink(\'google\')" style="text-align:left">💬 Google Chat — support@ilivegeneralmarket.ng</button></div><button class="btnOutline" onclick="closeSepMenu();goBack()">← Back — Previous Page</button></div>';
}
function toggleMode(){
  document.body.classList.toggle('lightMode');
  localStorage.setItem('ilive_mode', document.body.classList.contains('lightMode')?'light':'dark');
  if(typeof applyBackground==='function') applyBackground();
  toast(document.body.classList.contains('lightMode')?'☀️ White Mode':'🌙 Black Mode');
     }function inviteFriend(){
  closeFolder();
  var link='https://ilive-market.vercel.app/test-index.html';
  var text='Join iLIVE GENERAL MARKET — No One Is Invisible. Real Work. Real People. Real Pay. '+link;
  if(navigator.share){ navigator.share({title:'iLIVE GENERAL MARKET', text:text, url:link}).then(function(){ toast('✅ Invite sent from your contacts / share'); }).catch(function(){ copyInviteLink(link); }); return; }
  if(navigator.contacts && navigator.contacts.select){
    navigator.contacts.select(['name','tel'], {multiple:false}).then(function(c){ if(c && c.length){ toast('✅ Contact picked: '+(c[0].name||'Friend')+' — Now share link via SMS / WhatsApp'); copyInviteLink(link); } else copyInviteLink(link); }).catch(function(){ copyInviteLink(link); });
    return;
  }
  copyInviteLink(link);
}
function copyInviteLink(link){
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(link).then(function(){ toast('✅ Invite Link Copied — Paste in your Contacts / WhatsApp to send'); }); }
  else { var ta=document.createElement('textarea'); ta.value=link; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('✅ Invite Link Copied — Paste in your Contacts'); }
}
function openNotif(){
  var notifs=[]; try{ notifs=JSON.parse(localStorage.getItem('ilive_test_notifs')||'[]'); }catch(e){}
  if(typeof openNotifChat==='function') return openNotifChat();
  toast(notifs.length?('🔔 '+notifs.length+' notifications — Tap bell in Office'):'🔔 No new notifications in TEST yet');
}
function closeDrawer(){ var d=document.getElementById('drawer'); if(d) d.classList.remove('open'); var o=document.getElementById('drawerOverlay'); if(o) o.style.display='none'; }
function closeSepMenu(){ ['sepMenu','usernameBox','postBox'].forEach(function(id){ var e=document.getElementById(id); if(e) e.classList.add('hidden'); }); }
function openSepFromFolder(type){ closeFolder(); toast('⏳ '+type+' comes in Office Phase - TEST still building'); }
function openOffice(){
  if(!currentUser){ toast('🔐 Login first'); showPage('welcomeBox'); return; }
  closeFolder();
  if(typeof buildOfficeFallback==='function') return buildOfficeFallback();
  toast('⏳ My Office comes in Office Phase');
}
function goLive(){
  closeFolder(); closeSepMenu();
  if(!currentUser){ showPage('welcomeBox'); return; }
  showPage('homeBox');
  setTimeout(function(){ if(typeof renderHome==='function') renderHome(); },50);
}
function showUsesOfKeys(){
  closeFolder();
  var sep=document.getElementById('sepMenu'); if(!sep) return toast('🔑 Uses of Keys');
  sep.innerHTML=''; sep.classList.remove('hidden');
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();goBack()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">🔑 Uses of Keys — iLIVE GENERAL MARKET</h3></div><div style="flex:1;padding:0 12px"><div class="card"><h3>🔑 What Are Keys (K)?</h3><p class="small" style="text-align:left"><b>Keys = K — The money inside iLIVE GENERAL MARKET.</b><br><br><b>What can 1 K do?</b><br>• <b>1 K = Accept Task</b> — Accept any task. Chat opens with poster. No separate Unlock.<br>• <b>1 K = Recommend Someone</b> — Recommend a person for any task. They get notification.<br>• <b>1 K = Add Member</b> — Add a member to your group / club.<br><br><b>What about Rent Username?</b><br>• Rent Username = Days × CEO Price. Example: 1 day = 1 K, 7 days = 7 K. Your gender + photo stay same.<br><br><b>How to get Keys?</b><br>• Buy Keys in Key Shop inside My Office.<br>• Your balance shows as: 🔑 K 2 KEYS.<br><br><b>Important:</b><br>• Only APPROVED users can Accept + Chat.<br>• PENDING users can VIEW only.<br>• Every use is recorded. Admin sees it.</p></div><button class="btnOutline" onclick="closeSepMenu();goBack()">← Back — Previous Page</button></div>';
}
function showAboutUs(){
  closeFolder();
  var sep=document.getElementById('sepMenu'); if(!sep) return toast('iLIVE GENERAL MARKET');
  sep.innerHTML=''; sep.classList.remove('hidden');
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();goBack()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">ℹ️ About Us — iLIVE GENERAL MARKET</h3></div><div style="flex:1;padding:0 12px"><div class="card"><h3>iLIVE GENERAL MARKET</h3><p class="small" style="text-align:left"><b>No One Is Invisible.</b><br><br>What is iLIVE GENERAL MARKET?<br>iLIVE GENERAL MARKET is an Organized Nigerian LIVE Market. Real Work. Real People. Real Pay. Every Skill Counts.<br><br>What can you do here?<br>• Post Work — Hire trusted workers near you<br>• Post Errand — Send someone to pick, deliver, buy<br>• Sell Property — Flats, houses, land<br>• Sell Products — Yams, clothes, food, anything<br>• Rent Me — Rent yourself per day — Driver, Barber, Tailor<br>• Hire Me — Show your skill, get hired<br>• Join Club — Men, Women, Mixed rooms, Rent Username<br>• Keys — K — 1 K = Accept Task (includes Chat), 1 K = Recommend, 1 K = Add Member<br><br>How does Trust work?<br>• ID + Live Selfie must match — Admin verifies<br>• Profile ID — IL-XXXX-XXXX — Every user has one<br>• Status — PENDING → APPROVED — Only Approved can Accept + Chat<br>• Gender — Male / Female — Controls Club Rooms<br><br>Contact:<br>✉️ support@ilivegeneralmarket.ng<br>✈️ Telegram @iLiveGeneralMarket<br>💬 Google Chat support@ilivegeneralmarket.ng</p></div><button class="btnOutline" onclick="closeSepMenu();goBack()">← Back — Previous Page</button></div>';
                                         }function renderAuthPages(){
  if(_authRendered) return; _authRendered = true;
  var w=document.getElementById('welcomeBox');
  if(w) w.innerHTML='<div style="display:block;padding-top:20px"><div class="hero"><div class="logo">iL</div><h1>iLIVE GENERAL MARKET</h1><p class="sub">Organized Nigerian LIVE Market</p><p class="promise">No One Is Invisible.</p><p class="caption">Real Work. Real People. Real Pay.<br>Every Skill Counts.</p><div class="crowd">👨🏾‍⚕️ 👩🏾‍⚕️ 👨🏾‍🔧 👩🏾‍🍳 👨🏾‍🌾 👩🏾‍💼</div><div class="crowdLabel">DOCTOR • NURSE • PLUMBER • CHEF • FARMER • TAILOR • WELDER • DRIVER</div><div class="boxes"><div class="box">🔍 Find Work<small>Jobs near you</small></div><div class="box">📝 Post Work<small>Hire trusted</small></div><div class="box">🛡️ Prove Trust<small>ID verified</small></div></div></div><div><button class="btnGold" onclick="goGetStarted()">Get Started →</button><button class="btnWhite" onclick="goLogin()">I Have Account — Login</button><p class="small">By continuing you agree to NDPC Terms.<br>We never sell your data.</p></div></div>';
  var n=document.getElementById('ndpcBox');
  if(n) n.innerHTML='<div class="card"><h3>🛡️ NDPC Consent</h3><p class="small">We collect your phone, name, and ID photo to verify you. We never sell your data. Tap [I Agree] to continue.</p><div style="text-align:center;font-size:28px">🇳🇬 🛡️ 🤝 📜</div></div><div><button class="btnGold" onclick="agreeNDPC()">I Agree — Continue</button><button class="btnWhite" onclick="declineNDPC()" style="border-color:#E53935">Decline — Cannot Continue</button><div id="ndpcMsg" class="small"></div></div>';
  var s=document.getElementById('signupBox');
  if(s) s.innerHTML='<div class="card"><h3>📝 Create Account</h3><p class="small">ID + Live Selfie must match. After signup you can VIEW market, but you CANNOT do tasks until Admin approves.</p><div style="text-align:center;font-size:22px">🪪 📷 ✅</div></div><div class="card"><label class="lbl">Phone Number * +234</label><input id="suPhone" placeholder="e.g. 08031234567" type="tel"><label class="lbl">Surname * As on ID</label><input id="suSurname" placeholder="Surname"><label class="lbl">First Name * As on ID</label><input id="suFirst" placeholder="First Name"><label class="lbl">Middle Name (Optional)</label><input id="suMiddle" placeholder="Middle Name"><label class="lbl">Password * Min 6</label><div style="position:relative"><input id="suPass" placeholder="Create Password" type="password" style="padding-right:44px"><span onclick="togglePass(\'suPass\')" style="position:absolute;right:12px;top:14px;cursor:pointer">👁️</span></div><label class="lbl">Confirm Password *</label><div style="position:relative"><input id="suPass2" placeholder="Type Again" type="password" style="padding-right:44px"><span onclick="togglePass(\'suPass2\')" style="position:absolute;right:12px;top:14px;cursor:pointer">👁️</span></div><label class="lbl">Email (Optional)</label><input id="suEmail" placeholder="Email (Optional) — Leave empty if you don\'t have"><button class="btnWhite" onclick="skipEmail()">SKIP Email — Optional</button><label class="lbl">Gender</label><select id="suGender"><option value="Male">Male</option><option value="Female">Female</option></select></div><div class="card"><label class="lbl">State *</label><select id="suState"><option value="">Select State</option><option>Abia</option><option>Adamawa</option><option>Akwa Ibom</option><option>Anambra</option><option>Bauchi</option><option>Bayelsa</option><option>Benue</option><option>Borno</option><option>Cross River</option><option>Delta</option><option>Ebonyi</option><option>Edo</option><option>Ekiti</option><option>Enugu</option><option>Gombe</option><option>Imo</option><option>Jigawa</option><option>Kaduna</option><option>Kano</option><option>Katsina</option><option>Kebbi</option><option>Kogi</option><option>Kwara</option><option>Lagos</option><option>Nasarawa</option><option>Niger</option><option>Ogun</option><option>Ondo</option><option>Osun</option><option>Oyo</option><option>Plateau</option><option>Rivers</option><option>Sokoto</option><option>Taraba</option><option>Yobe</option><option>Zamfara</option><option>FCT - Abuja</option></select><label class="lbl">LGA *</label><input id="suLga" placeholder="e.g. Ohafia, Ikeja"><label class="lbl">ID Type *</label><select id="suIdType"><option value="">Select ID Type</option><option>NIN Slip</option><option>Voter Card</option><option>Passport</option><option>Driver Licence</option></select></div><div class="card"><label class="lbl">Upload ID Front Photo *</label><label class="uploadBtn" for="suIdFile">🪪 Upload ID Photo</label><input id="suIdFile" type="file" accept="image/*" onchange="previewID(this)" style="display:none"><div id="idFileName" class="fileName">✅ ID Selected</div><img id="idPreview" class="preview"><label class="lbl">Live Selfie Holding ID * Camera Only</label><div onclick="openLiveSelfie()" style="background:#fff;color:#000;padding:14px;border-radius:14px;text-align:center;font-weight:800;cursor:pointer;margin:6px 0">📷 Open Camera — Take Live Selfie</div><button class="uploadBtn" onclick="openLiveSelfie()">📷 Take Live Selfie — Open Camera</button><input id="suSelfieFile" type="file" accept="image/*" capture="user" onchange="previewSelfie(this)" style="display:none"><div id="selfieFileName" class="fileName">✅ Selfie Taken</div><img id="selfiePreview" class="selfiePreview"></div><div style="padding-top:10px"><button class="btnGold" onclick="doSignup()">✨ Create Account →</button><div id="signupMsg" class="small"></div><button class="btnOutline" onclick="backToWelcome()">← Back to Welcome</button></div>';
  var l=document.getElementById('loginBox');
  if(l) l.innerHTML='<div class="card"><h3>🔐 Login</h3><p class="small">Login with Phone + Password.</p><div style="text-align:center;font-size:26px">🔐 🇳🇬</div></div><div class="card"><label class="lbl">Phone Number</label><input id="loginPhone" placeholder="e.g. 08031234567" type="tel"><label class="lbl">Password</label><div style="position:relative"><input id="loginPass" placeholder="Password" type="password" style="padding-right:44px"><span onclick="togglePass(\'loginPass\')" style="position:absolute;right:12px;top:14px;cursor:pointer">👁️</span></div><div id="loginMsg" class="small"></div></div><div><button class="btnGold" onclick="doLogin()">🔐 Login →</button><button class="btnWhite" onclick="showSignupFromLogin()">No Account — Signup</button><button class="btnOutline" onclick="backToWelcome()">← Back to Welcome</button></div>';
}
// End of test-auth.js - Welcome OK + Signup/Login OK - Live Selfie Open Camera + Email Optional + No Approve Me Button
