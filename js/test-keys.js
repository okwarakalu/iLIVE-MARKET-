// iLIVE GENERAL MARKET - TEST KEYS - UPDATED MERGED v2
// Past + Present Combined - Owns ONLY: Keys / Buy Keys / Pay Modal / Unlock Chat / Key Bag / CEO Keys / History
// Storage: ilive_test_keys (number), ilive_test_unlocked (array of job ids), ilive_keys_log, ilive_recommend_cost, ilive_username_per_day
function getKeys(){ var k = parseInt(localStorage.getItem('ilive_test_keys') || ''); if(isNaN(k)){ k = 2; localStorage.setItem('ilive_test_keys', String(k)); } return k; }
function setKeys(n){ n=Math.max(0, parseInt(n)||0); localStorage.setItem('ilive_test_keys', String(n)); updateKeysUI(); return n; }
function addKeys(n){ return setKeys(getKeys() + (parseInt(n)||0)); }
function updateKeysUI(){
  var k = getKeys();
  var els = document.querySelectorAll('.keysCount');
  els.forEach(function(e){ e.textContent = k; });
  var kb = document.getElementById('keyBagBadge'); if(kb) kb.textContent = '🔑 ' + k + ' Keys';
  var kb2 = document.getElementById('keysDisplay'); if(kb2) kb2.textContent = k + ' Keys';
  var kb3 = document.getElementById('homeKeys'); if(kb3) kb3.textContent = '🔑 ' + k;
  var kb4 = document.getElementById('keysBalance'); if(kb4) kb4.textContent = k + ' K';
  document.querySelectorAll('[data-keys-balance]').forEach(function(el){ el.textContent = k + ' K'; });
  document.querySelectorAll('.keysText').forEach(function(el){ if(el.getAttribute('data-auto')!=='no') el.innerHTML = '<span>🔑</span> K ' + k + ' KEYS'; });
  return k;
}
function getUnlocked(){ try{ return JSON.parse(localStorage.getItem('ilive_test_unlocked') || '[]'); }catch(e){ return []; } }
function isUnlocked(id){ return getUnlocked().indexOf(Number(id)) !== -1; }
function getKeysLog(){ try{ return JSON.parse(localStorage.getItem('ilive_keys_log')||'[]'); }catch(e){ return []; } }
function addKeysLog(entry){ var l=getKeysLog(); entry.time=entry.time||new Date().toLocaleString(); l.unshift(entry); localStorage.setItem('ilive_keys_log', JSON.stringify(l.slice(0,100))); }
function getRecommendCost(){ try{ var v=parseInt(localStorage.getItem('ilive_recommend_cost')||'1'); return isNaN(v)?1:v; }catch(e){ return 1; } }
function getUsernamePerDay(){ try{ var v=parseInt(localStorage.getItem('ilive_username_per_day')||'1'); return isNaN(v)?1:v; }catch(e){ return 1; } }
function keysToast(m){ if(typeof toast==='function') toast(m); else alert(m); }
function unlockJob(id){
  id = Number(id);
  if(typeof currentUser !== 'undefined' && !currentUser){ if(typeof showPage==='function') showPage('welcomeBox'); return; }
  if(typeof isApproved === 'function' && !isApproved()){ keysToast('⏳ Waiting Approval. You can VIEW but cannot chat yet.'); return; }
  if(isUnlocked(id)){
    if(typeof openChatDirect === 'function') return openChatDirect(id);
    return openBuyKeys('Chat is ready - Keys system loading');
  }
  var k = getKeys();
  if(k <= 0){ return openBuyKeys('You have 0 Keys. Buy Keys to unlock this chat.'); }
  var job = (typeof jobs !== 'undefined') ? jobs.find(function(j){ return Number(j.id)===id; }) : null;
  var title = job ? job.title : 'this chat';
  if(!confirm('Unlock Chat for "' + title + '"?\n\nThis uses 1 Key.\nYou have ' + k + ' Keys.')) return;
  setKeys(k - 1);
  addKeysLog({type:'USE', amount:'-1 K', reason:'Unlock Chat — ' + title});
  var u = getUnlocked(); u.push(id); localStorage.setItem('ilive_test_unlocked', JSON.stringify(u));
  if(typeof addAdminLog==='function') addAdminLog({type:'UNLOCK CHAT', from:(typeof getDisplayName==='function'?getDisplayName():'You'), to:'Job '+id, task:'Unlock Chat', cost:'1 K', status:'UNLOCKED'});
  keysToast('✅ Unlocked! 1 Key used. ' + getKeys() + ' left.');
  if(typeof renderJobs === 'function') renderJobs();
  if(typeof openChatDirect === 'function') openChatDirect(id);
}// --- BUY KEYS MODAL - PAST KEPT 100% - Prices + Pay Methods Unchanged ---
var _selectedKeyPack = { qty: 1, price: 500, label: '1 Key' };
var _selectedPayMethod = 'Transfer';
function openBuyKeys(msg){
  closeBuyKeys();
  var m = document.createElement('div');
  m.id = 'buyKeysModal'; m.className = 'payModal';
  m.innerHTML = '<div class="payCard"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">🔑 Buy Keys</h3><button onclick="closeBuyKeys()" style="width:36px;background:#eee;color:#000">✕</button></div>'
    + '<p class="small" style="text-align:left;color:#555">' + (msg || 'Unlock chats, post work, rent username with Keys.') + '</p>'
    + '<div style="background:#FFF8E1;padding:10px;border-radius:10px;text-align:center;font-weight:900">Your Balance: <span class="keysCount">' + getKeys() + '</span> Keys — K ' + getKeys() + ' KEYS</div>'
    + '<div style="margin-top:10px"><button class="btnWhite" id="pack1" style="border:2px solid #FFC107" onclick="selectPack(1,500,\'1 Key\',this)">1 Key — ₦500</button>'
    + '<button class="btnWhite" id="pack4" onclick="selectPack(4,1500,\'4 Keys\',this)">4 Keys — ₦1,500 <span style="color:green;font-size:11px">SAVE ₦500</span></button>'
    + '<button class="btnWhite" id="pack6" onclick="selectPack(6,2000,\'6 Keys\',this)">6 Keys — ₦2,000 <span style="color:green;font-size:11px">BEST — SAVE ₦1,000</span></button>'
    + '<label class="lbl" style="color:#111">Custom — ₦400 each</label><input id="customQty" type="number" min="1" max="100" placeholder="How many? e.g. 10" oninput="selectCustom()" style="background:#fff;color:#111;border:1px solid #ccc"></div>'
    + '<div style="margin-top:8px"><b style="font-size:13px;color:#111">Pay With:</b>'
    + '<div style="display:flex;gap:6px"><button class="btnWhite payBtn" data-pay="Transfer" style="flex:1;border:2px solid #0A7A4A" onclick="selectPay(\'Transfer\',this)">🏦 Transfer</button>'
    + '<button class="btnWhite payBtn" data-pay="Card" style="flex:1" onclick="selectPay(\'Card\',this)">💳 Card</button>'
    + '<button class="btnWhite payBtn" data-pay="USSD" style="flex:1" onclick="selectPay(\'USSD\',this)">📱 USSD</button></div></div>'
    + '<div id="payDetail" style="background:#f5f5f5;padding:10px;border-radius:10px;margin-top:8px;font-size:12px;color:#333">🏦 Transfer to:<br><b>iLIVE MARKET — 0123456789 — GTBank</b><br>Use your phone number as narration.</div>'
    + '<button class="btnGold" id="payBtnMain" onclick="confirmPay()">Pay ₦500 — Get 1 Key →</button>'
    + '<button class="btnWhite" onclick="closeBuyKeys()">Cancel</button>'
    + '<button class="btnWhite" onclick="showKeysHistory()">📜 Keys History</button>'
    + '<p class="small" style="color:#888">TEST MODE: No real money is taken. Tap Pay to simulate payment. Uses: 1 K = Unlock Chat • 1 K = Recommend • 1 K = Add Member • Rent Username = Days × CEO price</p></div>';
  document.body.appendChild(m);
  updateKeysUI();
  updatePayButton();
}
function closeBuyKeys(){ var m=document.getElementById('buyKeysModal'); if(m) m.remove(); }
function selectPack(qty, price, label, el){
  _selectedKeyPack = { qty: qty, price: price, label: label };
  var c = document.getElementById('customQty'); if(c) c.value = '';
  document.querySelectorAll('#buyKeysModal .btnWhite').forEach(function(b){ if(b.id && b.id.indexOf('pack')===0) b.style.border='1px solid #ccc'; });
  if(el) el.style.border='2px solid #FFC107';
  updatePayButton();
}
function selectCustom(){
  var v = parseInt(document.getElementById('customQty').value || '0');
  if(!v || v<1) return;
  _selectedKeyPack = { qty: v, price: v*400, label: v+' Keys (Custom)' };
  document.querySelectorAll('#buyKeysModal .btnWhite').forEach(function(b){ if(b.id && b.id.indexOf('pack')===0) b.style.border='1px solid #ccc'; });
  updatePayButton();
}
function selectPay(method, el){
  _selectedPayMethod = method;
  document.querySelectorAll('.payBtn').forEach(function(b){ b.style.border='1px solid #ccc'; });
  if(el) el.style.border='2px solid #0A7A4A';
  var d = document.getElementById('payDetail');
  if(!d) return;
  if(method==='Transfer') d.innerHTML='🏦 Transfer to:<br><b>iLIVE MARKET — 0123456789 — GTBank</b><br>Use your phone number as narration.';
  if(method==='Card') d.innerHTML='💳 Card Payment:<br>Enter card in next step (TEST).<br>Secure — No card saved.';
  if(method==='USSD') d.innerHTML='📱 USSD:<br>Dial <b>*737*500#</b> (TEST demo)<br>Or use your bank USSD code.';
}
function updatePayButton(){
  var b = document.getElementById('payBtnMain'); if(!b) return;
  b.textContent = 'Pay ₦' + _selectedKeyPack.price.toLocaleString() + ' — Get ' + _selectedKeyPack.label + ' →';
}
function confirmPay(){
  var pack = _selectedKeyPack;
  var btn = document.getElementById('payBtnMain');
  if(btn){ btn.textContent='⏳ Confirming Payment...'; btn.disabled=true; }
  setTimeout(function(){
    addKeys(pack.qty);
    addKeysLog({type:'BUY', amount:'+'+pack.qty+' K', reason:'Bought '+pack.label+' — ₦'+pack.price+' via '+_selectedPayMethod});
    if(typeof addAdminLog==='function') addAdminLog({type:'BUY KEYS', from:(typeof getDisplayName==='function'?getDisplayName():'You'), to:'Key Shop', task:pack.label, cost:'₦'+pack.price, status:'PAID - '+_selectedPayMethod});
    closeBuyKeys();
    keysToast('✅ Payment Confirmed! +' + pack.qty + ' Keys. Balance: ' + getKeys() + ' Keys');
    if(typeof renderJobs==='function') renderJobs();
    if(typeof updateKeysUI==='function') updateKeysUI();
  }, 1200);
    }// --- PRESENT ADDED - Check / Spend / Recommend / Add Member / Rent Username - Uses Same Keys Balance ---
function checkKeys(cost, actionName){
  cost=parseInt(cost)||0;
  if(getKeys() >= cost) return true;
  openBuyKeys('Need '+cost+' K to '+(actionName||'do this')+'. Balance: '+getKeys()+' K');
  return false;
}
function spendKeys(cost, reason){
  if(!checkKeys(cost, reason)) return false;
  setKeys(getKeys() - (parseInt(cost)||0));
  addKeysLog({type:'USE', amount:'-'+cost+' K', reason:reason||'Used Keys'});
  return true;
}
function unlockChatWithKeys(jobId){ return unlockJob(jobId); }
function recommendWithKeys(jobId, target){
  var cost=getRecommendCost();
  if(!checkKeys(cost, 'Recommend')) return false;
  if(!confirm('Recommend '+target+'?\nCost: '+cost+' K')) return false;
  setKeys(getKeys()-cost);
  addKeysLog({type:'USE', amount:'-'+cost+' K', reason:'Recommend — Job '+jobId+' → '+target});
  return true;
}
function addMemberWithKeys(memberName){
  if(!checkKeys(1, 'Add Member')) return false;
  if(!confirm('Add Member '+memberName+'?\nCost: 1 K')) return false;
  setKeys(getKeys()-1);
  addKeysLog({type:'USE', amount:'-1 K', reason:'Add Member — '+memberName});
  keysToast('✅ Member Added! -1 K. Balance: '+getKeys()+' K');
  return true;
}
function rentUsernameWithKeys(username, days){
  var per=getUsernamePerDay();
  var total=(parseInt(days)||1)*per;
  if(!checkKeys(total, 'Rent @'+username)) return false;
  if(!confirm('Rent @'+username+' for '+days+' day(s)?\nCost: '+total+' K\nGender + Photo stay same.')) return false;
  setKeys(getKeys()-total);
  addKeysLog({type:'USE', amount:'-'+total+' K', reason:'Rent Username @'+username+' — '+days+' day(s)'});
  localStorage.setItem('ilive_rented_username', JSON.stringify({name:username, days:days, cost:total, expiresAt:Date.now()+days*86400000}));
  keysToast('✅ Rented @'+username+' for '+days+' day(s). -'+total+' K');
  return true;
}
function buyKeysPack(n, price){
  if(!confirm('Buy '+n+' Key(s) for ₦'+price.toLocaleString()+'?\nDemo: Keys added instantly.')) return;
  addKeys(n);
  addKeysLog({type:'BUY', amount:'+'+n+' K', reason:'Bought '+n+' Keys — ₦'+price+' (Office shortcut)'});
  keysToast('✅ +'+n+' Keys added! Balance: '+getKeys()+' K');
  if(typeof openBuyKeys==='function') openBuyKeys('Keys added! Balance: '+getKeys()+' K');
}
function showUsesOfKeys(){ keysToast('🔑 Uses of Keys: 1 K = Unlock Chat, 1 K = Recommend, 1 K = Add Member, Rent Username = Days × CEO price'); }
function showKeysHistory(){
  closeBuyKeys();
  var sep=document.getElementById('sepMenu');
  if(!sep){ keysToast('History: '+getKeysLog().slice(0,5).map(function(x){ return x.amount+' '+x.reason; }).join(' | ')); return; }
  sep.innerHTML=''; sep.classList.remove('hidden');
  var log=getKeysLog();
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();openBuyKeys()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">🔑 Keys History</h3></div><div style="flex:1;padding:0 12px"><div class="card"><h3><span>🔑</span> K '+getKeys()+' KEYS</h3></div><div class="card">'+(log.length?log.map(function(x){ return '<p class="small" style="text-align:left"><b>'+x.amount+'</b> • '+x.reason+'<br>'+(x.time||'')+'</p>'; }).join(''):'<p class="small">No activity yet. You start with 2 K.</p>')+'</div><button class="btnOutline" onclick="closeSepMenu();openBuyKeys()">← Back to Key Shop</button></div>';
}
function openKeyShopFallback(){ openBuyKeys('Key Shop — Buy Keys'); }// --- CEO KEYS CONTROL - Present Added ---
function ceoSetRecommendCost(newCost){
  newCost=parseInt(newCost);
  if(isNaN(newCost) || newCost<0) return keysToast('CEO: Enter valid Recommend Cost');
  localStorage.setItem('ilive_recommend_cost', String(newCost));
  keysToast('✅ CEO: Recommend Cost set to '+newCost+' K');
  return newCost;
}
function ceoSetUsernamePerDay(newPrice){
  newPrice=parseInt(newPrice);
  if(isNaN(newPrice) || newPrice<0) return keysToast('CEO: Enter valid price');
  localStorage.setItem('ilive_username_per_day', String(newPrice));
  keysToast('✅ CEO: Rent Username price set to '+newPrice+' K per day');
  return newPrice;
}
function ceoGiveKeys(phone, amount){
  amount=parseInt(amount)||0;
  if(!phone || !amount) return keysToast('CEO: Phone + Amount required');
  addKeysLog({type:'CEO GIVE', amount:'+'+amount+' K', reason:'CEO gave Keys to '+phone});
  if(typeof addAdminLog==='function') addAdminLog({type:'CEO GIVE KEYS', from:'CEO', to:phone, task:'Give Keys', cost:amount+' K', status:'GIVEN'});
  addKeys(amount);
  keysToast('✅ CEO gave '+amount+' K to '+phone+' (Demo: added to your balance for test)');
  return true;
}
function openCeoKeysControl(){
  var sep=document.getElementById('sepMenu'); if(!sep) return keysToast('CEO Control not ready');
  sep.innerHTML=''; sep.classList.remove('hidden');
  sep.innerHTML='<div class="sepHead"><button onclick="closeSepMenu();if(typeof buildOfficeFallback===\'function\') buildOfficeFallback()" style="width:40px;background:#fff;color:#000">←</button><h3 style="flex:1;color:#fff">👑 CEO — Keys Control</h3></div>'
  +'<div style="flex:1;padding:0 12px"><div class="card"><b>Recommend Cost</b><p class="small" style="text-align:left">Current: '+getRecommendCost()+' K per Recommend</p><input id="ceoRecCost" type="number" min="0" value="'+getRecommendCost()+'"><button class="btnGold" onclick="ceoSetRecommendCost(document.getElementById(\'ceoRecCost\').value)">✅ Save Recommend Cost</button></div>'
  +'<div class="card"><b>Rent Username Price</b><p class="small" style="text-align:left">Current: '+getUsernamePerDay()+' K per day</p><input id="ceoUserPrice" type="number" min="0" value="'+getUsernamePerDay()+'"><button class="btnGold" onclick="ceoSetUsernamePerDay(document.getElementById(\'ceoUserPrice\').value)">✅ Save Username Price</button></div>'
  +'<div class="card"><b>Give Keys (Demo)</b><input id="ceoGivePhone" placeholder="Phone e.g. 08031234567"><input id="ceoGiveAmount" type="number" min="1" value="5"><button class="btnGold" onclick="ceoGiveKeys(document.getElementById(\'ceoGivePhone\').value, document.getElementById(\'ceoGiveAmount\').value)">✅ Give Keys</button></div>'
  +'<button class="btnOutline" onclick="closeSepMenu()">← Back</button></div>';
}
function getKeysBalanceText(){ return 'K '+getKeys()+' KEYS'; }
function renderKeysBadge(){ return '<span class="keysText" onclick="openBuyKeys()"><span>🔑</span> K '+getKeys()+' KEYS</span>'; }
function giftKey(){
  if(getKeys()<=0) return openBuyKeys('You have 0 Keys to gift. Buy Keys first.');
  keysToast('🎁 Gift Key — Choose a friend in Office Phase');
}
function initKeys(){
  if(!localStorage.getItem('ilive_test_keys')) localStorage.setItem('ilive_test_keys', '2');
  if(!localStorage.getItem('ilive_recommend_cost')) localStorage.setItem('ilive_recommend_cost', '1');
  if(!localStorage.getItem('ilive_username_per_day')) localStorage.setItem('ilive_username_per_day', '1');
  updateKeysUI();
}
document.addEventListener('DOMContentLoaded', function(){ initKeys(); });
initKeys();
// End of test-keys.js - Merged Past + Present
