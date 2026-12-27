const SITE={telegram:"nima_001",instagram:"nima.001n",phone:"09302648679"};
const WELCOME="به موسیو خوش آمدید! در حال حاضر تمامی سفارش‌ها از طریق تلگرام انجام می‌شود.";

// بنرها: img عکس دسکتاپ 2400×900 ، imgMobile عکس موبایل 1080×1080
const BANNERS=[
 {title:"",text:"",link:"/shop/",color:"#14235a,#4a68e0",img:"/assets/images/Mousio-Winter-Desktop-2400x900.jpg",imgMobile:"/assets/images/Mousio-Winter-Mobile-1080x1080.jpg"},
 {title:"پرمیوم تلگرام",text:"سه، شش و دوازده ماهه",link:"/shop/#premium",color:"#3b1470,#a33bd0",img:"",imgMobile:""},
 {title:"ChatGPT Plus",text:"سفارش مستقیم در تلگرام",link:"/shop/#chatgpt",color:"#062c26,#0f8a76",img:"",imgMobile:""}
];

const CATS=[
 {id:"chatgpt",name:"ChatGPT Plus",url:"/shop/#chatgpt"},
 {id:"ai",name:"هوش مصنوعی",url:"/shop/#ai"},
 {id:"premium",name:"پرمیوم تلگرام",url:"/shop/#premium"},
 {id:"gift",name:"گیفت تلگرام",url:"/shop/#gift"},
 {id:"vpn",name:"VPN",url:"/shop/#vpn"}
];

// این لیست فقط برای جستجوی صفحه خانه است
const F=["سفارش از طریق تلگرام","پشتیبانی در ساعات کاری"];
const PRODUCTS=[
 {name:"اکانت ChatGPT Plus",cat:"chatgpt",price:0,features:F},
 {name:"اکانت Gemini",cat:"ai",price:0,features:F},
 {name:"اکانت Grok",cat:"ai",price:0,features:F},
 {name:"پرمیوم سه ماهه تلگرام",cat:"premium",price:0,features:F},
 {name:"پرمیوم شش ماهه تلگرام",cat:"premium",price:0,features:F},
 {name:"پرمیوم یکساله تلگرام",cat:"premium",price:0,features:F},
 {name:"گیفت تلگرام",cat:"gift",price:0,features:F},
 {name:"VPN یک ماهه",cat:"vpn",price:0,features:F}
];
