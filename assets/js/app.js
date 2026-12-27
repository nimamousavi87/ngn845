(()=>{
const path=location.pathname.replace(/index\.html$/,"").replace(/\/?$/,"/");
const tg="https://t.me/"+SITE.telegram;
const order=n=>tg+"?text="+encodeURIComponent(`سلام، وقت بخیر. می‌خواهم «${n}» را سفارش بدهم.`);
const logo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="72" r="42" fill="#000a80"/><text x="60" y="94" text-anchor="middle" font-family="Tahoma" font-size="46" font-weight="bold" fill="#fff">م</text><path d="M24 48C26 4 94 4 96 48Z" fill="#d93645"/><path d="M32 30Q60 42 88 30" fill="none" stroke="#fff" stroke-width="5"/><rect x="19" y="44" width="82" height="16" rx="8" fill="#f4f6fb" stroke="#c5cbe0" stroke-width="2"/><circle cx="60" cy="14" r="11" fill="#f4f6fb" stroke="#c5cbe0" stroke-width="2"/></svg>`;
const socials=`<div class="socials">${[["telegram","#29a9ea",tg],["whatsapp","#25a244","https://wa.me/98"+SITE.phone.slice(1)],["instagram","#d62976","https://instagram.com/"+SITE.instagram]].map(([n,c,u])=>`<a style="background:${c}" href="${u}" target="_blank" rel="noopener" aria-label="${n}"><i class="fa-brands fa-${n}"></i></a>`).join("")}</div>`;
const contact=`<p>تلگرام: <a href="${tg}" dir="ltr">@${SITE.telegram}</a><br>تماس: <a href="tel:${SITE.phone}">${SITE.phone}</a><br>روزهای کاری: ۹ صبح تا ۲۳<br>روزهای تعطیل: ۱۰ صبح تا ۲۲</p>`;
const grid=l=>`<div class="grid">${l.map(p=>`<div class="item card"><div class="pic">${p.img?`<img src="${p.img}" alt="">`:p.cat==="vpn"?"VPN":"★"}</div><h3>${p.name}</h3><p>${p.price?p.price.toLocaleString("fa-IR")+" تومان":"استعلام قیمت"}</p><a class="btn" href="${order(p.name)}" target="_blank" rel="noopener">سفارش</a></div>`).join("")||"<p>محصولی پیدا نشد.</p>"}</div>`;

const cat=CATS.find(c=>c.url===path);
let title="",body;
if(path==="/"){
 body=`<section class="hello">${logo}<h1>فروشگاه موسیو</h1><p>محصولات مجازی، با سفارش ساده در تلگرام</p><a class="btn" href="/shop/">مشاهده محصولات</a></section>
 <div class="slider">${BANNERS.map(b=>`<a class="banner" href="${b.link}" style="background:${b.img?`url('${b.img}') center/cover,`:""}linear-gradient(120deg,${b.color})"><h2>${b.title}</h2><p>${b.text}</p><span>مشاهده</span></a>`).join("")}</div>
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

const nav=[["/","خانه"],["/shop/","محصولات"],["/contact/","تماس"]].map(([u,n])=>`<a class="${u===path?"on":""}" href="${u}">${n}</a>`).join("");
document.body.innerHTML=`<div class="wrap">
<header class="card"><a class="logo" href="/">${logo}<b>موسیو</b></a><nav class="menu">${nav}</nav><input id="q" class="search" placeholder="جستجو برای محصولات"><button id="moon" aria-label="حالت شب">☾</button></header>
<main id="main">${body}</main>
<footer>${contact}${socials}<p>© تمام حقوق این سایت برای فروشگاه موسیو محفوظ است.</p></footer></div>
<a class="fab" href="${tg}" aria-label="پشتیبانی"><i class="fa-regular fa-comment-dots"></i></a>
<nav class="bottom card">${nav}<button id="find">جستجو</button></nav>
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
})();
