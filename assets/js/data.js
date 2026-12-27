const SITE={telegram:"nima_001",instagram:"nima.001n",phone:"09302648679"};
const WELCOME="به موسیو خوش آمدید! در حال حاضر تمامی سفارش‌ها از طریق تلگرام انجام می‌شود.";

// بنرها: img عکس دسکتاپ 2400×900 ، imgMobile عکس موبایل 1080×1080
const BANNERS=[
 {title:"زمستان با موسیو",text:"اکانت‌های هوش مصنوعی و خدمات تلگرام",link:"/shop/",color:"#14235a,#4a68e0",img:"Mousio-Winter-Desktop-2400x900.jpg ",imgMobile:"Mousio-Winter-Mobile-1080x1080.jpg"},
 {title:"پرمیوم تلگرام",text:"سه، شش و دوازده ماهه",link:"/product-category/social-media/telegram/",color:"#3b1470,#a33bd0",img:"",imgMobile:""},
 {title:"ChatGPT Plus",text:"سفارش مستقیم در تلگرام",link:"/shop/",color:"#062c26,#0f8a76",img:"",imgMobile:""}
];

const CATS=[
 {id:"chatgpt",name:"ChatGPT Plus",url:"/shop/"},
 {id:"ai",name:"هوش مصنوعی",url:"/product-category/ai/"},
 {id:"premium",name:"پرمیوم تلگرام",url:"/product-category/social-media/telegram/"},
 {id:"gift",name:"گیفت تلگرام",url:"/product-category/telegram-gift/"},
 {id:"vpn",name:"VPN",url:"/product-category/vpn/"}
];

// price: عدد به تومان (0 = استعلام قیمت) ، img: عکس 800×600
const F=["سفارش از طریق تلگرام","پشتیبانی در ساعات کاری"];
const PRODUCTS=[
 {name:"اکانت ChatGPT Plus",cat:"chatgpt",price:0,img:"",desc:"دستیار هوش مصنوعی برای نوشتن، درس و کدنویسی.",features:F},
 {name:"اکانت Gemini",cat:"ai",price:0,img:"",desc:"هوش مصنوعی گوگل برای جستجو و تولید محتوا.",features:F},
 {name:"اکانت Grok",cat:"ai",price:0,img:"",desc:"دستیار هوش مصنوعی شرکت xAI.",features:F},
 {name:"پرمیوم سه ماهه تلگرام",cat:"premium",price:0,img:"",desc:"امکانات ویژه تلگرام برای سه ماه.",features:F},
 {name:"پرمیوم شش ماهه تلگرام",cat:"premium",price:0,img:"",desc:"امکانات ویژه تلگرام برای شش ماه.",features:F},
 {name:"پرمیوم یکساله تلگرام",cat:"premium",price:0,img:"",desc:"امکانات ویژه تلگرام برای یک سال.",features:F},
 {name:"گیفت تلگرام",cat:"gift",price:0,img:"",desc:"ارسال گیفت تلگرام برای دوستان.",features:F},
 {name:"VPN یک ماهه",cat:"vpn",price:0,img:"",desc:"کاربر نامحدود و مولتی لوکیشن.",features:F}
];
