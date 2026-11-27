/* Al-Madina General Store – POS & Dashboard (data saved in browser localStorage) */
const $=s=>document.querySelector(s);
const fmt=n=>'Rs '+Math.round(n).toLocaleString('en-PK');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL=['#0e9f6e','#6d5dfc','#f5a524','#e5484d','#2f7cf6','#14b8a6','#a78bfa'];
const ic=n=>`<svg class="ic"><use href="#i-${n}"/></svg>`;
const CFG=load('gs_cfg',{title:'Al-Madina General Store',jazz:'0300-1234567',easy:'0345-7654321'});
const SEED=[
['Sufi Cooking Oil 1L','Grocery',540,40],['Dalda Banaspati 1kg','Grocery',560,30],['Guard Basmati Rice 5kg','Grocery',2150,25],
['Sugar 1kg','Grocery',165,60],['Aashirvaad Atta 10kg','Grocery',1450,20],['National Salt 800g','Grocery',70,50],
['Chana Daal 1kg','Grocery',290,35],['Shan Biryani Masala','Grocery',120,45],['Red Chilli Powder 200g','Grocery',180,30],
['Tapal Danedar 190g','Beverages',320,40],['Lipton Yellow Label 95g','Beverages',250,35],['Rooh Afza 800ml','Beverages',680,18],
['Pepsi 1.5L','Beverages',200,48],['Coca-Cola 1.5L','Beverages',200,44],['Nescafe Classic 50g','Beverages',590,15],
['Olpers Milk 1L','Dairy & Eggs',290,60],['Nestle Milk Pack 1L','Dairy & Eggs',285,55],['Eggs (Dozen)','Dairy & Eggs',380,30],
['Dawn Bread Large','Dairy & Eggs',150,25],['Nurpur Butter 200g','Dairy & Eggs',420,20],['Dahi 500g','Dairy & Eggs',170,22],
['Lays Masala 80g','Snacks',100,70],['Kurkure Chutney Chaska','Snacks',50,90],['Peek Freans Gluco','Snacks',40,80],
['Sooper Biscuit','Snacks',30,100],['Candyland Lollipop Pack','Snacks',150,40],['Mitchell\'s Mango Jam 440g','Snacks',420,16],
['Surf Excel 1kg','Household',680,28],['Vim Dishwash Bar','Household',60,60],['Dettol Soap','Household',110,50],
['Tissue Roll Pack','Household',140,35],['Harpic Toilet Cleaner','Household',330,20],['Lifebuoy Soap','Personal Care',95,70],
['Sunsilk Shampoo 360ml','Personal Care',640,20],['Colgate Toothpaste 150g','Personal Care',340,32],['Safeguard Soap','Personal Care',105,55],
['Medicam Bandage Pack','Personal Care',60,8],
['Mezan Banaspati 1kg','Grocery',540,30],['Rafhan Corn Flour 400g','Grocery',260,30],['Shan Nihari Masala','Grocery',110,40],['National Chat Masala','Grocery',100,40],
['Knorr Chicken Noodles','Grocery',70,60],['Maggi Masala Noodles','Grocery',65,60],['Rafhan Custard Powder','Grocery',180,25],['Kainat Basmati Rice 1kg','Grocery',430,30],
['Haldi Powder 200g','Grocery',170,30],['Gur (Jaggery) 500g','Grocery',190,25],
['Vital Tea 190g','Beverages',280,30],['Supreme Tea 190g','Beverages',290,28],['Pakola Ice Cream Soda 1.5L','Beverages',190,36],['Sprite 1.5L','Beverages',200,40],
['Tang Orange 375g','Beverages',520,18],['Shezan Mango Juice 1L','Beverages',330,24],['Nestle Pure Life 1.5L','Beverages',120,70],['Nestle Everyday 400g','Beverages',780,15],
['Haleeb Milk 1L','Dairy & Eggs',285,50],['Good Milk 1L','Dairy & Eggs',280,50],['Cheese Slices 200g','Dairy & Eggs',480,18],['Nurpur Cream 200g','Dairy & Eggs',230,20],['Desi Ghee 1kg','Dairy & Eggs',1950,12],
['Kolson Slanty','Snacks',60,80],['Cheetos Crunchy','Snacks',100,60],['Oreo Biscuit Pack','Snacks',70,70],['Tuc Crackers','Snacks',60,60],['Peek Freans Rio','Snacks',50,80],
['Cadbury Dairy Milk','Snacks',150,45],['Dry Fruit Mix 250g','Snacks',950,12],['Roasted Chana 200g','Snacks',160,30],
['Ariel Washing Powder 1kg','Household',720,22],['Bonus Tristar 1kg','Household',340,35],['Brite Detergent 1kg','Household',420,30],['Domex Floor Cleaner','Household',350,20],
['Mortein Insect Killer','Household',520,18],['Finis Air Freshener','Household',380,20],['Garbage Bags Pack','Household',220,40],['Matchbox Pack','Household',40,90],['Aluminium Foil Roll','Household',480,16],
['Pepsodent Toothpaste','Personal Care',290,35],['Close Up Toothpaste','Personal Care',320,35],['Head & Shoulders Shampoo','Personal Care',690,20],['Dove Soap','Personal Care',160,45],
['Vaseline Lotion','Personal Care',520,22],['Tibet Snow Cream','Personal Care',240,25],['Pampers Diapers Pack','Personal Care',1850,14]];
const USERS={admin:'admin123'},ADMIN_EMAIL='admin@almadina.pk';let role=sessionStorage.getItem('gs_role')==='admin'?'admin':null;
const hadP=localStorage.getItem('gs_products')||localStorage.getItem('gs_products_bak'),seedV=+(localStorage.getItem('gs_seedv')||(hadP?37:0));
let products=load('gs_products',null)||load('gs_products_bak',null)||SEED.map((p,i)=>({id:i+1,name:p[0],cat:p[1],price:+p[2],stock:p[3],em:'',img:i+1}));
SEED.forEach((p,i)=>{const e=products.find(x=>x.name===p[0]);if(e)e.img=i+1;else if(i>=seedV)products.push({id:Math.max(0,...products.map(x=>x.id))+1,name:p[0],cat:p[1],price:+p[2],stock:p[3],em:'',img:i+1})});localStorage.setItem('gs_seedv',SEED.length);
let sales=load('gs_sales',[]);let cart=[];let cat='All';let view='dash';
const saveP=()=>{if(save('gs_products',products))save('gs_products_bak',products.map(({photo,tried,...r})=>r));else toast('Browser storage is full. Delete some products to free space.')},saveS=()=>save('gs_sales',sales);saveP();
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2200)}
function modal(h,w){$('#box').className='box'+(w?' '+w:'');$('#box').innerHTML=h;$('#modal').classList.add('on')}
function closeM(){stopQ();$('#modal').classList.remove('on')}
$('#modal').onclick=e=>{if(e.target.id==='modal')closeM()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.view));
function go(v){view=v;document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.view===v));
 ({dash:renderDash,pos:renderPos,del:renderDel,due:renderDue,inv:renderInv,hist:renderHist})[v]()}
setInterval(()=>$('#clock').textContent=new Date().toLocaleString('en-PK',{dateStyle:'medium',timeStyle:'short'}),1000);
const paidOf=s=>s.paid===undefined?s.total:s.paid;
const net=s=>s.total-(s.refunded||0);
const due=s=>s.status==='Cancelled'?0:Math.max(0,net(s)-(paidOf(s)-(s.cashBack||0)));
const pstat=s=>s.status==='Cancelled'?'Cancelled':net(s)<=0?'Refunded':due(s)<=0?'Paid':paidOf(s)-(s.cashBack||0)>0?'Partial':'Unpaid';
const PT={Paid:'t-ok',Partial:'t-low',Unpaid:'t-out',Refunded:'t-info',Cancelled:'t-out'};
const CITY={Gujrat:100,Gujranwala:200,Lahore:300,Islamabad:350,Other:400},STEPS=['Pending','Packed','Out for delivery','Delivered'];
const adminOk=()=>role==='admin'||prompt('Admin password required for this action:')===USERS.admin;
const pic=(p,c='pic')=>{const src=p.photo||(p.img?`images/products/${p.img}.svg`:genArt(p.name));return `<img class="${c}${p.photo?' real':''}" src="${esc(src)}" alt="${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src=genArt(this.alt)">`};
/* ---------- Automatic product pictures ---------- */
const ART_MAP=[[/egg/,'eggs'],[/bread|bun\b|rusk|naan|paratha/,'bread'],[/tissue|napkin/,'tissue'],[/toothpaste|ointment|\btube\b|\bgel\b/,'tube'],[/soap|\bbar\b/,'soap'],[/dahi|yogh?urt|curd|raita|lassi/,'cup'],[/butter|margarine|spread|cheese|malai/,'tub'],
 [/milk|juice|nectar|cream|tetra|shake/,'carton'],[/candy|toffee|lollipop|chocolate|sweet|\bgum\b/,'lolly'],[/jam|honey|pickle|achar|ghee|coffee|\bjar\b|paste|nutella|chutney/,'jar'],
 [/oil|shampoo|lotion|cleaner|liquid|cola|drink|water|soda|syrup|sauce|ketchup|vinegar|bottle|spray|freshener|sharbat|squash|handwash|phenyl|bleach/,'bottle'],
 [/rice|atta|flour|sugar|\bdal\b|daal|chana|lentil|\bgur\b|wheat|besan|maida|sooji|beans|grain|oats|salt|sabudana/,'bag'],[/chips|snack|namkeen|kurkure|popcorn|noodles|pasta|macaroni|crisps|bhujia|nimko|diaper|powder/,'pouch']];
const PAL=['#d64545','#2e9e4f','#2b7de9','#f2a900','#7c3aed','#0e9f6e','#e8781a','#0891b2','#be185d','#1f6fd0','#b45309','#16a34a'];
function genArt(name){
 const n=String(name||'').toLowerCase();let t='box';for(const [r,k] of ART_MAP)if(r.test(n)){t=k;break}
 let hs=0;for(const ch of n)hs=(hs*31+ch.charCodeAt(0))>>>0;
 const c=/tea|chai/.test(n)?'#a4161a':/chilli|mirch|masala|spice/.test(n)?'#d9382e':/milk/.test(n)?'#2b7de9':/haldi|turmeric/.test(n)?'#eab308':PAL[hs%PAL.length];
 const mx=(h,k,to=255)=>'#'+[1,3,5].map(i=>{const v=parseInt(h.substr(i,2),16);return Math.round(v+(to-v)*k).toString(16).padStart(2,'0')}).join(''),d=mx(c,.35,0);
 const S={
 bottle:[`<rect x="88" y="38" width="24" height="36" fill="url(#g)"/><rect x="84" y="26" width="32" height="16" rx="4" fill="${d}"/><rect x="68" y="68" width="64" height="106" rx="16" fill="url(#g)"/><rect x="76" y="76" width="8" height="90" rx="4" fill="#fff" opacity=".28"/>`,[68,104,64,46]],
 jar:[`<rect x="60" y="44" width="80" height="24" rx="6" fill="${d}"/><rect x="54" y="64" width="92" height="110" rx="14" fill="url(#g)"/><rect x="62" y="72" width="8" height="94" rx="4" fill="#fff" opacity=".28"/>`,[54,100,92,52]],
 bag:[`<path d="M52 50 H148 L154 172 Q100 184 46 172 Z" fill="url(#g)"/><path d="M52 50 H148 V62 H52Z" fill="${d}" opacity=".55"/><path d="M60 62 L56 168" stroke="#fff" stroke-width="7" opacity=".25" stroke-linecap="round"/>`,[62,92,76,62]],
 pouch:[`<path d="M50 38 Q100 28 150 38 L154 170 Q100 182 46 170 Z" fill="url(#g)"/><rect x="50" y="36" width="100" height="12" fill="${d}" opacity=".5"/><rect x="48" y="160" width="104" height="10" fill="${d}" opacity=".5"/><path d="M60 54 L57 158" stroke="#fff" stroke-width="7" opacity=".25" stroke-linecap="round"/>`,[60,86,80,60]],
 box:[`<rect x="48" y="46" width="94" height="128" rx="6" fill="url(#g)"/><path d="M142 46 L164 58 V186 L142 174Z" fill="${d}"/><path d="M48 46 L70 34 H164 L142 46Z" fill="${mx(c,.25)}"/>`,[56,84,78,70]],
 carton:[`<path d="M62 64 L100 30 L138 64Z" fill="${d}"/><rect x="62" y="62" width="76" height="112" fill="url(#g)"/><rect x="70" y="70" width="7" height="96" fill="#fff" opacity=".25"/>`,[66,98,68,56]],
 soap:[`<rect x="42" y="74" width="116" height="70" rx="26" fill="url(#g)"/><rect x="52" y="80" width="96" height="10" rx="5" fill="#fff" opacity=".3"/>`,[58,92,84,40]],
 tube:[`<path d="M34 72 L148 82 V118 L34 128Z" fill="url(#g)"/><rect x="24" y="68" width="14" height="64" rx="3" fill="${d}"/><rect x="148" y="88" width="26" height="24" rx="4" fill="#f4f4f4"/>`,[46,86,96,34]],
 eggs:['<path d="M40 112 H160 L148 160 H52Z" fill="#b9b2a6"/>'+[[68,100],[100,96],[132,100],[84,126],[116,126]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="22" fill="#f6ead2" stroke="#d8c7a3"/>`).join(''),null],
 bread:[`<path d="M40 150 V100 Q40 66 74 66 H126 Q160 66 160 100 V150 Z" fill="#c98b45"/><path d="M48 150 V104 Q48 76 76 76 H124 Q152 76 152 104 V150Z" fill="#e0a85f"/><path d="M82 82 L72 104 M104 80 L94 104 M126 82 L116 104" stroke="#c98b45" stroke-width="5" stroke-linecap="round"/><rect x="44" y="130" width="112" height="28" rx="6" fill="#fff" opacity=".9"/>`,[44,130,112,28]],
 tub:[`<rect x="46" y="76" width="108" height="16" rx="6" fill="${d}"/><rect x="50" y="88" width="100" height="72" rx="12" fill="url(#g)"/>`,[50,98,100,50]],
 cup:[`<rect x="54" y="68" width="92" height="14" rx="5" fill="${d}"/><path d="M60 82 H140 L128 168 H72Z" fill="url(#g)"/>`,[68,104,64,44]],
 lolly:['<rect x="50" y="110" width="100" height="62" rx="12" fill="url(#g)"/>'+[[72,76,'#ec4899'],[100,60,'#f59e0b'],[128,76,'#7c5cff']].map(([x,y,k])=>`<line x1="${x}" y1="${y}" x2="${x}" y2="116" stroke="#cdb89a" stroke-width="4"/><circle cx="${x}" cy="${y}" r="20" fill="${k}"/><path d="M${x-12} ${y} Q${x} ${y-14} ${x+12} ${y}" stroke="#fff" stroke-width="4" fill="none"/>`).join(''),[58,126,84,34]],
 tissue:[`<path d="M80 60 Q96 20 112 52 Q124 24 132 58 Z" fill="#fff" stroke="#e4e4ef"/><rect x="48" y="54" width="104" height="110" rx="12" fill="url(#g)"/><ellipse cx="100" cy="62" rx="34" ry="8" fill="#fff" opacity=".55"/>`,[58,92,84,52]]};
 const [inner,lab]=S[t],w=String(name||'Item').replace(/[&<>"']/g,'').split(/\s+/),l1=w[0].toUpperCase().slice(0,11),l2=w.slice(1,3).join(' ').slice(0,16);
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${mx(c,.15)}"/><stop offset="1" stop-color="${mx(c,.3,0)}"/></linearGradient></defs><circle cx="100" cy="104" r="86" fill="${mx(c,.88)}"/><ellipse cx="100" cy="182" rx="56" ry="8" fill="#000" opacity=".12"/>${inner}`;
 if(lab){const [x,y,wd,ht]=lab;s+=`<rect x="${x}" y="${y}" width="${wd}" height="${ht}" rx="6" fill="#fff" opacity=".93"/><text x="${x+wd/2}" y="${y+ht/2-(l2?2:-4)}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="${l1.length<=8?13:10}" fill="${mx(c,.1,0)}">${l1}</text>`+(l2?`<text x="${x+wd/2}" y="${y+ht/2+11}" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" fill="#444">${l2}</text>`:'')}
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s+'</svg>')}
const STOPW=new Set(['pack','packet','box','bottle','large','small','of','and','the','pcs','dozen','extra','new']);
const toks=s=>new Set(String(s).toLowerCase().replace(/\(.*?\)/g,' ').replace(/\b\d+(\.\d+)?\s*(kg|g|gm|ml|l|ltr|pcs)\b/g,' ').replace(/[^a-z0-9\u0600-\u06ff ]/g,' ').split(/\s+/).filter(w=>w&&!/^\d+$/.test(w)&&!STOPW.has(w)));
function seedMatch(name){const a=toks(name);if(!a.size)return 0;let best=0,bs=0;
 SEED.forEach((s,i)=>{const b=toks(s[0]);let sh=0;a.forEach(w=>{if(b.has(w))sh++});const ok=sh>=2||(sh===1&&a.size===1&&b.size===1),sc=sh/Math.max(a.size,b.size);if(ok&&sc>bs){bs=sc;best=i+1}});return bs>=0.5?best:0}
const tf=(u,ms=8000)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return fetch(u,{signal:c.signal}).finally(()=>clearTimeout(t))};
async function openverse(q){const r=await tf('https://api.openverse.org/v1/images/?q='+encodeURIComponent(q)+'&page_size=10&mature=false&category=photograph');if(!r.ok)return[];const j=await r.json();
 return (j.results||[]).filter(i=>i.thumbnail&&/^(jpe?g|png|webp)$/i.test(i.filetype||'jpg')).map(i=>i.thumbnail)}
async function commons(q){const r=await tf('https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch='+encodeURIComponent(q+' filetype:bitmap')+'&prop=imageinfo&iiprop=url|mime&iiurlwidth=300&format=json&origin=*');if(!r.ok)return[];const j=await r.json();
 return Object.values((j.query||{}).pages||{}).sort((a,b)=>a.index-b.index).map(p=>(p.imageinfo||[])[0]).filter(i=>i&&/jpeg|png|webp/.test(i.mime||'')&&i.thumburl).map(i=>i.thumburl)}
async function toData(u){try{const r=await tf(u,10000);if(!r.ok)return null;const b=await r.blob();if(b.size>350000||!/^image\//.test(b.type))return null;
 return await new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result);f.onerror=()=>res(null);f.readAsDataURL(b)})}catch(e){return null}}
async function findPhoto(name,cat,rand){const clean=[...toks(name)].join(' ');if(!clean)return null;
 for(const q of [...new Set([clean,clean+' '+String(cat||'').split(' ')[0]])])for(const fn of [openverse,commons]){
  try{const L=await fn(q);if(L.length){const u=L[rand?Math.floor(Math.random()*Math.min(L.length,5)):0],d=await toData(u);return d||u}}catch(e){}}
 return null}
const refreshPics=()=>({pos:renderPos,inv:renderInv,dash:renderDash}[view]||(()=>{}))();
async function attachPhoto(id,force){let p=products.find(x=>x.id===id);if(!p||(!force&&(p.img||p.photo||p.tried))||!navigator.onLine)return false;
 p.tried=true;saveP();const u=await findPhoto(p.name,p.cat,force);p=products.find(x=>x.id===id);if(!p)return false;
 if(u){p.photo=u;saveP();refreshPics();return true}return false}
async function newPhoto(id){if(!navigator.onLine)return toast('Internet is needed to search for a picture');toast('Searching for a new picture…');
 const ok=await attachPhoto(id,true);toast(ok?'New picture added':'No other picture found. The current one is kept.')}
async function autoPhotos(){for(const p of products.filter(x=>!x.img&&!x.photo&&!x.tried)){await attachPhoto(p.id);await new Promise(r=>setTimeout(r,3500))}}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
const catCol=c=>COL[[...new Set(products.map(p=>p.cat))].indexOf(c)%7];
function countUp(root){root.querySelectorAll('.stat b').forEach(el=>{const m=el.textContent.match(/^(Rs )?([\d,]+)$/);if(!m)return;const to=+m[2].replace(/,/g,''),t0=performance.now();
 (function f(t){const k=Math.min(1,(t-t0)/900);el.textContent=(m[1]||'')+Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-PK');if(k<1)requestAnimationFrame(f)})(t0)})}
const day=t=>new Date(t).toDateString();
/* ---------- Dashboard ---------- */
function renderDash(){
 const today=sales.filter(s=>day(s.t)===day(Date.now()));
 const rev=today.reduce((a,s)=>a+net(s),0),all=sales.reduce((a,s)=>a+net(s),0);
 const units=today.reduce((a,s)=>a+s.items.reduce((x,i)=>x+i.qty-(i.rq||0),0),0);
 const low=products.filter(p=>p.stock<=10);
 const custs=new Set(sales.map(s=>s.cust.toLowerCase())).size;
 const d7=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return{l:d.toLocaleDateString('en-PK',{weekday:'short'}),v:sales.filter(s=>day(s.t)===d.toDateString()).reduce((a,s)=>a+net(s),0)}});
 const mx=Math.max(...d7.map(x=>x.v),1);
 const bycat={},byitem={},bycust={},bypay={};
 sales.forEach(s=>{bycust[s.cust]=(bycust[s.cust]||0)+net(s);bypay[s.pay]=(bypay[s.pay]||0)+1;
  s.items.forEach(i=>{bycat[i.cat]=(bycat[i.cat]||0)+(i.qty-(i.rq||0))*i.price;byitem[i.name]=(byitem[i.name]||0)+i.qty-(i.rq||0)})});
 const ce=Object.entries(bycat),ct=ce.reduce((a,x)=>a+x[1],0);let acc=0;
 const grad=ct?ce.map((x,i)=>{const a=acc/ct*100;acc+=x[1];return`${COL[i%7]} ${a}% ${acc/ct*100}%`}).join(','):'#e4e8f4 0 100%';
 const top=Object.entries(byitem).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const tc=Object.entries(bycust).sort((a,b)=>b[1]-a[1]).slice(0,5);
 $('#v-dash').innerHTML=`<div class="banner"><div><h2>Dashboard</h2><p>Store overview — updates automatically after every sale.</p><div class="qa"><button class="primary" onclick="go('pos')">+ New sale</button><button class="ghost" onclick="go('del')">Deliveries</button><button class="ghost" onclick="go('due')">Collect dues</button></div></div><img src="images/banner.svg" alt=""></div>
 <div class="stats">
 <div class="stat s1"><i class="sic">${ic('trend')}</i><small>Today's sales</small><b>${fmt(rev)}</b></div>
 <div class="stat s2"><i class="sic">${ic('hist')}</i><small>Orders today / total</small><b>${today.length} / ${sales.length}</b></div>
 <div class="stat s3"><i class="sic">${ic('pos')}</i><small>Items sold today</small><b>${units}</b></div>
 <div class="stat s4"><i class="sic">${ic('alert')}</i><small>Low-stock items</small><b>${low.length}</b></div>
 <div class="stat s5"><i class="sic">${ic('del')}</i><small>Deliveries in progress</small><b>${sales.filter(s=>s.type==='delivery'&&['Pending','Packed','Out for delivery'].includes(s.status)).length}</b></div>
 <div class="stat s6"><i class="sic">${ic('due')}</i><small>Outstanding dues</small><b>${fmt(sales.reduce((a,s)=>a+due(s),0))}</b></div>
 <div class="stat s7"><i class="sic">${ic('refund')}</i><small>Total refunds</small><b>${fmt(sales.reduce((a,s)=>a+(s.refunded||0),0))}</b></div></div>
 <div class="panels">
 <div class="panel"><h3>Last 7 days revenue</h3><div class="bars">${d7.map(x=>`<div title="${fmt(x.v)}"><span>${x.v?Math.round(x.v/1000)+'k':''}</span><i style="height:${x.v/mx*150}px"></i><span>${x.l}</span></div>`).join('')}</div></div>
 <div class="panel"><h3>Sales by category</h3><div class="donut-wrap"><div class="donut" style="background:conic-gradient(${grad})"></div>
 <div class="legend">${ce.length?ce.map((x,i)=>`<div><span style="background:${COL[i%7]}"></span>${esc(x[0])} · ${Math.round(x[1]/ct*100)}%</div>`).join(''):'<div class="empty">No sales yet</div>'}</div></div></div></div>
 <div class="panels">
 <div class="panel"><h3>Top selling items</h3><div class="list">${top.length?top.map(x=>`<div class="li"><span>${esc(x[0])}</span><b>${x[1]} sold</b></div>`).join(''):'<div class="empty">Make a sale to see this</div>'}</div></div>
 <div class="panel"><h3>Top customers (${custs} total)</h3><div class="list">${tc.length?tc.map(x=>`<div class="li"><span>${esc(x[0])}</span><b>${fmt(x[1])}</b></div>`).join(''):'<div class="empty">No customers yet</div>'}</div></div>
 <div class="panel"><h3>Low stock alerts</h3><div class="list">${low.length?low.map(p=>`<div class="li"><span class="cl">${pic(p,'cth')} ${esc(p.name)}</span><span class="tag ${p.stock?'t-low':'t-out'}">${p.stock} left</span></div>`).join(''):'<div class="empty">All items well stocked</div>'}</div></div>
 <div class="panel"><h3>Recent orders</h3><div class="list">${sales.slice(0,5).map(s=>`<div class="li"><span>#${s.no} · ${esc(s.cust)}</span><span class="tag ${PT[pstat(s)]}">${fmt(net(s))}</span></div>`).join('')||'<div class="empty">No orders yet</div>'}</div></div>
 <div class="panel"><h3>Payment methods</h3><div class="list">${Object.keys(bypay).length?Object.entries(bypay).map(x=>`<div class="li"><span>${x[0]}</span><b>${x[1]} orders</b></div>`).join(''):'<div class="empty">No payments yet</div>'}<div class="li"><span>All-time revenue</span><b>${fmt(all)}</b></div></div></div></div>`;countUp($('#v-dash'))}
/* ---------- POS ---------- */
function renderPos(){
 const cats=['All',...new Set(products.map(p=>p.cat))];
 $('#cats').innerHTML=cats.map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
 $('#cats').onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;renderPos()}};
 const q=$('#q').value.toLowerCase();
 $('#grid').innerHTML=products.filter(p=>(cat==='All'||p.cat===cat)&&p.name.toLowerCase().includes(q)).map((p,i)=>`<div class="item ${p.stock<1?'out':''}" style="animation-delay:${Math.min(i,24)*25}ms" data-id="${p.id}" tabindex="0"><div class="ph">${pic(p)}<span class="cb" style="background:${catCol(p.cat)}">${esc(p.cat)}</span></div><b>${esc(p.name)}</b><span class="pr">${fmt(p.price)}</span><small>${p.stock<1?'Out of stock':p.stock+' in stock'}</small><div class="stk"><i style="width:${Math.min(100,p.stock*2.5)}%"></i></div><button class="addb" tabindex="-1">+ Add to cart</button></div>`).join('')||'<div class="empty">No items match</div>';
 renderCart()}
$('#q').oninput=renderPos;
$('#grid').onclick=e=>{const c=e.target.closest('.item');if(c)addCart(+c.dataset.id)};
$('#grid').onkeydown=e=>{if(e.key==='Enter'){const c=e.target.closest('.item');if(c)addCart(+c.dataset.id)}};
function addCart(id){const p=products.find(x=>x.id===id),l=cart.find(x=>x.id===id);
 if((l?l.qty:0)>=p.stock)return toast('Only '+p.stock+' of '+p.name+' in stock');
 l?l.qty++:cart.push({id,name:p.name,cat:p.cat,price:p.price,qty:1});renderCart();const cc=$('.cart');cc.classList.remove('bump');void cc.offsetWidth;cc.classList.add('bump')}
function calc(){const sub=cart.reduce((a,i)=>a+i.price*i.qty,0),d=Math.min(100,Math.max(0,+$('#disc').value||0)),
 dv=sub*d/100,g=(sub-dv)*(+$('#gst').value)/100,del=$('#otype').value==='delivery'&&sub>0?(sub>=5000?0:CITY[$('#city').value]):0;
 return{sub,dv,g,del,total:sub-dv+g+del}}
function renderCart(){
 $('#cartList').innerHTML=cart.length?cart.map(i=>`<div class="ci"><div class="cl">${pic(products.find(p=>p.id===i.id)||{id:0,em:'',name:i.name},'cth')}<div><b>${esc(i.name)}</b><br><small>${fmt(i.price)} each</small></div></div>
 <div class="qty"><button data-a="-" data-id="${i.id}">−</button>${i.qty}<button data-a="+" data-id="${i.id}">+</button></div><button class="danger" data-a="x" data-id="${i.id}">×</button></div>`).join(''):'<div class="empty">Cart is empty.<br>Tap an item to add it.</div>';
 const t=calc();
 $('#totals').innerHTML=`<div class="tot"><span>Subtotal</span><span>${fmt(t.sub)}</span></div><div class="tot"><span>Discount</span><span>− ${fmt(t.dv)}</span></div><div class="tot"><span>GST</span><span>${fmt(t.g)}</span></div>${$('#otype').value==='delivery'?`<div class="tot"><span>Delivery ${t.sub>=5000?'(free over Rs 5,000)':''}</span><span>${fmt(t.del)}</span></div>`:''}<div class="tot g"><span>Total</span><span>${fmt(t.total)}</span></div>`;
 const dl=$('#otype').value==='delivery',onl=/^(JazzCash|Easypaisa)$/.test($('#pay').value),pv=$('#paid').value;
 $('#paid').placeholder=dl&&!onl?'0 = Cash on delivery':'Exact: '+Math.round(t.total);
 if(pv!==''&&!onl){const r=+pv;
  if(r>t.total+0.5)$('#totals').insertAdjacentHTML('beforeend',`<div class="tot chg"><span>Cash received</span><span>${fmt(r)}</span></div><div class="tot chg"><b>Change to return</b><b>${fmt(r-t.total)}</b></div>`);
  else if(r<t.total-0.5)$('#totals').insertAdjacentHTML('beforeend',`<div class="tot"><span>Received</span><span>${fmt(r)}</span></div><div class="tot due"><span>Balance remaining</span><span>${fmt(t.total-r)}</span></div>`)}
 if(!onl&&t.total>0){const s=[...new Set([t.total,Math.ceil(t.total/100)*100,Math.ceil(t.total/500)*500,Math.ceil(t.total/1000)*1000].map(v=>+v.toFixed(2)))].slice(0,4);
  $('#quick').innerHTML=s.map((v,i)=>`<button type="button" data-v="${v}">${i?fmt(v):'Exact'}</button>`).join('')}else $('#quick').innerHTML='';
 $('#payhint').innerHTML=onl?qrCard(t.total):''}
function qrCard(total){const p=$('#pay').value,acct=p==='JazzCash'?CFG.jazz:CFG.easy,n=(sales.length?Math.max(...sales.map(s=>s.no)):1000)+1;
 return `<div class="qrcard"><div class="qrmini">${qrSvg(`${CFG.title.split(' ')[0]} | ${p} ${acct} | Rs ${Math.round(total)}`)}</div><div class="qrinfo"><b>Scan to pay with ${p}</b><span class="qamt">${fmt(total)}</span><small>${esc(CFG.title)}<br>${esc(acct)}</small><em>The customer scans this code in their app. Press Complete sale to confirm the payment.</em></div></div>`}
$('#quick').onclick=e=>{const b=e.target.closest('button');if(b){$('#paid').value=b.dataset.v;renderCart()}};
$('#cartList').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=+b.dataset.id,l=cart.find(x=>x.id===id),p=products.find(x=>x.id===id);
 if(b.dataset.a==='+'){if(l.qty<p.stock)l.qty++;else toast('No more stock')}
 if(b.dataset.a==='-'){l.qty--;if(l.qty<1)cart=cart.filter(x=>x!==l)}
 if(b.dataset.a==='x')cart=cart.filter(x=>x!==l);renderCart()};
$('#disc').oninput=$('#gst').onchange=renderCart;
$('#clearCart').onclick=()=>{cart=[];renderCart()};
$('#otype').onchange=()=>{$('#dfields').style.display=$('#otype').value==='delivery'?'grid':'none';renderCart()};
$('#city').onchange=renderCart;
$('#pay').onchange=()=>{renderCart();const q=document.querySelector('.qrcard');if(q)setTimeout(()=>q.scrollIntoView({block:'center',behavior:'smooth'}),60)};
$('#checkout').onclick=()=>{
 if(!cart.length)return toast('Add at least one item first');
 const t=calc(),dl=$('#otype').value==='delivery',ph=$('#ph').value.trim(),ad=$('#addr').value.trim(),pv=$('#paid').value,cust=$('#cust').value.trim()||'Walk-in customer',onl=/^(JazzCash|Easypaisa)$/.test($('#pay').value);
 if(dl&&(!/^03\d{9}$/.test(ph)||ad.length<8))return toast('Enter a valid mobile (03XXXXXXXXX) and full address');
 let paid=pv===''?((dl&&!onl)?0:t.total):+pv,change=0;
 if(!(paid>=0))return toast('Enter a valid amount received');
 if(paid>t.total+0.5){if(onl)paid=t.total;else{change=+(paid-t.total).toFixed(2);paid=t.total}}
 const n=(sales.length?Math.max(...sales.map(s=>s.no)):1000)+1;
 const s={no:n,t:Date.now(),cust,pay:$('#pay').value,disc:+$('#disc').value||0,gst:+$('#gst').value,type:dl?'delivery':'store',status:dl?'Pending':'Completed',
  phone:dl?ph:'',addr:dl?ad:'',city:dl?$('#city').value:'',dfee:t.del,paid,change,payments:[],by:role,
  items:cart.map(i=>({...i})),sub:t.sub,dv:t.dv,g:t.g,total:t.total};
 if(onl&&paid>0)onlinePay(s,paid,txn=>{s.txn=txn;finalize(s)});else finalize(s)};
function finalize(s){
 if(s.paid)s.payments.push({t:Date.now(),amt:s.paid});
 const low=[];cart.forEach(i=>{const p=products.find(p=>p.id===i.id);p.stock-=i.qty;if(p.stock<=10)low.push(p.name)});
 sales.unshift(s);saveS();saveP();cart=[];['#cust','#ph','#addr','#paid'].forEach(x=>$(x).value='');$('#disc').value=0;receipt(s);renderPos();
 toast(s.change?'Sale completed · return '+fmt(s.change)+' change to the customer':low.length?'Sale completed · low stock: '+low.slice(0,2).join(', '):'Sale completed')}
/* ---------- QR payment (JazzCash / Easypaisa) ---------- */
let qtimer=null;function stopQ(){clearInterval(qtimer);qtimer=null}
function makeQR(text){
 const D=[16,28,44,64,86,108,124,154,182,216],E=[10,16,26,18,24,16,18,22,22,26],NB=[1,1,1,2,2,4,4,4,5,5],RAW=[26,44,70,100,134,172,196,242,292,346],
 AP=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
 let bytes=[...new TextEncoder().encode(text)].slice(0,213),v=0;while(v<9&&bytes.length>D[v]-2)v++;
 const bits=[],push=(x,n)=>{for(let i=n-1;i>=0;i--)bits.push((x>>>i)&1)};
 push(4,4);push(bytes.length,v<9?8:16);bytes.forEach(b=>push(b,8));
 const cap=D[v]*8;push(0,Math.min(4,cap-bits.length));while(bits.length%8)bits.push(0);for(let p=0xEC;bits.length<cap;p^=0xEC^0x11)push(p,8);
 const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(''),2));
 const gm=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z};
 const ec=E[v],g=[...Array(ec-1).fill(0),1];for(let i=0,r=1;i<ec;i++){for(let k=0;k<g.length;k++){g[k]=gm(g[k],r);if(k+1<g.length)g[k]^=g[k+1]}r=gm(r,2)}
 const rs=d=>{const o=Array(ec).fill(0);d.forEach(b=>{const f=b^o.shift();o.push(0);g.forEach((q,i)=>o[i]^=gm(q,f))});return o};
 const nb=NB[v],sl=Math.floor(RAW[v]/nb),ns=nb-RAW[v]%nb,blocks=[];let k0=0;
 for(let i=0;i<nb;i++){const len=sl-ec+(i<ns?0:1);blocks.push(cw.slice(k0,k0+len));k0+=len}
 const eccs=blocks.map(rs),all=[];for(let i=0;i<Math.max(...blocks.map(b=>b.length));i++)blocks.forEach(b=>{if(i<b.length)all.push(b[i])});
 for(let i=0;i<ec;i++)eccs.forEach(e=>all.push(e[i]));
 const N=v*4+21,mk=()=>[...Array(N)].map(()=>Array(N).fill(false)),m=mk(),f=mk();
 const set=(x,y,d)=>{if(x>=0&&x<N&&y>=0&&y<N){m[y][x]=d;f[y][x]=true}};
 for(let i=0;i<N;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
 [[3,3],[N-4,3],[3,N-4]].forEach(([cx,cy])=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!=2&&d!=4)}});
 const ap=AP[v],L=ap.length-1;ap.forEach((a,i)=>ap.forEach((b,jj)=>{if((i==0&&jj==0)||(i==0&&jj==L)||(i==L&&jj==0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(a+dx,b+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}));
 const fmt_=(s,mask)=>{let r=mask;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const bt=((mask<<10)|r)^0x5412,q=i=>((bt>>>i)&1)!=0;
  for(let i=0;i<=5;i++)s(8,i,q(i));s(8,7,q(6));s(8,8,q(7));s(7,8,q(8));for(let i=9;i<15;i++)s(14-i,8,q(i));
  for(let i=0;i<8;i++)s(N-1-i,8,q(i));for(let i=8;i<15;i++)s(8,N-15+i,q(i));s(8,N-8,true)};
 fmt_(set,0);
 if(v>=6){let r=v+1;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const bt=((v+1)<<12)|r;for(let i=0;i<18;i++){const q=((bt>>>i)&1)!=0,a=N-11+i%3,b=Math.floor(i/3);set(a,b,q);set(b,a,q)}}
 let bi=0;const tot=all.length*8;
 for(let right=N-1;right>=1;right-=2){if(right==6)right=5;for(let vert=0;vert<N;vert++)for(let jj=0;jj<2;jj++){const x=right-jj,up=((right+1)&2)==0,y=up?N-1-vert:vert;if(!f[y][x]&&bi<tot){m[y][x]=((all[bi>>>3]>>>(7-(bi&7)))&1)!=0;bi++}}}
 const MK=[(x,y)=>(x+y)%2==0,(x,y)=>y%2==0,(x,y)=>x%3==0,(x,y)=>(x+y)%3==0,(x,y)=>(Math.floor(x/3)+Math.floor(y/2))%2==0,(x,y)=>x*y%2+x*y%3==0,(x,y)=>(x*y%2+x*y%3)%2==0,(x,y)=>((x+y)%2+x*y%3)%2==0];
 const pen=G=>{let p=0;for(let t=0;t<2;t++)for(let a=0;a<N;a++){let run=1;for(let b=1;b<N;b++){const c1=t?G[b][a]:G[a][b],c0=t?G[b-1][a]:G[a][b-1];if(c1==c0){run++;if(run==5)p+=3;else if(run>5)p++}else run=1}}
  let dk=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(G[y][x])dk++;if(x&&y&&G[y][x]==G[y][x-1]&&G[y][x]==G[y-1][x]&&G[y][x]==G[y-1][x-1])p+=3}
  return p+Math.floor(Math.abs(dk*20-N*N*10)/(N*N))*10};
 let best=null,bp=1e9;
 for(let k=0;k<8;k++){const mm=m.map(r=>r.slice());for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(!f[y][x]&&MK[k](x,y))mm[y][x]=!mm[y][x];fmt_((x,y,d)=>{mm[y][x]=d},k);const p=pen(mm);if(p<bp){bp=p;best=mm}}
 return best}
function qrSvg(t){const G=makeQR(t),n=G.length,q=4;let d='';G.forEach((r,y)=>r.forEach((c,x)=>{if(c)d+=`M${x+q} ${y+q}h1v1h-1z`}));
 return `<svg viewBox="0 0 ${n+q*2} ${n+q*2}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#0b1f33"/></svg>`}
function onlinePay(s,amt,done){
 const jz=s.pay==='JazzCash',acct=jz?CFG.jazz:CFG.easy,col=jz?'#d3122d':'#12a150';let left=300,nonce=1,pin='',txn='';
 const payload=()=>`${CFG.title} | ${s.pay} ${acct} | Invoice #${s.no} | Rs ${Math.round(amt)} | Ref ${s.t.toString(36).toUpperCase()}${nonce}`;
 modal(`<div class="opay"><div class="oleft"><h3>Pay with ${s.pay}</h3><p class="sub">Ask the customer to open their ${s.pay} app and scan this code.</p>
  <div class="qrbox" id="qrb">${qrSvg(payload())}</div>
  <div class="qmeta"><b>${fmt(amt)}</b><span>${esc(CFG.title)} · ${esc(acct)}</span></div>
  <div class="timer">Code expires in <b id="qt">05:00</b></div><div class="wait" id="wait"><i class="pulse"></i>Waiting for the customer to scan…</div>
  <div class="row2"><button class="ghost" id="qcancel">Cancel</button><button class="primary" id="qsim">Demo: customer scans</button></div></div>
  <div class="phone" id="phone" style="display:none"><div class="screen" id="scr"></div></div></div>`,'wide');
 stopQ();qtimer=setInterval(()=>{left--;if(left<=0){left=300;nonce++;$('#qrb').innerHTML=qrSvg(payload());toast('QR code refreshed')}
  const q=$('#qt');if(q)q.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0')},1000);
 $('#qcancel').onclick=closeM;
 const head=`<div class="shead" style="background:${col}">${s.pay}<small>Demo customer phone</small></div>`,btn=(n,t)=>`<button class="pbtn" style="background:${col}" data-n="${n}">${t}</button>`;
 const step=n=>{const S=$('#scr');
  if(n==1)S.innerHTML=head+`<div class="sbody"><small>QR code scanned</small><b class="pm">${esc(CFG.title)}</b><small>${esc(acct)}</small><div class="pamt">${fmt(amt)}</div>${btn(2,'Next')}</div>`;
  if(n==2)S.innerHTML=head+`<div class="sbody"><b class="pm">Confirm payment</b><div class="prow"><span>To</span><b>${esc(CFG.title)}</b></div><div class="prow"><span>Invoice</span><b>#${s.no}</b></div><div class="prow"><span>Amount</span><b>${fmt(amt)}</b></div><div class="prow"><span>Fee</span><b>Rs 0</b></div>${btn(3,'Confirm')}</div>`;
  if(n==3){pin='';S.innerHTML=head+`<div class="sbody"><b class="pm">Enter your MPIN</b><div class="dots" id="dots"><i></i><i></i><i></i><i></i></div><div class="kp">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>`<button data-k="${k}" ${k===''?'disabled':''}>${k}</button>`).join('')}</div></div>`}
  if(n==4){S.innerHTML=head+`<div class="sbody"><div class="spin"></div><small style="text-align:center">Processing payment…</small></div>`;setTimeout(()=>step(5),1500)}
  if(n==5){txn=(jz?'JC':'EP')+String(Date.now()).slice(-9)+Math.floor(Math.random()*90+10);
   S.innerHTML=head+`<div class="sbody ok"><svg class="tick" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg><b class="pm">Payment successful</b><div class="pamt">${fmt(amt)}</div><small>Transaction ID ${txn}</small>${btn('done','Done')}</div>`;
   $('#wait').className='wait got';$('#wait').innerHTML=ic('check')+'Payment received · '+txn;stopQ()}};
 $('#qsim').onclick=()=>{$('#phone').style.display='block';$('#qsim').disabled=true;$('#wait').innerHTML='<i class="pulse"></i>Customer scanned · waiting for confirmation…';step(1)};
 $('#scr').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.n==='done')return done(txn);if(b.dataset.n)return step(+b.dataset.n);
  if(b.dataset.k!==undefined){const k=b.dataset.k;if(k==='⌫')pin=pin.slice(0,-1);else if(pin.length<4)pin+=k;
   document.querySelectorAll('#dots i').forEach((d,i)=>d.classList.toggle('f',i<pin.length));if(pin.length===4)setTimeout(()=>step(4),250)}}}
/* ---------- Payment account settings ---------- */
$('#cfgBtn').onclick=()=>modal(`<h3>Payment accounts</h3><p class="sub">Shown on the QR code when a customer pays with JazzCash or Easypaisa.</p><div class="form"><label>Account title<input id="c1" value="${esc(CFG.title)}"></label><label>JazzCash number<input id="c2" value="${esc(CFG.jazz)}"></label><label>Easypaisa number<input id="c3" value="${esc(CFG.easy)}"></label>
 <div class="row2"><button class="ghost" onclick="closeM()">Cancel</button><button class="primary" id="c4">Save</button></div></div>`);
document.addEventListener('click',e=>{if(e.target.id==='c4'){CFG.title=$('#c1').value.trim()||CFG.title;CFG.jazz=$('#c2').value.trim()||CFG.jazz;CFG.easy=$('#c3').value.trim()||CFG.easy;save('gs_cfg',CFG);closeM();toast('Payment accounts saved')}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&view==='pos'&&!/INPUT|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$('#q').focus()}});
function receipt(s){const d=due(s);modal(`<div class="rc"><h3 style="text-align:center;font-family:inherit">AL-MADINA GENERAL STORE</h3><div style="text-align:center">Invoice #${s.no}${s.type==='delivery'?' · HOME DELIVERY':''}<br>${new Date(s.t).toLocaleString('en-PK')}</div><hr>
 Customer: ${esc(s.cust)}<br>Payment: ${s.pay}${s.txn?' · Txn '+s.txn:''}${s.by?'<br>Served by: '+s.by:''}${s.type==='delivery'?`<br>Phone: ${s.phone}<br>Address: ${esc(s.addr)}, ${s.city}<br>Status: ${s.status}`:''}<hr>
 ${s.items.map(i=>`<div class="tot"><span>${i.qty} × ${esc(i.name)}${i.rq?' (returned '+i.rq+')':''}</span><span>${fmt(i.qty*i.price)}</span></div>`).join('')}<hr>
 <div class="tot"><span>Subtotal</span><span>${fmt(s.sub)}</span></div><div class="tot"><span>Discount (${s.disc}%)</span><span>− ${fmt(s.dv)}</span></div>
 <div class="tot"><span>GST (${s.gst}%)</span><span>${fmt(s.g)}</span></div>${s.dfee?`<div class="tot"><span>Delivery fee</span><span>${fmt(s.dfee)}</span></div>`:''}
 <div class="tot g"><span>TOTAL</span><span>${fmt(s.total)}</span></div>
 ${(s.refunds||[]).map(r=>`<div class="tot"><span>Refund ${new Date(r.t).toLocaleDateString('en-PK')} (${esc(r.reason||'—')})</span><span>− ${fmt(r.amt)}</span></div>`).join('')}
 <hr>${s.change?`<div class="tot"><span>Cash received</span><span>${fmt(paidOf(s)+s.change)}</span></div><div class="tot"><span>Change returned</span><span>${fmt(s.change)}</span></div>`:''}<div class="tot"><span>Paid</span><span>${fmt(paidOf(s))}</span></div>${s.cashBack?`<div class="tot"><span>Cash returned</span><span>${fmt(s.cashBack)}</span></div>`:''}
 <div class="tot"><b>Balance due</b><b>${fmt(d)}</b></div>
 <p style="text-align:center;margin-top:10px">Thank you for shopping with us!</p></div>
 <div class="row2 noprint" style="margin-top:14px"><button class="ghost" onclick="closeM()">Close</button><button class="primary" onclick="window.print()">Print receipt</button></div>`)}
/* ---------- Refunds ---------- */
function doRefund(s,q,reason,restock,full){let v=0;const ri=[];
 s.items.forEach((i,k)=>{const n=Math.min(q[k]||0,i.qty-(i.rq||0));if(n>0){i.rq=(i.rq||0)+n;v+=n*i.price*(1-s.disc/100)*(1+s.gst/100);ri.push({name:i.name,qty:n});
  if(restock){const p=products.find(x=>x.id===i.id);if(p)p.stock+=n}}});
 if(full)v=s.total-(s.refunded||0);
 if(v<=0)return false;
 s.paid=paidOf(s);s.refunded=(s.refunded||0)+v;
 const out=Math.max(0,s.paid-(s.cashBack||0)-(s.total-s.refunded));s.cashBack=(s.cashBack||0)+out;
 (s.refunds=s.refunds||[]).push({t:Date.now(),items:ri,amt:v,cash:out,reason,by:role});saveS();saveP();return{v,out}}
function refundUI(no){const s=sales.find(x=>x.no===no);
 if(s.status==='Cancelled'||net(s)<=0)return toast('Nothing left to refund on this invoice');
 if(!adminOk())return toast('Wrong admin password');
 modal(`<h3>Refund · Invoice #${no}</h3><div class="form">${s.items.map((i,k)=>{const m=i.qty-(i.rq||0);return`<div class="li"><span>${esc(i.name)} <small>(${m} refundable)</small></span><input type="number" min="0" max="${m}" value="0" data-k="${k}" class="rq" style="width:74px" ${m?'':'disabled'}></div>`}).join('')}
 <label>Reason<input id="rr" placeholder="e.g. damaged, wrong item, expired"></label>
 <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="rs" checked style="width:auto"> Return items to stock</label>
 <div class="tot g"><span>Refund value</span><span id="rv">Rs 0</span></div>
 <div class="row2"><button class="ghost" onclick="closeM()">Cancel</button><button class="primary" id="rgo">Confirm refund</button></div></div>`);
 const qs=()=>[...document.querySelectorAll('.rq')].map(e=>Math.min(+e.max,Math.max(0,+e.value||0)));
 const val=()=>qs().reduce((a,n,k)=>a+n*s.items[k].price*(1-s.disc/100)*(1+s.gst/100),0);
 document.querySelectorAll('.rq').forEach(e=>e.oninput=()=>$('#rv').textContent=fmt(val()));
 $('#rgo').onclick=()=>{const r=doRefund(s,qs(),$('#rr').value.trim(),$('#rs').checked);if(!r)return toast('Select at least one item to refund');
  closeM();toast(r.out?'Refund done · return '+fmt(r.out)+' cash to customer':'Refund done · adjusted against balance due');go(view)}}
/* ---------- Deliveries ---------- */
let dfilter='All';
function renderDel(){const all=sales.filter(s=>s.type==='delivery'),st=['All',...STEPS,'Cancelled'],list=all.filter(s=>dfilter==='All'||s.status===dfilter);
 $('#v-del').innerHTML=`<h2>Online Deliveries</h2><p class="sub">Track every home-delivery order from packing to doorstep. Free delivery above Rs 5,000.</p>
 <div class="chips" style="margin-bottom:14px">${st.map(x=>`<button class="chip ${x===dfilter?'on':''}" data-s="${x}">${x} (${x==='All'?all.length:all.filter(s=>s.status===x).length})</button>`).join('')}</div>
 <div class="wrap"><table><thead><tr><th>Invoice</th><th>Customer & address</th><th>Total</th><th>Balance (COD)</th><th>Progress</th><th>Status</th><th></th></tr></thead><tbody>${list.length?list.map(s=>{const k=STEPS.indexOf(s.status),nx=STEPS[k+1];
 return`<tr><td>#${s.no}<br><small>${new Date(s.t).toLocaleDateString('en-PK')}</small></td><td><b>${esc(s.cust)}</b><br><small>${s.phone} · ${esc(s.addr)}, ${s.city}</small></td><td>${fmt(net(s))}</td><td>${fmt(due(s))}</td>
 <td class="steps">${s.status==='Cancelled'?'—':STEPS.map((_,i)=>i<=k?'●':'○').join(' ')}</td><td><span class="tag ${s.status==='Delivered'?'t-ok':s.status==='Cancelled'?'t-out':'t-low'}">${s.status}</span></td>
 <td>${nx&&s.status!=='Cancelled'?`<button class="primary" onclick="advance(${s.no})">Mark ${nx}</button> `:''}${s.status!=='Delivered'&&s.status!=='Cancelled'?`<button class="danger" onclick="cancelOrder(${s.no})">Cancel</button>`:''}</td></tr>`}).join(''):'<tr><td colspan="7" class="empty">No delivery orders here yet</td></tr>'}</tbody></table></div>`;
 $('#v-del').querySelector('.chips').onclick=e=>{if(e.target.dataset.s){dfilter=e.target.dataset.s;renderDel()}}}
function advance(no){const s=sales.find(x=>x.no===no);s.status=STEPS[STEPS.indexOf(s.status)+1];saveS();renderDel();
 toast(s.status==='Delivered'&&due(s)>0?'Delivered · collect '+fmt(due(s))+' (see Dues)':'Order marked '+s.status)}
function cancelOrder(no){if(!adminOk())return toast('Wrong admin password');const s=sales.find(x=>x.no===no);
 if(!confirm('Cancel order #'+no+'? Items go back to stock and any paid amount is returned.'))return;
 doRefund(s,s.items.map(i=>i.qty-(i.rq||0)),'Order cancelled',true,true);s.status='Cancelled';saveS();renderDel();toast('Order cancelled')}
/* ---------- Dues & balances ---------- */
function renderDue(){const L=sales.filter(s=>due(s)>0),tot=L.reduce((a,s)=>a+due(s),0),by={};L.forEach(s=>by[s.cust]=(by[s.cust]||0)+due(s));
 $('#v-due').innerHTML=`<h2>Dues & Balances</h2><p class="sub">Credit and cash-on-delivery amounts still to be collected. Total outstanding: <b>${fmt(tot)}</b></p>
 <div class="panel" style="margin-bottom:14px"><h3>Balance by customer</h3><div class="list">${Object.keys(by).length?Object.entries(by).sort((a,b)=>b[1]-a[1]).map(x=>`<div class="li"><span>${esc(x[0])}</span><b>${fmt(x[1])}</b></div>`).join(''):'<div class="empty">No pending balances. All accounts are clear.</div>'}</div></div>
 <div class="wrap"><table><thead><tr><th>Invoice</th><th>Customer</th><th>Total</th><th>Paid</th><th>Balance</th><th></th></tr></thead><tbody>${L.map(s=>`<tr><td>#${s.no}</td><td>${esc(s.cust)}</td><td>${fmt(net(s))}</td><td>${fmt(paidOf(s)-(s.cashBack||0))}</td><td><b>${fmt(due(s))}</b></td><td><button class="primary" onclick="payUI(${s.no})">Receive payment</button></td></tr>`).join('')||'<tr><td colspan="6" class="empty">Nothing due</td></tr>'}</tbody></table></div>`}
function payUI(no){const s=sales.find(x=>x.no===no);modal(`<h3>Receive payment · #${no}</h3><div class="form"><p>${esc(s.cust)} owes <b>${fmt(due(s))}</b></p><label>Amount received (Rs)<input id="pa" type="number" min="1" max="${Math.round(due(s))}" value="${Math.round(due(s))}"></label>
 <div class="row2"><button class="ghost" onclick="closeM()">Cancel</button><button class="primary" id="pgo">Save payment</button></div></div>`);
 $('#pgo').onclick=()=>{const a=+$('#pa').value;if(!(a>0)||a>due(s)+0.5)return toast('Enter an amount up to '+fmt(due(s)));
  s.paid=paidOf(s)+a;(s.payments=s.payments||[]).push({t:Date.now(),amt:a});saveS();closeM();toast(due(s)>0?'Saved · '+fmt(due(s))+' still remaining':'Account cleared');renderDue()}}
/* ---------- Inventory ---------- */
function renderInv(){
 $('#v-inv').innerHTML=`<h2>Inventory</h2><p class="sub">${products.length} products · add, edit, restock or remove items.</p>
 <div class="tools"><input id="iq" placeholder="Search inventory…"><button class="primary" id="addP">+ Add product</button></div>
 <div class="wrap"><table><thead><tr><th>Item</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr></thead><tbody id="ib"></tbody></table></div>`;
 const draw=()=>{const q=$('#iq').value.toLowerCase();$('#ib').innerHTML=products.filter(p=>p.name.toLowerCase().includes(q)).map(p=>`<tr><td><span class="cl">${pic(p,'cth')} ${esc(p.name)}</span></td><td>${esc(p.cat)}</td><td>${fmt(p.price)}</td><td>${p.stock}</td>
 <td><span class="tag ${p.stock<1?'t-out':p.stock<=10?'t-low':'t-ok'}">${p.stock<1?'Out of stock':p.stock<=10?'Low':'In stock'}</span></td>
 <td><button class="ghost" onclick="editP(${p.id})">Edit</button> <button class="ghost" title="Find a different picture" aria-label="Find a different picture" onclick="newPhoto(${p.id})">${ic('refresh')}</button> <button class="danger" onclick="delP(${p.id})">Delete</button></td></tr>`).join('')};
 $('#iq').oninput=draw;$('#addP').onclick=()=>editP(0);draw()}
function editP(id){const p=products.find(x=>x.id===id)||{name:'',cat:'Grocery',price:'',stock:'',em:''};
 modal(`<h3>${id?'Edit':'Add'} product</h3><div class="form"><label>Name<input id="pn" value="${esc(p.name)}"></label><label>Category<input id="pc" value="${esc(p.cat)}" list="cl"></label>
 <datalist id="cl">${[...new Set(products.map(x=>x.cat))].map(c=>`<option>${esc(c)}`).join('')}</datalist>
 <div class="row2"><label>Price (Rs)<input id="pp" type="number" min="0" value="${p.price}"></label><label>Stock<input id="ps" type="number" min="0" value="${p.stock}"></label></div>
 <div class="row2"><button class="ghost" onclick="closeM()">Cancel</button><button class="primary" onclick="saveProd(${id})">Save product</button></div></div>`)}
function saveProd(id){const n=$('#pn').value.trim(),pr=+$('#pp').value,st=+$('#ps').value;
 if(!n||!(pr>=0)||!(st>=0)||$('#pp').value===''||$('#ps').value==='')return toast('Name, price and stock are required');
 if(products.some(x=>x.id!==id&&x.name.toLowerCase()===n.toLowerCase()))return toast('A product with this name already exists');
 const d={name:n,cat:$('#pc').value.trim()||'General',price:pr,stock:st,em:''};let pid=id,renamed=false;
 if(id){const p=products.find(x=>x.id===id);renamed=p.name!==n;Object.assign(p,d);if(renamed){delete p.photo;delete p.img;p.tried=false}}
 else{pid=Math.max(0,...products.map(x=>x.id))+1;products.push({id:pid,...d})}
 const p=products.find(x=>x.id===pid);if(!id||renamed){const k=seedMatch(n);if(k)p.img=k}
 saveP();closeM();renderInv();const need=!p.img&&!p.photo&&navigator.onLine;toast(need?'Product saved. Finding a picture for it…':'Product saved');
 if(need)attachPhoto(pid).then(ok=>{if(ok)toast('Picture added for '+n)})}
function delP(id){const p=products.find(x=>x.id===id);if(p&&confirm('Delete "'+p.name+'"? It is removed permanently from this computer. Past sales stay in history.')){products=products.filter(x=>x.id!==id);saveP();renderInv()}}
/* ---------- History ---------- */
function renderHist(){
 $('#v-hist').innerHTML=`<h2>Sales History</h2><p class="sub">Every sale is saved with customer, items, payments and refunds.</p>
 <div class="tools"><input id="hq" placeholder="Search customer or invoice #…"><select id="hp"><option value="">All payments</option><option>Cash</option><option>Card</option><option>Easypaisa</option><option>JazzCash</option></select>
 <button class="ghost" id="exp">Export CSV</button><button class="danger" id="clr" data-admin>Clear history</button></div>
 <div class="wrap"><table><thead><tr><th>Invoice</th><th>Date & time</th><th>Customer</th><th>Type</th><th>Net total</th><th>Status</th><th></th></tr></thead><tbody id="hb"></tbody></table></div>`;
 const rows=()=>{const q=$('#hq').value.toLowerCase(),p=$('#hp').value;return sales.filter(s=>(!p||s.pay===p)&&(s.cust.toLowerCase().includes(q)||String(s.no).includes(q)))};
 const draw=()=>{const r=rows();$('#hb').innerHTML=r.length?r.map(s=>`<tr><td>#${s.no}</td><td>${new Date(s.t).toLocaleString('en-PK')}</td><td>${esc(s.cust)}</td><td><span class="tag ${s.type==='delivery'?'t-info':'t-ok'}">${s.type==='delivery'?'Delivery':'In-store'}</span></td><td><b>${fmt(net(s))}</b></td>
 <td><span class="tag ${PT[pstat(s)]}">${pstat(s)}${due(s)>0?' · '+fmt(due(s))+' due':''}</span></td><td><button class="ghost" onclick="receipt(sales.find(x=>x.no===${s.no}))">View</button> <button class="danger" onclick="refundUI(${s.no})">Refund</button></td></tr>`).join(''):'<tr><td colspan="7" class="empty">No sales recorded yet</td></tr>'};
 $('#hq').oninput=$('#hp').onchange=draw;draw();
 $('#exp').onclick=()=>{const c=['Invoice,Date,Customer,Type,Payment,Items,Total,Refunded,Paid,Due,Status',...rows().map(s=>[s.no,new Date(s.t).toISOString(),'"'+s.cust.replace(/"/g,'""')+'"',s.type,s.pay,'"'+s.items.map(i=>i.qty+'x '+i.name).join('; ').replace(/"/g,'""')+'"',Math.round(s.total),Math.round(s.refunded||0),Math.round(paidOf(s)),Math.round(due(s)),pstat(s)].join(','))].join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:'text/csv'}));a.download='sales-history.csv';a.click()};
 $('#clr').onclick=()=>{if(confirm('Delete ALL sales history?')){sales=[];saveS();renderHist()}}}
$('#resetBtn').onclick=()=>{if(confirm('Reset products and delete all sales?')){['gs_products','gs_products_bak','gs_seedv','gs_sales'].forEach(k=>localStorage.removeItem(k));location.reload()}};
const setTheme=t=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('gs_theme',t)}catch(e){}};
document.querySelectorAll('.themeBtn').forEach(b=>b.onclick=()=>{const r=document.documentElement;r.classList.add('tt');setTheme(r.dataset.theme==='dark'?'light':'dark');setTimeout(()=>r.classList.remove('tt'),450)});
$('#le').value=localStorage.getItem('gs_email')||'';
$('#eye').onclick=()=>{const p=$('#lp');p.type=p.type==='password'?'text':'password'};
const fieldErr=(f,e,m)=>{$(f).classList.toggle('bad',!!m);$(e).textContent=m||''};
$('#lf').onsubmit=e=>{e.preventDefault();const em=$('#le').value.trim(),pw=$('#lp').value;let bad=false;$('#lerr').textContent='';
 fieldErr('#fe','#eerr',!em?'Please enter your email address.':!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)?'That email address is not valid. Example: name@example.com':'');
 fieldErr('#fp','#perr',!pw?'Please enter your password.':'');
 if(!em||!pw||$('#fe').classList.contains('bad'))bad=true;
 if(!bad&&(em.toLowerCase()!==ADMIN_EMAIL||pw!==USERS.admin)){$('#lerr').textContent='Incorrect email or password. Only the administrator can sign in.';bad=true}
 if(bad){const b=$('.lbox');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
 if($('#rem').checked)localStorage.setItem('gs_email',em);else localStorage.removeItem('gs_email');
 role='admin';sessionStorage.setItem('gs_role','admin');$('#lp').value='';boot(true)};
$('#le').oninput=()=>fieldErr('#fe','#eerr','');$('#lp').oninput=()=>fieldErr('#fp','#perr','');
$('#logout').onclick=()=>{sessionStorage.removeItem('gs_role');location.reload()};
$('#paid').oninput=renderCart;
function fillFloaters(){const f=$('#floaters');if(f.children.length)return;
 const xs=[2,6,3,7,2,86,82,85,81,84],ys=[3,19,35,51,67,2,17,32,47,62],ps=products.filter(p=>p.img);
 xs.forEach((x,i)=>{const p=ps[(i*7+3)%ps.length],d=document.createElement('img');d.src='images/products/'+p.img+'.svg';d.alt='';d.onerror=()=>d.remove();
  d.style.cssText=`left:${x}%;top:${ys[i]}%;width:clamp(54px,${5+(i%3)*.5}vw,${72+(i%3)*8}px);--r:${(i%2?1:-1)*(6+i%5*3)}deg;animation-delay:${-i*0.9}s;animation-duration:${6+i%4*1.5}s`;f.appendChild(d)}) }
function boot(fresh){if(!role){fillFloaters();return $('#login').classList.add('on')}
 const nm='Administrator',h=new Date().getHours();
 $('#login').classList.remove('on');document.body.className=role;$('#who').innerHTML=ic(role==='admin'?'shield':'user')+nm;
 $('#greet').textContent=(h<12?'Good morning':h<17?'Good afternoon':'Good evening')+', '+nm;
 $('#tdate').textContent=new Date().toLocaleDateString('en-PK',{weekday:'long',day:'numeric',month:'long',year:'numeric'});$('#uchip').textContent=nm[0];
 if(!fresh)go('dash');setTimeout(autoPhotos,fresh?4500:2500);
 if(fresh){$('#sp-t').textContent='Welcome, '+nm;const s=$('#splash');s.classList.add('on');let done=false;const fin=()=>{if(done)return;done=true;setTimeout(()=>{go('dash');s.classList.remove('on')},250)};
  s.querySelector('.loadbar i').addEventListener('animationend',fin,{once:true});setTimeout(fin,2600)}}
boot();
