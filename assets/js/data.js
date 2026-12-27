const SITE={telegram:"nima_001",instagram:"nima.001n",phone:"09302648679"};

const WELCOME="به موسیو خوش آمدید! در حال حاضر تمامی سفارش‌ها از طریق تلگرام انجام می‌شود.";

// ===== بنرها =====
// title و text: نوشته روی بنر | link: با کلیک کجا برود
// img: عکس دسکتاپ 2400×900 | imgMobile: عکس موبایل 1080×1080
// نمونه: img:"/assets/images/b1.jpg", imgMobile:"/assets/images/b1-m.jpg"
// برای بنر جدید، یک خط {...}, را کپی کن
const BANNERS=[
 {title:"زمستان با موسیو",text:"اکانت‌های هوش مصنوعی و خدمات تلگرام",link:"/shop/",color:"#14235a,#4a68e0",img:"",imgMobile:""},
 {title:"پرمیوم تلگرام",text:"سه، شش و دوازده ماهه",link:"/product-category/social-media/telegram/",color:"#3b1470,#a33bd0",img:"",imgMobile:""},
 {title:"ChatGPT Plus",text:"سفارش مستقیم در تلگرام",link:"/shop/",color:"#062c26,#0f8a76",img:"",imgMobile:""},
];

const CATS=[
 {id:"chatgpt",name:"ChatGPT Plus",url:"/shop/"},
 {id:"ai",name:"هوش مصنوعی",url:"/product-category/ai/"},
 {id:"premium",name:"پرمیوم تلگرام",url:"/product-category/social-media/telegram/"},
 {id:"gift",name:"گیفت تلگرام",url:"/product-category/telegram-gift/"},
 {id:"vpn",name:"VPN",url:"/product-category/vpn/"}
];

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
