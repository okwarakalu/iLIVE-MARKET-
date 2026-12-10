// iLIVE MARKET - TEST KEYS - Phase 5 - COMPLETE
// Owns ONLY: Keys / Buy Keys / Pay Modal / Unlock Chat / Key Bag
// Storage: ilive_test_keys (number), ilive_test_unlocked (array of job ids)
function getKeys(){ var k = parseInt(localStorage.getItem('ilive_test_keys') || ''); if(isNaN(k)){ k = 2; localStorage.setItem('ilive_test_keys', String(k)); } return k; }
function setKeys(n){ localStorage.setItem('ilive_test_keys', String(n)); updateKeysUI(); }
function addKeys(n){ setKeys(getKeys() + n); }
function updateKeysUI(){
  var k = getKeys();
  var els = document.querySelectorAll('.keysCount');
  els.forEach(function(e){ e.textContent = k; });
  var kb = document.getElementById('keyBagBadge'); if(kb) kb.textContent = '🔑 ' + k + ' Keys';
  var kb2 = document.getElementById('keysDisplay'); if(kb2) kb2.textContent = k + ' Keys';
  var kb3 = document.getElementById('homeKeys'); if(kb3) kb3.textContent = '🔑 ' + k;
  return k;
}
function getUnlocked(){ try{ return JSON.parse(localStorage.getItem('ilive_test_unlocked') || '[]'); }catch(e){ return []; } }
function isUnlocked(id){ return getUnlocked().indexOf(Number(id)) !== -1; }
function unlockJob(id){
  id = Number(id);
  if(typeof currentUser !== 'undefined' && !currentUser){ if(typeof showPage==='function') showPage('welcomeBox'); return; }
  if(typeof isApproved === 'function' && !isApproved()){ toast('⏳ Waiting Approval. You can VIEW but cannot chat yet.'); return; }
  if(isUnlocked(id)){
    if(typeof openChatDirect === 'function') return openChatDirect(id);
    return openBuyKeys('Chat is ready - Keys system loading');
  }
  var k = getKeys();
  if(k <= 0){ return openBuyKeys('You have 0 Keys. Buy Keys to unlock this chat.'); }
  // Confirm unlock
  var job = (typeof jobs !== 'undefined') ? jobs.find(function(j){ return Number(j.id)===id; }) : null;
  var title = job ? job.title : 'this chat';
  if(!confirm('Unlock Chat for "' + title + '"?\n\nThis uses 1 Key.\nYou have ' + k + ' Keys.')) return;
  setKeys(k - 1);
  var u = getUnlocked(); u.push(id); localStorage.setItem('ilive_test_unlocked', JSON.stringify(u));
  toast('✅ Unlocked! 1 Key used. ' + getKeys() + ' left.');
  if(typeof renderJobs === 'function') renderJobs();
  if(typeof openChatDirect === 'function') openChatDirect(id);
}
// --- BUY KEYS MODAL ---
var _selectedKeyPack = { qty: 1, price: 500, label: '1 Key' };
var _selectedPayMethod = 'Transfer';
function openBuyKeys(msg){
  closeBuyKeys();
  var m = document.createElement('div');
  m.id = 'buyKeysModal'; m.className = 'payModal';
  m.innerHTML = '<div class="payCard"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="margin:0">🔑 Buy Keys</h3><button onclick="closeBuyKeys()" style="width:36px;background:#eee;color:#000">✕</button></div>'
    + '<p class="small" style="text-align:left;color:#555">' + (msg || 'Unlock chats, post work, rent username with Keys.') + '</p>'
    + '<div style="background:#FFF8E1;padding:10px;border-radius:10px;text-align:center;font-weight:900">Your Balance: <span class="keysCount">' + getKeys() + '</span> Keys</div>'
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
    + '<p class="small" style="color:#888">TEST MODE: No real money is taken. Tap Pay to simulate payment.</p></div>';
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
    closeBuyKeys();
    toast('✅ Payment Confirmed! +' + pack.qty + ' Keys. Balance: ' + getKeys() + ' Keys');
    if(typeof renderJobs==='function') renderJobs();
    if(typeof updateKeysUI==='function') updateKeysUI();
  }, 1200);
}
// Gift Key - for Office later
function giftKey(){
  if(getKeys()<=0) return openBuyKeys('You have 0 Keys to gift. Buy Keys first.');
  toast('🎁 Gift Key — Choose a friend in Office Phase');
}
// Auto init keys UI when page loads
document.addEventListener('DOMContentLoaded', function(){ updateKeysUI(); });
