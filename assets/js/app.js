(()=>{
const path=location.pathname.replace(/index\.html$/,"").replace(/\/?$/,"/");
const tg="https://t.me/"+SITE.telegram;
const order=name=>tg+"?text="+encodeURIComponent(`سلام، وقت بخیر. می‌خواهم «${name}» را سفارش بدهم.`);
const icon=d=>`<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const socials=`<div class="socials">${[["telegram","#29a9ea",tg],["whatsapp","#25a244","https://wa.me/98"+SITE.phone.slice(1)],["instagram","#d62976","https://instagram.com/"+SITE.instagram]].map(([n,c,u])=>`<a style="background:${c}" href="${u}" target="_blank" rel="noopener" aria-label="${n}"><i class="fa-brands fa-${n}"></i></a>`).join("")}</div>`;
const contact=`<p>تلگرام: <a href="${tg}" dir="ltr">@${SITE.telegram}</a><br>تماس: <a href="tel:${SITE.phone}">${SITE.phone}</a><br>روزهای کاری: ۹ صبح تا ۲۳<br>روزهای تعطیل: ۱۰ صبح تا ۲۲</p>`;
const grid=l=>`<div class="grid">${l.map(p=>`<div class="item card"><a href="/product/${p.id}/"><div class="pic">${p.img?`<img src="${p.img}" alt="">`:"★"}</div><h3>${p.name}</h3></a><p>${p.price?p.price.toLocaleString("fa-IR")+" تومان":"استعلام قیمت"}</p><a class="btn" href="${order(p.name)}" target="_blank" rel="noopener">سفارش</a></div>`).join("")||"<p>محصولی پیدا نشد.</p>"}</div>`;
const slide=(n,color,text,link)=>`<a class="slide card" href="${link}"><div class="art" style="background:url('/assets/images/slide${n}.jpg') center/cover,${color}">${text}</div><div class="cap"><span>خرید ${text}</span><span>←</span></div></a>`;
const one=PRODUCTS.find(p=>path==="/product/"+p.id+"/");

let title="", body;
if(path==="/"){
 body=`<div class="slider">${slide(1,"linear-gradient(120deg,#0a1410,#14503f)","اکانت ChatGPT","/product/chatgpt/")}${slide(2,"linear-gradient(120deg,#8b2fc9,#17246f)","پرمیوم تلگرام","/product-category/social-media/telegram/")}</div>
 <div class="trust"><div class="card">پشتیبانی تلگرام<small>در ساعات کاری</small></div><div class="card">سفارش آسان<small>با پیام آماده</small></div><div class="card">بدون ثبت‌نام<small>مستقیم سفارش بدهید</small></div></div>
 <h1>موسیو، فروشگاه محصولات مجازی</h1>${grid(PRODUCTS)}`;
}else if(path==="/shop/"){title="محصولات";body=`<h1>${title}</h1>${grid(PRODUCTS)}`;
}else if(path==="/product-category/social-media/telegram/"){title="پرمیوم تلگرام";body=`<h1>${title}</h1>${grid(PRODUCTS.filter(p=>p.cat==="telegram"))}`;
}else if(path==="/product-category/ai/"){title="هوش مصنوعی";body=`<h1>${title}</h1>${grid(PRODUCTS.filter(p=>p.cat==="ai"))}`;
}else if(one){title=one.name;body=`<h1>${title}</h1>${grid([one])}`;
}else if(path==="/contact/"){title="تماس با ما";body=`<h1>${title}</h1><div class="page card">${contact}${socials}</div>`;
}else{title="صفحه پیدا نشد";body=`<h1>${title}</h1><div class="page card"><a class="btn" href="/">صفحه اصلی</a></div>`;}
if(title)document.title=title+" - فروشگاه موسیو";

const cats=[["/","صفحه اصلی"],["/product-category/social-media/telegram/","پرمیوم تلگرام"],["/product/chatgpt/","ChatGPT"],["/product/gemini/","Gemini"],["/product/grok/","Grok"]];
document.head.insertAdjacentHTML("beforeend",`<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">`);
document.body.innerHTML=`<div class="social"><div class="wrap">${socials}</div></div>
<div class="wrap">
<header class="card"><button class="m" id="dots">⋯</button><a class="logo" href="/">موسیو</a><input id="q" class="search" placeholder="جستجو برای محصولات"><a class="pill" href="/contact/">تماس و پشتیبانی</a><button id="moon">☾</button></header>
<nav class="cats" id="cats">${cats.map(([u,n])=>`<a class="card${u===path?" on":""}" href="${u}">${n}</a>`).join("")}</nav>
<main id="main">${body}</main>
<footer>${contact}${socials}<p>© تمام حقوق این سایت برای فروشگاه موسیو محفوظ است.</p></footer></div>
<a class="fab" href="${tg}" aria-label="پشتیبانی">${icon("M21 12a9 9 0 0 1-13 8l-5 1 1-5a9 9 0 1 1 17-4zM8 12h.1M12 12h.1M16 12h.1")}</a>
<nav class="bottom card">
<a href="/">${icon("M3 11l9-8 9 8v10H3zM12 15v3")}خانه</a>
<button id="find">${icon("M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zM21 21l-4-4")}جستجو</button>
<button id="catBtn">${icon("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z")}دسته‌بندی</button>
<a href="/contact/">${icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-8 15-8 16 0")}پشتیبانی</a></nav>`;

const $=id=>document.getElementById(id);
const toggleCats=()=>{$("cats").classList.toggle("open");scrollTo(0,0)};
$("dots").onclick=$("catBtn").onclick=toggleCats;
$("find").onclick=()=>{document.querySelector("header").classList.add("find");scrollTo(0,0);$("q").focus()};
$("q").oninput=e=>{const v=e.target.value.trim().toLowerCase();$("main").innerHTML=v?grid(PRODUCTS.filter(p=>p.name.toLowerCase().includes(v))):body};
const root=document.documentElement;
try{root.classList.toggle("dark",localStorage.dark==="1")}catch{}
$("moon").onclick=()=>{const on=root.classList.toggle("dark");try{localStorage.dark=on?"1":"0"}catch{}};
})();
