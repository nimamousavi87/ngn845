(()=>{
const C={"social-media/telegram":"پرمیوم تلگرام","ai":"هوش مصنوعی","vpn":"VPN"};
const T={"/cart/":"سبد خرید","/contact/":"ارتباط با ما","/about/":"درباره ما","/rules/":"قوانین"};
const path=location.pathname.replace(/index\.html$/,"").replace(/\/?$/,"/");
const cat=path.startsWith("/product-category/")?path.slice(18,-1):"";
const find=id=>PRODUCTS.find(p=>p.id===id);
const one=path.startsWith("/product/")?find(path.slice(9,-1)):null;
const tg="https://t.me/"+SITE.telegram, ig="https://instagram.com/"+SITE.instagram;
const order=t=>tg+"?text="+encodeURIComponent(t);
const money=n=>n?n.toLocaleString("fa-IR")+" تومان":"استعلام قیمت";
const $=id=>document.getElementById(id);
const icon=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
let cart=[];try{cart=JSON.parse(localStorage.cart||"[]").filter(find)}catch{}
const contact=`تلگرام: <a href="${tg}">@${SITE.telegram}</a><br>اینستاگرام: <a href="${ig}">${SITE.instagram}</a><br>تماس: <a href="tel:${SITE.phone}">${SITE.phone}</a>`;
const grid=l=>`<div class="grid">${l.map(p=>`<div class="item card"><a href="/product/${p.id}/"><div class="pic">${p.img?`<img src="${p.img}" alt="">`:p.cat==="vpn"?"VPN":"★"}</div><h3>${p.name}</h3></a><p>${money(p.price)}</p><button class="add" data-add="${p.id}">افزودن به سبد</button></div>`).join("")||"<p>محصولی پیدا نشد.</p>"}</div>`;
const inCat=k=>PRODUCTS.filter(p=>p.cat===k);
const box=(t,h)=>`<h1>${t}</h1><div class="page card">${h}</div>`;
const slide=(color,title,k)=>`<a class="slide card" href="/product-category/${k}/"><div class="art" style="background:${color}">${title}</div><div class="cap"><span>خرید ${title}</span><span>←</span></div></a>`;
function view(){
 if(path==="/")return `<div class="slider">${slide("linear-gradient(135deg,#8b2fc9,#17246f)","پرمیوم تلگرام","social-media/telegram")}${slide("#0f7a6c","هوش مصنوعی","ai")}${slide("#1c2f9a","VPN","vpn")}</div>`
  +Object.entries(C).map(([k,n])=>`<h1>${n}</h1>${grid(inCat(k))}`).join("")+box("ارتباط با ما",contact);
 if(C[cat])return `<h1>${C[cat]}</h1>`+grid(inCat(cat));
 if(one)return `<h1>${one.name}</h1>`+grid([one])+box("سفارش",`<a class="add" href="${order("سلام، سفارش: "+one.name)}">سفارش در تلگرام</a>`);
 if(path==="/cart/"){const l=cart.map(find);return box(T[path],l.length?l.map((p,n)=>`<p>${p.name} <button data-del="${n}">حذف</button></p>`).join("")+`<a class="add" href="${order("سلام، سفارش من:\n"+l.map(p=>p.name).join("\n"))}">ارسال سفارش در تلگرام</a>`:"سبد خرید خالی است.")}
 if(T[path])return box(T[path],contact);
 return box("صفحه پیدا نشد",`<a href="/">بازگشت به صفحه اصلی</a>`);
}
const links=[...Object.entries(C).map(([k,n])=>[`/product-category/${k}/`,n]),["/contact/","ارتباط با ما"]];
document.body.insertAdjacentHTML("afterbegin",`<div class="social"><div class="wrap"><a href="${tg}">تلگرام</a> <a href="${ig}">اینستاگرام</a></div></div>
<div class="wrap">
<header class="card"><button class="m" id="dots">⋯</button><a class="logo" href="/">موسیو</a><input class="search" id="q" placeholder="جستجو برای محصولات"><a class="pill" href="/cart/">سبد خرید (<span class="count">0</span>)</a><button class="moon" id="moon">☾</button></header>
<nav class="cats" id="cats">${links.map(([u,n])=>`<a class="card${u===path?" on":""}" href="${u}">${n}</a>`).join("")}</nav>
<main id="main"></main>
<footer><nav class="menu"><a href="/about/">درباره ما</a><a href="/rules/">قوانین</a></nav>${path==="/"?"":`<div>${contact}</div>`}<div class="enamad">${SITE.enamad||"جایگاه نماد اعتماد الکترونیکی"}</div><div>© موسیو</div></footer></div>
<a class="fab" href="${tg}">💬</a>
<nav class="bottom card">
<a href="/">${icon("M3 11l9-8 9 8v10H3zM12 15v3")}خانه</a>
<button id="find">${icon("M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zM21 21l-4-4")}جستجو</button>
<button id="catBtn">${icon("M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z")}دسته‌بندی</button>
<a href="/cart/">${icon("M3 4h2l3 12h10l3-8H7M9 20h.1M18 20h.1")}سبد (<span class="count">0</span>)</a>
<a href="/contact/">${icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-8 15-8 16 0")}تماس</a></nav>`);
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
