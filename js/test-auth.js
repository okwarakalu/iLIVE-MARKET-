<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>iLIVE MARKET - TEST</title>
<link rel="stylesheet" href="css/test-style.css">
</head>
<body>
<div id="testBanner" style="background:#FFC107;color:#000;text-align:center;font-size:11px;font-weight:900;padding:6px;position:fixed;top:0;left:0;right:0;z-index:2000000;">🧪 TEST SITE - Safe to break - LIVE site is index.html <button onclick="localStorage.clear();location.href='test-index.html?reset=1'" style="width:auto;padding:2px 8px;background:#000;color:#FFC107;font-size:10px;margin-left:6px;">RESET TEST</button></div>
<div id="toast"></div>
<div class="topbar">
  <div style="width:32px"></div>
  <div class="brand">iLIVE <span>MARKET</span> <small style="font-size:10px;background:#FFC107;color:#000;padding:2px 5px;border-radius:5px;">TEST</small></div>
  <div class="bellBtn" onclick="openNotif()">🔔<span class="bellBadge" id="notifCount">0</span></div>
</div>
<button class="menuBtn" onclick="toggleFolder()">☰</button>
<div id="folder" class="folder">
  <h4>MY OFFICE MENU</h4>
  <button onclick="openSepFromFolder('bg')">🏠 My Background</button>
  <button onclick="openSepFromFolder('help')">❓ Help</button>
  <button onclick="openSepFromFolder('settings')">⚙️ Settings</button>
  <button onclick="openSepFromFolder('profile')">👤 My Profile</button>
  <button onclick="openSepFromFolder('verify')">🪪 ID Verify</button>
  <button onclick="toggleMode();closeFolder()">🌙 Dark / Bright Mode</button>
  <button onclick="toggleContact()">📞 Contact Us ▼</button>
  <div id="contactSub" style="display:none">
    <button class="sub" onclick="openContact('email')">✉️ Email</button>
    <button class="sub" onclick="openContact('telegram')">✈️ Telegram</button>
    <button class="sub" onclick="openContact('google')">💬 Google Chat</button>
  </div>
  <button onclick="openSepFromFolder('legal')">📜 Platform Legal Policies</button>
  <button onclick="openSepFromFolder('usage')">📋 Platform Usage Policies</button>
  <button onclick="openSepFromFolder('keysInfo')">🔑 What Are Keys</button>
  <button onclick="inviteFriend();closeFolder()">👥 Invite Friend</button>
  <button onclick="doLogout()" style="color:#FF6B6B">🚪 Logout</button>
  <button class="close" onclick="closeFolder()">Close ✕</button>
</div>
<div id="payModal" class="payModal hidden"></div>
<div id="keyPayModal" class="payModal hidden"></div>
<div id="fullChat" class="fullChat hidden"></div>
<div id="drawerOverlay" class="drawerOverlay" onclick="closeDrawer()"></div>
<div id="drawer" class="drawer"></div>
<div id="sepMenu" class="sepMenu hidden"></div>
<div id="notifDrawer" class="sepMenu hidden"></div>
<div id="postBox" class="sepMenu hidden"></div>
<div id="usernameBox" class="sepMenu hidden"></div>
<div class="wrap">
  <div id="welcomeBox" class="page"></div>
  <div id="ndpcBox" class="page hidden"></div>
  <div id="signupBox" class="page hidden"></div>
  <div id="loginBox" class="page hidden"></div>
  <div id="homeBox" class="page hidden"></div>
  <div class="bottomNav" id="bottomNav" style="display:none">
    <button id="navLive" class="on" onclick="goLive()">🔴 Live Market</button>
    <button id="navOffice" onclick="openOffice()">👤 My Office</button>
  </div>
</div>
<script src="js/test-auth.js"></script>
<script src="js/test-market.js"></script>
<script src="js/test-keys.js"></script>
<script src="js/test-chat.js"></script>
<script src="js/test-office.js"></script>
<script src="js/test-main.js"></script>
<script>
// TEST START - PHASE 3: Always show Welcome, ignore saved login.
// In Phase 8, Main will handle login properly. For now, Welcome must show.
(function(){
  if(window.location.search.indexOf('reset=1')!==-1){
    try{ localStorage.removeItem('ilive_test_user'); localStorage.removeItem('ilive_test_keys'); }catch(e){}
  }
  if(typeof renderAuthPages === 'function'){
    renderAuthPages();
    // FORCE Welcome for Phase 3 test - do NOT auto-go to empty Home
    showPage('welcomeBox');
  } else {
    var w = document.getElementById('welcomeBox');
    if(w){ w.classList.remove('hidden'); w.innerHTML = '<div class="card"><h3>⚠️ TEST AUTH NOT LOADED</h3><p class="small">js/test-auth.js did not load. Check file name is exactly js/test-auth.js in GitHub.</p><button class="btnGold" onclick="location.reload()">↻ Reload</button></div>'; }
  }
})();
</script>
</body>
</html>
