// iLIVE MARKET - TEST AUTH - Phase 3 - COMPLETE
// Owns ONLY: Welcome / NDPC / Signup / Login / Approval
// Does NOT touch Market, Keys, Chat, Office. Safe to edit alone.

var currentUser = JSON.parse(localStorage.getItem('ilive_test_user') || 'null');

function toast(m){
  var t=document.getElementById('toast');
  if(!t) return;
  t.textContent=m; t.style.display='block';
  setTimeout(function(){t.style.display='none'},2800);
}
function hideAll(){
  ['welcomeBox','ndpcBox','signupBox','loginBox','homeBox'].forEach(function(id){
    var e=document.getElementById(id); if(e) e.classList.add('hidden');
  });
  var nav=document.getElementById('bottomNav'); if(nav) nav.style.display='none';
}
function showPage(id){
  hideAll();
  var el=document.getElementById(id); if(el) el.classList.remove('hidden');
  if(id==='homeBox'){
    var nav=document.getElementById('bottomNav'); if(nav) nav.style.display='flex';
    if(typeof renderJobs==='function') renderJobs();
  }
}
function backToWelcome(){ showPage('welcomeBox'); }
function goGetStarted(){ showPage('ndpcBox'); }
function goLogin(){ showPage('loginBox'); }
function agreeNDPC(){ showPage('signupBox'); }
function declineNDPC(){
  var m=document.getElementById('ndpcMsg');
  if(m) m.textContent='❌ You must agree to continue.';
}
function togglePass(id){
  var e=document.getElementById(id);
  if(e) e.type = e.type==='password' ? 'text' : 'password';
}
function previewID(inp){
  if(inp.files[0]){
    var p=document.getElementById('idPreview'); if(p){ p.src=URL.createObjectURL(inp.files[0]); p.classList.add('show'); }
    var f=document.getElementById('idFileName'); if(f) f.classList.add('show');
  }
}
function previewSelfie(inp){
  if(inp.files[0]){
    var p=document.getElementById('selfiePreview'); if(p){ p.src=URL.createObjectURL(inp.files[0]); p.classList.add('show'); }
    var f=document.getElementById('selfieFileName'); if(f) f.classList.add('show');
  }
}
function skipEmail(){
  var e=document.getElementById('suEmail'); if(e) e.value='';
  toast('Email skipped');
}
function isApproved(){ return currentUser && currentUser.status==='APPROVED'; }

function doSignup(){
  var phone=document.getElementById('suPhone').value.trim();
  var sur=document.getElementById('suSurname').value.trim();
  var first=document.getElementById('suFirst').value.trim();
  var pass=document.getElementById('suPass').value;
  var pass2=document.getElementById('suPass2').value;
  var state=document.getElementById('suState').value;
  var lga=document.getElementById('suLga').value.trim();
  var idType=document.getElementById('suIdType').value;
  if(!phone||!sur||!first||!pass||!state||!lga||!idType) return toast('Fill all * fields');
  if(pass.length<6) return toast('Password min 6');
  if(pass!==pass2) return toast('Passwords do not match');
  if(!document.getElementById('suIdFile').files[0]) return toast('Upload ID Photo');
  if(!document.getElementById('suSelfieFile').files[0]) return toast('Take Live Selfie');
  currentUser={phone:phone,surname:sur,first:first,middle:document.getElementById('suMiddle').value.trim(),email:document.getElementById('suEmail').value.trim(),state:state,lga:lga,idType:idType,pass:pass,status:'PENDING'};
  localStorage.setItem('ilive_test_user', JSON.stringify(currentUser));
  toast('✅ Account Created! Status: PENDING');
  var lp=document.getElementById('loginPhone'); if(lp) lp.value=phone;
  var lpass=document.getElementById('loginPass'); if(lpass) lpass.value='';
  showPage('loginBox');
}
function doLogin(){
  currentUser = JSON.parse(localStorage.getItem('ilive_test_user')||'null');
  var ph=document.getElementById('loginPhone').value.trim();
  var pw=document.getElementById('loginPass').value;
  if(!currentUser || String(currentUser.phone).trim()!==ph || String(currentUser.pass)!==pw){
    var m=document.getElementById('loginMsg'); if(m) m.textContent='❌ Wrong phone or password. Signup first.';
    return toast('Wrong phone or password');
  }
  toast('Welcome '+currentUser.first+'! Status: '+currentUser.status);
  afterLogin();
}
function afterLogin(){
  showPage('homeBox');
  var b=document.getElementById('viewOnlyBanner');
  if(b) b.style.display = isApproved() ? 'none' : 'block';
  if(!isApproved()) toast('⏳ VIEW ONLY - Waiting Approval');
  if(typeof updateKeysUI==='function') updateKeysUI();
}
function approveForTest(){
  currentUser = JSON.parse(localStorage.getItem('ilive_test_user')||'null');
  if(!currentUser) return toast('Signup first');
  currentUser.status='APPROVED';
  localStorage.setItem('ilive_test_user', JSON.stringify(currentUser));
  toast('✅ Approved For Test');
  afterLogin();
}
function rejectForTest(){
  if(!currentUser) return toast('Signup first');
  currentUser.status='REJECTED';
  localStorage.setItem('ilive_test_user', JSON.stringify(currentUser));
  toast('❌ Rejected For Test');
  showPage('homeBox');
}
function doLogout(){
  if(typeof closeFolder==='function') closeFolder();
  if(typeof closeDrawer==='function') closeDrawer();
  if(typeof closeSepMenu==='function') closeSepMenu();
  localStorage.removeItem('ilive_test_user');
  currentUser=null;
  showPage('welcomeBox');
  toast('Logged out');
}
function showSignupFromLogin(){ showPage('signupBox'); }

// RENDER AUTH PAGES - Auth owns these HTML blocks only
function renderAuthPages(){
  var w=document.getElementById('welcomeBox');
  if(w) w.innerHTML='<div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;padding-top:50px"><div class="hero"><div class="logo">iL</div><h1>iLIVE MARKET</h1><p class="sub">Organized Nigerian LIVE Market</p><p class="promise">No One Is Invisible.</p><p class="caption">Real Work. Real People. Real Pay.<br>Every Skill Counts.</p><div class="crowd">👨🏾‍⚕️ 👩🏾‍⚕️ 👨🏾‍🔧 👩🏾‍🍳 👨🏾‍🌾 👩🏾‍💼</div><div class="crowdLabel">DOCTOR • NURSE • PLUMBER • CHEF • FARMER • TAILOR • WELDER • DRIVER</div><div class="boxes"><div class="box">🔍 Find Work<small>Jobs near you</small></div><div class="box">📝 Post Work<small>Hire trusted</small></div><div class="box">🛡️ Prove Trust<small>ID verified</small></div></div></div><div><button class="btnGold" onclick="goGetStarted()">Get Started →</button><button class="btnWhite" onclick="goLogin()">I Have Account — Login</button><p class="small">By continuing you agree to NDPC Terms.<br>We never sell your data.</p></div></div>';

  var n=document.getElementById('ndpcBox');
  if(n) n.innerHTML='<div class="card"><h3>🛡️ NDPC Consent</h3><p class="small">We collect your phone, name, and ID photo to verify you. We never sell your data. Tap [I Agree] to continue.</p><div style="text-align:center;font-size:28px">🇳🇬 🛡️ 🤝 📜</div></div><div><button class="btnGold" onclick="agreeNDPC()">I Agree — Continue</button><button class="btnWhite" onclick="declineNDPC()" style="border-color:#E53935">Decline — Cannot Continue</button><div id="ndpcMsg" class="small"></div></div>';

  var s=document.getElementById('signupBox');
  if(s) s.innerHTML='<div class="card"><h3>📝 Create Account</h3><p class="small">ID + Live Selfie must match. After signup you can VIEW market, but you CANNOT do tasks until Admin approves.</p><div style="text-align:center;font-size:22px">🪪 📷 ✅</div></div><div class="card"><label class="lbl">Phone Number * +234</label><input id="suPhone" placeholder="e.g. 08031234567" type="tel"><label class="lbl">Surname * As on ID</label><input id="suSurname" placeholder="Surname"><label class="lbl">First Name * As on ID</label><input id="suFirst" placeholder="First Name"><label class="lbl">Middle Name (Optional)</label><input id="suMiddle" placeholder="Middle Name"><label class="lbl">Password * Min 6</label><div style="position:relative"><input id="suPass" placeholder="Create Password" type="password" style="padding-right:44px"><span onclick="togglePass(\'suPass\')" style="position:absolute;right:12px;top:14px;cursor:pointer">👁️</span></div><label class="lbl">Confirm Password *</label><div style="position:relative"><input id="suPass2" placeholder="Type Again" type="password" style="padding-right:44px"><span onclick="togglePass(\'suPass2\')" style="position:absolute;right:12px;top:14px;cursor:pointer">👁️</span></div><label class="lbl">Email (Optional)</label><input id="suEmail" placeholder="Email or leave empty"><button class="btnWhite" onclick="skipEmail()">SKIP Email</button></div><div class="card"><label class="lbl">State *</label><select id="suState"><option value="">Select State</option><option>Abia</option><option>Adamawa</option><option>Akwa Ibom</option><option>Anambra</option><option>Bauchi</option><option>Bayelsa</option><option>Benue</option><option>Borno</option><option>Cross River</option><option>Delta</option><option>Ebonyi</option><option>Edo</option><option>Ekiti</option><option>Enugu</option><option>Gombe</option><option>Imo</option><option>Jigawa</option><option>Kaduna</option><option>Kano</option><option>Katsina</option><option>Kebbi</option><option>Kogi</option><option>Kwara</option><option>Lagos</option><option>Nasarawa</option><option>Niger</option><option>Ogun</option><option>Ondo</option><option>Osun</option><option>Oyo</option><option>Plateau</option><option>Rivers</option><option>Sokoto</option><option>Taraba</option><option>Yobe</option><option>Zamfara</option><option>FCT - Abuja</option></select><label class="lbl">LGA *</label><input id="suLga" placeholder="e.g. Ohafia, Ikeja"><label class="lbl">ID Type *</label><select id="suIdType"><option value="">Select ID Type</option><option>NIN Slip</option><option>Voter Card</option><option>Passport</option><option>Driver Licence</option></select></div><div class="card"><label class="lbl">Upload ID Front Photo *</label><label class="uploadBtn" for="suIdFile">🪪 Upload ID Photo</label><input id="suIdFile" type="file" accept="image/*" onchange="previewID(this)" style="display:none"><div id="idFileName" class="fileName">✅ ID Selected</div><img id="idPreview" class="preview"><label class="lbl">Live Selfie Holding ID * Camera Only</label><label class="uploadBtn" for="suSelfieFile" style="background:#FFC107;color:#000">📷 Take Live Selfie — Camera</label><input id="suSelfieFile" type="file" accept="image/*" capture="user" onchange="previewSelfie(this)" style="display:none"><div id="selfieFileName" class="fileName">✅ Selfie Taken</div><img id="selfiePreview" class="selfiePreview"></div><div style="margin-top:auto;padding-top:10px"><button class="btnGold" onclick="doSignup()">✨ Create Account →</button><div id="signupMsg" class="small"></div><button class="btnOutline" onclick="backToWelcome()">← Back to Welcome</button></div>';

  var l=document.getElementById('loginBox');
  if(l) l.innerHTML='<div class="card"><h3>🔐 Login</h3><p class="small">Login with Phone + Password.</p><div style="text-align:center;font-size:26px">🔐 🇳🇬</div></div><div class="card"><label class="lbl">Phone Number</label><input id="loginPhone" placeholder="e.g. 08031234567" type="tel"><label class="lbl">Password</label><div style="position:relative"><input id="loginPass" placeholder="Password" type="password" style="padding-right:44px"><span onclick="togglePass(\'loginPass\')" style="position:absolute;right:12px;top:14px;cursor:pointer">👁️</span></div><div id="loginMsg" class="small"></div></div><div style="margin-top:auto"><button class="btnGold" onclick="doLogin()">🔓 Login</button><button class="btnGreen" onclick="approveForTest()">✅ Approve Me For Test — Demo Admin</button><button class="btnWhite" style="border-color:#E53935" onclick="rejectForTest()">❌ Reject Me For Test — Demo Admin</button><button class="btnOutline" onclick="backToWelcome()">← Back to Welcome</button><button class="btnWhite" onclick="showSignupFromLogin()">No account? Create Account →</button></div>';
}

// AUTO-START - Included in this complete file, so Phase 3 works alone
document.addEventListener('DOMContentLoaded', function(){
  if(typeof renderAuthPages==='function') renderAuthPages();
  var saved = localStorage.getItem('ilive_test_user');
  if(saved){ try{ currentUser=JSON.parse(saved); }catch(e){} }
  if(currentUser){ showPage('homeBox'); } else { showPage('welcomeBox'); }
});
