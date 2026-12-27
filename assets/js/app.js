(()=>{
const path=location.pathname.replace(/index\.html$/,"").replace(/\/?$/,"/");
const tg="https://t.me/"+SITE.telegram;
const order=n=>tg+"?text="+encodeURIComponent(`سلام، وقت بخیر. می‌خواهم «${n}» را سفارش بدهم.`);
const dots=(list,fill)=>list.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("");
const logo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><circle cx="80" cy="84" r="74" fill="#000a80"/>
${dots([[24,62,3],[136,55,4],[30,110,2],[132,108,3],[42,34,2],[122,30,2]],"#fff")}
<circle cx="80" cy="102" r="36" fill="#ffd9b8"/>${dots([[66,98,4.5],[94,98,4.5]],"#14235a")}${dots([[56,110,6],[104,110,6]],"#f5a3a3")}
<path d="M80 112C72 104 58 106 52 118C64 125 76 122 80 115C84 122 96 125 108 118C102 106 88 104 80 112Z" fill="#3a2318"/>
<path d="M46 128Q80 150 114 128L118 142Q80 168 42 142Z" fill="#d93645"/><path d="M58 138l-3 15M72 144l-1 15M88 144l1 15M102 138l3 15" stroke="#fff" stroke-width="4"/>
<path d="M36 80C32 18 128 18 124 80Z" fill="#d93645"/><path d="M43 58l10 9 9-9 9 9 9-9 9 9 9-9 9 9 10-9" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
<rect x="34" y="72" width="92" height="18" rx="9" fill="#eef1ff"/>${dots([38,50,62,74,86,98,110,122].map(x=>[x,81,11]),"#fff")}
${dots([[68,31,11],[92,31,11],[73,19,11],[88,19,11],[80,27,15]],"#fff")}${dots([[74,23,3],[87,31,3],[84,17,2]],"#dbe2ff")}</svg>`;
const icon=d=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const socials=`<div class="socials">${[["telegram","#29a9ea",tg],["whatsapp","#25a244","https://wa.me/98"+SITE.phone.slice(1)],["instagram","#d62976","https://instagram.com/"+SITE.instagram]].map(([n,c,u])=>`<a style="background:${c}" href="${u}" target="_blank" rel="noopener" aria-label="${n}"><i class="fa-brands fa-${n}"></i></a>`).join("")}</div>`;
const contact=`<p>تلگرام: <a href="${tg}" dir="ltr">@${SITE.telegram}</a><br>تماس: <a href="tel:${SITE.phone}">${SITE.phone}</a><br>روزهای کاری: ۹ صبح تا ۲۳<br>روزهای تعطیل: ۱۰ صبح تا ۲۲</p>`;
const grid=l=>`<div class="grid">${l.map(p=>`<div class="item card"><div class="pic">${p.img?`<img src="${p.img}" alt="">`:p.cat==="vpn"?"VPN":"★"}</div><h3>${p.name}</h3><p>${p.price?p.price.toLocaleString("fa-IR")+" تومان":"استعلام قیمت"}</p><a class="btn" href="${order(p.name)}" target="_blank" rel="noopener">سفارش</a></div>`).join("")||"<p>محصولی پیدا نشد.</p>"}</div>`;

const bg=(img,color)=>(img?`url('${img}') center/cover,`:"")+`linear-gradient(120deg,${color})`;
const banner=b=>`<a class="banner" href="${b.link}" style="--d:${bg(b.img,b.color)};--m:${bg(b.imgMobile||b.img,b.color)}">${b.title?`<h2>${b.title}</h2>`:""}${b.text?`<p>${b.text}</p>`:""}${b.title||b.text?"<span>مشاهده</span>":""}</a>`;

const cat=CATS.find(c=>c.url===path);
let title="",body;
if(path==="/"){
 body=`<section class="hello">${logo}<h1>فروشگاه موسیو</h1><p>محصولات مجازی، با سفارش ساده در تلگرام</p><a class="btn" href="/shop/">مشاهده محصولات</a></section>
 <div class="slider">${BANNERS.map(banner).join("")}</div>
 <div class="trust"><div class="card">سفارش آسان<small>با پیام آماده</small></div><div class="card">پشتیبانی تلگرام<small>در ساعات کاری</small></div><div class="card">بدون ثبت‌نام<small>مستقیم سفارش بدهید</small></div></div>`;
}else if(cat){
 title="محصولات";
 body=`<h1>${cat.name}</h1><nav class="cats">${CATS.map(c=>`<a class="card${c===cat?" on":""}" href="${c.url}">${c.name}</a>`).join("")}</nav>${grid(PRODUCTS.filter(p=>p.cat===cat.id))}`;
}else if(path==="/contact/"){
 title="تماس با ما";body=`<h1>${title}</h1><div class="page card">${contact}${socials}</div>`;
}else{
 title="صفحه پیدا نشد";body=`<h1>${title}</h1><div class="page card"><a class="btn" href="/">خانه</a></div>`;
}
document.title=title?title+" - فروشگاه موسیو":"موسیو | فروشگاه محصولات مجازی";
document.head.insertAdjacentHTML("beforeend",`<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(logo)}"><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">`);

const pages=[["/","خانه","M3 11l9-8 9 8v10H3zM12 15v3"],["/shop/","محصولات","M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],["/contact/","تماس","M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-8 15-8 16 0"]];
const nav=withIcon=>pages.map(([u,n,d])=>`<a class="${u===path||(u==="/shop/"&&cat)?"on":""}" href="${u}">${withIcon?icon(d):""}${n}</a>`).join("");
document.body.innerHTML=`<div class="wrap">
<header class="card"><a class="logo" href="/">${logo}<b>موسیو</b></a><nav class="menu">${nav(false)}</nav><input id="q" class="search" placeholder="جستجو برای محصولات"><button id="moon" aria-label="حالت شب">☾</button></header>
<main id="main">${body}</main>
<footer>${contact}${socials}<p>© تمام حقوق این سایت برای فروشگاه موسیو محفوظ است.</p></footer></div>
<a class="fab" href="${tg}" aria-label="پشتیبانی">${icon("M21 12a9 9 0 0 1-13 8l-5 1 1-5a9 9 0 1 1 17-4zM8 12h.1M12 12h.1M16 12h.1")}</a>
<nav class="bottom card">${nav(true)}<button id="find">${icon("M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zM21 21l-4-4")}جستجو</button></nav>
<dialog id="welcome" class="card">${logo}<p>${WELCOME}</p><button class="btn" id="ok">متوجه شدم</button></dialog>`;

const $=id=>document.getElementById(id);
$("q").oninput=e=>{const v=e.target.value.trim().toLowerCase();$("main").innerHTML=v?grid(PRODUCTS.filter(p=>p.name.toLowerCase().includes(v))):body};
$("find").onclick=()=>{document.querySelector("header").classList.add("find");scrollTo(0,0);$("q").focus()};
const root=document.documentElement;
try{root.classList.toggle("dark",localStorage.dark==="1")}catch{}
$("moon").onclick=()=>{const on=root.classList.toggle("dark");try{localStorage.dark=on?"1":"0"}catch{}};
$("ok").onclick=()=>$("welcome").close();
let seen=false;try{seen=sessionStorage.seen;sessionStorage.seen="1"}catch{}
if(!seen)$("welcome").showModal();

// چرخش خودکار بنرها هر 4 ثانیه
let i=0;
setInterval(()=>{
 const s=document.querySelector(".slider");
 if(!s||document.hidden)return;
 i=(i+1)%s.children.length;
 const a=s.children[i].getBoundingClientRect(), b=s.getBoundingClientRect();
 s.scrollBy({left:a.left+a.width/2-b.left-b.width/2,behavior:"smooth"});
},4000);
})();
