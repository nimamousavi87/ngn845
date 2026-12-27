const SITE={telegram:"nima_001",instagram:"nima.001n",phone:"09302648679"};

// پیام ورود به سایت
const WELCOME="به موسیو خوش آمدید! در حال حاضر تمامی سفارش‌ها از طریق تلگرام انجام می‌شود.";

// بنرها: عکس خودت را در assets/images بگذار و مسیرش را در img بنویس
const BANNERS=[
 {title:"زمستان با موسیو",text:"اکانت‌های هوش مصنوعی و خدمات تلگرام",link:"/shop/",color:"#14235a,#4a68e0",img:""},
 {title:"پرمیوم تلگرام",text:"سه، شش و دوازده ماهه",link:"/product-category/social-media/telegram/",color:"#3b1470,#a33bd0",img:""},
 {title:"ChatGPT Plus",text:"سفارش مستقیم در تلگرام",link:"/shop/",color:"#062c26,#0f8a76",img:""}
];

// دسته‌ها؛ اولی در صفحه محصولات نمایش داده می‌شود
const CATS=[
 {id:"chatgpt",name:"ChatGPT Plus",url:"/shop/"},
 {id:"ai",name:"هوش مصنوعی",url:"/product-category/ai/"},
 {id:"premium",name:"پرمیوم تلگرام",url:"/product-category/social-media/telegram/"},
 {id:"gift",name:"گیفت تلگرام",url:"/product-category/telegram-gift/"},
 {id:"vpn",name:"VPN",url:"/product-category/vpn/"}
];

// price: عدد به تومان؛ 0 یعنی «استعلام قیمت»
const PRODUCTS=[
 {name:"اکانت ChatGPT Plus",cat:"chatgpt",price:0},
 {name:"اکانت Gemini",cat:"ai",price:0},
 {name:"اکانت Grok",cat:"ai",price:0},
 {name:"پرمیوم سه ماهه تلگرام",cat:"premium",price:0},
 {name:"پرمیوم شش ماهه تلگرام",cat:"premium",price:0},
 {name:"پرمیوم یکساله تلگرام",cat:"premium",price:0},
 {name:"گیفت تلگرام",cat:"gift",price:0},
 {name:"VPN یک ماهه، کاربر نامحدود، مولتی لوکیشن",cat:"vpn",price:0}
];
