const SITE={telegram:"nima_001",instagram:"nima.001n",phone:"09302648679"};
const WELCOME="به موسیو خوش آمدید! در حال حاضر تمامی سفارش‌ها از طریق تلگرام انجام می‌شود.";

// بنرها: img عکس دسکتاپ 2400×900 ، imgMobile عکس موبایل 1080×1080
const BANNERS=[
 {title:"",text:"",link:"/shop/",color:"#14235a,#4a68e0",img:"/assets/images/Mousio-Winter-Desktop-2400x900.jpg",imgMobile:"/assets/images/Mousio-Winter-Mobile-1080x1080.jpg"},
 {title:"پرمیوم تلگرام",text:"سه، شش و دوازده ماهه",link:"/shop/#premium",color:"#3b1470,#a33bd0",img:"",imgMobile:""},
 {title:"ChatGPT Plus",text:"سفارش مستقیم در تلگرام",link:"/shop/#chatgpt",color:"#062c26,#0f8a76",img:"",imgMobile:""}
];

const CATS=[
 {id:"chatgpt",name:"ChatGPT Plus"},
 {id:"ai",name:"هوش مصنوعی"},
 {id:"premium",name:"پرمیوم تلگرام"},
 {id:"gift",name:"گیفت تلگرام"},
 {id:"vpn",name:"VPN"}
];

// price: عدد به تومان (0 = استعلام قیمت) ، img: عکس 800×600
const PRODUCTS=[
 {name:"اکانت ChatGPT Plus",cat:"chatgpt",price:0,img:"",desc:"دستیار هوش مصنوعی برای نوشتن، درس و کدنویسی."},
 {name:"اکانت Gemini",cat:"ai",price:0,img:"",desc:"هوش مصنوعی گوگل."},
 {name:"اکانت Grok",cat:"ai",price:0,img:"",desc:"دستیار هوش مصنوعی شرکت xAI."},
 {name:"پرمیوم سه ماهه تلگرام",cat:"premium",price:0,img:"",desc:"امکانات ویژه تلگرام برای سه ماه."},
 {name:"پرمیوم شش ماهه تلگرام",cat:"premium",price:0,img:"",desc:"امکانات ویژه تلگرام برای شش ماه."},
 {name:"پرمیوم یکساله تلگرام",cat:"premium",price:0,img:"",desc:"امکانات ویژه تلگرام برای یک سال."},
 {name:"گیفت تلگرام",cat:"gift",price:0,img:"",desc:"ارسال گیفت برای دوستان."},
 {name:"VPN یک ماهه",cat:"vpn",price:0,img:"",desc:"کاربر نامحدود و مولتی لوکیشن."}
];
