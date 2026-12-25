
(()=>{
const C={"ai":"هوش مصنوعی","social-media/telegram":"پرمیوم تلگرام","gift-card":"گیفت کارت","game":"جم بازی"};
const T={"/cart/":"سبد خرید","/about/":"درباره ما","/contact/":"ارتباط با ما","/rules/":"قوانین"};
const path=location.pathname.replace(/index\.html$/,"").replace(/\/?$/,"/");
const cat=path.startsWith("/product-category/")?path.slice(18,-1):"";
const find=id=>PRODUCTS.find(p=>p.id===id);
const one=path.startsWith("/product/")?find(path.slice(9,-1)):null;
const tg="https://t.me/"+SITE.telegram, ig="https://instagram.com/"+SITE.instagram;
const order=t=>tg+"?text="+encodeURIComponent(t);
const money=n=>n?n.toLocaleString("fa-IR")+" تومان":"استعلام قیمت";
const $=id=>document.getElementById(id);
let cart=[];try{cart=JSON.parse(localStorage.cart||"[]").filter(find)}catch{}
const contact=`تلگرام: <a href="${tg}">@${SITE.telegram}</a><br>اینستاگرام: <a href="${ig}">${SITE.instagram}</a><br>تماس: <a href="tel:${SITE.phone}">${SITE.phone}</a>`;
const grid=l=>`<div class="grid">${l.map(p=>`<div class="item card"><a href="/product/${p.id}/"><div class="pic">${p.img?`<img src="${p.img}" alt="">`:"★"}</div><h3>${p.name}</h3></a><p>${money(p.price)}</p><button class="add" data-add="${p.id}">افزودن به سبد</button></div>`).join("")||"<p>محصولی پیدا نشد.</p>"}</div>`;
const box=(t,h)=>`<h1>${t}</h1><div class="page card">${h}</div>`;
const slide=(color,title,link)=>`<a class="slide card" href="${link}"><div class="art" style="background:${color}">${title}</div><div class="cap"><span>خرید ${title}</span><span>←</span></div></a>`;
function view(){
 if(path==="/")return `<div class="slider">${slide("#0f7a6c","اشتراک ChatGPT","/product/chatgpt/")}${slide("#1c2f9a","پرمیوم تلگرام","/product-category/social-media/telegram/")}</div>
<div class="trust"><div class="card">پشتیبانی آنلاین<small>پاسخگویی در تلگرام</small></div><div class="card">سفارش آسان<small>بدون ثبت‌نام</small></div><div class="card">تحویل مجازی<small>در همان گفتگو</small></div></div>
<h1>موسیو، فروشگاه محصولات مجازی</h1>${grid(PRODUCTS)}`;
 if(C[cat])return `<h1>${C[cat]}</h1>`+grid(PRODUCTS.filter(p=>p.cat===cat));
 if(one)return `<h1>${one.name}</h1>`+grid([one])+box("سفارش",`<a class="add" href="${order("سلام، سفارش: "+one.name)}">سفارش در تلگرام</a>`);
 if(path==="/cart/"){const l=cart.map(find);return box(T[path],l.length?l.map((p,n)=>`<p>${p.name}، ${money(p.price)} <button data-del="${n}">حذف</button></p>`).join("")+`<a class="add" href="${order("سلام، سفارش من:\n"+l.map(p=>p.name).join("\n"))}">ارسال سفارش در تلگرام</a>`:"سبد خرید خالی است.")}
 if(T[path])return box(T[path],contact);
 return box("صفحه پیدا نشد",`<a href="/">بازگشت به صفحه اصلی</a>`);
}
const links=[["/","صفحه اصلی"],...Object.entries(C).map(([k,n])=>[`/product-category/${k}/`,n])];
document.body.insertAdjacentHTML("afterbegin",`<div class="social"><div class="wrap"><a href="${tg}">تلگرام</a><a href="${ig}">اینستاگرام</a></div></div>
<div class="wrap">
<header class="card"><button class="m" id="dots">⋯</button><a class="logo" href="/">موسیو</a><input class="search" id="q" placeholder="جستجو برای محصولات"><a class="pill" href="/cart/">سبد خرید (<span class="count">0</span>)</a><button class="moon" id="moon">☾</button></header>
<nav class="cats" id="cats">${links.map(([u,n])=>`<a class="card${u===path?" on":""}" href="${u}">${n}</a>`).join("")}</nav>
<main id="main"></main>
<footer><nav class="menu"><a href="/about/">درباره ما</a><a href="/contact/">ارتباط با ما</a><a href="/rules/">قوانین</a></nav><div>${contact}</div><div class="enamad">${SITE.enamad||"جایگاه نماد اعتماد الکترونیکی"}</div><div>© موسیو</div></footer></div>
<a class="fab" href="${tg}">💬</a>
<nav class="bottom card"><a href="/"><b>⌂</b>خانه</a><button id="find"><b>⌕</b>جستجو</button><button id="catBtn"><b>▦</b>دسته‌بندی</button><a href="/cart/"><b>🛒</b>سبد (<span class="count">0</span>)</a><a href="/contact/"><b>☺</b>پشتیبانی</a></nav>`);
function render(){
 $("main").innerHTML=view();
 document.querySelectorAll(".count").forEach(e=>e.textContent=cart.length);
}
const title=C[cat]||one?.name||T[path];if(title)document.title=title+" - فروشگاه موسیو";
const root=document.documentElement;
try{root.classList.toggle("dark",localStorage.dark==="1")}catch{}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.id==="moon"){const on=root.classList.toggle("dark");try{localStorage.dark=on?"1":"0"}catch{}}
 if(b.id==="dots"||b.id==="catBtn"){$("cats").classList.toggle("open");scrollTo(0,0)}
 if(b.id==="find"){document.querySelector("header").classList.add("find");scrollTo(0,0);$("q").focus()}
 if(b.dataset.add||b.dataset.del){
  if(b.dataset.add)cart.push(b.dataset.add);else cart.splice(+b.dataset.del,1);
  try{localStorage.cart=JSON.stringify(cart)}catch{}
  render();
 }
});
$("q").oninput=e=>{const v=e.target.value.trim().toLowerCase();$("main").innerHTML=v?grid(PRODUCTS.filter(p=>p.name.toLowerCase().includes(v))):view()};
render();
})();
