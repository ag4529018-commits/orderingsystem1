var SIZES_ALL = [
  {mm:'26mm', label:'26mm', note:'Ladies / Petite'},
  {mm:'32mm', label:'32mm', note:'Mid-Size'},
  {mm:'36mm', label:'36mm', note:'Standard'},
  {mm:'38mm', label:'38mm', note:'Mid-Large'},
  {mm:'40mm', label:'40mm', note:'Large'}
];

// Which sizes are "recommended" for each gender
var GIRL_REC_SIZES = ['26mm','32mm'];   // highlighted when girls filter is on
var BOY_REC_SIZES  = ['36mm','38mm','40mm']; // highlighted when boys filter is on

var PRODUCTS=[
  {
    name:"G-Shock", price:28000, stock:30, brand:"Casio",
    movement:"Digital", water:"200m", warranty:"2 years",
    sizeCategory:"unisex",
    fit:"boys", // recommended for boys but available in all sizes
    fitNote:"Best fit for wrist sizes 36–40mm · Sturdy sports design favored by men",
    colors:[
      {label:"Black",hex:"#1a1a1a",img:"https://cdn.pixabay.com/photo/2023/01/07/11/21/g-shock-7703039_1280.jpg"},
      {label:"Red",hex:"#cc2200",img:"https://watchdirect.com.au/cdn/shop/products/4_695ade3d-6532-426a-a66b-e11c009f80d7.webp?v=1669131956&width=675"},
      {label:"Blue",hex:"#1144cc",img:"https://www.shopcasio.shriro.com.au/cdn/shop/files/ga100fl-1a-g-shock-369440.jpg?v=1735086669"},
      {label:"Green",hex:"#1a6600",img:"https://feeltime.com.ua/files/resized/products/feeltime-casio-g-shock-classic-gm-2110d-3aer-case-2.1800x1800w.jpg"},
      {label:"White",hex:"#dddddd",img:"https://thumbs.dreamstime.com/b/casio-g-shock-clean-white-background-immerse-yourself-timeless-beauty-watch-showcased-iconic-timepiece-exudes-279198377.jpg"},
      {label:"Yellow",hex:"#e6c000",img:"https://www.watchpilot.com/cdn/shop/products/digital-watch-casio-g-shock-men-s-yellow-watch-ga-b2100c-9aer-4_800x800.jpg?v=1680862091"}
    ]
  },
  {
    name:"Rolex", price:850000, stock:30, brand:"Rolex SA",
    movement:"Automatic", water:"100m", warranty:"5 years",
    sizeCategory:"unisex",
    fit:"both", // truly unisex — popular for all
    fitNote:"Available in all case sizes · Equally popular for all genders",
    colors:[
      {label:"Silver",hex:"#b8b8b8",img:"https://www.coveted.com/_next/image?url=https%3A%2F%2Fassets.coveted.com%2Fwatches%2Fimages%2Funmapped%2Fv1%2Fgenerated%2Fu2net_final_1725963525_db72e0d90a_m126234-0029.png&w=3840&q=75"},
      {label:"Gold",hex:"#c9a840",img:"https://www.bijouxmedusa.com/cdn/shop/products/rolex-datejust-36mm-full-iced-two-tone-montre-or-2-tons-bijoux-medusa-homme-quebec-canada-297_2000x.jpg?v=1754849124"},
      {label:"Black",hex:"#1a1a1a",img:"https://i.pinimg.com/736x/50/7d/25/507d25e048e6fcfbd04c26f496d103a0.jpg"},
      {label:"Blue",hex:"#002fa7",img:"https://w0.peakpx.com/wallpaper/181/227/HD-wallpaper-rolex-blue-and-black-background-watch.jpg"},
      {label:"Green",hex:"#1b4332",img:"https://assets.europeanwatch.com/containers/assets/blog/hero-rolex-datejust-palm-dial-126234-scaled.jpg/7fbf7dfb2b8dcf129d6e324b1bd9ce8a/hero-rolex-datejust-palm-dial-126234-scaled.webp"},
      {label:"Rose Gold",hex:"#b76e79",img:"https://www.coveted.com/_next/image?url=https%3A%2F%2Fassets.coveted.com%2Fwatches%2Fimages%2Frolex%2Ffinal_1724923574_887ba26775_m228235-0025.png&w=3840&q=75"}
    ]
  },
  {
    name:"Richard Mille", price:14500000, stock:30, brand:"Richard Mille",
    movement:"Manual/Automatic", water:"50m", warranty:"2 years",
    sizeCategory:"unisex",
    fit:"boys", // sporty, angular — typically worn by men
    fitNote:"Larger tonneau case suits 38–40mm wrists · Bold sports-luxury for men",
    colors:[
      {label:"Black",hex:"#1a1a1a",img:"https://b0650f7f058d5f70d743-97d5bb3f4194bc3eff7a94253e4a4e28.ssl.cf1.rackcdn.com/103604_MAIN_763.jpg"},
      {label:"Red",hex:"#cc0000",img:"https://ninetywatchesandjewellery.com/watches/gallery/NW-01043/gallery-large-image/NW-01043_Front_Side_Lying_RM35_02_FQ_004.jpg"},
      {label:"Blue",hex:"#003399",img:"https://timepiecetradingllc.com/cdn/shop/articles/Highcompressed_914696656.jpg?v=1688582137"},
      {label:"Carbon",hex:"#2a2a2a",img:"https://blog.aristohk.com/wp-content/uploads/2025/07/03.CarbonTPT%C2%AE%E6%98%AF%E7%9C%BE%E5%A4%9ARM%E6%AC%BE%E5%BC%8F%E7%9A%84%E7%89%B9%E5%88%A5%E7%89%88%E9%8C%B6%E6%AE%BC%EF%BC%9ARM35-03-Black-Carbon.webp"},
      {label:"White",hex:"#e0e0e0",img:"https://storage.googleapis.com/pubzapuscentral/watchprosite/richardmille/73/raw/richardmille_image.2350373.jpg"},
      {label:"Green",hex:"#1a6600",img:"https://blog.sothebysrealty.ae/hs-fs/hubfs/Imported_Blog_Media/Richard%20Mille%20Watches-jpg-Oct-12-2025-09-37-40-9875-AM.jpg"}
    ]
  },
  {
    name:"Patek Philippe", price:4000000, stock:25, brand:"Patek Philippe",
    movement:"Automatic", water:"120m", warranty:"2 years",
    sizeCategory:"unisex",
    fit:"girls", // slim elegant dial — traditionally favored by women
    fitNote:"Elegant slim dial suits 26–32mm wrists · Classic ladies' luxury choice",
    colors:[
      {label:"Silver",hex:"#b8b8b8",img:"https://monochrome-watches.com/app/uploads/2016/10/Patek-Philippe-Nautilus-History.jpg"},
      {label:"Gold",hex:"#c9a840",img:"https://www.bonhams.com/_next/image.jpg?url=https%3A%2F%2Fimg3.bonhams.com%2Fimage%3Fsrc%3DImages%2Flive%2F2019-11%2F01%2F30011235-21-1.jpg%26height%3D430%26quality%3D90&w=2400&q=75"},
      {label:"Blue",hex:"#002fa7",img:"https://www.coveted.com/_next/image?url=https%3A%2F%2Fassets.coveted.com%2Fwatches%2Fimages%2Fpatek_philippe%2Ffinal_1724225905_59f099d94b_5124g-011-8d.png&w=3840&q=75"},
      {label:"Black",hex:"#1a1a1a",img:"https://img.thehourglass.com/uploads/2024/06/Top-5-Patek-Philippe-Grand-Complications-With-Black-Dials-1-Time-and-Watches1.jpg"},
      {label:"Green",hex:"#1b4332",img:"https://i0.wp.com/deployant.com/wp-content/uploads/2022/07/patek5270p-mirror.jpg?resize=702%2C712&ssl=1"},
      {label:"Rose Gold",hex:"#b76e79",img:"https://assets.coveted.com/watches/images/patek_philippe/ad13dd1866_Patek-Philippe-Nautilus-Travel-Time-Chronograph-Rose-gold-5990-1R-001-1.jpg"}
    ]
  },
  {
    name:"Casio", price:21000, stock:30, brand:"Casio",
    movement:"Quartz", water:"50m", warranty:"1 year",
    sizeCategory:"unisex",
    fit:"girls", // slim vintage form factor popular with women
    fitNote:"Slim compact design suits 26–32mm wrists · Beloved by ladies & teens",
    colors:[
      {label:"Silver",hex:"#b8b8b8",img:"https://gshock.casio.com/content/casio/locales/us/en/brands/gshock/products/men/_jcr_content/root/responsivegrid/container_2106131580_1009502595/container_1689197747/teaser_copy.casiocoreimg.jpeg/1759165952351/gmcb2100-parts-kv-800x800.jpeg"},
      {label:"Black",hex:"#1a1a1a",img:"https://w0.peakpx.com/wallpaper/798/231/HD-wallpaper-casio-edifice-awesome-black-clock-edge-elegant-full-nice-watch-watches.jpg"},
      {label:"Gold",hex:"#c9a840",img:"https://content.abt.com/media/images/products/BDP_Images/casio-watch-A700WEVG-9AVT-lifestyle-1.jpg"},
      {label:"Blue",hex:"#1144cc",img:"https://images.pexels.com/photos/20989398/pexels-photo-20989398/free-photo-of-casio-wristwatch-on-black-background.jpeg"},
      {label:"Rose Gold",hex:"#b76e79",img:"https://5.imimg.com/data5/ECOM/Default/2024/9/447819374/QK/IL/CL/163643983/img-20240901-193713-500x500.jpg"},
      {label:"White",hex:"#dddddd",img:"https://st2.depositphotos.com/2815743/5901/i/450/depositphotos_59016991-stock-photo-swiss-watches-on-black-background.jpg"}
    ]
  }
];

var STAGES=[
  {name:"Pending",prog:10,time:5},
  {name:"Processing",prog:40,time:8},
  {name:"Ready",prog:75,time:10},
  {name:"Delivered / Completed",prog:100,time:0}
];

var FAQS=[
  {q:"How do I track my order?",a:"After placing your order you receive a 4-digit Order ID. Go to Track Order in the sidebar and enter the ID — it updates live every second."},
  {q:"What delivery options are available?",a:"Delivery (flat ₱500) arrives in ~30 min. In-Store Pick-Up at our Main Branch is free and ready in ~10 min."},
  {q:"What payment methods are accepted?",a:"Cash, GCash, Credit/Debit Card, and Bank Transfer. All digital payments process instantly."},
  {q:"Do you have promo codes?",a:"Yes! Use RYPRIME10 for 10% off, RYPRIME20 for 20% off, WELCOME15 for 15% off, RYFLASH50 for ₱50,000 off orders over ₱200,000, or LUXURY5 for 5% off."},
  {q:"What are Loyalty Points?",a:"Earn 1 point for every ₱1,000 spent. Redeem 100 pts for ₱500 off your next order. Points accumulate across all orders!"},
  {q:"Can I cancel an order?",a:"Yes — you can cancel an order while it is still in Pending status. Once Processing begins, cancellation is no longer available."},
  {q:"Are the watches authentic?",a:"Every watch comes with full manufacturer documentation, holographic certification, and warranty card."},
  {q:"How do I choose a size?",a:"All watches are available in 26mm–40mm. 26mm & 32mm are recommended for ladies/petite wrists. 36mm–40mm suit standard to large men's wrists. Size suggestions (👩/👨 icons) appear on each size button when you filter by Girls or Boys."},
  {q:"How do I reset my password?",a:"Use Forgot Password on the sign-in screen, or change it directly from your Profile tab while logged in."},
  {q:"Can I save items for later?",a:"Yes! Click the heart icon on any product to add it to your Wishlist."}
];

var PROMOS={
  'RYPRIME10':{type:'percent',val:10,label:'10% OFF'},
  'RYPRIME20':{type:'percent',val:20,label:'20% OFF'},
  'WELCOME15':{type:'percent',val:15,label:'15% OFF'},
  'RYFLASH50':{type:'flat',val:50000,label:'₱50,000 OFF',minOrder:200000},
  'LUXURY5':{type:'percent',val:5,label:'5% OFF'}
};

var STAR_LABELS=['','Poor','Fair','Good','Great','Excellent'];
var LOYALTY_TIERS=[{name:'Bronze',min:0},{name:'Silver',min:50},{name:'Gold',min:150},{name:'Platinum',min:400}];

// ══ STATE ══
var currentUser='', cart=[], orders=[], timers={}, speedMult=1;
var selCol={}, qtyMap={}, selSize={}, wishlist=[], activePromo=null, activePoints=0, currentTrackId='';
var reviewingProdIdx=-1, pendingRating=0, ratings={};

var recentlyViewed=[], notifStore=[], darkMode=false;

try{ orders=JSON.parse(localStorage.getItem('ryw_orders')||'[]'); }catch(e){ orders=[]; }
try{ ratings=JSON.parse(localStorage.getItem('ryw_ratings')||'{}'); }catch(e){ ratings={}; }
try{ darkMode=localStorage.getItem('ryw_dark')==='1'; }catch(e){}
if(darkMode) document.body.classList.add('dark');

// ══ SPLASH SCREEN ══
(function(){
  setTimeout(function(){
    var s=document.getElementById('splashScreen');
    if(s) s.classList.add('hidden');
  }, 2400);
})();

// ══ THEME COLORS ══
var THEMES=[
  {name:'Amber Gold',    accent:'#c96a2a', accent2:'#a85520', soft:'rgba(201,106,42,0.1)'},
  {name:'Ruby Red',      accent:'#c0392b', accent2:'#96281b', soft:'rgba(192,57,43,0.1)'},
  {name:'Sapphire Blue', accent:'#2563eb', accent2:'#1d4ed8', soft:'rgba(37,99,235,0.1)'},
  {name:'Emerald Green', accent:'#2d6e4e', accent2:'#1e5238', soft:'rgba(45,110,78,0.1)'},
  {name:'Rose Gold',     accent:'#b84a6a', accent2:'#96364f', soft:'rgba(184,74,106,0.1)'},
  {name:'Violet',        accent:'#7c3aed', accent2:'#6029cc', soft:'rgba(124,58,237,0.1)'},
  {name:'Teal',          accent:'#2a7a7a', accent2:'#1e5e5e', soft:'rgba(42,122,122,0.1)'},
  {name:'Midnight',      accent:'#4a4a5a', accent2:'#333344', soft:'rgba(74,74,90,0.1)'},
  {name:'Copper',        accent:'#b87333', accent2:'#9a5e23', soft:'rgba(184,115,51,0.1)'},
  {name:'Crimson',       accent:'#9b1d3a', accent2:'#7a1530', soft:'rgba(155,29,58,0.1)'},
];
var currentThemeIdx=0;
try{ currentThemeIdx=parseInt(localStorage.getItem('ryw_theme')||'0')||0; }catch(e){}

function applyTheme(idx){
  var t=THEMES[idx]||THEMES[0];
  var r=document.documentElement.style;
  r.setProperty('--accent',t.accent);
  r.setProperty('--accent2',t.accent2);
  r.setProperty('--accent-soft',t.soft);
  // Also update dark mode accent
  currentThemeIdx=idx;
  try{ localStorage.setItem('ryw_theme',idx); }catch(e){}
  var lbl=G('themeNameLabel'); if(lbl) lbl.textContent='Current: '+t.name;
  renderThemeSwatches();
  // Update theme btn color
  var tb=G('themeBtn'); if(tb) tb.style.background=t.accent;
}
function renderThemeSwatches(){
  var wrap=G('themeSwatches'); if(!wrap) return;
  var html='';
  THEMES.forEach(function(t,i){
    html+='<div class="theme-swatch'+(i===currentThemeIdx?' active':'')+'" style="background:'+t.accent+';" title="'+t.name+'" onclick="applyTheme('+i+');"></div>';
  });
  wrap.innerHTML=html;
}
function toggleThemePicker(){
  var p=G('themePickerPanel'); if(!p) return;
  p.classList.toggle('open');
  if(p.classList.contains('open')) renderThemeSwatches();
}
document.addEventListener('click',function(e){
  var p=G('themePickerPanel');
  if(p&&p.classList.contains('open')&&!p.contains(e.target)&&!e.target.closest('.theme-picker-btn'))
    p.classList.remove('open');
});

// ══ GENDER SELECTION (register) ══
var selectedGender='other';
function selectGender(g){
  selectedGender=g;
  ['male','female','other'].forEach(function(x){
    var b=G('gBtn-'+x); if(!b) return;
    b.className='gender-btn'+(g===x?' active'+(g==='male'?' active-male':g==='female'?' active-female':''):'');
  });
}

// ══ PROFILE PICTURE ══
function handleProfilePicUpload(input){
  if(!input.files||!input.files[0]) return;
  var file=input.files[0];
  if(file.size>2*1024*1024){ notify('Image too large. Max 2MB.',true); return; }
  var reader=new FileReader();
  reader.onload=function(e){
    var dataUrl=e.target.result;
    var ud=getUserData(currentUser);
    ud.profilePic=dataUrl;
    saveUserData(currentUser,ud);
    updateProfilePicUI(dataUrl);
    notify('✔ Profile picture updated!');
  };
  reader.readAsDataURL(file);
}
function updateProfilePicUI(dataUrl){
  var pd=G('profilePicDisplay');
  if(pd){
    if(dataUrl){ pd.innerHTML='<img src="'+dataUrl+'" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">'; }
    else pd.innerHTML='👤';
  }
  var sw=G('sidebarAvatarWrap');
  if(sw){
    if(dataUrl){ sw.innerHTML='<img class="sidebar-avatar-img" src="'+dataUrl+'" onclick="switchTab(\'profileTab\')" title="View Profile">'; }
    else sw.innerHTML='👤'; sw.className='sidebar-avatar';
  }
}
function updateProfileGender(g){
  if(currentUser==='Guest') return notify('Sign in to update profile.',true);
  var ud=getUserData(currentUser);
  ud.gender=g;
  saveUserData(currentUser,ud);
  ['male','female','other'].forEach(function(x){
    var b=G('pgBtn-'+x); if(!b) return;
    b.className='gender-btn'+(g===x?' active'+(g==='male'?' active-male':g==='female'?' active-female':''):'');
  });
  renderSidebarGender(g);
  var pgb=G('profileGenderBadge'); if(pgb) pgb.innerHTML=genderBadgeHtml(g);
  notify('✔ Gender updated!');
}
function genderBadgeHtml(g){
  if(!g||g==='other') return '<span class="gender-badge" style="background:var(--surface3);color:var(--text3);border:1px solid var(--border);">⚧ Other</span>';
  if(g==='male') return '<span class="gender-badge male">♂️ Male</span>';
  if(g==='female') return '<span class="gender-badge female">♀️ Female</span>';
  return '';
}
function renderSidebarGender(g){
  var el=G('sidebarGenderBadge'); if(!el) return;
  el.innerHTML=g&&g!=='other'?genderBadgeHtml(g):'';
  el.style.marginTop=g?'4px':'0';
}

// ══ UTILS ══
function G(id){ return document.getElementById(id); }
function fmt(n){ return '₱'+Number(n).toLocaleString(); }
function notify(msg,err){
  var n=G('notif'); n.innerHTML=msg; n.style.display='block';
  n.style.borderColor=err?'rgba(192,57,43,0.4)':'rgba(201,106,42,0.3)';
  n.style.color=err?'var(--red)':'var(--text)';
  clearTimeout(n._t); n._t=setTimeout(function(){ n.style.display='none'; },4000);
}
function saveOrders(){ localStorage.setItem('ryw_orders',JSON.stringify(orders)); }
function saveRatings(){ localStorage.setItem('ryw_ratings',JSON.stringify(ratings)); }
function getUsers(){ try{ return JSON.parse(localStorage.getItem('ryw_users')||'[]'); }catch(e){ return []; } }
function saveUsers(u){ localStorage.setItem('ryw_users',JSON.stringify(u)); }
function getUserData(u){ try{ var d=JSON.parse(localStorage.getItem('ryw_udata')||'{}'); return d[u]||{pts:0,joined:new Date().toLocaleDateString('en-PH')}; }catch(e){ return {pts:0,joined:new Date().toLocaleDateString('en-PH')}; } }
function saveUserData(u,d){ try{ var all=JSON.parse(localStorage.getItem('ryw_udata')||'{}'); all[u]=d; localStorage.setItem('ryw_udata',JSON.stringify(all)); }catch(e){} }

async function sha256(str){
  var buf=new TextEncoder().encode(str);
  var h=await crypto.subtle.digest('SHA-256',buf);
  return Array.from(new Uint8Array(h)).map(function(b){ return b.toString(16).padStart(2,'0'); }).join('');
}


function avgRating(pi){
  var r=ratings[pi]; if(!r||!r.length) return 0;
  return r.reduce(function(s,x){ return s+x.rating; },0)/r.length;
}
function renderStars(rating){
  var s='';
  for(var i=1;i<=5;i++){
    if(i<=Math.floor(rating)) s+='<span style="color:#d97706;">★</span>';
    else if(i-0.5<=rating) s+='<span style="color:rgba(217,119,6,0.5);">★</span>';
    else s+='<span style="color:#d4c9bc;">★</span>';
  }
  return s;
}

// ══ DARK MODE ══
function toggleDark(){
  darkMode=!darkMode;
  document.body.classList.toggle('dark',darkMode);
  localStorage.setItem('ryw_dark',darkMode?'1':'0');
  var dmb=G('dmBtn'),dma=G('dmBtnAuth'),cfg=G('cfgDM');
  if(dmb) dmb.textContent=darkMode?'☀️':'🌙';
  if(dma) dma.textContent=darkMode?'☀️':'🌙';
  if(cfg) cfg.checked=darkMode;
}
function toggleDarkFromSettings(on){ if(on!==darkMode) toggleDark(); }
function initDarkBtns(){
  var dmb=G('dmBtn'),dma=G('dmBtnAuth'),cfg=G('cfgDM');
  var icon=darkMode?'☀️':'🌙';
  if(dmb) dmb.textContent=icon;
  if(dma) dma.textContent=icon;
  if(cfg) cfg.checked=darkMode;
}

// ══ NOTIFICATIONS ══
function pushNotif(title,body){
  notifStore.unshift({title:title,body:body,unread:true,time:new Date().toLocaleTimeString('en-PH',{hour:'2-digit',minute:'2-digit'})});
  if(notifStore.length>20) notifStore.pop();
  renderNotifPanel();
  var bd=G('bellDot'); if(bd) bd.classList.add('show');
}
function renderNotifPanel(){
  var el=G('notifList'); if(!el) return;
  if(!notifStore.length){ el.innerHTML='<div class="notif-empty">No notifications yet.</div>'; return; }
  var html='';
  notifStore.forEach(function(n){
    html+='<div class="notif-item'+(n.unread?' unread':'')+'"><div class="notif-item-title">'+n.title+'</div><div>'+n.body+'</div><div style="font-size:10px;color:var(--text3);margin-top:3px;">'+n.time+'</div></div>';
  });
  el.innerHTML=html;
}
function toggleNotifPanel(){
  var p=G('notifPanel'); if(!p) return;
  p.classList.toggle('open');
  if(p.classList.contains('open')){
    notifStore.forEach(function(n){ n.unread=false; });
    var bd=G('bellDot'); if(bd) bd.classList.remove('show');
    renderNotifPanel();
  }
}
function clearNotifs(){ notifStore=[]; renderNotifPanel(); var bd=G('bellDot'); if(bd) bd.classList.remove('show'); }
document.addEventListener('click',function(e){
  var p=G('notifPanel');
  if(p&&p.classList.contains('open')&&!p.contains(e.target)&&!(e.target.classList.contains('bell-btn')||e.target.closest('.bell-btn')))
    p.classList.remove('open');
});

// ══ OVERLAYS ══
function openOv(id){ var el=G(id); if(el) el.classList.add('open'); }
function closeOv(id){ var el=G(id); if(el) el.classList.remove('open'); }
function ovBg(id,e){ if(e.target.id===id) closeOv(id); }

// ══ AUTH ══
function showCard(id){ ['loginCard','regCard','rstCard'].forEach(function(c){ G(c).style.display=c===id?'block':'none'; }); }
function togPw(id,btn){ var i=G(id); i.type=i.type==='password'?'text':'password'; btn.textContent=i.type==='password'?'Show':'Hide'; }

async function doRegister(){
  var u=G('regU').value.trim(),p=G('regP').value.trim(),p2=G('regP2').value.trim();
  if(!u||!p) return notify('Username and password required.',true);
  if(p.length<4) return notify('Password must be at least 4 characters.',true);
  if(p!==p2) return notify('Passwords do not match.',true);
  var users=getUsers();
  if(users.find(function(x){ return x.u===u; })) return notify('Username already taken.',true);
  users.push({u:u,p:await sha256(p),joined:new Date().toLocaleDateString('en-PH')});
  saveUsers(users);
  saveUserData(u,{pts:0,joined:new Date().toLocaleDateString('en-PH'),gender:selectedGender||'other'});
  G('regU').value=G('regP').value=G('regP2').value='';
  selectedGender='other'; selectGender('other');
  notify('Account created! You can now sign in.');
  showCard('loginCard');
}

async function doLogin(){
  var u=G('logU').value.trim(),p=G('logP').value.trim();
  if(!u||!p) return notify('Please enter your credentials.',true);
  var users=getUsers(),user=users.find(function(x){ return x.u===u; });
  if(!user) return notify('Username not found.',true);
  if(user.p===await sha256(p)){ G('logU').value=G('logP').value=''; enterStore(u); notify('Welcome back, '+u+'!'); }
  else notify('Incorrect password.',true);
}

function showGuestBlock(action){ var msg=G('guestBlockMsg'); if(msg) msg.textContent='You need an account to '+(action||'do this')+'.'; openOv('guestBlockOv'); }
function closeGuestBlock(){ closeOv('guestBlockOv'); }
function guestGoLogin(){ closeGuestBlock(); doLogout(); }

var checkoutAuthMode='login';
function openCheckoutAuth(){
  checkoutAuthMode='login';
  ['caLoginPanel','caRegPanel'].forEach(function(id,i){ G(id).style.display=i===0?'block':'none'; });
  ['caLoginErr','caRegErr'].forEach(function(id){ G(id).textContent=''; });
  ['caLoginU','caLoginP','caRegU','caRegP','caRegP2'].forEach(function(id){ var el=G(id); if(el) el.value=''; });
  openOv('checkoutAuthOv');
}
function caSwitch(mode){
  checkoutAuthMode=mode;
  G('caLoginPanel').style.display=mode==='login'?'block':'none';
  G('caRegPanel').style.display=mode==='register'?'block':'none';
  G('caTabLogin').style.background=mode==='login'?'var(--accent)':'var(--surface2)';
  G('caTabLogin').style.color=mode==='login'?'#fff':'var(--text2)';
  G('caTabReg').style.background=mode==='register'?'var(--accent)':'var(--surface2)';
  G('caTabReg').style.color=mode==='register'?'#fff':'var(--text2)';
}
async function caDoLogin(){
  var u=G('caLoginU').value.trim(),p=G('caLoginP').value;
  if(!u||!p){ G('caLoginErr').textContent='Please fill in all fields.'; return; }
  var users=getUsers(),found=users.find(function(x){ return x.u===u; });
  if(!found){ G('caLoginErr').textContent='Account not found.'; return; }
  if(found.p!==await sha256(p)){ G('caLoginErr').textContent='Incorrect password.'; return; }
  closeOv('checkoutAuthOv'); currentUser=u; G('uName').textContent=u;
  notify('Signed in as '+u+'!');
  setTimeout(function(){ openReview(); },300);
}
async function caDoRegister(){
  var u=G('caRegU').value.trim(),p=G('caRegP').value,p2=G('caRegP2').value;
  if(!u||!p||!p2){ G('caRegErr').textContent='Please fill in all fields.'; return; }
  if(p.length<4){ G('caRegErr').textContent='Password must be at least 4 characters.'; return; }
  if(p!==p2){ G('caRegErr').textContent='Passwords do not match.'; return; }
  var users=getUsers();
  if(users.find(function(x){ return x.u===u; })){ G('caRegErr').textContent='Username already taken.'; return; }
  users.push({u:u,p:await sha256(p),joined:new Date().toLocaleDateString('en-PH')}); saveUsers(users);
  saveUserData(u,{pts:0,joined:new Date().toLocaleDateString('en-PH')});
  closeOv('checkoutAuthOv'); currentUser=u; G('uName').textContent=u;
  notify('Account created! Welcome, '+u+'!');
  setTimeout(function(){ openReview(); },300);
}

function doGuest(){ enterStore('Guest'); notify('Browsing as guest. Sign in to order.'); }

async function doReset(){
  var u=G('rstU').value.trim(),p=G('rstP').value.trim();
  if(!u||!p) return notify('Please fill all fields.',true);
  if(p.length<4) return notify('Password must be at least 4 characters.',true);
  var users=getUsers(),idx=users.findIndex(function(x){ return x.u===u; });
  if(idx===-1) return notify('User not found.',true);
  users[idx].p=await sha256(p); saveUsers(users);
  G('rstU').value=G('rstP').value='';
  notify('Password reset successfully.'); showCard('loginCard');
}

async function changePassword(){
  if(currentUser==='Guest') return notify('Guests cannot change passwords.',true);
  var old=G('cpOld').value,np=G('cpNew').value,np2=G('cpNew2').value;
  if(!old||!np||!np2) return notify('Please fill all fields.',true);
  if(np.length<4) return notify('New password must be at least 4 characters.',true);
  if(np!==np2) return notify('New passwords do not match.',true);
  var users=getUsers(),idx=users.findIndex(function(x){ return x.u===currentUser; });
  if(idx===-1) return notify('User not found.',true);
  if(users[idx].p!==await sha256(old)) return notify('Current password is incorrect.',true);
  users[idx].p=await sha256(np); saveUsers(users);
  G('cpOld').value=G('cpNew').value=G('cpNew2').value='';
  notify('✔ Password updated successfully!');
}

function doLogout(){ openOv('logoutOv'); }
function confirmLogout(){
  closeOv('logoutOv');
  Object.values(timers).forEach(clearInterval); timers={};
  cart=[]; wishlist=[]; activePromo=null; activePoints=0; currentUser=''; adminLoggedIn=false; recentlyViewed=[];
  document.querySelectorAll('.tab-content').forEach(function(t){ t.classList.remove('active'); });
  document.querySelectorAll('.nav-btn').forEach(function(b){ b.classList.remove('active'); });
  G('shopTab').classList.add('active'); G('nav-shopTab').classList.add('active');
  G('authSec').style.display='block'; G('storeSec').style.display='none';
  G('headerRight').style.display='none'; G('headerRightAuth').style.display='flex';
  showCard('loginCard'); notify('You have been signed out.');
}

// ══ STORE INIT ══
function enterStore(user){
  currentUser=user;
  G('authSec').style.display='none'; G('storeSec').style.display='block';
  G('headerRight').style.display='flex'; G('headerRightAuth').style.display='none';
  G('uName').textContent=user;
  initDarkBtns();
  applyTheme(currentThemeIdx);
  for(var i=0;i<PRODUCTS.length;i++){ if(selCol[i]==null) selCol[i]=0; if(qtyMap[i]==null) qtyMap[i]=1; if(selSize[i]==null) selSize[i]=0; }
  if(user!=='Guest'){
    var ud=getUserData(user);
    updateLoyaltyUI(ud.pts||0);
    G('loyaltyBadge').style.display='flex';
    G('ptsRedeemWrap').style.display='block';
    G('uRole').textContent=getLoyaltyTier(ud.pts||0).name+' Member';
    updateProfilePicUI(ud.profilePic||null);
    renderSidebarGender(ud.gender||'');
  } else {
    G('loyaltyBadge').style.display='none';
    G('ptsRedeemWrap').style.display='none';
    G('uRole').textContent='Guest';
    updateProfilePicUI(null);
    renderSidebarGender('');
  }
  renderProducts(); renderCart(); onDelivChange(); renderHistory();
  orders.forEach(function(o){ if(o.stage<3&&!timers[o.id]) startTimer(o.id); });
}

// ══ LOYALTY ══
function getLoyaltyTier(pts){
  var tier=LOYALTY_TIERS[0];
  LOYALTY_TIERS.forEach(function(t){ if(pts>=t.min) tier=t; });
  return tier;
}
function updateLoyaltyUI(pts){
  var lb=G('loyaltyPts'); if(lb) lb.textContent=pts;
  G('ptsAvailDisp').textContent=pts+' pts';
}
function addLoyaltyPoints(total){
  if(currentUser==='Guest') return;
  var earned=Math.floor(total/1000);
  if(earned<=0) return;
  var ud=getUserData(currentUser);
  ud.pts=(ud.pts||0)+earned;
  saveUserData(currentUser,ud);
  updateLoyaltyUI(ud.pts);
  pushNotif('Points Earned!','You earned '+earned+' loyalty point'+(earned>1?'s':'')+' from your order.');
  notify('⭐ +'+earned+' loyalty point'+(earned>1?'s':'')+' earned!');
}
function redeemPoints(){
  var el=G('ptsIn'),msg=G('ptsMsg');
  var pts=parseInt(el.value)||0;
  if(pts<100){ msg.style.color='var(--red)'; msg.textContent='Minimum 100 points to redeem.'; return; }
  if(pts%100!==0){ msg.style.color='var(--red)'; msg.textContent='Must be a multiple of 100.'; return; }
  var ud=getUserData(currentUser);
  if(pts>(ud.pts||0)){ msg.style.color='var(--red)'; msg.textContent='Not enough points.'; return; }
  activePoints=pts;
  msg.style.color='var(--purple)'; msg.textContent='✔ '+pts+' pts applied — ₱'+fmt(pts*5)+' off!';
  renderCart();
}
function getPointsDiscount(){ return activePoints?activePoints*5:0; }

// ══ SIDEBAR NAV ══
function switchTab(tabId){
  document.querySelectorAll('.tab-content').forEach(function(t){ t.classList.remove('active'); });
  document.querySelectorAll('.nav-btn').forEach(function(b){ b.classList.remove('active'); });
  var tab=G(tabId); if(tab) tab.classList.add('active');
  var nb=G('nav-'+tabId); if(nb) nb.classList.add('active');
  if(tabId==='histTab') renderHistory();
  if(tabId==='cartTab') renderCart();
  if(tabId==='profileTab') renderProfile();
}
function scrollToCart(){ switchTab('cartTab'); }

// ══ BADGES ══
function updateBadges(){
  var total=cart.reduce(function(s,c){ return s+c.qty; },0);
  var wb=G('wishBadge'); if(wb) wb.textContent='♡ '+wishlist.length;
  var cb=G('cartBadge'); if(cb) cb.textContent='🛒 '+total;
  var nb=G('cartNavBadge');
  if(nb){ nb.textContent=total; nb.style.display=total>0?'block':'none'; }
}

// ══ SEARCH SUGGESTIONS ══
function showSuggestions(){
  var q=(G('searchIn').value||'').toLowerCase().trim();
  var sb=G('suggestBox'); if(!sb) return;
  if(!q){ sb.classList.remove('open'); return; }
  var matches=PRODUCTS.filter(function(p){ return p.name.toLowerCase().includes(q)||(p.brand||'').toLowerCase().includes(q); }).slice(0,5);
  if(!matches.length){ sb.classList.remove('open'); return; }
  var html='';
  matches.forEach(function(p,i){
    var pi=PRODUCTS.indexOf(p), ci=selCol[pi]||0, c=p.colors[ci];
    html+='<div class="suggestion-item" onmousedown="pickSuggestion('+pi+')">'
      +'<img class="suggestion-thumb" src="'+c.img+'" onerror="this.src=\'https://placehold.co/30x30/f0ebe4/c96a2a?text=W\'">'
      +'<span><b>'+p.name+'</b> <span style="font-size:11px;color:var(--text3);">'+fmt(p.price)+'</span></span>'
      +'</div>';
  });
  sb.innerHTML=html; sb.classList.add('open');
}
function hideSuggestionsDelay(){ setTimeout(function(){ var sb=G('suggestBox'); if(sb) sb.classList.remove('open'); },200); }
function pickSuggestion(pi){ G('searchIn').value=PRODUCTS[pi].name; var sb=G('suggestBox'); if(sb) sb.classList.remove('open'); renderProducts(); openProductDetail(pi); }

// ══ RECENTLY VIEWED ══
function trackViewed(pi){
  recentlyViewed=recentlyViewed.filter(function(x){ return x!==pi; });
  recentlyViewed.unshift(pi);
  if(recentlyViewed.length>6) recentlyViewed.pop();
  renderRecentlyViewed();
}
function renderRecentlyViewed(){
  var wrap=G('recentlyViewed'),scroll=G('rvScroll'); if(!wrap||!scroll) return;
  if(recentlyViewed.length<2){ wrap.style.display='none'; return; }
  wrap.style.display='block';
  var html='';
  recentlyViewed.forEach(function(pi){
    var p=PRODUCTS[pi], ci=selCol[pi]||0, c=p.colors[ci];
    html+='<div class="rv-card" onclick="openProductDetail('+pi+')" title="'+p.name+'">'
      +'<img src="'+c.img+'" onerror="this.src=\'https://placehold.co/80x60/f0ebe4/c96a2a?text=W\'">'
      +'<div class="rv-name">'+p.name+'</div>'
      +'</div>';
  });
  scroll.innerHTML=html;
}

// ══ SIZE HELPERS ══
// All watches now have all 5 sizes — this always returns SIZES_ALL
function getSizes(){ return SIZES_ALL; }
function getActiveGender(){ var g=G('genderSel'); return g?g.value:'all'; }
function getSelectedSize(pi){ var si=selSize[pi]||0; if(si>=SIZES_ALL.length) si=0; return SIZES_ALL[si]||SIZES_ALL[0]; }
function pickSize(pi,si,evt){ if(evt) evt.stopPropagation(); selSize[pi]=si; renderSizeBtns(pi); }

// Get the CSS class for a size button based on active gender filter
function getSzBtnClass(mm, gender){
  if(gender==='girls' && GIRL_REC_SIZES.indexOf(mm)!==-1) return ' rec-girls';
  if(gender==='boys'  && BOY_REC_SIZES.indexOf(mm)!==-1)  return ' rec-boys';
  return '';
}

function renderSizeBtns(pi){
  var el=G('szrow'+pi); if(!el) return;
  var ag=getActiveGender(), si=selSize[pi]||0;
  if(si>=SIZES_ALL.length) si=0;
  el.innerHTML=SIZES_ALL.map(function(s,idx){
    var rc=getSzBtnClass(s.mm,ag);
    return '<button class="sz-btn'+rc+(idx===si?' on':'')+'" onclick="pickSize('+pi+','+idx+',event)" title="'+s.note+(rc?' · Recommended for '+(ag==='girls'?'girls':'boys'):'')+'">'+s.mm+'</button>';
  }).join('');
}

// ══ FIT SUGGESTION BANNER ══
function renderFitBanner(gender){
  var wrap=G('fitSuggestionBanner'); if(!wrap) return;
  if(gender==='girls'){
    wrap.style.display='block';
    wrap.innerHTML='<div class="fit-suggestion-bar girls">'
      +'<span class="fit-icon">👩</span>'
      +'<div class="fit-text">'
        +'<b>Girls Filter Active</b> — Sizes highlighted in <span style="color:var(--pink);font-weight:700;">pink</span> are recommended for ladies\' wrists.'
        +'<span class="fit-sizes">✨ Recommended: 26mm (Petite) &amp; 32mm (Mid-Size) · All 5 sizes still available on every watch</span>'
      +'</div>'
      +'</div>';
  } else if(gender==='boys'){
    wrap.style.display='block';
    wrap.innerHTML='<div class="fit-suggestion-bar boys">'
      +'<span class="fit-icon">👨</span>'
      +'<div class="fit-text">'
        +'<b>Boys Filter Active</b> — Sizes highlighted in <span style="color:var(--blue);font-weight:700;">blue</span> are recommended for men\'s wrists.'
        +'<span class="fit-sizes">✨ Recommended: 36mm (Standard), 38mm (Mid-Large) &amp; 40mm (Large) · All 5 sizes still available on every watch</span>'
      +'</div>'
      +'</div>';
  } else {
    wrap.style.display='none';
    wrap.innerHTML='';
  }
}

// Build the fit badge HTML for a product card
function getFitBadge(p, gender){
  var fit=p.fit||'both';
  // Only show a specific fit badge if there's a gender filter active
  if(gender==='girls'){
    if(fit==='girls') return '<span class="fit-badge girls-fit">👩 Girls Recommended</span>';
    if(fit==='both')  return '<span class="fit-badge both-fit">⚧ Fits All · Girls sizes: 26–32mm</span>';
    if(fit==='boys')  return '<span class="fit-badge boys-fit" style="opacity:0.6;">👨 Usually Boys · 26–32mm also available</span>';
  }
  if(gender==='boys'){
    if(fit==='boys')  return '<span class="fit-badge boys-fit">👨 Boys Recommended</span>';
    if(fit==='both')  return '<span class="fit-badge both-fit">⚧ Fits All · Boys sizes: 36–40mm</span>';
    if(fit==='girls') return '<span class="fit-badge girls-fit" style="opacity:0.6;">👩 Usually Girls · 36–40mm also available</span>';
  }
  // No gender filter — show neutral unisex badge
  if(fit==='girls') return '<span class="fit-badge girls-fit">👩 Ladies Recommended</span>';
  if(fit==='boys')  return '<span class="fit-badge boys-fit">👨 Gents Recommended</span>';
  return '<span class="fit-badge both-fit">⚧ Unisex — All Sizes</span>';
}

// ══ PRODUCT DETAIL ══
function openProductDetail(pi){
  trackViewed(pi);
  var p=PRODUCTS[pi], ci=selCol[pi]||0, c=p.colors[ci];
  var avg=avgRating(pi), rlist=ratings[pi]||[];
  var ag=getActiveGender();
  var si=selSize[pi]||0;
  if(si>=SIZES_ALL.length) si=0;

  var thumbs='';
  p.colors.forEach(function(col,i){
    thumbs+='<img class="pd-thumb'+(i===ci?' on':'')+'" src="'+col.img+'" title="'+col.label+'" onclick="pdPickColor('+pi+','+i+')" onerror="this.src=\'https://placehold.co/52x52/f0ebe4/c96a2a?text=W\'">';
  });
  var sw='';
  p.colors.forEach(function(col,i){
    sw+='<span class="sw'+(i===ci?' on':'')+'" style="background:'+col.hex+';" title="'+col.label+'" onclick="pdPickColor('+pi+','+i+')"></span>';
  });

  // Build size buttons with gender-aware rec classes and labels below
  var szBtns=SIZES_ALL.map(function(s,idx){
    var rc=getSzBtnClass(s.mm, ag);
    return '<button class="pd-sz-btn'+rc+(idx===si?' on':'')+'" onclick="pdPickSize('+pi+','+idx+')" title="'+s.note+(rc?' · Recommended for '+(ag==='girls'?'girls':'boys'):'')+'">'+s.mm+'<span style="font-size:9px;font-weight:400;display:block;opacity:0.75;">'+s.note+'</span></button>';
  }).join('');

  // Size legend
  var legendHtml='<div class="size-legend">'
    +'<div class="sz-legend-item"><div class="sz-legend-dot girls"></div><span><b>26–32mm</b> — Ladies / Petite</span></div>'
    +'<div class="sz-legend-item"><div class="sz-legend-dot boys"></div><span><b>36–40mm</b> — Standard / Gents</span></div>'
    +'<div class="sz-legend-item"><div class="sz-legend-dot neutral"></div><span>All sizes available for everyone</span></div>'
    +'</div>';

  // Fit info box
  var fitColor=p.fit==='girls'?'var(--pink)':p.fit==='boys'?'var(--blue)':'var(--accent)';
  var fitBg=p.fit==='girls'?'rgba(184,74,106,0.06)':p.fit==='boys'?'rgba(37,99,235,0.06)':'rgba(201,106,42,0.06)';
  var fitBorder=p.fit==='girls'?'rgba(184,74,106,0.2)':p.fit==='boys'?'rgba(37,99,235,0.2)':'rgba(201,106,42,0.2)';
  var fitIcon=p.fit==='girls'?'👩':p.fit==='boys'?'👨':'⚧';
  var fitInfoHtml='<div style="background:'+fitBg+';border:1px solid '+fitBorder+';border-radius:var(--radius-sm);padding:9px 12px;margin-top:10px;display:flex;gap:8px;align-items:flex-start;">'
    +'<span style="font-size:16px;flex-shrink:0;">'+fitIcon+'</span>'
    +'<div><div style="font-size:11px;font-weight:700;color:'+fitColor+';text-transform:uppercase;letter-spacing:0.6px;margin-bottom:2px;">Fit Suggestion</div>'
    +'<div style="font-size:12px;color:var(--text2);line-height:1.6;">'+p.fitNote+'</div></div>'
    +'</div>';

  var revHtml='';
  if(rlist.length){
    rlist.slice().reverse().slice(0,5).forEach(function(r){
      revHtml+='<div class="pd-review"><div class="pd-review-user">'+r.user+' — '+renderStars(r.rating)+' <span style="font-size:10px;color:var(--text3);">'+r.date+'</span></div>'+(r.text?'<div style="margin-top:3px;color:var(--text2);">'+r.text+'</div>':'')+'</div>';
    });
  } else { revHtml='<div style="font-size:12px;color:var(--text3);padding:8px 0;">No reviews yet. Be the first!</div>'; }

  var html='<div class="pd-grid">'
    +'<div>'
      +'<img id="pdMainImg" class="pd-img-main" src="'+c.img+'" alt="'+p.name+'" onerror="this.src=\'https://placehold.co/300x220/f0ebe4/c96a2a?text=Watch\'">'
      +'<div class="pd-thumbs" id="pdThumbs">'+thumbs+'</div>'
    +'</div>'
    +'<div>'
      +'<div style="font-family:\'Lora\',serif;font-size:22px;font-weight:700;color:var(--text);">'+p.name+'</div>'
      +'<div style="font-size:12px;color:var(--text3);margin-top:3px;">by '+p.brand+'</div>'
      +fitInfoHtml
      +'<div class="pd-price">'+fmt(p.price)+'</div>'
      +'<div style="margin-bottom:10px;">'+renderStars(avg)+'<span style="font-size:12px;color:var(--text3);margin-left:6px;">('+rlist.length+' review'+(rlist.length!==1?'s':'')+')</span>'
        +'<span style="font-size:12px;color:var(--accent);cursor:pointer;margin-left:8px;" onclick="closeOv(\'pdOv\');openReviewProd('+pi+')">[+ Review]</span></div>'
      +'<div style="margin-bottom:10px;"><div style="font-size:11px;font-weight:700;color:var(--text3);letter-spacing:0.8px;text-transform:uppercase;margin-bottom:6px;">Color: <span id="pdColName" style="color:var(--text);font-weight:600;">'+c.label+'</span></div>'
      +'<div class="swatches" style="justify-content:flex-start;">'+sw+'</div></div>'
      +'<div style="margin-bottom:24px;">'
        +'<div style="font-size:11px;font-weight:700;color:var(--text3);letter-spacing:0.8px;text-transform:uppercase;margin-bottom:6px;">Case Size: <span id="pdSizeName" style="color:var(--text);font-weight:600;">'+SIZES_ALL[si].mm+'</span></div>'
        +'<div class="pd-size-row" id="pdSizeRow">'+szBtns+'</div>'
        +legendHtml
      +'</div>'
      +'<div class="pd-specs">'
        +'<div class="pd-spec-row"><span>Movement</span><span>'+p.movement+'</span></div>'
        +'<div class="pd-spec-row"><span>Water Resistance</span><span>'+p.water+'</span></div>'
        +'<div class="pd-spec-row"><span>Warranty</span><span>'+p.warranty+'</span></div>'
        +'<div class="pd-spec-row"><span>Sizing</span><span>⚧ Unisex — 26mm to 40mm</span></div>'
        +'<div class="pd-spec-row"><span>Stock</span><span>'+(p.stock>0?p.stock+' units':'Out of Stock')+'</span></div>'
      +'</div>'
      +'<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">'
        +'<button onclick="addToCart('+pi+');closeOv(\'pdOv\')" style="flex:1;padding:11px;font-size:13px;"'+(p.stock<=0?' disabled':'')+'>Add to Cart</button>'
        +'<button class="btn-secondary" onclick="toggleWish('+pi+')" style="flex:0 0 46px;padding:11px;font-size:18px;" id="pdWishBtn">'+(wishlist.includes(pi)?'❤️':'🤍')+'</button>'
      +'</div>'
    +'</div>'
    +'</div>'
    +'<hr style="border:none;border-top:1px solid var(--border);margin:20px 0 16px;">'
    +'<div style="font-size:12px;font-weight:700;color:var(--text3);letter-spacing:1px;text-transform:uppercase;margin-bottom:10px;">Customer Reviews ('+rlist.length+')</div>'
    +'<div class="pd-reviews-list">'+revHtml+'</div>';
  G('pdBody').innerHTML=html;
  G('pdBody').dataset.pi=pi;
  openOv('pdOv');
}

function pdPickColor(pi,ci){
  selCol[pi]=ci;
  var c=PRODUCTS[pi].colors[ci];
  var img=G('pdMainImg'); if(img){ img.style.opacity='0.3'; img.src=c.img; img.onload=function(){ img.style.opacity='1'; }; }
  var cn=G('pdColName'); if(cn) cn.textContent=c.label;
  document.querySelectorAll('#pdBody .pd-thumb').forEach(function(el,i){ el.classList.toggle('on',i===ci); });
  document.querySelectorAll('#pdBody .sw').forEach(function(el,i){ el.classList.toggle('on',i===ci); });
  pickColor(pi,ci);
}

function pdPickSize(pi,si){
  selSize[pi]=si;
  var sn=G('pdSizeName'); if(sn) sn.textContent=SIZES_ALL[si].mm;
  document.querySelectorAll('#pdBody .pd-sz-btn').forEach(function(el,idx){ el.classList.toggle('on',idx===si); });
  renderSizeBtns(pi);
}

// ══ PRODUCTS RENDER ══
function renderProducts(){
  var query=(G('searchIn').value||'').toLowerCase();
  var sort=G('sortSel').value, filter=G('filterSel').value;
  var genderSel=G('genderSel'); var gender=genderSel?genderSel.value:'all';

  // Show/hide fit suggestion banner
  renderFitBanner(gender);

  var list=PRODUCTS.map(function(p,i){ return {p:p,i:i}; });
  if(query) list=list.filter(function(x){ return x.p.name.toLowerCase().includes(query)||(x.p.brand||'').toLowerCase().includes(query); });
  list=list.filter(function(x){
    if(filter==='under50k') return x.p.price<50000;
    if(filter==='50k-1m') return x.p.price>=50000&&x.p.price<=1000000;
    if(filter==='over1m') return x.p.price>1000000;
    return true;
  });
  // All watches are now unisex so all show in all filters — no filtering by gender needed
  // (The gender filter just controls which sizes are highlighted as recommended)
  list.sort(function(a,b){
    if(sort==='price-asc') return a.p.price-b.p.price;
    if(sort==='price-desc') return b.p.price-a.p.price;
    if(sort==='name') return a.p.name.localeCompare(b.p.name);
    if(sort==='rating') return avgRating(b.i)-avgRating(a.i);
    return a.i-b.i;
  });
  var nr=G('noResults'); if(nr) nr.style.display=list.length?'none':'block';
  var html='';
  list.forEach(function(item){
    var p=item.p, i=item.i, ci=selCol[i]||0, c=p.colors[ci];
    var qty=qtyMap[i]||1, isWished=wishlist.indexOf(i)!==-1;
    var avg=avgRating(i), rcount=(ratings[i]||[]).length;
    var sClass=p.stock<=0?'sb-out':p.stock<=3?'sb-low':'sb-in';
    var sLabel=p.stock<=0?'Out of Stock':p.stock<=3?'Only '+p.stock+' left':'In Stock';
    var sw='';
    p.colors.forEach(function(col,ci2){
      sw+='<span class="sw'+(ci2===ci?' on':'')+'" style="background:'+col.hex+';" title="'+col.label+'" onclick="event.stopPropagation();pickColor('+i+','+ci2+')"></span>';
    });
    var si=selSize[i]||0;
    if(si>=SIZES_ALL.length) si=0;
    // Size buttons with gender-aware recommendation classes
    var szbtn=SIZES_ALL.map(function(s,idx){
      var rc=getSzBtnClass(s.mm, gender);
      return '<button class="sz-btn'+rc+(idx===si?' on':'')+'" onclick="pickSize('+i+','+idx+',event)" title="'+s.note+(rc?' · Recommended for '+(gender==='girls'?'girls':'boys'):'')+'">'+s.mm+'</button>';
    }).join('');

    var fitBadgeHtml=getFitBadge(p, gender);

    html+='<div class="product'+(p.stock<=0?' out-of-stock':'')+'" id="prod'+i+'" onclick="openProductDetail('+i+')">'
      +'<span class="stock-badge '+sClass+'">'+sLabel+'</span>'
      +'<button class="wish-btn" onclick="event.stopPropagation();toggleWish('+i+')">'+(isWished?'❤️':'🤍')+'</button>'
      +'<div class="pimg-wrap"><img id="pimg'+i+'" src="'+c.img+'" alt="'+p.name+'" loading="lazy" onerror="this.src=\'https://placehold.co/190x145/f0ebe4/c96a2a?text=Watch\'"><span class="zoom-hint">🔍 Hover to zoom</span></div>'
      +'<h3>'+p.name+'</h3>'
      +'<div class="prc">'+fmt(p.price)+'</div>'
      +'<div class="stars" onclick="event.stopPropagation();openReviewProd('+i+')" title="Rate this watch">'+renderStars(avg)+'<span class="rating-count">('+rcount+')</span></div>'
      +'<div style="text-align:center;margin-bottom:4px;">'+fitBadgeHtml+'</div>'
      +'<div class="swatches">'+sw+'</div>'
      +'<div class="cname" id="cname'+i+'">'+c.label+'</div>'
      +'<div class="size-row" id="szrow'+i+'">'+szbtn+'</div>'
      +'<div class="qty-row" onclick="event.stopPropagation();">'
        +'<button class="qty-btn" onclick="changeQty('+i+',-1)">−</button>'
        +'<span class="qty-num" id="qty'+i+'">'+qty+'</span>'
        +'<button class="qty-btn" onclick="changeQty('+i+',1)">+</button>'
      +'</div>'
      +(p.stock>0?'<button class="add-btn" onclick="event.stopPropagation();addToCart('+i+')">Add to Cart</button>':'<button class="add-btn btn-ghost" disabled onclick="event.stopPropagation()">Unavailable</button>')
      +'</div>';
  });
  G('prodGrid').innerHTML=html;
}

function pickColor(pi,ci){
  selCol[pi]=ci;
  document.querySelectorAll('#prod'+pi+' .sw').forEach(function(el,idx){ el.classList.toggle('on',idx===ci); });
  var img=G('pimg'+pi);
  if(img){ img.style.opacity='0.3'; img.src=PRODUCTS[pi].colors[ci].img; img.onload=function(){ img.style.opacity='1'; }; }
  var cn=G('cname'+pi); if(cn) cn.textContent=PRODUCTS[pi].colors[ci].label;
}

function changeQty(pi,delta){
  qtyMap[pi]=Math.max(1,Math.min(10,(qtyMap[pi]||1)+delta));
  var el=G('qty'+pi); if(el) el.textContent=qtyMap[pi];
}

function addToCart(pi){
  var ci=selCol[pi]||0, col=PRODUCTS[pi].colors[ci], qty=qtyMap[pi]||1;
  var sz=getSelectedSize(pi);
  var existing=cart.find(function(c){ return c.pi===pi&&c.color===col.label&&c.size===sz.mm; });
  if(existing){ existing.qty+=qty; }
  else{ cart.push({id:Date.now()+'_'+Math.random().toString(36).slice(2),pi:pi,name:PRODUCTS[pi].name,price:PRODUCTS[pi].price,color:col.label,hex:col.hex,img:col.img,qty:qty,size:sz.mm,gender:PRODUCTS[pi].sizeCategory}); }
  renderCart(); updateBadges();
  notify(PRODUCTS[pi].name+' ('+col.label+', '+sz.mm+') ×'+qty+' added. <span style="cursor:pointer;text-decoration:underline;" onclick="switchTab(\'cartTab\')">View Cart →</span>');
}

function removeFromCart(cid){
  cart=cart.filter(function(c){ return c.id!==cid; });
  activePromo=null; activePoints=0;
  var pi=G('promoIn'); if(pi) pi.value='';
  var pm=G('promoMsg'); if(pm) pm.textContent='';
  var pm2=G('ptsMsg'); if(pm2) pm2.textContent='';
  var pe=G('ptsIn'); if(pe) pe.value='';
  renderCart();
}

// ══ WISHLIST ══
function toggleWish(pi){
  if(currentUser==='Guest') return showGuestBlock('save to wishlist');
  var idx=wishlist.indexOf(pi);
  if(idx===-1){ wishlist.push(pi); notify(PRODUCTS[pi].name+' added to wishlist ❤️'); }
  else{ wishlist.splice(idx,1); notify(PRODUCTS[pi].name+' removed from wishlist.'); }
  updateBadges(); renderProducts();
}

function openWishlist(){
  var title=G('wishOvTitle'); if(title) title.textContent='♡ Wishlist';
  var body=G('wishBody');
  if(!wishlist.length){
    body.innerHTML='<div class="empty-state"><div class="ei">♡</div><p>Your wishlist is empty.<br>Tap ♡ on any watch to save it.</p></div>';
  } else {
    var html='';
    wishlist.forEach(function(pi){
      var p=PRODUCTS[pi], ci=selCol[pi]||0, c=p.colors[ci];
      html+='<div class="wish-item">'
        +'<img class="wish-img" src="'+c.img+'" loading="lazy" onerror="this.src=\'https://placehold.co/50x50/f0ebe4/c96a2a?text=W\'">'
        +'<div class="wish-info"><div class="wn">'+p.name+'</div><div class="wp">'+fmt(p.price)+'</div><div class="wc">'+c.label+'</div></div>'
        +'<div class="wish-actions">'
          +'<button class="btn-sm btn-secondary" onclick="addToCart('+pi+');closeOv(\'wishOv\')" style="font-size:11px;padding:6px 10px;width:auto;">Add to Cart</button>'
          +'<button class="btn-sm btn-danger" onclick="toggleWish('+pi+');openWishlist()" style="font-size:11px;padding:6px 8px;width:auto;">✕</button>'
        +'</div>'
        +'</div>';
    });
    body.innerHTML=html;
  }
  openOv('wishOv');
}

// ══ CART ══
function delivFee(){ var ds=G('delivSel'); return ds&&ds.value==='pickup'?0:500; }
function onDelivChange(){
  var ds=G('delivSel'),dl=G('delivLoc'); if(!ds||!dl) return;
  var isDel=ds.value==='delivery';
  dl.style.display=isDel?'block':'none';
  if(!isDel) dl.value='';
  renderCart();
}
function onPayChange(){
  var pm=G('paySel'); if(!pm) return;
  var v=pm.value;
  G('gcashPanel').style.display=v==='GCash'?'block':'none';
  G('cardPanel').style.display=v==='Card'?'block':'none';
  G('bankPanel').style.display=v==='BankTransfer'?'block':'none';
  if(v==='GCash') generateGCashQR();
}
function fmtCard(el){ var v=el.value.replace(/\D/g,'').substring(0,16); el.value=v.replace(/(\d{4})(?=\d)/g,'$1 '); }
function fmtExpiry(el){ var v=el.value.replace(/\D/g,'').substring(0,4); if(v.length>=3) v=v.substring(0,2)+' / '+v.substring(2); el.value=v; }
function generateGCashQR(){
  var qrEl=G('gcashQR'); if(!qrEl) return;
  qrEl.innerHTML='';
  if(typeof QRCode==='undefined'){ qrEl.innerHTML='<div style="font-size:11px;color:var(--text3);text-align:center;padding:10px;">Loading QR...</div>'; setTimeout(function(){ if(typeof QRCode!=='undefined') generateGCashQR(); },800); return; }
  try{ new QRCode(qrEl,{text:'00020101021126490010A0000006010107003809177772077020312345678900303095802PH5914RY PRIME WATCHES6015MANILA6304',width:130,height:130,colorDark:'#1a1714',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M}); }
  catch(e){ qrEl.innerHTML='<div style="font-size:11px;color:var(--text3);text-align:center;padding:10px;">QR unavailable</div>'; }
}

function getPromoDiscount(sub){
  if(!activePromo) return 0;
  var p=PROMOS[activePromo]; if(!p) return 0;
  if(p.minOrder&&sub<p.minOrder){ notify('Min. order '+fmt(p.minOrder)+' required for this code.',true); activePromo=null; return 0; }
  return p.type==='percent'?Math.round(sub*p.val/100):Math.min(p.val,sub);
}

function renderCart(){
  var items=G('cartItems'),tots=G('cartTots'); if(!items) return;
  updateBadges();
  if(!cart.length){
    items.innerHTML='<div class="empty-state"><div class="ei">🛒</div><p>Your cart is empty.</p></div>';
    if(tots) tots.style.display='none'; return;
  }
  var html='';
  cart.forEach(function(item){
    html+='<div class="ci">'
      +'<span class="ci-n">'+item.name+' <span class="ci-col"><span class="cdot" style="background:'+item.hex+';"></span>'+item.color+'</span>'
      +(item.size?'<span style="margin-left:6px;font-size:10px;font-weight:700;background:var(--surface3);border:1px solid var(--border2);border-radius:4px;padding:1px 6px;color:var(--text2);">'+item.size+'</span>':'')
      +'</span>'
      +'<span class="ci-qty">×'+item.qty+'</span>'
      +'<span class="ci-p">'+fmt(item.price*item.qty)+'</span>'
      +'<span class="ci-x" onclick="removeFromCart(\''+item.id+'\')">✕</span>'
      +'</div>';
  });
  items.innerHTML=html;
  var sub=cart.reduce(function(s,c){ return s+c.price*c.qty; },0);
  var disc=getPromoDiscount(sub), pts=getPointsDiscount(), fee=delivFee(), tot=Math.max(0,sub-disc-pts+fee);
  if(tots) tots.style.display='block';
  G('tSub').textContent=fmt(sub);
  var dr=G('discRow');
  if(dr){ if(disc>0){ dr.style.display='flex'; G('discLbl').textContent=PROMOS[activePromo].label; G('discAmt').textContent='–'+fmt(disc); } else dr.style.display='none'; }
  var pr=G('ptsRow');
  if(pr){ if(pts>0){ pr.style.display='flex'; G('ptsLbl').textContent='Points ('+activePoints+' pts)'; G('ptsAmt').textContent='–'+fmt(pts); } else pr.style.display='none'; }
  var ds=G('delivSel');
  G('tDLbl').textContent=(ds&&ds.value==='pickup')?'Pick-Up Fee':'Delivery';
  G('tDFee').textContent=fee===0?'Free':fmt(fee);
  G('tGrand').textContent=fmt(tot);
  if(currentUser!=='Guest'){ var ud=getUserData(currentUser); G('ptsAvailDisp').textContent=(ud.pts||0)+' pts'; }
}

function applyPromo(){
  var code=(G('promoIn').value||'').trim().toUpperCase(),msg=G('promoMsg');
  if(!code){ msg.style.color='var(--red)'; msg.textContent='Please enter a promo code.'; return; }
  if(PROMOS[code]){ activePromo=code; msg.style.color='var(--green)'; msg.textContent='✔ Code "'+code+'" applied — '+PROMOS[code].label+'!'; renderCart(); }
  else { activePromo=null; msg.style.color='var(--red)'; msg.textContent='Invalid code. Try: RYPRIME10, RYPRIME20, WELCOME15, RYFLASH50, LUXURY5'; }
}

// ══ CHECKOUT ══
function openReview(){
  if(!cart.length) return notify('Your cart is empty.',true);
  if(currentUser==='Guest') return openCheckoutAuth();
  var ds=G('delivSel'),dl=G('delivLoc'),pm=G('paySel');
  var type=ds?ds.value:'delivery', loc=dl?dl.value.trim():'';
  if(type==='delivery'&&!loc) return notify('Please enter a delivery location.',true);
  var pmv=pm?pm.value:'Cash';
  if(pmv==='GCash'&&!(G('gcashRef').value||'').trim()) return notify('Please enter your GCash reference number.',true);
  if(pmv==='Card'){
    if((G('cardNum').value||'').replace(/\s/g,'').length<15) return notify('Please enter a valid card number.',true);
    if(!(G('cardName').value||'').trim()) return notify('Please enter the cardholder name.',true);
    if((G('cardExp').value||'').trim().length<7) return notify('Please enter a valid expiry date.',true);
    if(!(G('cardCvv').value||'').trim()) return notify('Please enter your CVV.',true);
  }
  if(pmv==='BankTransfer'&&!(G('bankRef').value||'').trim()) return notify('Please enter your bank transfer reference.',true);
  var pmText=pm?pm.options[pm.selectedIndex].text:pmv;
  var sub=cart.reduce(function(s,c){ return s+c.price*c.qty; },0);
  var disc=getPromoDiscount(sub), pts=getPointsDiscount(), fee=delivFee(), tot=Math.max(0,sub-disc-pts+fee);
  var note=(G('orderNote').value||'').trim();
  var itemsHtml='';
  cart.forEach(function(i){
    itemsHtml+='<div class="rv-i"><span style="display:flex;align-items:center;gap:8px;"><span style="width:10px;height:10px;border-radius:50%;background:'+i.hex+';border:1px solid rgba(0,0,0,0.1);display:inline-block;flex-shrink:0;"></span>'+i.name+' <span style="font-size:11px;color:var(--text3);">'+i.color+(i.size?' · <b>'+i.size+'</b>':'')+'</span></span><span style="color:var(--accent);font-weight:600;">'+fmt(i.price*i.qty)+(i.qty>1?' (×'+i.qty+')':'')+'</span></div>';
  });
  G('revBody').innerHTML=
    '<div class="rv-s"><h4>Items ('+cart.length+')</h4>'+itemsHtml+'</div>'
    +'<div class="rv-s"><h4>Delivery</h4>'
    +'<div class="rv-d"><span>Method</span><span>'+(type==='pickup'?'🏪 In-Store Pick-Up':'🛵 Delivery')+'</span></div>'
    +(type==='delivery'?'<div class="rv-d"><span>Location</span><span>'+loc+'</span></div>':'')
    +(note?'<div class="rv-d"><span>Note</span><span style="max-width:200px;text-align:right;">'+note+'</span></div>':'')
    +'<div class="rv-d"><span>Est. Time</span><span>'+(type==='pickup'?'~10 min':'~30 min')+'</span></div></div>'
    +'<div class="rv-s"><h4>Payment & Total</h4>'
    +'<div class="rv-d"><span>Method</span><span>'+pmText+'</span></div>'
    +(pmv==='GCash'?'<div class="rv-d"><span>GCash Ref</span><span>'+(G('gcashRef').value||'').trim()+'</span></div>':'')
    +(pmv==='Card'?'<div class="rv-d"><span>Card</span><span>•••• '+(G('cardNum').value||'').replace(/\s/g,'').slice(-4)+' ('+(G('cardName').value||'').trim()+')</span></div>':'')
    +(pmv==='BankTransfer'?'<div class="rv-d"><span>Bank Ref</span><span>'+(G('bankRef').value||'').trim()+'</span></div>':'')
    +'<div class="rv-d"><span>Subtotal</span><span>'+fmt(sub)+'</span></div>'
    +(disc>0?'<div class="rv-d"><span style="color:var(--green);">Discount ('+PROMOS[activePromo].label+')</span><span style="color:var(--green);">–'+fmt(disc)+'</span></div>':'')
    +(pts>0?'<div class="rv-d"><span style="color:var(--purple);">Points ('+activePoints+' pts)</span><span style="color:var(--purple);">–'+fmt(pts)+'</span></div>':'')
    +'<div class="rv-d"><span>'+(type==='pickup'?'Pick-Up':'Delivery Fee')+'</span><span>'+(fee===0?'Free':fmt(fee))+'</span></div></div>'
    +'<div class="rv-g"><span>Total Due</span><span>'+fmt(tot)+'</span></div>';
  openOv('revOv');
}

function doCheckout(){
  if(currentUser==='Guest') return showGuestBlock('place an order');
  if(!cart.length) return notify('Cart is empty.',true);
  var ds=G('delivSel'),dl=G('delivLoc'),pm=G('paySel');
  var type=ds?ds.value:'delivery', loc=dl?dl.value.trim():'', pmv=pm?pm.value:'Cash';
  if(type==='delivery'&&!loc) return notify('Enter delivery location.',true);
  var note=(G('orderNote').value||'').trim();
  var sub=cart.reduce(function(s,c){ return s+c.price*c.qty; },0);
  var disc=getPromoDiscount(sub), pts=getPointsDiscount(), fee=delivFee(), tot=Math.max(0,sub-disc-pts+fee);
  var id; do{ id=String(Math.floor(1000+Math.random()*9000)); } while(orders.find(function(o){ return o.id===id; }));
  var pmText=pm?pm.options[pm.selectedIndex].text:pmv;
  var now=new Date();
  var etaMins=(type==='pickup'?10:30);
  var etaTime=new Date(now.getTime()+etaMins*60000);
  var order={
    id:id, user:currentUser, stage:0,
    timeLeft:Math.ceil(STAGES[0].time*speedMult),
    type:type, location:loc, payment:pmv, paymentLabel:pmText,
    note:note,
    items:cart.map(function(i){ return i.name+' ('+i.color+(i.size?', '+i.size:'')+') ×'+i.qty; }),
    subtotal:sub, discount:disc, pointsDisc:pts, pointsUsed:activePoints, fee:fee, total:tot,
    promo:activePromo||'',
    gcashRef:pmv==='GCash'?(G('gcashRef').value||'').trim():'',
    cardLast4:pmv==='Card'?(G('cardNum').value||'').replace(/\s/g,'').slice(-4):'',
    cardName:pmv==='Card'?(G('cardName').value||'').trim():'',
    bankRef:pmv==='BankTransfer'?(G('bankRef').value||'').trim():'',
    date:now.toLocaleString('en-PH'),
    eta:etaTime.toLocaleTimeString('en-PH',{hour:'2-digit',minute:'2-digit'}),
    cartSnap:cart.map(function(c){ return {name:c.name,color:c.color,hex:c.hex||'#888',price:c.price,qty:c.qty,size:c.size||'',gender:c.gender||''}; })
  };
  orders.push(order); saveOrders();
  if(activePoints>0&&currentUser!=='Guest'){
    var ud=getUserData(currentUser);
    ud.pts=Math.max(0,(ud.pts||0)-activePoints);
    saveUserData(currentUser,ud);
    updateLoyaltyUI(ud.pts);
  }
  closeOv('revOv');
  cart=[]; activePromo=null; activePoints=0;
  ['promoIn','gcashRef','bankRef','cardNum','cardName','cardExp','cardCvv','orderNote','ptsIn'].forEach(function(id){ var el=G(id); if(el) el.value=''; });
  ['promoMsg','ptsMsg'].forEach(function(id){ var el=G(id); if(el) el.textContent=''; });
  ['gcashPanel','cardPanel','bankPanel'].forEach(function(id){ var el=G(id); if(el) el.style.display='none'; });
  var ps=G('paySel'); if(ps) ps.value='Cash';
  renderCart(); renderHistory();
  launchConfetti();
  notify('✔ Order placed! ID: #'+id);
  pushNotif('Order Placed! 🎉','Your order #'+id+' is now Pending. Est. arrival: '+order.eta);
  startTimer(id);
  currentTrackId=id;
  var ti=G('trackIn'); if(ti) ti.value=id;
  doTrack();
  var at=G('cfgAT'); if(at&&at.checked) switchTab('trackTab');
  setTimeout(function(){ addLoyaltyPoints(tot); },500);
}

// ══ CANCEL ORDER ══
function cancelOrder(id){
  var o=orders.find(function(x){ return x.id===id; });
  if(!o) return notify('Order not found.',true);
  if(o.stage!==0) return notify('Order can only be cancelled while Pending.',true);
  if(!confirm('Cancel order #'+id+'? This cannot be undone.')) return;
  if(timers[id]) clearInterval(timers[id]);
  orders=orders.filter(function(x){ return x.id!==id; });
  saveOrders();
  var tb=G('trackBox'); if(tb) tb.style.display='none';
  renderHistory();
  pushNotif('Order Cancelled','Order #'+id+' has been cancelled.');
  notify('Order #'+id+' cancelled.');
  currentTrackId='';
}

// ══ TIMER ══
function startTimer(id){
  if(timers[id]) clearInterval(timers[id]);
  timers[id]=setInterval(function(){
    var o=orders.find(function(x){ return x.id===id; });
    if(!o||o.stage>=3){ clearInterval(timers[id]); return; }
    if(o.timeLeft>0){ o.timeLeft--; }
    else{
      o.stage++;
      o.timeLeft=o.stage<3?Math.ceil(STAGES[o.stage].time*speedMult):0;
      pushNotif('Order Update 📦','Order #'+id+' is now: '+STAGES[o.stage].name);
    }
    saveOrders();
    var ti=G('trackIn'); if(ti&&ti.value===id) renderTracker(id);
    if(o.stage>=3){ clearInterval(timers[id]); renderHistory(); }
  },1000);
}

// ══ TRACK ══
function doTrack(){
  var ti=G('trackIn'); if(!ti) return;
  var id=ti.value.trim();
  if(!id) return notify('Enter an Order ID.',true);
  var o=orders.find(function(x){ return x.id===id; });
  if(!o){ notify('Order ID not found.',true); var tb=G('trackBox'); if(tb) tb.style.display='none'; return; }
  currentTrackId=id; renderTracker(id);
}

function renderTracker(id){
  var o=orders.find(function(x){ return x.id===id; }); if(!o) return;
  var s=STAGES[o.stage];
  var tb=G('trackBox'); if(tb) tb.style.display='block';
  G('trackSt').innerHTML='Status: <span style="color:var(--accent);">'+s.name+'</span>';
  G('progBar').style.width=s.prog+'%';
  G('trackTimer').textContent=o.stage>=3?'✔ Order Complete!':'Next update in: '+o.timeLeft+'s';
  var dots=''; STAGES.forEach(function(st,i){ dots+='<div class="sd'+(i<o.stage?' done':i===o.stage?' active':'')+'">'+st.name.split(' ')[0]+'</div>'; });
  G('stageDots').innerHTML=dots;
  var etab=G('etaBox');
  if(etab&&o.eta&&o.stage<3){ etab.style.display='block'; G('etaTime').textContent='Est. '+o.eta; }
  else if(etab) etab.style.display='none';
  G('trackDets').innerHTML='<span style="color:var(--text3);">Order </span><b>#'+o.id+'</b> · <span style="color:var(--text3);">Customer: </span>'+o.user+'<br>'
    +'<span style="color:var(--text3);">Items: </span>'+o.items.join(' | ')+'<br>'
    +(o.note?'<span style="color:var(--text3);">Note: </span>'+o.note+'<br>':'')
    +'<span style="color:var(--text3);">Delivery: </span>'+(o.type==='pickup'?'In-Store Pick-Up':'→ '+o.location)+' · '
    +'<span style="color:var(--text3);">Payment: </span>'+o.payment+'<br>'
    +'<span style="color:var(--text3);">Total: </span><b style="color:var(--accent);">'+fmt(o.total)+'</b>';
  var cb=G('trackCancelBtn'); if(cb) cb.style.display=o.stage===0?'block':'none';
  var rb=G('trackReceiptBtn'); if(rb) rb.style.display='block';
}

// ══ RECEIPT ══
function showReceipt(id){
  var o=orders.find(function(x){ return x.id===id; }); if(!o) return;
  var rows='';
  (o.cartSnap||[]).forEach(function(i){ rows+='<div class="rl"><span>'+i.name+' ('+i.color+(i.size?' · '+i.size:'')+') ×'+i.qty+'</span><span>'+fmt(i.price*i.qty)+'</span></div>'; });
  G('rcptBody').innerHTML='<div class="receipt">'
    +'<div class="rh">⌚ RY Prime Watches</div>'
    +'<div class="rl"><span>Order ID</span><span>#'+o.id+'</span></div>'
    +'<div class="rl"><span>Date</span><span>'+o.date+'</span></div>'
    +'<div class="rl"><span>Customer</span><span>'+o.user+'</span></div>'
    +'<div class="rl"><span>Payment</span><span>'+o.payment+'</span></div>'
    +(o.gcashRef?'<div class="rl"><span>GCash Ref</span><span>'+o.gcashRef+'</span></div>':'')
    +(o.cardLast4?'<div class="rl"><span>Card (last 4)</span><span>•••• '+o.cardLast4+'</span></div>':'')
    +(o.bankRef?'<div class="rl"><span>Bank Ref</span><span>'+o.bankRef+'</span></div>':'')
    +'<div class="rl"><span>Delivery</span><span>'+(o.type==='pickup'?'Pick-Up':'→ '+o.location)+'</span></div>'
    +(o.note?'<div class="rl"><span>Note</span><span>'+o.note+'</span></div>':'')
    +'<div class="rl"><span>Est. Arrival</span><span>'+(o.eta||'—')+'</span></div>'
    +'<hr style="border:none;border-top:1px dashed #ddd;margin:10px 0;">'
    +rows
    +'<hr style="border:none;border-top:1px dashed #ddd;margin:10px 0;">'
    +'<div class="rl"><span>Subtotal</span><span>'+fmt(o.subtotal)+'</span></div>'
    +(o.discount>0?'<div class="rl" style="color:var(--green);"><span>Discount ('+o.promo+')</span><span>–'+fmt(o.discount)+'</span></div>':'')
    +((o.pointsDisc||0)>0?'<div class="rl" style="color:var(--purple);"><span>Points ('+o.pointsUsed+' pts)</span><span>–'+fmt(o.pointsDisc)+'</span></div>':'')
    +'<div class="rl"><span>Delivery Fee</span><span>'+(o.fee===0?'Free':fmt(o.fee))+'</span></div>'
    +'<div class="rl total"><span>TOTAL</span><span>'+fmt(o.total)+'</span></div>'
    +'<div style="text-align:center;margin-top:14px;font-size:11px;color:#999;letter-spacing:1px;">Thank you for choosing RY Prime Watches</div>'
    +'</div>';
  openOv('rcptOv');
}
function printReceipt(){ window.print(); }

// ══ HISTORY ══
function renderHistory(){
  var el=G('histList'); if(!el) return;
  var list=orders.filter(function(o){ return o.user===currentUser; }).slice().reverse();
  if(!list.length){ el.innerHTML='<div class="empty-state"><div class="ei">📋</div><p>No orders yet.<br>Start shopping!</p></div>'; return; }
  var cls=['bp','bpr','brd','bd'], html='';
  list.forEach(function(o,i){
    html+='<div class="oh-item">'
      +'<div class="oh-hd" id="ohh'+i+'" onclick="togHistory('+i+')">'
        +'<div><span class="oh-id">#'+o.id+'</span> &nbsp;<span class="badge '+cls[o.stage]+'">'+STAGES[o.stage].name+'</span></div>'
        +'<div style="display:flex;align-items:center;gap:12px;"><span style="color:var(--accent);font-size:13px;font-weight:700;">'+fmt(o.total)+'</span><span class="oh-date">'+o.date+'</span><span class="oh-arr">▼</span></div>'
      +'</div>'
      +'<div class="oh-body" id="ohb'+i+'">'
        +'<b>Items:</b> '+o.items.join(', ')+'<br>'
        +'<b>Delivery:</b> '+(o.type==='pickup'?'In-Store Pick-Up':'Delivery → '+o.location)+'<br>'
        +'<b>Payment:</b> '+o.payment+'<br>'
        +(o.note?'<b>Note:</b> '+o.note+'<br>':'')
        +(o.discount>0?'<b style="color:var(--green);">Discount:</b> <span style="color:var(--green);">–'+fmt(o.discount)+' ('+o.promo+')</span><br>':'')
        +((o.pointsDisc||0)>0?'<b style="color:var(--purple);">Points:</b> <span style="color:var(--purple);">–'+fmt(o.pointsDisc)+' ('+o.pointsUsed+' pts)</span><br>':'')
        +'<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">'
          +'<button class="btn-sm btn-secondary" onclick="showReceipt(\''+o.id+'\')" style="width:auto;">🧾 Receipt</button>'
          +'<button class="btn-sm" onclick="reorder(\''+o.id+'\')" style="width:auto;font-size:11px;padding:6px 12px;">🔄 Reorder</button>'
          +(o.stage===0?'<button class="btn-sm btn-danger" onclick="cancelOrder(\''+o.id+'\')" style="width:auto;border:1px solid rgba(192,57,43,0.3);">✕ Cancel</button>':'')
          +(o.stage>=3?'<button class="btn-sm btn-teal" onclick="openReviewProdFromOrder(\''+o.id+'\')" style="width:auto;font-size:11px;padding:6px 12px;">⭐ Watch Review</button>':'')
          +(o.stage>=3?'<button class="btn-sm btn-purple" onclick="openOrderRating(\''+o.id+'\')" style="width:auto;font-size:11px;padding:6px 12px;background:var(--purple);">🎯 Rate Experience</button>':'')
          +(o.stage>=1?'<button class="btn-sm btn-danger" onclick="openDispute(\''+o.id+'\')" style="width:auto;font-size:11px;padding:6px 12px;border:1px solid rgba(192,57,43,0.3);">🚨 Report Issue</button>':'')
          +'<button class="btn-sm btn-secondary" onclick="trackOrder(\''+o.id+'\')" style="width:auto;font-size:11px;padding:6px 12px;">📦 Track</button>'
        +'</div>'
      +'</div>'
      +'</div>';
  });
  el.innerHTML=html;
}
function togHistory(i){ var h=G('ohh'+i),b=G('ohb'+i); if(h) h.classList.toggle('open'); if(b) b.classList.toggle('open'); }
function trackOrder(id){ switchTab('trackTab'); G('trackIn').value=id; doTrack(); }

function reorder(oid){
  var o=orders.find(function(x){ return x.id===oid; });
  if(!o||!o.cartSnap) return notify('Cannot reorder.',true);
  var added=0;
  o.cartSnap.forEach(function(item){
    var pi=PRODUCTS.findIndex(function(p){ return p.name===item.name; });
    if(pi===-1) return;
    var ci=PRODUCTS[pi].colors.findIndex(function(c){ return c.label===item.color; });
    if(ci===-1) ci=0;
    var col=PRODUCTS[pi].colors[ci];
    var si=SIZES_ALL.findIndex(function(s){ return s.mm===item.size; });
    if(si===-1) si=0;
    selSize[pi]=si;
    var existing=cart.find(function(c){ return c.pi===pi&&c.color===col.label&&c.size===SIZES_ALL[si].mm; });
    if(existing){ existing.qty+=item.qty; }
    else{ cart.push({id:Date.now()+'_'+Math.random().toString(36).slice(2),pi:pi,name:PRODUCTS[pi].name,price:PRODUCTS[pi].price,color:col.label,hex:col.hex,img:col.img,qty:item.qty,size:SIZES_ALL[si].mm,gender:PRODUCTS[pi].sizeCategory}); }
    added++;
  });
  if(added>0){ renderCart(); switchTab('cartTab'); notify('🔄 '+added+' item'+(added>1?'s':'')+' re-added to cart!'); }
}

// ══ PROFILE ══
function renderProfile(){
  G('profileName').textContent=currentUser;
  var ud=getUserData(currentUser);
  G('profileJoined').textContent='Member since '+ud.joined;
  var pts=ud.pts||0;
  G('profilePts').textContent='⭐ '+pts+' Loyalty Points · '+getLoyaltyTier(pts).name;
  // Profile pic
  updateProfilePicUI(ud.profilePic||null);
  // Gender badge
  var pgb=G('profileGenderBadge'); if(pgb) pgb.innerHTML=genderBadgeHtml(ud.gender||'other');
  // Gender buttons state
  var g=ud.gender||'other';
  ['male','female','other'].forEach(function(x){
    var b=G('pgBtn-'+x); if(!b) return;
    b.className='gender-btn'+(g===x?' active'+(g==='male'?' active-male':g==='female'?' active-female':''):'');
  });
  var myOrders=orders.filter(function(o){ return o.user===currentUser; });
  var spent=myOrders.reduce(function(s,o){ return s+o.total; },0);
  var done=myOrders.filter(function(o){ return o.stage===3; }).length;
  G('profileStats').innerHTML=
    '<div class="profile-stat"><div class="profile-stat-num">'+myOrders.length+'</div><div class="profile-stat-lbl">Orders</div></div>'
    +'<div class="profile-stat"><div class="profile-stat-num" style="font-size:14px;">'+fmt(spent)+'</div><div class="profile-stat-lbl">Total Spent</div></div>'
    +'<div class="profile-stat"><div class="profile-stat-num">'+done+'</div><div class="profile-stat-lbl">Completed</div></div>'
    +'<div class="profile-stat"><div class="profile-stat-num">'+wishlist.length+'</div><div class="profile-stat-lbl">Wishlist</div></div>';
  var tier=getLoyaltyTier(pts);
  var tierIdx=LOYALTY_TIERS.indexOf(tier);
  var nextTier=LOYALTY_TIERS[tierIdx+1];
  G('loyaltyTier').textContent=tier.name;
  if(nextTier){
    var progress=Math.min(100,Math.round(((pts-tier.min)/(nextTier.min-tier.min))*100));
    G('loyaltyFill').style.width=progress+'%';
    G('loyaltyNext').textContent=pts+' pts · '+(nextTier.min-pts)+' pts until '+nextTier.name;
  } else {
    G('loyaltyFill').style.width='100%';
    G('loyaltyNext').textContent='🏆 You\'ve reached the highest tier!';
  }
}

// ══ STAR REVIEWS ══
function openReviewProd(pi){
  if(currentUser==='Guest') return notify('Sign in to leave a review.',true);
  reviewingProdIdx=pi; pendingRating=0;
  G('reviewProdName').textContent=PRODUCTS[pi].name;
  var rt=G('reviewText'); if(rt) rt.value='';
  G('ratingHint').textContent='Tap a star to rate';
  updateStarInput(0);
  openOv('reviewProdOv');
}
function openReviewProdFromOrder(oid){
  var o=orders.find(function(x){ return x.id===oid; });
  if(!o||!o.cartSnap||!o.cartSnap.length) return notify('Order not found.',true);
  var seen={},uniqueItems=[];
  o.cartSnap.forEach(function(i){ if(!seen[i.name]){ seen[i.name]=true; uniqueItems.push(i); } });
  if(uniqueItems.length===1){
    var pi=PRODUCTS.findIndex(function(p){ return p.name===uniqueItems[0].name; });
    if(pi===-1) return notify('Product not found.',true);
    openReviewProd(pi);
  } else {
    var title=G('wishOvTitle'); if(title) title.textContent='⭐ Select Watch to Review';
    var html='<p style="font-size:13px;color:var(--text3);margin-bottom:14px;">Which watch from order <b style="color:var(--accent);">#'+oid+'</b> would you like to review?</p>';
    uniqueItems.forEach(function(item){
      var pi=PRODUCTS.findIndex(function(p){ return p.name===item.name; });
      if(pi===-1) return;
      var ci=PRODUCTS[pi].colors.findIndex(function(c){ return c.label===item.color; });
      if(ci===-1) ci=0;
      var col=PRODUCTS[pi].colors[ci];
      var er=ratings[pi]?(ratings[pi].find(function(r){ return r.user===currentUser; })||null):null;
      html+='<div class="wish-item" style="cursor:pointer;" onclick="closeOv(\'wishOv\');openReviewProd('+pi+')">'
        +'<img class="wish-img" src="'+col.img+'" onerror="this.src=\'https://placehold.co/50x50/f0ebe4/c96a2a?text=W\'">'
        +'<div class="wish-info"><div class="wn">'+item.name+'</div><div class="wc">'+item.color+(item.size?' · <b>'+item.size+'</b>':'')+(er?' · '+renderStars(er.rating)+' (reviewed)':'')+'</div></div>'
        +'<div style="font-size:22px;padding-right:4px;color:#d97706;">'+(er?'★':'☆')+'</div>'
        +'</div>';
    });
    G('wishBody').innerHTML=html; openOv('wishOv');
  }
}
function setRating(r){ pendingRating=r; updateStarInput(r); var rh=G('ratingHint'); if(rh) rh.textContent=STAR_LABELS[r]||''; }
function updateStarInput(r){
  var si=G('starInput'); if(!si) return;
  si.querySelectorAll('span').forEach(function(s,i){ s.textContent=i<r?'★':'☆'; s.style.color=i<r?'#d97706':'#c4b8a8'; s.style.fontSize=i<r?'28px':'24px'; });
}
function submitReview(){
  if(!pendingRating) return notify('Please select a star rating.',true);
  var pi=reviewingProdIdx;
  if(!ratings[pi]) ratings[pi]=[];
  ratings[pi]=ratings[pi].filter(function(r){ return r.user!==currentUser; });
  var rt=G('reviewText');
  ratings[pi].push({user:currentUser,rating:pendingRating,text:rt?rt.value.trim():'',date:new Date().toLocaleDateString('en-PH')});
  saveRatings(); closeOv('reviewProdOv');
  notify('⭐ Review submitted for '+PRODUCTS[pi].name+'!');
  renderProducts();
}

// ══ ORDER RATING ══
var orRatings={speed:0,pack:0,service:0,accuracy:0};
var currentRatingOrderId='';
var orderRatings={};
try{ orderRatings=JSON.parse(localStorage.getItem('ryw_orderratings')||'{}'); }catch(e){ orderRatings={}; }
function saveOrderRatings(){ localStorage.setItem('ryw_orderratings',JSON.stringify(orderRatings)); }

function openOrderRating(oid){
  var o=orders.find(function(x){ return x.id===oid; });
  if(!o) return notify('Order not found.',true);
  currentRatingOrderId=oid;
  G('orOrderLabel').textContent='Order #'+oid+' · '+o.date;
  orRatings={speed:0,pack:0,service:0,accuracy:0};
  var ex=orderRatings[oid];
  if(ex){
    orRatings=Object.assign({},ex);
    orRate('speed',ex.speed||0,true);
    orRate('pack',ex.pack||0,true);
    orRate('service',ex.service||0,true);
    orRate('accuracy',ex.accuracy||0,true);
  } else {
    ['orSpeed','orPack','orService','orAccuracy'].forEach(function(id){
      var el=G(id); if(!el) return;
      el.querySelectorAll('span').forEach(function(s){ s.textContent='☆'; s.style.color='#c4b8a8'; s.style.fontSize='22px'; });
    });
    G('orOverallWrap').style.display='none';
  }
  var cm=G('orComment'); if(cm) cm.value=ex?ex.comment||'':'';
  openOv('orderRatingOv');
}

function orRate(cat,val,silent){
  orRatings[cat]=val;
  var idMap={speed:'orSpeed',pack:'orPack',service:'orService',accuracy:'orAccuracy'};
  var el=G(idMap[cat]); if(!el) return;
  el.querySelectorAll('span').forEach(function(s,i){
    s.textContent=i<val?'★':'☆';
    s.style.color=i<val?'#d97706':'#c4b8a8';
    s.style.fontSize=i<val?'24px':'22px';
  });
  var vals=[orRatings.speed,orRatings.pack,orRatings.service,orRatings.accuracy].filter(function(v){ return v>0; });
  if(vals.length>0){
    var avg=vals.reduce(function(a,b){ return a+b; },0)/vals.length;
    var rounded=Math.round(avg*10)/10;
    G('orOverallWrap').style.display='flex';
    G('orOverallScore').textContent=rounded.toFixed(1);
    var fullStars=Math.floor(avg), starHtml='';
    for(var i=1;i<=5;i++) starHtml+='<span style="color:'+(i<=fullStars?'#d97706':'#c4b8a8')+';">★</span>';
    G('orOverallStars').innerHTML=starHtml;
    var lbl=avg>=4.5?'Excellent':avg>=3.5?'Great':avg>=2.5?'Good':avg>=1.5?'Fair':'Poor';
    G('orOverallLabel').textContent=lbl;
  }
}

function submitOrderRating(){
  var filled=[orRatings.speed,orRatings.pack,orRatings.service,orRatings.accuracy].filter(function(v){ return v>0; });
  if(filled.length<4) return notify('Please rate all 4 categories.',true);
  var avg=(orRatings.speed+orRatings.pack+orRatings.service+orRatings.accuracy)/4;
  orderRatings[currentRatingOrderId]={
    speed:orRatings.speed, pack:orRatings.pack, service:orRatings.service, accuracy:orRatings.accuracy,
    overall:Math.round(avg*10)/10,
    comment:(G('orComment').value||'').trim(),
    user:currentUser,
    date:new Date().toLocaleDateString('en-PH')
  };
  saveOrderRatings();
  closeOv('orderRatingOv');
  notify('🎯 Experience feedback submitted! Thank you.');
  pushNotif('Thanks for your feedback!','Your experience rating for order #'+currentRatingOrderId+' has been recorded.');
}

// ══ DISPUTE ══
var disputes={};
try{ disputes=JSON.parse(localStorage.getItem('ryw_disputes')||'{}'); }catch(e){ disputes={}; }
function saveDisputes(){ localStorage.setItem('ryw_disputes',JSON.stringify(disputes)); }
var currentDisputeOrderId='', selectedDisputeType='';
var DISPUTE_TYPE_LABELS={wrong_item:'Wrong Item Received',damaged:'Item Arrived Damaged',missing:'Item Missing from Order',late_delivery:'Late / Delayed Delivery',payment_issue:'Payment Problem',other:'Other Issue'};

function openDispute(oid){
  var o=orders.find(function(x){ return x.id===oid; });
  if(!o) return notify('Order not found.',true);
  currentDisputeOrderId=oid; selectedDisputeType='';
  G('dpOrderLabel').textContent='Order #'+oid+' · '+o.items.join(', ');
  var dd=G('dpDesc'); if(dd) dd.value='';
  ['dt-wrong','dt-damaged','dt-missing','dt-late','dt-payment','dt-other'].forEach(function(id){ var el=G(id); if(el) el.classList.remove('sel'); });
  var ex=disputes[oid];
  var ew=G('dpExistingWrap');
  if(ex){
    ew.style.display='block';
    var statusHtml='<span class="dispute-status ds-'+ex.status+'">'+(ex.status==='open'?'🔴 Open':ex.status==='review'?'🟡 Under Review':'🟢 Resolved')+'</span>';
    G('dpExistingInfo').innerHTML='<b>Type:</b> '+DISPUTE_TYPE_LABELS[ex.type]+'<br><b>Filed:</b> '+ex.date+'<br><b>Status:</b> '+statusHtml+(ex.adminReply?'<br><b>Admin Reply:</b> <span style="color:var(--teal);">'+ex.adminReply+'</span>':'');
    G('dpSubmitBtn').textContent='Update Dispute';
  } else {
    if(ew) ew.style.display='none';
    G('dpSubmitBtn').textContent='Submit Dispute';
  }
  openOv('disputeOv');
}

function selectDisputeType(type){
  selectedDisputeType=type;
  ['dt-wrong','dt-damaged','dt-missing','dt-late','dt-payment','dt-other'].forEach(function(id){ var el=G(id); if(el) el.classList.remove('sel'); });
  var map={wrong_item:'dt-wrong',damaged:'dt-damaged',missing:'dt-missing',late_delivery:'dt-late',payment_issue:'dt-payment',other:'dt-other'};
  var el=G(map[type]); if(el) el.classList.add('sel');
}

function submitDispute(){
  if(!selectedDisputeType) return notify('Please select what went wrong.',true);
  var desc=(G('dpDesc').value||'').trim();
  if(!desc) return notify('Please describe the issue.',true);
  var isUpdate=!!disputes[currentDisputeOrderId];
  disputes[currentDisputeOrderId]={orderId:currentDisputeOrderId,user:currentUser,type:selectedDisputeType,desc:desc,status:isUpdate?disputes[currentDisputeOrderId].status:'open',adminReply:isUpdate?disputes[currentDisputeOrderId].adminReply||'':'',date:isUpdate?disputes[currentDisputeOrderId].date:new Date().toLocaleDateString('en-PH'),updatedDate:new Date().toLocaleDateString('en-PH')};
  saveDisputes();
  closeOv('disputeOv');
  if(isUpdate){ notify('✔ Dispute updated for order #'+currentDisputeOrderId+'.'); }
  else{ notify('🚨 Dispute filed for order #'+currentDisputeOrderId+'. We\'ll review it shortly.'); pushNotif('Dispute Filed','Your issue with order #'+currentDisputeOrderId+' has been logged. Admin will review soon.'); }
}

// ══ CONFETTI ══
function launchConfetti(){
  var canvas=G('confetti-canvas'); if(!canvas) return;
  canvas.style.display='block';
  canvas.width=window.innerWidth; canvas.height=window.innerHeight;
  var ctx=canvas.getContext('2d');
  var colors=['#c96a2a','#2a7a7a','#2d6e4e','#e07a3a','#ffd700','#ff6b6b','#74c0fc'];
  var particles=[];
  for(var i=0;i<120;i++) particles.push({x:Math.random()*canvas.width,y:-20,w:8+Math.random()*8,h:5+Math.random()*5,color:colors[Math.floor(Math.random()*colors.length)],vx:(Math.random()-0.5)*4,vy:3+Math.random()*4,rot:Math.random()*360,rotV:(Math.random()-0.5)*10,opacity:1});
  var frame=0;
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(function(p){ p.x+=p.vx; p.y+=p.vy; p.rot+=p.rotV; if(frame>60) p.opacity=Math.max(0,p.opacity-0.015); ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180); ctx.globalAlpha=p.opacity; ctx.fillStyle=p.color; ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore(); });
    frame++;
    if(frame<140) requestAnimationFrame(draw);
    else{ canvas.style.display='none'; ctx.clearRect(0,0,canvas.width,canvas.height); }
  }
  draw();
}

// ══ HELP ══
function openHelp(){
  var fl=G('faqList'); if(!fl) return;
  var html='';
  FAQS.forEach(function(f,i){
    html+='<div class="fq-item"><div class="fq-q" id="fqq'+i+'" onclick="togFaq('+i+')">'
      +'<span>'+f.q+'</span><span class="fq-arr">▼</span></div>'
      +'<div class="fq-a" id="fqa'+i+'">'+f.a+'</div></div>';
  });
  fl.innerHTML=html; openOv('helpOv');
}
function togFaq(i){ var q=G('fqq'+i),a=G('fqa'+i); if(q) q.classList.toggle('open'); if(a) a.classList.toggle('open'); }

// ══ SETTINGS ══
function openSettings(){ openOv('settOv'); var dm=G('cfgDM'); if(dm) dm.checked=darkMode; }
function applySpeed(val){ speedMult=val==='fast'?0.5:val==='slow'?2:1; }
function toggleAN(on){ document.body.classList.toggle('no-anim',!on); }
function saveSettings(){ var spd=G('cfgSpd'); if(spd) applySpeed(spd.value); notify('Settings saved.'); closeOv('settOv'); }

// ══ ADMIN ACCOUNT (username/password) ══
// Default admin credentials: username = "admin", password = "admin2077"
// These are stored as SHA-256 hashes
var ADMIN_CREDENTIALS = {
  username: 'admin',
  passwordHash: '' // will be set on init
};
var adminLoggedIn = false;
var adminUsername = '';
var admDisputeFilter = 'all';
var admCurrentTab = 'orders';

(async function initAdminCreds(){
  ADMIN_CREDENTIALS.passwordHash = await sha256('admin2077');
})();

function openAdminAuth(){
  if(adminLoggedIn){ openAdmin(); return; }
  var eu=G('admLoginU'), ep=G('admLoginP'), err=G('admLoginErr');
  if(eu) eu.value='';
  if(ep) ep.value='';
  if(err) err.textContent='';
  openOv('admLoginOv');
}

async function doAdminLogin(){
  var u=(G('admLoginU').value||'').trim();
  var p=(G('admLoginP').value||'').trim();
  var err=G('admLoginErr');
  if(!u||!p){ err.textContent='Please enter username and password.'; return; }
  if(u!==ADMIN_CREDENTIALS.username){ err.textContent='Admin account not found.'; return; }
  var hash=await sha256(p);
  if(hash!==ADMIN_CREDENTIALS.passwordHash){ err.textContent='Incorrect password. Please try again.'; return; }
  adminLoggedIn=true; adminUsername=u;
  closeOv('admLoginOv');
  G('admLoginU').value=''; G('admLoginP').value='';
  openAdmin();
}

function adminLogout(){
  adminLoggedIn=false; adminUsername='';
  closeOv('admOv');
  notify('Admin signed out.');
}

// ══ ADMIN TAB SWITCH ══
function admSwitchTab(tab){
  admCurrentTab=tab;
  ['orders','ratings','disputes','users'].forEach(function(t){
    var btn=G('admTab-'+t), panel=G('admPanel-'+t);
    if(btn){ btn.style.background=t===tab?'var(--accent)':'var(--surface2)'; btn.style.color=t===tab?'#fff':'var(--text2)'; btn.style.fontWeight=t===tab?'600':'500'; }
    if(panel) panel.style.display=t===tab?'block':'none';
  });
  if(tab==='ratings') renderAdminRatings();
  if(tab==='disputes') renderAdminDisputes();
  if(tab==='users') renderAdminUsers();
}

// ══ ADMIN DASHBOARD ══
function openAdmin(){
  var total=orders.length, done=orders.filter(function(o){ return o.stage===3; }).length;
  var inP=total-done, rev=orders.reduce(function(s,o){ return s+(o.total||0); },0);
  var users=getUsers();
  var rKeys=Object.keys(orderRatings);
  var dKeys=Object.keys(disputes).filter(function(k){ return disputes[k].status!=='resolved'; });

  G('admTotal').textContent=total;
  G('admRev').textContent=fmt(rev);
  G('admDone').textContent=done;
  G('admPend').textContent=inP;
  G('admUsers').textContent=users.length;
  G('admDisputes').textContent=dKeys.length;
  G('admRatingsCount').textContent=rKeys.length;
  var logAs=G('admLoggedAs'); if(logAs) logAs.textContent='Signed in as: '+adminUsername+' · Full Access';

  // Avg score
  if(rKeys.length){
    var sum=0,cnt=0;
    rKeys.forEach(function(k){ var r=orderRatings[k]; if(r&&r.overall){ sum+=r.overall; cnt++; } });
    G('admAvgScore').textContent=cnt>0?(sum/cnt).toFixed(1):'—';
  } else { G('admAvgScore').textContent='—'; }

  // Orders table
  var cls=['bp','bpr','brd','bd'], rows='';
  if(orders.length){
    orders.slice().reverse().forEach(function(o){
      rows+='<tr>'
        +'<td style="color:var(--accent);font-weight:700;">#'+o.id+'</td><td>'+o.user+'</td>'
        +'<td style="max-width:150px;word-break:break-word;">'+(o.items||[]).join(', ')+'</td>'
        +'<td>'+(o.type==='pickup'?'Pick-Up':'→ '+(o.location||''))+'</td><td>'+o.payment+'</td>'
        +'<td style="color:var(--accent);font-weight:600;">'+fmt(o.total||0)+'</td>'
        +'<td style="font-size:11px;color:var(--text3);">'+(o.date||'')+'</td>'
        +'<td><span class="badge '+cls[o.stage]+'">'+STAGES[o.stage].name+'</span></td>'
        +'<td><div style="display:flex;gap:4px;flex-wrap:wrap;">'
          +(o.stage<3?'<button class="btn-sm btn-teal" onclick="adminAdvance(\''+o.id+'\')" style="margin-top:0;padding:4px 8px;font-size:10px;">▶</button>':'')
          +(o.stage>0?'<button class="btn-sm btn-secondary" onclick="adminRevert(\''+o.id+'\')" style="margin-top:0;padding:4px 8px;font-size:10px;">◀</button>':'')
          +'<button class="btn-sm btn-secondary" onclick="showReceipt(\''+o.id+'\')" style="margin-top:0;padding:4px 8px;font-size:10px;">🧾</button>'
        +'</div></td></tr>';
    });
  } else { rows='<tr><td colspan="9" style="color:var(--text3);text-align:center;padding:24px;">No orders yet.</td></tr>'; }
  G('admTable').innerHTML='<table class="at"><thead><tr><th>ID</th><th>User</th><th>Items</th><th>Delivery</th><th>Payment</th><th>Total</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>'+rows+'</tbody></table>';

  admSwitchTab(admCurrentTab||'orders');
  openOv('admOv');
}

// ══ ADMIN RATINGS PANEL ══
function renderAdminRatings(){
  var el=G('admRatingsList'); if(!el) return;
  var rKeys=Object.keys(orderRatings);
  var avgEl=G('admRatingsPanelAvg');

  if(!rKeys.length){
    el.innerHTML='<div style="text-align:center;padding:32px;color:var(--text3);font-size:13px;">🎯 No experience ratings submitted yet.</div>';
    if(avgEl) avgEl.textContent='—';
    return;
  }

  var sum=0,cnt=0;
  rKeys.forEach(function(k){ var r=orderRatings[k]; if(r&&r.overall){ sum+=r.overall; cnt++; } });
  if(avgEl) avgEl.textContent=cnt>0?(sum/cnt).toFixed(1)+'★':'—';

  var html='';
  rKeys.slice().reverse().forEach(function(oid){
    var r=orderRatings[oid];
    if(!r) return;
    var overall=r.overall||0;
    var scoreColor=overall>=4?'var(--green)':overall>=3?'var(--teal)':overall>=2?'var(--accent)':'var(--red)';
    var scoreLabel=overall>=4.5?'Excellent':overall>=3.5?'Great':overall>=2.5?'Good':overall>=1.5?'Fair':'Poor';
    var hasReply=!!(r.adminReply&&r.adminReply.trim());

    html+='<div class="adm-rating-card" id="adm-rating-'+oid+'">'
      +'<div class="adm-rating-head">'
        +'<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">'
          +'<div style="width:38px;height:38px;border-radius:10px;background:var(--surface3);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">🎯</div>'
          +'<div style="min-width:0;">'
            +'<div style="font-weight:700;font-size:14px;color:var(--text);">Order #'+oid+'</div>'
            +'<div style="font-size:11px;color:var(--text3);">by <b>'+r.user+'</b> · '+r.date+'</div>'
          +'</div>'
        +'</div>'
        +'<div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">'
          +(hasReply?'<span style="font-size:10px;background:var(--teal-soft);color:var(--teal);border:1px solid rgba(42,122,122,0.2);border-radius:20px;padding:3px 8px;font-weight:700;">✔ Replied</span>':'')
          +'<div style="text-align:center;min-width:52px;"><div style="font-size:20px;font-weight:800;color:'+scoreColor+';">'+overall.toFixed(1)+'</div><div style="font-size:9px;color:'+scoreColor+';font-weight:700;text-transform:uppercase;">'+scoreLabel+'</div></div>'
        +'</div>'
      +'</div>'
      +'<div class="adm-rating-cats">'
        +'<div class="adm-rating-cat"><span>⚡ Speed</span><span class="adm-cat-stars">'+renderMiniStars(r.speed)+'</span></div>'
        +'<div class="adm-rating-cat"><span>📦 Packaging</span><span class="adm-cat-stars">'+renderMiniStars(r.pack)+'</span></div>'
        +'<div class="adm-rating-cat"><span>🤝 Service</span><span class="adm-cat-stars">'+renderMiniStars(r.service)+'</span></div>'
        +'<div class="adm-rating-cat"><span>✅ Accuracy</span><span class="adm-cat-stars">'+renderMiniStars(r.accuracy)+'</span></div>'
      +'</div>'
      +(r.comment?'<div class="adm-rating-comment"><span style="font-size:11px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;">Customer Comment</span><div style="margin-top:5px;font-size:13px;color:var(--text2);line-height:1.6;font-style:italic;">"'+r.comment+'"</div></div>':'')
      +(hasReply?'<div class="adm-rating-existing-reply"><span style="font-size:11px;font-weight:700;color:var(--teal);text-transform:uppercase;letter-spacing:0.5px;">🛡️ Admin Reply</span><div style="margin-top:5px;font-size:13px;color:var(--text2);line-height:1.6;">'+r.adminReply+'</div></div>':'')
      +'<div class="adm-rating-reply-row">'
        +'<input id="admRatingReply_'+oid+'" placeholder="Type a reply to this customer…" style="margin-top:0;font-size:12px;padding:8px 10px;flex:1;" value="'+(r.adminReply||'')+'"/>'
        +'<button class="btn-sm btn-teal" onclick="admSendRatingReply(\''+oid+'\')" style="margin-top:0;padding:8px 14px;font-size:12px;flex:0 0 auto;">Send Reply</button>'
      +'</div>'
    +'</div>';
  });
  el.innerHTML=html;
}

function renderMiniStars(val){
  var s='';
  for(var i=1;i<=5;i++) s+='<span style="color:'+(i<=(val||0)?'#d97706':'#c4b8a8')+';">★</span>';
  return s;
}

function admSendRatingReply(oid){
  var el=G('admRatingReply_'+oid); if(!el) return;
  var reply=(el.value||'').trim();
  if(!reply) return notify('Please type a reply first.',true);
  if(!orderRatings[oid]) return notify('Rating not found.',true);
  orderRatings[oid].adminReply=reply;
  orderRatings[oid].adminReplyDate=new Date().toLocaleDateString('en-PH');
  saveOrderRatings();
  pushNotif('Admin replied to your feedback','Re: Order #'+oid+' — "'+reply.substring(0,60)+(reply.length>60?'…':'')+'"');
  notify('✔ Reply sent to customer for order #'+oid);
  renderAdminRatings();
}

// ══ ADMIN DISPUTES PANEL ══
function admFilterDispute(filter){
  admDisputeFilter=filter;
  ['all','open','review','resolved'].forEach(function(f){
    var btn=G('dfilter-'+f);
    if(btn){ btn.style.background=f===filter?'var(--accent)':''; btn.style.color=f===filter?'#fff':''; btn.className=f===filter?'btn-sm':'btn-sm btn-secondary'; }
  });
  renderAdminDisputes();
}

function renderAdminDisputes(){
  var el=G('admDisputesList'); if(!el) return;
  var dKeys=Object.keys(disputes);
  var filtered=dKeys.filter(function(k){ return admDisputeFilter==='all'||disputes[k].status===admDisputeFilter; });

  if(!filtered.length){
    el.innerHTML='<div style="text-align:center;padding:32px;color:var(--text3);font-size:13px;">'+(admDisputeFilter==='all'?'✅ No disputes filed.':'No '+admDisputeFilter+' disputes.')+'</div>';
    return;
  }

  var html='';
  filtered.slice().reverse().forEach(function(oid){
    var d=disputes[oid];
    var scls=d.status==='open'?'ds-open':d.status==='review'?'ds-review':'ds-resolved';
    var statusLabel=d.status==='open'?'🔴 Open':d.status==='review'?'🟡 Under Review':'🟢 Resolved';
    html+='<div class="adm-dispute">'
      +'<div class="adm-dispute-head">'
        +'<div style="display:flex;align-items:center;gap:8px;">'
          +'<div style="width:34px;height:34px;background:var(--red-soft);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">⚠️</div>'
          +'<div><span class="adm-dispute-id">Order #'+oid+'</span><div style="font-size:11px;color:var(--text3);margin-top:1px;">by <b>'+d.user+'</b> · Filed: '+d.date+'</div></div>'
        +'</div>'
        +'<span class="dispute-status '+scls+'">'+statusLabel+'</span>'
      +'</div>'
      +'<div class="adm-dispute-body">'
        +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">'
          +'<span style="font-size:11px;background:var(--surface3);border:1px solid var(--border2);border-radius:6px;padding:3px 9px;font-weight:600;color:var(--text2);">'+DISPUTE_TYPE_LABELS[d.type]+'</span>'
        +'</div>'
        +'<div style="font-size:13px;color:var(--text2);line-height:1.7;"><b>Issue:</b> '+d.desc+'</div>'
        +(d.adminReply?'<div style="margin-top:8px;padding:9px 12px;background:var(--teal-soft);border:1px solid rgba(42,122,122,0.2);border-radius:var(--radius-sm);"><div style="font-size:11px;font-weight:700;color:var(--teal);margin-bottom:3px;">🛡️ Admin Reply</div><div style="font-size:13px;color:var(--text2);">'+d.adminReply+'</div></div>':'')
      +'</div>'
      +'<div class="adm-dispute-reply">'
        +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">'
          +(d.status!=='resolved'?'<button class="btn-sm btn-teal" onclick="admDisputeStatus(\''+oid+'\',\'review\')" style="margin-top:0;padding:5px 10px;font-size:11px;">🟡 Mark Review</button>':'')
          +(d.status!=='resolved'?'<button class="btn-sm btn-green" onclick="admDisputeStatus(\''+oid+'\',\'resolved\')" style="margin-top:0;padding:5px 10px;font-size:11px;background:var(--green);">🟢 Resolve</button>':'')
          +(d.status==='resolved'?'<button class="btn-sm btn-secondary" onclick="admDisputeStatus(\''+oid+'\',\'open\')" style="margin-top:0;padding:5px 10px;font-size:11px;">🔴 Reopen</button>':'')
        +'</div>'
        +'<div style="display:flex;gap:6px;">'
          +'<input id="admReply_'+oid+'" placeholder="Type reply to customer…" style="margin-top:0;font-size:12px;padding:8px 10px;flex:1;" value="'+(d.adminReply||'')+'"/>'
          +'<button class="btn-sm btn-secondary" onclick="admSendReply(\''+oid+'\')" style="margin-top:0;padding:8px 12px;font-size:11px;flex:0 0 auto;">Send</button>'
        +'</div>'
      +'</div>'
    +'</div>';
  });
  el.innerHTML=html;
}

// ══ ADMIN USERS PANEL ══
function renderAdminUsers(){
  var el=G('admUsersList'); if(!el) return;
  var users=getUsers();
  if(!users.length){ el.innerHTML='<div style="text-align:center;padding:24px;color:var(--text3);">No registered accounts.</div>'; return; }
  var html='<div style="overflow-x:auto;"><table class="at"><thead><tr><th>Username</th><th>Gender</th><th>Joined</th><th>Orders</th><th>Total Spent</th><th>Loyalty Pts</th><th>Ratings</th><th>Issues</th></tr></thead><tbody>';
  users.forEach(function(u){
    var uOrders=orders.filter(function(o){ return o.u===u.u||o.user===u.u; });
    var spent=uOrders.reduce(function(s,o){ return s+o.total; },0);
    var ud=getUserData(u.u);
    var uRatings=Object.values(orderRatings).filter(function(r){ return r.user===u.u; }).length;
    var uDisputes=Object.values(disputes).filter(function(d){ return d.user===u.u; }).length;
    var gIcon=ud.gender==='male'?'♂️ Male':ud.gender==='female'?'♀️ Female':'⚧ Other';
    var gColor=ud.gender==='male'?'var(--blue)':ud.gender==='female'?'var(--pink)':'var(--text3)';
    html+='<tr>'
      +'<td style="font-weight:600;color:var(--text);">'+(ud.profilePic?'<img src="'+ud.profilePic+'" style="width:24px;height:24px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:6px;border:1px solid var(--border);">':'👤 ')+''+u.u+'</td>'
      +'<td style="color:'+gColor+';font-size:12px;font-weight:600;">'+gIcon+'</td>'
      +'<td style="font-size:11px;color:var(--text3);">'+(u.joined||'—')+'</td>'
      +'<td style="text-align:center;">'+uOrders.length+'</td>'
      +'<td style="color:var(--accent);font-weight:600;">'+fmt(spent)+'</td>'
      +'<td style="color:var(--purple);font-weight:600;">'+((ud.pts||0)+' pts')+'</td>'
      +'<td style="text-align:center;color:var(--teal);">'+uRatings+'</td>'
      +'<td style="text-align:center;color:var(--red);">'+uDisputes+'</td>'
    +'</tr>';
  });
  html+='</tbody></table></div>';
  el.innerHTML=html;
}

function adminAdvance(id){
  var o=orders.find(function(x){ return x.id===id; });
  if(!o||o.stage>=3) return;
  if(timers[id]) clearInterval(timers[id]);
  o.stage=Math.min(3,o.stage+1); o.timeLeft=o.stage<3?Math.ceil(STAGES[o.stage].time*speedMult):0;
  saveOrders(); if(o.stage<3) startTimer(id);
  pushNotif('Admin Update','Order #'+id+' moved to: '+STAGES[o.stage].name);
  openAdmin(); var ti=G('trackIn'); if(ti&&ti.value===id) renderTracker(id);
}
function adminRevert(id){
  var o=orders.find(function(x){ return x.id===id; });
  if(!o||o.stage<=0) return;
  if(timers[id]) clearInterval(timers[id]);
  o.stage=Math.max(0,o.stage-1); o.timeLeft=Math.ceil(STAGES[o.stage].time*speedMult);
  saveOrders(); startTimer(id);
  openAdmin(); var ti=G('trackIn'); if(ti&&ti.value===id) renderTracker(id);
}
function admDisputeStatus(oid,status){
  if(!disputes[oid]) return;
  disputes[oid].status=status; saveDisputes();
  if(status==='resolved') pushNotif('Dispute Resolved','Your issue with order #'+oid+' has been resolved by admin.');
  renderAdminDisputes(); openAdmin();
}
function admSendReply(oid){
  var el=G('admReply_'+oid); if(!el||!disputes[oid]) return;
  var reply=(el.value||'').trim(); if(!reply) return notify('Please type a reply first.',true);
  disputes[oid].adminReply=reply;
  if(disputes[oid].status==='open') disputes[oid].status='review';
  saveDisputes();
  pushNotif('Admin Replied to Your Dispute','Re: Order #'+oid+' — "'+reply.substring(0,60)+(reply.length>60?'…':'')+'"');
  notify('Reply sent for order #'+oid);
  renderAdminDisputes(); openAdmin();
}
function clearOrders(){
  if(!confirm('Clear ALL orders? This cannot be undone.')) return;
  Object.values(timers).forEach(clearInterval); timers={}; orders=[];
  saveOrders(); notify('All orders cleared.'); openAdmin();
}

// ══ KEYBOARD SHORTCUTS ══
document.addEventListener('DOMContentLoaded',function(){
  onDelivChange(); onPayChange(); initDarkBtns();
  document.addEventListener('keydown',function(e){
    var key=e.key, active=document.activeElement, tag=active?active.tagName:'';
    var typing=(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT');
    if(key==='Escape'){
      var ovs=['admLoginOv','checkoutAuthOv','guestBlockOv','reviewProdOv','wishOv','rcptOv','revOv','admOv','settOv','helpOv','pdOv','orderRatingOv','disputeOv'];
      for(var i=0;i<ovs.length;i++){ var el=G(ovs[i]); if(el&&el.classList.contains('open')){ closeOv(ovs[i]); return; } }
      var np=G('notifPanel'); if(np&&np.classList.contains('open')){ np.classList.remove('open'); return; }
    }
    var admLov=G('admLoginOv');
    if(admLov&&admLov.classList.contains('open')){ if(key==='Enter') doAdminLogin(); return; }
    var authSec=G('authSec');
    if(authSec&&authSec.style.display!=='none'){
      if(key==='Enter'){
        var lc=G('loginCard'),rc=G('regCard'),rsc=G('rstCard');
        if(lc&&lc.style.display!=='none') doLogin();
        else if(rc&&rc.style.display!=='none') doRegister();
        else if(rsc&&rsc.style.display!=='none') doReset();
      }
      return;
    }
    var caOv=G('checkoutAuthOv');
    if(caOv&&caOv.classList.contains('open')){ if(key==='Enter'){ if(G('caRegPanel').style.display==='block') caDoRegister(); else caDoLogin(); } return; }
    var rv=G('revOv');
    if(rv&&rv.classList.contains('open')){ if(key==='Enter') doCheckout(); return; }
    if(!typing){
      if(key==='1') switchTab('shopTab');
      if(key==='2') switchTab('cartTab');
      if(key==='3') switchTab('trackTab');
      if(key==='4') switchTab('histTab');
      if(key==='5') switchTab('profileTab');
      if(key==='d'||key==='D') toggleDark();
      if(key==='/'||key==='s'){ var si=G('searchIn'); if(si){ e.preventDefault(); switchTab('shopTab'); setTimeout(function(){ si.focus(); },100); } }
    }
    if(key==='Enter'&&active&&active.id==='trackIn'){ doTrack(); return; }
    if(key==='Enter'&&active&&active.id==='promoIn'){ applyPromo(); return; }
    if(key==='Enter'&&active&&active.id==='searchIn'){ renderProducts(); return; }
    if(key==='Enter'&&active&&active.id==='ptsIn'){ redeemPoints(); return; }
  });
});

/* ══════════════════════════════════════════
   BUY NOW — append to bottom of ernwr.js
   ══════════════════════════════════════════ */

// ── 1. ADD BUY NOW OVERLAY TO DOM ──────────────────────────────
// (function injectBuyNowOverlay(){
//   var html = '<div class="buynow-ov" id="buyNowOv">'
//     + '<div class="buynow-panel" id="buyNowPanel">'
//     +   '<div class="buynow-header">'
//     +     '<button class="buynow-close" onclick="closeBuyNow()">✕</button>'
//     +     '<div style="display:flex;align-items:center;gap:10px;">'
//     +       '<div style="width:34px;height:34px;background:rgba(255,255,255,0.15);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:17px;">⚡</div>'
//     +       '<div><h2>Buy Now</h2><div class="bh-sub">Fast checkout · Skip the cart</div></div>'
//     +     '</div>'
//     +   '</div>'
//     +   '<div class="buynow-body" id="buyNowBody"></div>'
//     + '</div>'
//     + '</div>';
//   document.body.insertAdjacentHTML('beforeend', html);

//   // Close on backdrop click
//   document.getElementById('buyNowOv').addEventListener('click', function(e){
//     if (e.target.id === 'buyNowOv') closeBuyNow();
//   });
// })();

// ── 2. BUY NOW STATE ────────────────────────────────────────────
var bnPi = -1;
var bnQtyState = 1;
var bnDelivType = 'delivery';
var bnPayMethod = 'Cash';
var bnPromoApplied = null;

// ── 3. OPEN / CLOSE ─────────────────────────────────────────────
function openBuyNow(pi) {
  if (currentUser === 'Guest') return showGuestBlock('use Buy Now');
  bnPi = pi;
  bnQtyState = qtyMap[pi] || 1;
  bnDelivType = 'delivery';
  bnPayMethod = 'Cash';
  bnPromoApplied = null;
  renderBuyNowBody();
  document.getElementById('buyNowOv').classList.add('open');
}

function closeBuyNow() {
  document.getElementById('buyNowOv').classList.remove('open');
}

// ── 4. TOTALS HELPER ────────────────────────────────────────────
function bnGetTotals() {
  var p = PRODUCTS[bnPi];
  var sub = p.price * bnQtyState;
  var disc = 0;
  if (bnPromoApplied && PROMOS[bnPromoApplied]) {
    var pr = PROMOS[bnPromoApplied];
    if (pr.type === 'percent') disc = Math.round(sub * pr.val / 100);
    else if (!pr.minOrder || sub >= pr.minOrder) disc = Math.min(pr.val, sub);
  }
  var fee = bnDelivType === 'pickup' ? 0 : 500;
  return { sub: sub, disc: disc, fee: fee, tot: Math.max(0, sub - disc + fee) };
}

// ── 5. RENDER BUY NOW BODY ──────────────────────────────────────
function renderBuyNowBody() {
  var p   = PRODUCTS[bnPi];
  var ci  = selCol[bnPi] || 0;
  var c   = p.colors[ci];
  var sz  = getSelectedSize(bnPi);
  var tot = bnGetTotals();

  // color swatches
  var swatchHtml = p.colors.map(function(col, i) {
    return '<span onclick="bnPickColor(' + i + ')" title="' + col.label + '" style="'
      + 'width:16px;height:16px;border-radius:50%;background:' + col.hex + ';'
      + 'border:2px solid ' + (i === ci ? 'var(--text)' : 'transparent') + ';'
      + 'cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,0.15);display:inline-block;'
      + 'transition:transform .15s;" onmouseover="this.style.transform=\'scale(1.25)\'" onmouseout="this.style.transform=\'\'"></span>';
  }).join('');

  var html = ''
    // Item card
    + '<div class="buynow-item-card">'
    +   '<img class="buynow-item-img" id="bnItemImg" src="' + c.img + '" onerror="this.src=\'https://placehold.co/58x58/f0ebe4/c96a2a?text=W\'">'
    +   '<div class="buynow-item-info">'
    +     '<div class="buynow-item-name">' + p.name + '</div>'
    +     '<div class="buynow-item-meta" id="bnItemMeta">' + c.label + ' · ' + sz.mm + '</div>'
    +     '<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;">' + swatchHtml + '</div>'
    +   '</div>'
    +   '<div class="buynow-item-price">' + fmt(p.price) + '</div>'
    + '</div>'

    // Qty
    + '<div class="bn-qty-row">'
    +   '<span class="bn-qty-label">Quantity</span>'
    +   '<div class="bn-qty-ctrl">'
    +     '<button class="bn-qty-btn" onclick="bnChangeQty(-1)">−</button>'
    +     '<span class="bn-qty-num" id="bnQtyNum">' + bnQtyState + '</span>'
    +     '<button class="bn-qty-btn" onclick="bnChangeQty(1)">+</button>'
    +   '</div>'
    + '</div>'

    // Delivery
    + '<div class="bn-section">'
    +   '<div class="bn-label">Delivery Method</div>'
    +   '<div class="bn-deliv-row">'
    +     '<button class="bn-deliv-btn' + (bnDelivType === 'delivery' ? ' active' : '') + '" onclick="bnSetDeliv(\'delivery\')">🛵 Delivery +₱500</button>'
    +     '<button class="bn-deliv-btn' + (bnDelivType === 'pickup'   ? ' active' : '') + '" onclick="bnSetDeliv(\'pickup\')">🏪 Pick-Up Free</button>'
    +   '</div>'
    +   (bnDelivType === 'delivery'
        ? '<input id="bnAddr" placeholder="Delivery address…" style="margin-top:8px;">'
        : '')
    + '</div>'

    // Payment
    + '<div class="bn-section">'
    +   '<div class="bn-label">Payment Method</div>'
    +   '<select id="bnPay" style="margin-top:6px;" onchange="bnPayChange()">'
    +     '<option value="Cash">💵 Cash on Delivery / Pick-Up</option>'
    +     '<option value="GCash">📱 GCash</option>'
    +     '<option value="Card">💳 Credit / Debit Card</option>'
    +     '<option value="BankTransfer">🏦 Bank Transfer</option>'
    +   '</select>'
    +   '<div id="bnPayExtra"></div>'
    + '</div>'

    // Promo
    + '<div class="bn-section">'
    +   '<div class="bn-label">Promo Code</div>'
    +   '<div style="display:flex;gap:6px;margin-top:6px;">'
    +     '<input id="bnPromoIn" placeholder="e.g. RYPRIME10" style="margin-top:0;text-transform:uppercase;flex:1;">'
    +     '<button onclick="bnApplyPromo()" class="btn-sm btn-teal" style="margin-top:0;flex:0 0 auto;height:40px;padding:0 14px;">Apply</button>'
    +   '</div>'
    +   '<div id="bnPromoMsg" style="font-size:12px;margin-top:5px;"></div>'
    + '</div>'

    // Total
    + '<div class="bn-total-box">'
    +   '<div class="bn-total-row"><span>Subtotal (×<span id="bnQtyDisp">' + bnQtyState + '</span>)</span><span id="bnSub">' + fmt(tot.sub) + '</span></div>'
    +   (bnPromoApplied && tot.disc > 0
        ? '<div class="bn-total-row disc"><span>Promo (' + bnPromoApplied + ')</span><span>–' + fmt(tot.disc) + '</span></div>'
        : '<div id="bnDiscRow" style="display:none;" class="bn-total-row disc"></div>')
    +   '<div class="bn-total-row"><span>' + (bnDelivType === 'pickup' ? 'Pick-Up Fee' : 'Delivery') + '</span><span id="bnFee">' + (tot.fee === 0 ? 'Free' : fmt(tot.fee)) + '</span></div>'
    +   '<div class="bn-total-grand"><span>Total Due</span><span id="bnTotal">' + fmt(tot.tot) + '</span></div>'
    + '</div>'

    // Note
    + '<div class="bn-section">'
    +   '<div class="bn-label">Order Note <span style="font-weight:400;text-transform:none;letter-spacing:0;font-size:11px;">(optional)</span></div>'
    +   '<textarea id="bnNote" placeholder="Special instructions…" style="margin-top:6px;min-height:48px;"></textarea>'
    + '</div>'

    // Confirm
    + '<button class="btn-bn-confirm" onclick="doBuyNow()"><span class="bc-shimmer"></span>⚡ Confirm — ' + fmt(tot.tot) + '</button>'
    + '<button class="btn-secondary" onclick="closeBuyNow()" style="margin-top:8px;font-size:13px;">← Cancel</button>';

  document.getElementById('buyNowBody').innerHTML = html;

  // restore pay select
  var ps = document.getElementById('bnPay');
  if (ps) { ps.value = bnPayMethod; bnPayChange(); }
}

// ── 6. COLOUR SWAP ──────────────────────────────────────────────
function bnPickColor(ci) {
  selCol[bnPi] = ci;
  var c = PRODUCTS[bnPi].colors[ci];
  // update meta text
  var meta = document.getElementById('bnItemMeta');
  if (meta) meta.textContent = c.label + ' · ' + getSelectedSize(bnPi).mm;
  // fade-swap image
  var img = document.getElementById('bnItemImg');
  if (img) { img.style.opacity = '0.3'; img.src = c.img; img.onload = function(){ img.style.opacity = '1'; }; }
  // re-highlight swatches
  var swatches = document.querySelectorAll('#buyNowBody .buynow-item-info span[style]');
  swatches.forEach(function(el, i){ el.style.borderColor = (i === ci) ? 'var(--text)' : 'transparent'; });
}

// ── 7. QTY ──────────────────────────────────────────────────────
function bnChangeQty(delta) {
  bnQtyState = Math.max(1, Math.min(10, bnQtyState + delta));
  var el = document.getElementById('bnQtyNum');
  if (el) el.textContent = bnQtyState;
  bnRefreshTotals();
}

// ── 8. DELIVERY TOGGLE ──────────────────────────────────────────
function bnSetDeliv(type) {
  bnDelivType = type;
  renderBuyNowBody();  // re-render to show/hide address input
}

// ── 9. PAYMENT CHANGE ───────────────────────────────────────────
function bnPayChange() {
  var ps = document.getElementById('bnPay');
  if (!ps) return;
  bnPayMethod = ps.value;
  var extra = document.getElementById('bnPayExtra');
  if (!extra) return;
  if (ps.value === 'GCash') {
    extra.innerHTML = '<div style="margin-top:10px;">'
      + '<div class="bn-label">GCash Reference <span style="color:var(--red);">*</span></div>'
      + '<input id="bnGcashRef" placeholder="e.g. 2077-XXXX-XXXX" style="margin-top:6px;" oninput="this.value=this.value.toUpperCase()">'
      + '<div style="font-size:11px;color:var(--text3);margin-top:4px;">📞 Send to: <b>0917-777-2077</b> (RY Prime Watches)</div>'
      + '</div>';
  } else if (ps.value === 'Card') {
    extra.innerHTML = '<div style="margin-top:10px;">'
      + '<div class="bn-label">Card Number</div>'
      + '<input id="bnCardNum" placeholder="1234 5678 9012 3456" maxlength="19" style="margin-top:6px;letter-spacing:1.5px;" oninput="fmtCard(this)">'
      + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">'
      +   '<div><div class="bn-label">Name on Card</div><input id="bnCardName" placeholder="JUAN DELA CRUZ" style="margin-top:6px;text-transform:uppercase;" oninput="this.value=this.value.toUpperCase()"></div>'
      +   '<div><div class="bn-label">Expiry / CVV</div><div style="display:flex;gap:6px;margin-top:6px;"><input id="bnCardExp" placeholder="MM/YY" maxlength="7" style="margin-top:0;width:60px;" oninput="fmtExpiry(this)"><input id="bnCardCvv" placeholder="CVV" maxlength="4" type="password" style="margin-top:0;flex:1;"></div></div>'
      + '</div></div>';
  } else if (ps.value === 'BankTransfer') {
    extra.innerHTML = '<div style="margin-top:10px;">'
      + '<div class="bn-label">Bank Reference <span style="color:var(--red);">*</span></div>'
      + '<input id="bnBankRef" placeholder="Transaction reference" style="margin-top:6px;" oninput="this.value=this.value.toUpperCase()">'
      + '<div style="font-size:11px;color:var(--text3);margin-top:4px;">🏦 BDO: <b>0044 8800 2077</b> · Metrobank: <b>5512 2077 9900</b></div>'
      + '</div>';
  } else {
    extra.innerHTML = '';
  }
}

// ── 10. PROMO ────────────────────────────────────────────────────
function bnApplyPromo() {
  var code = (document.getElementById('bnPromoIn').value || '').trim().toUpperCase();
  var msg  = document.getElementById('bnPromoMsg');
  if (!msg) return;
  if (!code) { msg.style.color = 'var(--red)'; msg.textContent = 'Enter a code first.'; return; }
  if (PROMOS[code]) {
    bnPromoApplied = code;
    msg.style.color = 'var(--green)';
    msg.textContent = '✔ ' + code + ' applied — ' + PROMOS[code].label + '!';
    bnRefreshTotals();
  } else {
    bnPromoApplied = null;
    msg.style.color = 'var(--red)';
    msg.textContent = 'Invalid code.';
  }
}

// ── 11. REFRESH TOTALS ──────────────────────────────────────────
function bnRefreshTotals() {
  var tot = bnGetTotals();
  var el;
  el = document.getElementById('bnQtyDisp'); if (el) el.textContent = bnQtyState;
  el = document.getElementById('bnSub');     if (el) el.textContent = fmt(tot.sub);
  el = document.getElementById('bnFee');     if (el) el.textContent = tot.fee === 0 ? 'Free' : fmt(tot.fee);
  el = document.getElementById('bnTotal');   if (el) el.textContent = fmt(tot.tot);
  // update confirm button text
  var btn = document.querySelector('.btn-bn-confirm');
  if (btn) btn.innerHTML = '<span class="bc-shimmer"></span>⚡ Confirm — ' + fmt(tot.tot);
}

// ── 12. PLACE ORDER ─────────────────────────────────────────────
function doBuyNow() {
  if (currentUser === 'Guest') return showGuestBlock('place an order');
  var p   = PRODUCTS[bnPi];
  var ci  = selCol[bnPi] || 0;
  var col = p.colors[ci];
  var sz  = getSelectedSize(bnPi);
  var pmv = bnPayMethod;

  // Validation
  var addrEl = document.getElementById('bnAddr');
  if (bnDelivType === 'delivery' && (!addrEl || !addrEl.value.trim())) {
    return notify('Please enter a delivery address.', true);
  }
  if (pmv === 'GCash') {
    var ref = document.getElementById('bnGcashRef');
    if (!ref || !ref.value.trim()) return notify('Please enter your GCash reference.', true);
  }
  if (pmv === 'Card') {
    var cn = document.getElementById('bnCardNum');
    if (!cn || (cn.value || '').replace(/\s/g, '').length < 15) return notify('Please enter a valid card number.', true);
    var cname = document.getElementById('bnCardName');
    if (!cname || !cname.value.trim()) return notify('Please enter the cardholder name.', true);
    var cexp = document.getElementById('bnCardExp');
    if (!cexp || cexp.value.length < 5) return notify('Please enter a valid expiry date.', true);
  }
  if (pmv === 'BankTransfer') {
    var br = document.getElementById('bnBankRef');
    if (!br || !br.value.trim()) return notify('Please enter your bank reference.', true);
  }

  var tot  = bnGetTotals();
  var note = (document.getElementById('bnNote') && document.getElementById('bnNote').value) || '';
  var addr = addrEl ? addrEl.value.trim() : '';

  // Generate unique order ID
  var id;
  do { id = String(Math.floor(1000 + Math.random() * 9000)); }
  while (orders.find(function(o){ return o.id === id; }));

  var now     = new Date();
  var etaMins = bnDelivType === 'pickup' ? 10 : 30;
  var etaTime = new Date(now.getTime() + etaMins * 60000);

  var order = {
    id: id, user: currentUser, stage: 0,
    timeLeft: Math.ceil(STAGES[0].time * speedMult),
    type: bnDelivType, location: addr,
    payment: pmv, paymentLabel: pmv,
    note: note.trim(),
    items: [p.name + ' (' + col.label + ', ' + sz.mm + ') ×' + bnQtyState],
    subtotal: tot.sub, discount: tot.disc, pointsDisc: 0, pointsUsed: 0,
    fee: tot.fee, total: tot.tot,
    promo: bnPromoApplied || '',
    gcashRef: pmv === 'GCash' ? ((document.getElementById('bnGcashRef') || {}).value || '').trim() : '',
    cardLast4: pmv === 'Card' ? ((document.getElementById('bnCardNum') || {}).value || '').replace(/\s/g, '').slice(-4) : '',
    cardName: pmv === 'Card' ? ((document.getElementById('bnCardName') || {}).value || '').trim() : '',
    bankRef: pmv === 'BankTransfer' ? ((document.getElementById('bnBankRef') || {}).value || '').trim() : '',
    date: now.toLocaleString('en-PH'),
    eta: etaTime.toLocaleTimeString('en-PH', {hour:'2-digit', minute:'2-digit'}),
    cartSnap: [{ name: p.name, color: col.label, hex: col.hex, price: p.price, qty: bnQtyState, size: sz.mm, gender: p.sizeCategory }],
    viabuynow: true
  };

  orders.push(order);
  saveOrders();
  startTimer(id);
  renderHistory();

  // Show success
  document.getElementById('buyNowBody').innerHTML
    = '<div class="buynow-success">'
    +   '<div class="buynow-success-icon">✓</div>'
    +   '<h3>Order Placed!</h3>'
    +   '<p>' + p.name + ' (' + col.label + ', ' + sz.mm + ') ×' + bnQtyState + '</p>'
    +   '<div class="order-badge">Order ID: #' + id + '</div>'
    +   '<p style="margin-top:6px;">Est. ' + etaTime.toLocaleTimeString('en-PH',{hour:'2-digit',minute:'2-digit'}) + ' · ' + (bnDelivType === 'pickup' ? 'In-Store Pick-Up' : 'Delivery to ' + addr) + '</p>'
    +   '<div style="display:flex;gap:8px;margin-top:18px;justify-content:center;flex-wrap:wrap;">'
    +     '<button class="btn-sm btn-teal" onclick="closeBuyNow();trackOrder(\'' + id + '\')" style="width:auto;padding:10px 16px;font-size:13px;">📦 Track Order</button>'
    +     '<button class="btn-sm btn-secondary" onclick="closeBuyNow();showReceipt(\'' + id + '\')" style="width:auto;padding:10px 16px;font-size:13px;">🧾 Receipt</button>'
    +   '</div>'
    + '</div>';

  launchConfetti();
  pushNotif('Order Placed via Buy Now! ⚡', 'Order #' + id + ' confirmed. Est. ' + order.eta);
  setTimeout(function(){ addLoyaltyPoints(tot.tot); }, 500);
}

// ── 13. PATCH renderProducts — replace add-btn with dual row ────
var _origRenderProducts = renderProducts;
renderProducts = function() {
  _origRenderProducts();

  // Find all product cards and swap the single add-btn for a dual-button row
  document.querySelectorAll('.product[id^="prod"]').forEach(function(card) {
    var id = card.id.replace('prod', '');
    var pi = parseInt(id);
    if (isNaN(pi)) return;
    var p = PRODUCTS[pi];

    var oldBtn = card.querySelector('button.add-btn');
    if (!oldBtn) return;

    // Remove old single button
    oldBtn.remove();

    // Build dual row
    var row = document.createElement('div');
    row.className = 'product-btn-row';
    row.onclick = function(e){ e.stopPropagation(); };

    if (p.stock > 0) {
      row.innerHTML
        = '<button class="add-btn" id="addBtn' + pi + '" onclick="addToCartAnimated(' + pi + ',this)">🛒 Add to Cart</button>'
        + '<button class="buynow-btn" onclick="openBuyNow(' + pi + ')">⚡ Buy Now</button>';
    } else {
      row.innerHTML = '<button disabled class="btn-ghost" style="margin-top:0;font-size:11px;padding:8px;opacity:0.4;">Unavailable</button>';
    }

    card.appendChild(row);
  });
};

// ── 14. ANIMATED ADD TO CART ────────────────────────────────────
function addToCartAnimated(pi, btn) {
  addToCart(pi);
  if (btn) {
    btn.classList.add('popped');
    var orig = btn.textContent;
    btn.textContent = '✔ Added!';
    setTimeout(function(){
      btn.classList.remove('popped');
      btn.textContent = '🛒 Add to Cart';
    }, 850);
  }
}

// ── 15. PATCH openProductDetail — inject Buy Now btn ────────────
var _origOpenProductDetail = openProductDetail;
openProductDetail = function(pi) {
  _origOpenProductDetail(pi);

  // After the overlay renders, inject Buy Now into the action row
  setTimeout(function(){
    var p = PRODUCTS[pi];
    if (p.stock <= 0) return;
    var actionRow = document.querySelector('#pdBody .pd-grid > div:last-child > div[style*="margin-top:14px"]');
    if (!actionRow) return;
    // Find existing Add to Cart button
    var addBtn = actionRow.querySelector('button:not(.btn-secondary)');
    if (!addBtn) return;
    // Insert Buy Now after it
    var bnBtn = document.createElement('button');
    bnBtn.className = 'btn-buynow-pd';
    bnBtn.innerHTML = '⚡ Buy Now';
    bnBtn.style.flex = '1';
    bnBtn.style.padding = '11px';
    bnBtn.style.fontSize = '13px';
    bnBtn.onclick = function(){ closeOv('pdOv'); openBuyNow(pi); };
    addBtn.insertAdjacentElement('afterend', bnBtn);
  }, 60);
};
function showCartModal(name, color, size, qty, price) {
  document.getElementById('cartModalName').textContent = name;
  document.getElementById('cartModalMeta').textContent = color + ' · ' + size + ' · ×' + qty;
  document.getElementById('cartModalPrice').textContent = fmt(price * qty);
  document.getElementById('cartModal').classList.add('open');
}
 
function closeCartModal() {
  document.getElementById('cartModal').classList.remove('open');
}
 
// Close on backdrop click
document.getElementById('cartModal').addEventListener('click', function(e) {
  if (e.target.id === 'cartModal') closeCartModal();
});
 
// ── Override addToCart to trigger modal instead of notify ──
var _origAddToCart = addToCart;
addToCart = function(pi) {
  _origAddToCart(pi);
  var ci  = selCol[pi] || 0;
  var col = PRODUCTS[pi].colors[ci];
  var sz  = getSelectedSize(pi);
  var qty = qtyMap[pi] || 1;
  showCartModal(PRODUCTS[pi].name, col.label, sz.mm, qty, PRODUCTS[pi].price);
};
 
// ── Also override addToCartAnimated ──
addToCartAnimated = function(pi, btn) {
  addToCart(pi);
  if (btn) {
    btn.classList.add('popped');
    var orig = btn.textContent;
    btn.textContent = '✔ Added!';
    setTimeout(function(){
      btn.classList.remove('popped');
      btn.textContent = '🛒 Add to Cart';
    }, 850);
  }
};
