/* iLIVE MARKET - TEST STYLE - Phase 2 COMPLETE - STABLE, NO SHAKE, NO GHOSTING */
*{box-sizing:border-box}
html,body{margin:0;padding:0;overflow-x:hidden}
body{font-family:Arial,sans-serif;background:#0B0B0C;color:#fff;padding-top:30px}
/* NO animation, NO transform on body - this was causing shake */
body,div,button,input,select{animation:none!important;transition:background .2s ease}
body.lightMode{background:#F5F5F5;color:#111}
.bgDark{background:#0B0B0C}
.bgDesign{background:linear-gradient(135deg,#0A3D2A,#111)}
.bgCity{background:linear-gradient(135deg,#0A3D2A,#2E7D32)}
.bgTools{background:#E8E8E8;color:#111}
.wrap{max-width:480px;margin:0 auto;min-height:100vh;padding:0 12px 20px;position:relative}
/* PAGES - Only ONE visible at a time. Hidden MUST win. */
.page{display:flex;flex-direction:column;min-height:100vh;padding:60px 12px 20px}
/* STRONG HIDE - beats .page flex */
.hidden{display:none!important;visibility:hidden!important;height:0!important;min-height:0!important;overflow:hidden!important;padding:0!important;margin:0!important}
#welcomeBox,#ndpcBox,#signupBox,#loginBox,#homeBox{position:relative;width:100%}
#welcomeBox.hidden,#ndpcBox.hidden,#signupBox.hidden,#loginBox.hidden,#homeBox.hidden{display:none!important}
#welcomeBox{display:block}
.topbar{position:fixed;top:30px;left:0;right:0;z-index:90001;height:50px;background:#0A3D2A;display:flex;align-items:center;justify-content:space-between;padding:0 12px}
.brand{font-weight:900;letter-spacing:1px}
.brand span{color:#FFC107}
.bellBtn{position:relative;font-size:20px;cursor:pointer}
.bellBadge{position:absolute;top:-4px;right:-6px;background:#E53935;color:#fff;font-size:10px;padding:1px 5px;border-radius:999px}
/* SIDE BUTTON - Fixed, stable, portable - never moves */
.menuBtn{position:fixed;top:88px;left:10px;z-index:90002;width:40px;height:40px;border-radius:10px;background:#FFC107;color:#000;font-size:20px;border:none;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.4)}
.folder{position:fixed;top:0;left:-240px;width:220px;height:100vh;background:#111;z-index:999999;padding:90px 10px 20px;overflow-y:auto}
.folder.open{left:0}
.folder h4{color:#FFC107;text-align:center}
.folder button{width:100%;text-align:left;background:#222;color:#fff;border:none;padding:11px;border-radius:10px;margin:4px 0;cursor:pointer}
.folder button.sub{background:#333;margin-left:10px;width:calc(100% - 10px)}
.folder button.close{background:#E53935;text-align:center}
button{border:none;border-radius:12px;padding:13px;font-weight:800;cursor:pointer;margin:4px 0;width:100%}
.btnGold{background:#FFC107;color:#000}
.btnWhite{background:#fff;color:#000}
.btnGreen{background:#0A7A4A;color:#fff}
.btnOutline{background:transparent;color:#FFC107;border:1px solid #FFC107}
input,select,textarea{width:100%;padding:13px;border-radius:10px;border:1px solid #333;background:#1A1A1A;color:#fff;margin:5px 0}
body.lightMode input,body.lightMode select,body.lightMode textarea{background:#fff;color:#111}
.card{background:#1A1A1A;border-radius:14px;padding:14px;margin:8px 0}
body.lightMode .card{background:#fff;color:#111}
.lbl{font-size:12px;font-weight:800;color:#FFC107;display:block;margin-top:10px}
.small{font-size:12px;color:#AAA;text-align:center}
body.lightMode .small{color:#555}
.hero{text-align:center}
.logo{width:80px;height:80px;background:#FFC107;color:#000;font-size:38px;font-weight:900;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:10px auto}
.hero h1{margin:5px 0}
.promise{color:#FFC107;font-weight:900}
.caption{color:#DDD}
.crowd{font-size:26px}
.crowdLabel{font-size:10px;color:#AAA}
.boxes{display:flex;gap:8px;margin-top:12px}
.box{flex:1;background:#1A1A1A;border-radius:12px;padding:10px;font-size:12px}
.box small{display:block;color:#AAA}
.uploadBtn{display:block;text-align:center;background:#0A7A4A;color:#fff;padding:12px;border-radius:10px;font-weight:800;cursor:pointer;margin:6px 0}
.fileName{font-size:11px;color:#4CAF50;display:none}
.fileName.show{display:block}
.preview,.selfiePreview{width:100%;border-radius:10px;margin-top:6px;display:none}
.preview.show,.selfiePreview.show{display:block}
.chip{display:inline-block;background:#222;color:#fff;padding:7px 12px;border-radius:999px;font-size:12px;margin:3px;cursor:pointer}
.chip.active{background:#FFC107;color:#000}
.onlineRow{display:flex;gap:10px;overflow-x:auto;padding:6px 0}
.onlinePerson{text-align:center;font-size:11px}
.onlineAva{width:44px;height:44px;border-radius:50%;background:#0A7A4A;display:flex;align-items:center;justify-content:center;font-weight:900;border:2px solid #4CAF50}
.job{background:#1A1A1A;border-radius:14px;padding:12px;margin:8px 0}
body.lightMode .job{background:#fff;color:#111}
.jobHead{display:flex;justify-content:space-between}
.jobCat{background:#FFC107;color:#000;font-size:11px;padding:3px 8px;border-radius:999px;font-weight:800}
.price{color:#4CAF50;font-weight:900;font-size:16px;margin:6px 0}
.jobActions{display:flex;gap:6px}
.jobActions button{flex:1}
.row{font-size:12px;color:#AAA;margin:4px 0}
.bottomNav{position:fixed;bottom:10px;left:50%;transform:translateX(-50%);background:#111;border:1px solid #333;border-radius:999px;padding:5px;display:flex;gap:5px;z-index:90000}
.bottomNav button{width:auto;padding:10px 16px;background:transparent;color:#fff}
.bottomNav button.on{background:#FFC107;color:#000}
.payModal{position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:1000000;display:flex;align-items:center;justify-content:center;padding:16px}
.payCard{background:#fff;color:#111;border-radius:16px;padding:16px;width:100%;max-width:400px}
.fullChat{position:fixed;inset:0;background:#111;z-index:999996;display:flex;flex-direction:column}
.fullChatHead{background:#0A3D2A;padding:10px;display:flex;align-items:center;gap:6px}
.profileChip{display:flex;gap:6px;align-items:center;background:rgba(255,255,255,.15);padding:5px 8px;border-radius:999px;font-size:11px;flex:1}
.ava{width:32px;height:32px;border-radius:50%;background:#FFC107;color:#000;display:flex;align-items:center;justify-content:center;font-weight:900}
.chatMsgs{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
.msg{max-width:80%;padding:10px;border-radius:12px;font-size:13px}
.msg.me{background:#FFC107;color:#000;align-self:flex-end}
.msg.other{background:#222;color:#fff;align-self:flex-start}
.msgTime{font-size:10px;opacity:.7;margin-top:4px}
.recBar{display:none;align-items:center;gap:8px;background:#111;padding:8px;border-top:1px solid #333}
.drawer{position:fixed;top:0;right:-340px;width:320px;max-width:88vw;height:100vh;background:#111;z-index:999998;overflow-y:auto;padding-bottom:20px}
.drawer.open{right:0}
.drawerOverlay{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:999997;display:none}
.drawerHead{background:#0A7A4A;padding:16px}
.drawerHead h3{margin:0}
.menuItem{display:flex;gap:10px;align-items:center;background:#222;padding:10px;border-radius:12px;margin:6px 10px;cursor:pointer}
.menuItem .pic{width:38px;height:38px;border-radius:10px;background:#333;display:flex;align-items:center;justify-content:center}
.menuItem b{font-size:13px}
.menuItem small{display:block;color:#AAA;font-size:11px}
.arrow{margin-left:auto}
.sepMenu{position:fixed;inset:0;background:#0B0B0C;z-index:999995;display:flex;flex-direction:column;overflow-y:auto}
.sepHead{background:#0A3D2A;padding:10px;display:flex;align-items:center;gap:8px}
.sepHead button{width:40px;background:#FFC107;color:#000}
.sepHead h3{margin:0}
.profilePic{width:80px;height:80px;border-radius:50%;background:#FFC107;color:#000;font-size:32px;font-weight:900;display:flex;align-items:center;justify-content:center;margin:16px auto}
#toast{position:fixed;top:90px;left:50%;transform:translateX(-50%);z-index:1000001;background:#FFC107;color:#000;padding:9px 12px;border-radius:10px;font-weight:800;font-size:12px;max-width:90%;text-align:center;display:none}
#testBanner{position:fixed;top:0;left:0;right:0;z-index:2000000}
