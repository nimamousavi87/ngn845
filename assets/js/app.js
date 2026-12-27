(()=>{
const path=location.pathname.replace(/index\.html$/,"").replace(/\/?$/,"/");
const tg="https://t.me/"+SITE.telegram;
const order=n=>tg+"?text="+encodeURIComponent(`سلام، وقت بخیر. می‌خواهم «${n}» را سفارش بدهم.`);

// لوگوی دائمی + کلاه زمستانی (اول دی تا آخر اسفند)
const now=new Date(), m=now.getMonth(), d=now.getDate();
const winter=(m===11&&d>=22)||m===0||m===1||(m===2&&d<=20);
const hat=`<g transform="translate(82 27) rotate(22)"><path d="M-24 6C-24-28 24-28 24 6Z" fill="#d93645"/><rect x="-28" width="56" height="13" rx="6.5" fill="#fff" stroke="#c5cbe0" stroke-width="2"/><circle cy="-22" r="8" fill="#fff" stroke="#c5cbe0" stroke-width="2"/></g>`;
const logo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -6 126 126"><rect x="8" y="16" width="104" height="104" rx="30" fill="#000a80"/><path d="M34 80V48L60 72L86 48V80" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 93C52 85 40 87 34 98C44 105 55 103 60 96C65 103 76 105 86 98C80 87 68 85 60 93Z" fill="#f2b632"/>${winter?hat:""}</svg>`;

const icon=d=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const support=`<svg viewBox="0 0 60 60" width="60" height="60" style="display:block;width:60px;height:60px"><circle cx="30" cy="30" r="30" fill="#000a80"/><path d="M44 30a14 13 0 0 1-20 11.5L16 44l2.5-7.5A13 13 0 1 1 44 30Z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><g fill="#fff"><circle cx="24" cy="30" r="2"/><circle cx="30" cy="30" r="2"/><circle cx="36" cy="30" r="2"/></g></svg>`;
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
document.querySelectorAll('link[rel="icon"]').forEach(e=>e.remove());
document.head.insertAdjacentHTML("beforeend",`<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodeURIComponent(logo)}"><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">`);

const pages=[["/","خانه","M3 11l9-8 9 8v10H3zM12 15v3"],["/shop/","محصولات","M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],["/contact/","تماس","M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-8 15-8 16 0"]];
const nav=withIcon=>pages.map(([u,n,d])=>`<a class="${u===path||(u==="/shop/"&&cat)?"on":""}" href="${u}">${withIcon?icon(d):""}${n}</a>`).join("");
document.body.innerHTML=`<div class="wrap">
<header class="card"><a class="logo" href="/">${logo}<b>موسیو</b></a><nav class="menu">${nav(false)}</nav><input id="q" class="search" placeholder="جستجو برای محصولات"><button id="moon" aria-label="حالت شب">☾</button></header>
<main id="main">${body}</main>
<footer>${contact}${socials}<p>© تمام حقوق این سایت برای فروشگاه موسیو محفوظ است.</p></footer></div>
<a class="fab" href="${tg}" aria-label="پشتیبانی" style="background:none;padding:0;width:60px;height:60px;display:block">${support}</a>
<nav class="bottom card">${nav(true)}<button id="find">${icon("M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zM21 21l-4-4")}جستجو</button></nav>
<dialog id="welcome" class="card">${logo}<p>${typeof WELCOME==="string"?WELCOME:"به موسیو خوش آمدید! در حال حاضر تمامی سفارش‌ها از طریق تلگرام انجام می‌شود."}</p><button class="btn" id="ok">متوجه شدم</button></dialog>`;

const $=id=>document.getElementById(id);
$("q").oninput=e=>{const v=e.target.value.trim().toLowerCase();$("main").innerHTML=v?grid(PRODUCTS.filter(p=>p.name.toLowerCase().includes(v))):body};
$("find").onclick=()=>{document.querySelector("header").classList.add("find");scrollTo(0,0);$("q").focus()};
const root=document.documentElement;
try{root.classList.toggle("dark",localStorage.dark==="1")}catch{}
$("moon").onclick=()=>{const on=root.classList.toggle("dark");try{localStorage.dark=on?"1":"0"}catch{}};
$("ok").onclick=()=>$("welcome").close();
const reload=performance.getEntriesByType("navigation")[0]?.type==="reload";
if(reload||!document.referrer.startsWith(location.origin))$("welcome").showModal();

let i=0;
setInterval(()=>{
 const s=document.querySelector(".slider");
 if(!s||document.hidden)return;
 i=(i+1)%s.children.length;
 const a=s.children[i].getBoundingClientRect(), b=s.getBoundingClientRect();
 s.scrollBy({left:a.left+a.width/2-b.left-b.width/2,behavior:"smooth"});
},4000);
})();
