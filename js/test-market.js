// iLIVE MARKET - TEST MARKET - Phase 4 - COMPLETE
// Owns ONLY: Home / Jobs / Categories / Search / Post / Job Detail
// Does NOT touch Auth, Keys, Chat, Office.
var jobs = [
  {id:1, cat:'Post Vacancy', title:'Need Plumber in Ikeja - Urgent', loc:'Ikeja, Lagos', price:'₦15,000', poster:'Mr. Ade', desc:'Fix kitchen sink + bathroom pipe. Today.', time:'2 min ago', online:true},
  {id:2, cat:'Hire Me', title:'Professional Tailor - Aso Oke & Suits', loc:'Surulere, Lagos', price:'₦8,000', poster:'Aisha T.', desc:'I sew suits, Aso Oke, native wear. Fast delivery.', time:'5 min ago', online:true},
  {id:3, cat:'Sell Property', title:'2 Bedroom Flat - Lekki Phase 1', loc:'Lekki, Lagos', price:'₦2,500,000/yr', poster:'Tunde E.', desc:'Clean flat, water, light, security. Inspection free.', time:'9 min ago', online:false},
  {id:4, cat:'Sell Product', title:'Fresh Yams - Bag of 50', loc:'Mile 12, Lagos', price:'₦45,000', poster:'Mama Nkechi', desc:'Fresh yams from Benue. Delivery available.', time:'12 min ago', online:true},
  {id:5, cat:'Post Errand', title:'Need Someone to Pick Package', loc:'Abuja, FCT', price:'₦3,500', poster:'Chidi O.', desc:'Pick package from Wuse 2 to Garki. Today.', time:'15 min ago', online:true},
  {id:6, cat:'Rent Me', title:'Rent Me - Driver for Day', loc:'Abuja, FCT', price:'₦12,000/day', poster:'Emeka D.', desc:'Experienced driver, knows Abuja well.', time:'18 min ago', online:false}
];
var currentCat = 'All';
function renderHome(){
  var h = document.getElementById('homeBox');
  if(!h) return;
  h.innerHTML = '<div style="display:block"><div id="viewOnlyBanner" style="display:none;background:#FFF3CD;color:#111;padding:8px;border-radius:8px;font-size:11px;margin-bottom:8px">⏳ <b>VIEW ONLY — Waiting Approval.</b> You can see LIVE market, but you CANNOT do tasks until Admin approves.</div><div style="display:flex;justify-content:space-between;align-items:center"><div><h3 style="margin:0">LIVE MARKET 🔴</h3><div class="small" style="text-align:left">Real jobs near you — Updated LIVE</div></div><div style="background:#FFC107;color:#000;padding:5px 9px;border-radius:999px;font-size:11px;font-weight:900">🔴 <span id="liveCount">6</span> New</div></div><input id="searchInput" placeholder="🔍 Search skill, name, location..." oninput="renderJobs()" style="margin-top:8px"><div class="card"><b style="font-size:13px">👨🏾‍🔧 Skilled Workers — Online Now</b><div class="onlineRow" id="onlineRow"></div></div><div class="card"><b style="font-size:13px">📂 Categories</b><div style="margin-top:6px" id="catRow"><span class="chip active" onclick="setCat(\'All\',this)">All</span><span class="chip" onclick="setCat(\'Post Vacancy\',this)">Post Vacancy</span><span class="chip" onclick="setCat(\'Hire Me\',this)">Hire Me</span><span class="chip" onclick="setCat(\'Sell Property\',this)">Sell Property</span><span class="chip" onclick="setCat(\'Sell Product\',this)">Sell Product</span><span class="chip" onclick="setCat(\'Post Errand\',this)">Post Errand</span><span class="chip" onclick="setCat(\'Rent Me\',this)">Rent Me</span></div></div><div style="display:flex;gap:8px"><button class="btnGold" style="flex:1" onclick="openPostForm(\'Post Vacancy\')">+ Post Vacancy</button><button class="btnGreen" style="flex:1" onclick="openPostForm(\'Hire Me\')">+ Hire Me</button></div><div style="display:flex;gap:8px"><button class="btnWhite" style="flex:1" onclick="openPostForm(\'Sell Property\')">🏠 Sell Property</button><button class="btnWhite" style="flex:1" onclick="openPostForm(\'Sell Product\')">🛍️ Sell Product</button></div><div style="display:flex;gap:8px"><button class="btnWhite" style="flex:1" onclick="openPostForm(\'Post Errand\')">🏃 Post Errand</button><button class="btnWhite" style="flex:1" onclick="openPostForm(\'Rent Me\')">⏰ Rent Me</button></div><div style="display:flex;justify-content:space-between;align-items:center;margin:10px 2px 2px"><b style="font-size:13px">🔴 Live Updates</b><span style="font-size:11px;color:#FFC107;font-weight:800;cursor:pointer" onclick="renderJobs()">↻ Refresh</span></div><div id="jobsList"></div><div class="card" style="text-align:center"><b>Join a Club? 🤝</b><p class="small">Find your people. Plumbers Club, Nurses Club, Drivers Club...</p><button class="btnGold" onclick="openSepFromFolder(\'clubs\')">🤝 Join Club →</button><button class="btnWhite" onclick="openSepFromFolder(\'username\')">🏷️ Rent Username →</button></div></div>';
  var b = document.getElementById('viewOnlyBanner');
  if(b && typeof isApproved === 'function') b.style.display = isApproved() ? 'none' : 'block';
  renderJobs();
}
function setCat(cat, el){
  currentCat = cat;
  document.querySelectorAll('#catRow .chip').forEach(function(c){ c.classList.remove('active'); });
  if(el) el.classList.add('active');
  renderJobs();
}
function renderJobs(){
  var listEl = document.getElementById('jobsList');
  if(!listEl){
    // Home not rendered yet - render it first, once
    if(document.getElementById('homeBox') && !document.getElementById('homeBox').classList.contains('hidden')) renderHome();
    return;
  }
  var q = (document.getElementById('searchInput') ? document.getElementById('searchInput').value : '').toLowerCase();
  var list = jobs.filter(function(j){
    if(currentCat !== 'All' && j.cat !== currentCat) return false;
    if(q && (j.title + ' ' + j.poster + ' ' + j.loc).toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
  var lc = document.getElementById('liveCount'); if(lc) lc.textContent = list.length;
  var orow = document.getElementById('onlineRow');
  if(orow) orow.innerHTML = jobs.slice(0,6).map(function(j){ return '<div class="onlinePerson"><div class="onlineAva">' + j.poster.charAt(0) + '</div><span>' + j.poster.split(' ')[0] + '</span></div>'; }).join('');
  var unlocked = JSON.parse(localStorage.getItem('ilive_test_unlocked') || '[]');
  listEl.innerHTML = list.length ? list.map(function(j){
    var isUn = unlocked.indexOf(j.id) !== -1;
    return '<div class="job"><div class="jobHead"><span class="jobCat">' + j.cat + '</span><span class="small">🔴 ' + j.time + '</span></div><b>' + j.title + '</b><div class="row">' + j.poster + ' • ' + (j.online ? '🟢 Online' : '⚪ Offline') + ' • ' + j.loc + '</div><p class="small" style="text-align:left">' + j.desc + '</p><div class="price">' + j.price + '</div><div class="jobActions"><button class="btnGold" onclick="unlockJob(' + j.id + ')">' + (isUn ? '💬 Open Chat' : '🔑 Unlock Chat - 1 Key') + '</button><button class="btnWhite" onclick="showJobDetail(' + j.id + ')">View</button></div></div>';
  }).join('') : '<div class="card"><p class="small">No jobs in this category yet.</p></div>';
}
function showJobDetail(id){
  var j = jobs.find(function(x){ return x.id == id; });
  if(!j) return;
  var sep = document.getElementById('sepMenu'); if(!sep) return;
  sep.classList.remove('hidden');
  sep.innerHTML = '<div class="sepHead"><button onclick="closeSepMenu()">←</button><h3 style="flex:1;color:#fff">' + j.title + '</h3></div><div style="flex:1;padding:0 12px"><div class="card"><span class="jobCat">' + j.cat + '</span><h3>' + j.title + '</h3><p class="small" style="text-align:left">' + j.desc + '<br><br>👤 ' + j.poster + '<br>📍 ' + j.loc + '<br>💰 ' + j.price + '<br>⏰ ' + j.time + '</p></div><button class="btnGold" onclick="unlockJob(' + j.id + ')">🔑 Unlock Chat</button><button class="btnWhite" onclick="closeSepMenu()">← Back</button></div>';
}
function openPostForm(cat){
  if(typeof isApproved === 'function' && !isApproved()) return toast('⏳ Waiting Approval. You can VIEW but cannot post yet.');
  var box = document.getElementById('postBox'); if(!box) return;
  box.classList.remove('hidden');
  box.innerHTML = '<div class="sepHead"><button onclick="closePostForm()">←</button><h3 style="flex:1;color:#fff">Post - ' + cat + '</h3></div><div style="flex:1;padding:0 12px"><div class="card"><label class="lbl">Category *</label><select id="pwCat"><option>Post Vacancy</option><option>Hire Me</option><option>Sell Property</option><option>Sell Product</option><option>Post Errand</option><option>Rent Me</option></select><label class="lbl">Title *</label><input id="pwTitle" placeholder="Enter title"><label class="lbl">Location *</label><input id="pwLoc" placeholder="e.g. Ikeja, Lagos"><label class="lbl">Price *</label><input id="pwPrice" placeholder="e.g. ₦1,200/hr"><label class="lbl">Description *</label><textarea id="pwDesc" rows="3" placeholder="Describe..."></textarea></div></div><button class="btnGold" onclick="goPostWork()">🚀 Post To Live Market →</button><button class="btnOutline" onclick="closePostForm()">Cancel</button>';
  document.getElementById('pwCat').value = cat || 'Post Vacancy';
}
function closePostForm(){ var b=document.getElementById('postBox'); if(b) b.classList.add('hidden'); }
function goPostWork(){
  var t=document.getElementById('pwTitle').value.trim();
  var l=document.getElementById('pwLoc').value.trim();
  var p=document.getElementById('pwPrice').value.trim();
  var d=document.getElementById('pwDesc').value.trim();
  if(!t||!l||!p||!d) return toast('Fill Title, Location, Price, Description');
  var me = (typeof currentUser !== 'undefined' && currentUser) ? currentUser.first + ' ' + currentUser.surname : 'You';
  jobs.unshift({id:Date.now(), cat:document.getElementById('pwCat').value, title:t, loc:l, price:p, poster:me, desc:d, time:'Just now', online:true});
  closePostForm(); renderJobs();
  if(typeof goLive === 'function') goLive();
  toast('✅ Posted to Live Market!');
                                                                            }
