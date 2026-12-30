/* MN-GEO-BLOCK 2026-12-16 (من هامة 240، طلب عبدالله): زوار مصر واليمن يرون رسالة بدل الموقع. لا يعمل في السلة والدفع والحساب وصفحات الإيصال والإهداء. للإيقاف: احذف هذه الكتلة. */
(function(){try{
var p=location.pathname,h=location.hash||'';
if(/^\/(?:[a-z]{2}\/)?(?:checkout|payment|cart|auth|order-completed|orders|o|account-[a-z-]+|thank[a-z-]*)(?:\/|$)/i.test(p))return;
if(h.indexOf('#receipt=')===0||h.indexOf('#hadiya')===0)return;
var K='mnCC';
function show(){
if(document.getElementById('mn-geo-block'))return;
var s=document.createElement('style');
s.textContent='html.mn-geo,html.mn-geo body{overflow:hidden!important}html.mn-geo body>*:not(#mn-geo-block){display:none!important}';
(document.head||document.documentElement).appendChild(s);
document.documentElement.classList.add('mn-geo');
var d=document.createElement('div');d.id='mn-geo-block';d.setAttribute('role','alert');
d.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font-family:inherit;direction:rtl';
var a=document.createElement('div');a.textContent='جمعية منارات مكة للعناية بالمساجد';a.style.cssText='font-size:15px;color:#666;margin-bottom:10px';
var t=document.createElement('div');t.textContent='عذراً، المتجر غير متاح حالياً';t.style.cssText='font-size:24px;font-weight:600;color:#052560';
d.appendChild(a);d.appendChild(t);
document.body.appendChild(d);
}
function apply(c){if(c==='EG'||c==='YE'){if(document.body)show();else document.addEventListener('DOMContentLoaded',show);}}
var c=null;try{c=sessionStorage.getItem(K);}catch(e){}
if(c){apply(c);return;}
var x=new XMLHttpRequest();
x.open('GET','/cdn-cgi/trace',true);
x.timeout=8000;
x.onload=function(){if(x.status!==200)return;var m=/(?:^|\n)loc=([A-Z]{2})(?:\n|$)/.exec(x.responseText||'');if(m){try{sessionStorage.setItem(K,m[1]);}catch(e){}apply(m[1]);}};
x.send();
}catch(e){}})();
/* MN-BLOGS-REDIRECT: /blogs (صفحة زد الفارغة) تذهب إلى الرئيسية؛ صفحات /blogs/... لا تتأثر */
try{if(/^\/(ar\/)?blogs\/?$/.test(location.pathname)){location.replace('/');}}catch(e){}
/* ============================================================
   manarat-widgets.js — جمعية منارات مكة للعناية بالمساجد (متجر زد mmcm.sa)
   منقول من hamah-widgets.js (هامة) بإعدادات منارات. ملف واحد يبني:
   (1) صندوق «كلمات من أهل الخير» (يظهر فقط إذا وُجدت تقييمات حقيقية في قسم «آراء العملاء» بالثيم)
   (2) «آخر التبرعات والإهداءات»: صندوق في الرئيسية + إشعار في الداخلية. مصدران: التبرعات (dataUrl) والإهداءات (giftFeedUrl)، وأيهما تعطّل يظهر الآخر
   (3) نص الوصف المختصر تحت اسم المشروع في بطاقات الفرص
   يُحمَّل من كود JS الثيم (var hv=2) عبر jsDelivr برقم commit كامل، لا @main.
   ============================================================ */
(function () {
  'use strict';

  /* ===================== الإعدادات (عدّل هنا فقط) ===================== */
  var CFG = {
    orgName: 'جمعية منارات مكة',
    color: '#052560',                 // كحلي منارات (نص أبيض واضح عليه). الفيروزي #00b5a7 للمسات
    font: '"Almarai","Tajawal","Segoe UI",Tahoma,sans-serif',

    /* --- صندوق التقييمات --- */
    reviewsEnabled: true,
    reviewsTitle: 'كلمات من أهل الخير',
    reviewsTarget: 'footer',          // يُدرج الصندوق قبل هذا العنصر (CSS selector). غيّره إن احتجت مكاناً آخر
    reviewsLink: '',                  // فارغ = لا يظهر زر «المزيد من التقييمات» (الصندوق يبقى ظاهراً دائماً)
    reviewsPerWeek: 12,
    reviewsAutoMs: 4000,
    /* مصدر التقييمات من قسم «آراء العملاء» في قالب إيثار (تُعبّأ من لوحة زد).
       المحدّدات مأخوذة من قالب إيثار (نفسها في hamh.sa). اتركها فارغة لتعطيل هذا المصدر. */
    ethar: {
      section: '.type_testimonials',
      item:    '.quote_col',
      name:    '.quote_author',
      text:    '.quote_content p'
    },
    REVIEWS: [
      // تقييمات حقيقية فقط. مثال:
      // { name: "", stars: 5, text: "نص التقييم كما كتبه المتبرع", date: "2026-11-08" },
    ],

    /* --- التقييمات المعتمدة من لوحة زد: تظهر تلقائياً في الصندوق بعد موافقتك عليها (نحو 20 دقيقة تأخيراً) ---
       أي فشل في الجلب = يبقى الصندوق كما هو بآراء القالب فقط، بلا رسالة خطأ. */
    reviewsLive: true,                // false = إيقاف الجلب والرجوع للصندوق القديم
    reviewsApi: '/api/v1/reviews/products/',   // رابط زد العام. يُضاف إليه رقم الفرصة ثم /page/1
    reviewProducts: [                 // أرقام الفرص (احتياط). تُدمج مع فرص الرئيسية بلا تكرار
      '1b4bd39d-b93f-473b-b6ca-72228c3f2d18', '3b7b6254-2c34-4d90-89fe-7b3d848814cb',
      '3f33e5e7-7d07-4b1b-8080-32c86471a7ff', '4a22dd8c-69e7-4138-a9df-b8fb846f1020',
      '537d02bb-753f-438c-be87-49c555bf1dff', '86c3bd31-749f-4861-9eff-e29f6685333b',
      'd3275251-b27b-40f4-8269-4d9abc14cbc3', 'ffdae33e-8784-451c-88d8-b2861ed0fb8f'
    ],
    reviewsMinStars: 4,               // أقل عدد نجوم يظهر. غيّره إلى 5 أو 3 متى شئت
    reviewsMax: 12,                   // أكثر عدد من التقييمات الحقيقية في الصندوق. آراء القالب اليدوية تُضاف بعدها كلها (لا تختفي)
    reviewsCacheMin: 10,              // مدة حفظ النتيجة في المتصفح بالدقائق (لا طلب جديد قبلها)
    reviewsStaleMaxMin: 60,           // نتيجة أقدم من هذا لا تُعرض أبداً
    reviewsTimeoutMs: 6000,           // مهلة كل طلب
    reviewsTextMax: 220,              // يُقص النص الأطول ويُختم بـ «…»
    reviewsKeepEthar: true,           // true = آراء القالب اليدوية تبقى بعد التقييمات الحقيقية
    reviewsShowProject: true,         // true = سطر «في مشروع …» تحت التقييم
    starsColor: '#f5b301',            // لون النجوم: '#f5b301' ذهبي (قرار عبدالله 2026-11-30) أو '#052560' كحلي
    /* كلمات تُخفي التقييم كله إن وُجدت فيها (كلمة كاملة، بلا تشكيل). الروابط والبريد وأرقام الجوال تُمنع دائماً بلا حاجة لهذه القائمة */
    reviewsBlock: [
      /* سباب وإهانات */
      'كلب','كلاب','حمار','حمير','غبي','اغبياء','حقير','حقراء','وسخ','قذر','زبالة','تافه','خنزير','سافل','نذل','حيوان',
      'لعنة','اللعنة','لعن','يلعن','ملعون','نصاب','نصابين','حرامي','حرامية','كذاب','كذابين','زفت','خرا','تفو',
      'قحبة','شرموطة','عاهرة','منيوك','كسمك','ابن الكلب','ابن الحرام','يا حيوان',
      /* كلمات إعلان وترويج */
      'خصم','كوبون','كود خصم','للتواصل','راسلني','راسلونا','واتساب','واتس','واتس اب','اعلان','تسويق','للبيع',
      'ارباح','ربح مضمون','فوركس','بيتكوين','عملات رقمية','تابعني','تابعونا','فولو','متابعين','سناب','انستقرام',
      'تيك توك','تليجرام','تلقرام','قناتي','رخيص','عرض خاص','سجل الان','اطلب الان','اتصل بنا','اتصل على','لايك',
      /* إنجليزي */
      'whatsapp','telegram','instagram','snapchat','tiktok','http','https','www','promo','discount','casino','forex',
      'sex','porn','fuck','shit','bitch'
    ],

    /* --- آخر التبرعات --- */
    donationsEnabled: true,
    dataUrl: 'https://script.google.com/macros/s/AKfycbxOCyVW3p9Z9JifvgZ9etFPWniN_y4MbLh4gNbEvraTrEcuMuoqAp56iDRlGzNFxIBi/exec',                      // فارغ = «آخر التبرعات» معطّل. يُملأ برابط Google Apps Script خاص بمنارات (لا يُستخدم رابط هامة أبداً)
    donationsTarget: 'after-reviews', // 'after-reviews' = مباشرة تحت صندوق التقييمات (أو قبل الفوتر إن لم يوجد)، أو CSS selector مثل 'footer'
    donateLink: '/products/daily-blessing',  // رابط زر «تبرّع الآن» (بركتك اليومية)
    homePaths: ['/'],
    skipPaths: ['/cart','/checkout','/payment','/thank','/orders','/account','/auth'],
    showName: false,                  // false = الكل يظهر «فاعل خير» (الأكثر أماناً). true = الاسم الأول إن وُجد
    hideAmount: false,
    show: 5, rotateMs: 3500, refreshMs: 60000,
    minAmount: 20, urgentWord: 'عاجل', timeMaxMin: 60,
    maxAgeHours: 72, fallback: true, fallbackDays: 90,
    toastFirst: 6000, toastEvery: 20000, toastStay: 6000, toastMax: 5,

    /* --- الإهداءات داخل «آخر التبرعات والإهداءات» --- */
    giftsEnabled: true,               // false = الصندوق والإشعار للتبرعات فقط
    giftFeedUrl: 'https://script.google.com/macros/s/AKfycbzhHWK26ak8ucCVJDBRm8XSMSBSXGg5GAzFPwDt5mvDk8lPJcG9djh4_72PKwtqZI11tA/exec?a=feed',   // سكربت «أهدِ من تحب» نفسه (API في gift.js) + ?a=feed
    giftRefreshMs: 300000             // الإهداءات تُحدَّث كل 5 دقائق (أخف على سكربت الإهداء)
  };
  /* ===================================================================== */

  function esc(s){ return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function el(tag, cls, html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
  function seeded(seed){ return function(){ seed=(seed*9301+49297)%233280; return seed/233280; }; }
  function shuffle(arr, rnd){ for(var i=arr.length-1;i>0;i--){ var j=Math.floor(rnd()*(i+1)); var t=arr[i]; arr[i]=arr[j]; arr[j]=t; } return arr; }
  function path(){ return location.pathname.replace(/\/+$/,'') || '/'; }
  function isHome(){ return CFG.homePaths.indexOf(path()) > -1; }
  function mount(target, node){ var t=document.querySelector(target); if(t && t.parentNode) t.parentNode.insertBefore(node, t); else document.body.appendChild(node); }

  /* ===================== CSS ===================== */
  var css = '\
.hm-reviews{--hm-main:'+CFG.color+';--hm-star:#f5b301;font-family:'+CFG.font+';padding:48px 16px;background:#fff;overflow:hidden;direction:rtl}\
.hm-reviews *,.hm-live *,.hm-toast *{box-sizing:border-box}\
.hm-reviews h2{text-align:center;color:var(--hm-main);font-size:28px;margin:0 0 32px;font-weight:700}\
.hm-track-wrap{max-width:1240px;margin:0 auto;position:relative;overflow:hidden;padding:8px 8px 24px}\
.hm-track{display:flex;gap:24px;transition:transform .7s cubic-bezier(.4,0,.2,1)}\
.hm-card{flex:0 0 calc(25% - 18px);background:#fff;border-radius:16px;padding:26px 24px 22px;min-height:230px;box-shadow:0 4px 18px rgba(0,0,0,.06);border:1.5px solid transparent;display:flex;flex-direction:column;opacity:.9;transform:scale(.98);transition:all .5s}\
.hm-card.is-active{border-color:var(--hm-main);opacity:1;transform:scale(1)}\
.hm-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}\
.hm-stars{color:var(--hm-star);font-size:20px;letter-spacing:3px}.hm-stars .off{color:#ddd}\
.hm-quote{color:var(--hm-main);font-size:40px;line-height:.6;font-family:Georgia,serif;transform:scaleX(-1)}\
.hm-text{color:#333;font-size:15px;line-height:1.8;flex:1;font-style:italic}\
.hm-who{display:flex;align-items:center;gap:10px;margin-top:16px}\
.hm-avatar{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:20px;font-weight:700;overflow:hidden;flex:0 0 44px}.hm-avatar img{width:100%;height:100%;object-fit:cover;display:block}\
.hm-name{font-weight:700;color:#333;font-size:15px}.hm-date{color:#777;font-size:12px;margin-right:auto}\
.hm-dots{display:flex;justify-content:center;gap:10px;margin:28px 0 24px}\
.hm-dots button{width:12px!important;height:12px!important;min-width:0!important;min-height:0!important;max-height:12px!important;line-height:0!important;font-size:0!important;border-radius:50%!important;border:0!important;background:#cfcfcf!important;cursor:pointer;padding:0!important;margin:0!important;box-shadow:none!important;appearance:none;-webkit-appearance:none;flex:0 0 12px;display:block;transition:.3s}\
.hm-dots button.on{background:var(--hm-main)!important;transform:scale(1.15)}\
.hm-more{display:flex;justify-content:center}\
.hm-more a{display:inline-flex;align-items:center;justify-content:center;gap:10px;line-height:1;border:1.5px solid var(--hm-main);color:var(--hm-main);padding:15px 34px;border-radius:40px;text-decoration:none;font-size:17px;transition:.3s}\
.hm-more a:hover{background:var(--hm-main);color:#fff}\
.hm-empty{text-align:center;color:#777;padding:30px;font-size:16px}.hm-empty a{color:var(--hm-main);font-weight:700}\
@media(max-width:1024px){.hm-card{flex-basis:calc(50% - 12px)}}\
@media(max-width:600px){.hm-card{flex-basis:100%}.hm-card,.hm-card.is-active{transform:none}.hm-reviews h2{font-size:22px}}\
.hm-live{--c:'+CFG.color+';font-family:'+CFG.font+';max-width:1240px;margin:40px auto;padding:0 16px;direction:rtl}\
.hm-live-box{background:#EAF8F7;border:1px solid #CFEDEA;border-radius:18px;padding:22px 24px;position:relative;overflow:hidden}\
.hm-live-head{display:flex;align-items:center;gap:10px;margin-bottom:16px}.hm-live-head h3{margin:0;color:var(--c);font-size:20px;font-weight:700}\
.hm-pulse{width:10px;height:10px;border-radius:50%;background:#2ecc71;position:relative}\
.hm-pulse::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid #2ecc71;animation:hmPulse 1.6s infinite}\
@keyframes hmPulse{0%{transform:scale(.5);opacity:1}100%{transform:scale(1.4);opacity:0}}\
.hm-live-list{display:flex;flex-direction:column;gap:10px;overflow:hidden}\
.hm-live-item{display:flex;align-items:center;gap:14px;background:#fff;border-radius:14px;padding:12px 16px;box-shadow:0 3px 12px rgba(0,0,0,.05);animation:hmIn .6s cubic-bezier(.2,.8,.2,1) both}\
@keyframes hmIn{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:none}}\
.hm-live-av{width:42px;height:42px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font-size:18px;flex:0 0 42px}\
.hm-live-txt{flex:1;color:#333;font-size:15px;line-height:1.6}.hm-live-txt b{color:var(--c)}\
.hm-live-amt{font-weight:700;color:#222;font-size:17px;white-space:nowrap}.hm-live-time{color:#888;font-size:12px;white-space:nowrap;margin-right:8px}\
.hm-live-cta{text-align:center;margin-top:18px}\
.hm-live-cta a{display:inline-block;background:var(--c);color:#fff;text-decoration:none;padding:12px 32px;border-radius:40px;font-size:16px;transition:.3s}\
.hm-live-empty{color:#777;text-align:center;padding:30px 0;font-size:15px}\
.hm-live-av.hm-av-don,.hm-toast-ic.hm-av-don{background:#E0F5F3}\
.hm-live-av.hm-av-gift,.hm-toast-ic.hm-av-gift{background:#FFF1DC}\
.hm-ic{display:block;width:24px;height:24px;flex:0 0 auto}\
.hm-toast-ic .hm-ic{width:28px;height:28px}\
@media (prefers-reduced-motion:no-preference){@keyframes hmBeat{0%,100%{transform:scale(1)}25%{transform:scale(1.07)}50%{transform:scale(1)}}.hm-toast-ic .hm-ic-gift g{transform-box:fill-box;transform-origin:center bottom;animation:hmBeat 2.8s ease-in-out infinite}}\
@media(max-width:600px){.hm-live-item{flex-wrap:wrap}.hm-live-time{width:100%;margin:4px 0 0;text-align:left}}\
.hm-toast{position:fixed;bottom:24px;left:24px;z-index:99999;direction:rtl;font-family:'+CFG.font+';display:flex;align-items:center;gap:14px;background:#fff;border-radius:18px;padding:14px 23px 14px 34px;min-width:300px;max-width:min(420px,calc(100vw - 48px));box-shadow:0 10px 30px rgba(0,0,0,.14);overflow:hidden;transform:translateY(140%);opacity:0;transition:transform .55s cubic-bezier(.2,.9,.3,1.2),opacity .4s}\
.hm-toast.show{transform:none;opacity:1}\
.hm-toast-ic{width:48px;height:48px;border-radius:50%;background:#E0F5F3;display:grid;place-items:center;font-size:22px;flex:0 0 48px}\
.hm-toast-body{flex:1;min-width:0}.hm-toast-t{color:#222;font-size:15px;line-height:1.5;font-weight:500}.hm-toast-t b{color:'+CFG.color+';font-weight:700}\
.hm-toast-s{color:#8a8a8a;font-size:12px;margin-top:3px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}\
.hm-toast-x{position:absolute;top:6px;left:8px;border:0;background:none;color:#bbb;font-size:16px;cursor:pointer;padding:2px 6px;line-height:1}\
.hm-toast-bar{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:inset -5px 0 0 '+CFG.color+';pointer-events:none;-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0);animation:hmBar linear forwards}\
@keyframes hmBar{from{-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)}to{-webkit-clip-path:inset(0 0 100% 0);clip-path:inset(0 0 100% 0)}}\
@media (prefers-reduced-motion:reduce){.hm-toast{transition:opacity .2s;transform:none}.hm-toast-bar{animation:none}}\
@media(max-width:600px){.hm-toast{left:12px;right:12px;bottom:12px;max-width:none;min-width:0}}\
@media(max-width:820px){.hm-toast{bottom:120px}}';
  document.head.appendChild(el('style', null, css));

  /* ===================== 1) صندوق التقييمات ===================== */
  /* التقييمات المعتمدة تُجلب من رابط زد العام للفرص (status=approved فقط). الصندوق يُبنى مرة واحدة ويُعاد رسمه عند وصول الجديد.
     عند عدم وجود أي بطاقة يُخفى ولا يُحذف حتى لا يتحرك صندوق «آخر التبرعات». أي فشل = يبقى ما كان ظاهراً. */

  /* RV-PURE-BEGIN: دوال بلا DOM (تُختبر خارج المتصفح). لا تضف هنا ما يلمس document */
  var RV_NAVY = '#052560', RV_ANON = 'فاعل خير';
  function rvDigits(s){ return String(s||'').replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-0x660);}).replace(/[\u06F0-\u06F9]/g,function(c){return String(c.charCodeAt(0)-0x6F0);}); }
  /* حروف غير مرئية تُحذف قبل أي فحص (تُكتب بـ \u حتى لا تُلصق في الملف): الواصلة الرخوة، حروف الاتجاه، العرض الصفري، رابط الكلمة، حشو الهانغول... */
  var RV_INVIS = /[\u00AD\u034F\u061C\u115F\u1160\u17B4\u17B5\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\u3164\uFEFF\uFFA0]/g;
  function rvClean(s){ return String(s==null?'':s).replace(RV_INVIS,''); }
  /* توحيد: حذف غير المرئي والتشكيل والتطويل، وتوحيد الألف والياء والتاء المربوطة، وحروف فارسية/أردية (ک ی ے ہ ھ) إلى العربية */
  function rvNorm(s){ return rvClean(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[\u0623\u0625\u0622]/g,'\u0627').replace(/[\u0649\u06CC\u06D2]/g,'\u064A').replace(/\u06A9/g,'\u0643').replace(/[\u06C1\u06BE]/g,'\u0647').replace(/\u0629/g,'\u0647').replace(/\s+/g,' ').trim(); }
  /* قائمة الكلمات الممنوعة: كلمة كاملة (مع بادئة اختيارية و/ف/ب/ل/ك و«ال»)، بعد توحيد الألف والياء والتاء المربوطة وحذف التشكيل */
  function rvMakeBlock(list){
    var res = [];
    (list||[]).forEach(function(w){
      var n = rvNorm(w); if (!n) return;
      var pat = n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'\\s+');
      try { res.push(new RegExp('(?:^|[^\\u0621-\\u064Aa-z0-9])(?:[\\u0648\\u0641\\u0628\\u0644\\u0643]?(?:\\u0627\\u0644)?)'+pat+'(?=$|[^\\u0621-\\u064Aa-z0-9])')); } catch(e){}
    });
    return function(text){ var t = rvNorm(text); for (var i=0;i<res.length;i++) if (res[i].test(t)) return true; return false; };
  }
  /* بريد أو @ أو رابط أو رقم جوال (7 أرقام فأكثر ولو فُصلت بمسافات أو شرطات؛ وجوال سعودي 05 / 5 / 966 ولو فُصل بـ / \ - . أيضاً). التاريخ 1447/03/15 أو 2026-11-08 لا يُمنع */
  function rvContact(text){
    var t = rvDigits(rvClean(text));
    if (t.indexOf('@') > -1) return true;
    if (/(https?:|www\.|\b[a-z0-9-]+\.(?:com|net|org|sa|co|io|me|info|xyz|app|ly|ae|tv|cc|store|shop|online|site|link|top|live|bio|page)\b)/i.test(t)) return true;
    if (/(?:\+?966|\b0)[\s\/\\\-.]*5(?:[\s\/\\\-.]*\d){8}/.test(t)) return true;
    t = t.replace(/\b\d{4}-\d{2}-\d{2}\b/g,' ').replace(/(\d)[\s\-.()+]+(?=\d)/g,'$1');
    return /\d{7,}/.test(t);
  }
  /* الاسم: الكلمة الأولى فقط (و«عبد/أبو/أم» تأخذ الكلمتين). مجهول أو فارغ أو فيه «عميل» أو يشبه رقماً/بريداً/رابطاً أو كلمة ممنوعة = «فاعل خير» */
  function rvNameBad(x){ return /[0-9\u0660-\u0669\u06F0-\u06F9@.:\/\\]/.test(x) || x.length > 20; }
  function rvName(r, blockFn){
    var c = r && r.customer, raw = c && c.name ? rvClean(c.name).replace(/\s+/g,' ').trim() : '';
    var anon = r && (r.is_anonymous === true || r.is_anonymous === 1 || r.is_anonymous === '1' || r.is_anonymous === 'true');
    if (anon || !raw || raw.indexOf('عميل') > -1 || /^(customer|client|guest)\b/i.test(raw)) return RV_ANON;
    var w = raw.split(' '), name = w[0];
    if (rvNameBad(name)) return RV_ANON;
    if ((name === 'عبد' || name === 'أبو' || name === 'ابو' || name === 'أم' || name === 'ام') && w[1]){   /* «عبد الله» «أبو خالد» «أم أحمد» اسم واحد */
      if (rvNameBad(w[1])) return RV_ANON;
      name += ' ' + w[1];
    }
    if (blockFn && blockFn(name)) return RV_ANON;
    return name;
  }
  function rvClip(t, n){
    t = String(t||'').replace(/\s+/g,' ').trim();
    if (!n || t.length <= n) return t;
    var cut = t.slice(0, n), sp = cut.lastIndexOf(' ');
    if (sp > n - 40) cut = cut.slice(0, sp);
    if (/[\uD800-\uDBFF]$/.test(cut)) cut = cut.slice(0, -1);
    return cut.replace(/[\s,.\u060C\u061B:!\u061F?\-]+$/,'') + '\u2026';
  }
  /* رابط المشروع: مسار نسبي فقط يبدأ بـ / ولا يتبعه / أو \ ، بلا مسافة ولا " ' < > \ . لا https:// أبداً */
  function rvSafeUrl(u){ u = String(u||''); return /^\/(?![\/\\])[^\s"'<>\\]*$/.test(u) ? u : ''; }
  function rvMinStars(){ var m = CFG.reviewsMinStars == null ? 4 : Number(CFG.reviewsMinStars); return m >= 1 && m <= 5 ? m : 4; }
  /* قبول بطاقة: تعليق غير فارغ (النجوم وحدها لا تُعرض) + نجوم كافية + بلا كلمة ممنوعة ولا اتصال */
  function rvAccept(text, stars, blockFn){
    return !!text && stars >= rvMinStars() && !rvContact(text) && !(blockFn && blockFn(text));
  }
  /* عنصر واحد من رد زد -> بطاقة، أو null. المعتمد فقط */
  function rvCard(r, p, blockFn){
    if (!r || r.status !== 'approved') return null;
    var full = rvClean(r.comment).replace(/[\u0000-\u001F\u007F]/g,' ').replace(/\s+/g,' ').trim();
    var stars = Math.round(Number(r.rating));
    if (!(stars >= 1 && stars <= 5) || !rvAccept(full, stars, blockFn)) return null;
    var ts = String(r.created_at || '').slice(0,19).replace('T',' '), date = ts.slice(0,10);
    return { id: r.id == null ? '' : String(r.id).slice(0,64), name: rvName(r, blockFn), stars: stars, text: rvClip(full, CFG.reviewsTextMax),
             date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '', ts: ts, pname: p && p.name ? String(p.name) : '', purl: p ? rvSafeUrl(p.url) : '' };
  }
  /* رد الرابط كله -> مصفوفة بطاقات. null = شكل الرد غير معروف (يُعدّ فشلاً) */
  function rvFromApi(j, p, blockFn){
    var list = j && j.data && j.data.reviews && j.data.reviews.data;
    if (!Array.isArray(list)) return null;
    var out = []; list.forEach(function(r){ var c = rvCard(r, p, blockFn); if (c) out.push(c); }); return out;
  }
  /* بطاقات محفوظة في المتصفح: نعيد تعقيم الحقول وتصفيتها بقائمة اليوم */
  function rvFromCache(items){
    var bf = rvMakeBlock(CFG.reviewsBlock), out = [];
    (Array.isArray(items) ? items : []).forEach(function(c){
      if (!c) return;
      var text = rvClean(c.text).replace(/\s+/g,' ').trim(), stars = Math.round(Number(c.stars));
      if (!(stars >= 1 && stars <= 5) || !rvAccept(text, stars, bf)) return;
      out.push({ id: String(c.id||'').slice(0,64), name: rvName({ customer:{ name:c.name === RV_ANON ? '' : c.name } }, bf), stars: stars, text: text,
                 date: /^\d{4}-\d{2}-\d{2}$/.test(String(c.date||'')) ? String(c.date) : '', ts: String(c.ts||'').slice(0,19).replace('T',' '), pname: String(c.pname||''), purl: rvSafeUrl(c.purl) });
    });
    return out;
  }
  /* دمج: بلا تكرار (بالرقم ثم بالنص)، الأحدث أولاً، حتى max */
  function rvMerge(cards, max){
    var ids = {}, txt = {}, out = [];
    cards.forEach(function(c, i){ c._i = i; c._k = String(c.ts||'').slice(0,19).replace('T',' '); });   /* صيغة تاريخ واحدة في الترتيب */
    cards.slice().sort(function(a,b){ return a._k < b._k ? 1 : a._k > b._k ? -1 : a._i - b._i; }).forEach(function(c){
      var k = rvNorm(c.text);
      if ((c.id && ids[c.id]) || txt[k]) return;
      if (c.id) ids[c.id] = 1; txt[k] = 1; out.push(c);
    });
    cards.forEach(function(c){ delete c._i; delete c._k; });
    return out.slice(0, max);
  }
  /* الفرص: من بطاقات الرئيسية (اسم ورابط) ثم الاحتياط (أرقام فقط)، بلا تكرار، والرقم بشكل UUID فقط */
  function rvProducts(domItems, ids){
    var seen = {}, out = [];
    (domItems||[]).concat((ids||[]).map(function(id){ return { id:id, name:'', url:'' }; })).forEach(function(p){
      var id = p && String(p.id||'').trim().toLowerCase();
      if (!id || seen[id] || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)) return;
      seen[id] = 1; out.push({ id: id, name: p.name || '', url: p.url || '' });
    });
    return out.slice(0, 16);                                       /* حد أعلى: 16 فرصة */
  }
  function rvGet(fx, url){
    return new Promise(function(res, rej){
      var done = false, ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tm = setTimeout(function(){ if (!done){ done = true; try { if (ac) ac.abort(); } catch(e){} rej(new Error('timeout')); } }, CFG.reviewsTimeoutMs || 6000);
      var o = { credentials: 'omit' }; if (ac) o.signal = ac.signal;
      fx(url, o).then(function(r){ if (!r || !r.ok) throw new Error('http'); return r.json(); })
        .then(function(j){ if (!done){ done = true; clearTimeout(tm); res(j); } }, function(e){ if (!done){ done = true; clearTimeout(tm); rej(e); } });
    });
  }
  /* طلب واحد (الصفحة 1) لكل فرصة، وكل طلب له catch. ok = عدد الطلبات التي رجعت بشكل سليم، n = عدد الفرص المطلوبة (ok < n = فشل جزئي) */
  function rvLoadAll(prods, fx){
    var bf = rvMakeBlock(CFG.reviewsBlock), okN = 0;
    return Promise.all(prods.map(function(p){
      return rvGet(fx, CFG.reviewsApi + p.id + '/page/1').then(function(j){ var a = rvFromApi(j, p, bf); if (a){ okN++; return a; } return []; }).catch(function(){ return []; });
    })).then(function(lists){
      var all = []; lists.forEach(function(a){ all = all.concat(a); });
      return { ok: okN, n: prods.length, items: rvMerge(all, CFG.reviewsMax || CFG.reviewsPerWeek || 12) };
    });
  }
  function avatar(rv){
    var name = (rv.name || '').trim();
    if (rv.img) return '<span class="hm-avatar"><img src="'+esc(rv.img)+'" alt=""></span>';
    var first = name ? name.charAt(0) : '';
    return '<span class="hm-avatar" style="background:'+CFG.color+'">'+(first ? esc(first) : '🤲')+'</span>';   /* دائرة كحلية فقط */
  }
  function rvStarColor(){ var c = String(CFG.starsColor || ''); return /^#[0-9a-fA-F]{6}$/.test(c) ? c : RV_NAVY; }
  function rvStars(n){
    var s = ''; for (var k = 1; k <= 5; k++) s += '<span aria-hidden="true"'+(k>n?' class="off"':'')+'>★</span>';
    return '<div class="hm-stars" role="img" aria-label="تقييم '+n+' من 5 نجوم">'+s+'</div>';
  }
  function rvCardHtml(rv){
    var proj = '';
    if (CFG.reviewsShowProject && rv.pname){
      var u = rvSafeUrl(rv.purl);
      proj = '<p class="hm-proj">في مشروع «'+(u ? '<a href="'+esc(u)+'">'+esc(rv.pname)+'</a>' : esc(rv.pname))+'»</p>';
    }
    return '<div class="hm-top">'+rvStars(rv.stars||5)+'<span class="hm-quote">”</span></div>'+
      '<p class="hm-text">"'+esc(rv.text)+'"</p>'+proj+'<div class="hm-who">'+avatar(rv)+'<span class="hm-name">'+esc(rv.name||RV_ANON)+'</span>'+(rv.date?'<span class="hm-date">'+esc(rv.date)+'</span>':'')+'</div>';
  }
  /* RV-PURE-END */

  var RV = { sec:null, etharSec:null, extra:[], live:[], cards:null, idx:0, timer:0 }, RV_KEY = 'mn_reviews_live_v1';
  function rvPer(){ var w = innerWidth; return w<=600?1:w<=1024?2:4; }
  function rvPages(){ return Math.max(1, RV.cards.length - rvPer() + 1); }
  function rvGo(n){
    var track = RV.sec.querySelector('.hm-track'), dots = RV.sec.querySelector('.hm-dots'), cards = RV.cards;
    RV.idx = (n + rvPages()) % rvPages();
    var cw = cards[0].offsetWidth, gap = parseFloat(getComputedStyle(track).columnGap) || 24;
    track.style.transform = 'translateX('+(RV.idx*(cw+gap))+'px)';
    for (var c=0;c<cards.length;c++) cards[c].classList.toggle('is-active', c===RV.idx);
    for (var d=0;d<dots.children.length;d++) dots.children[d].classList.toggle('on', d===RV.idx);
  }
  function rvRestart(){ clearInterval(RV.timer); if (RV.cards && RV.cards.length) RV.timer = setInterval(function(){ rvGo(RV.idx+1); }, CFG.reviewsAutoMs); }
  function rvDots(){
    var dots = RV.sec.querySelector('.hm-dots'); dots.innerHTML = '';
    for (var p=0;p<rvPages();p++){ var b = el('button'); b.setAttribute('aria-label','تقييم '+(p+1)); b.onclick = (function(p){ return function(){ rvGo(p); rvRestart(); }; })(p); dots.appendChild(b); }
  }
  /* الرسم: يُستدعى أكثر من مرة. يفرّغ البطاقات والنقاط ويوقف المؤقت ثم يبني من جديد */
  function rvPaint(){
    var sec = RV.sec, track = sec.querySelector('.hm-track');
    clearInterval(RV.timer);
    var max = CFG.reviewsMax || CFG.reviewsPerWeek || 12, list = RV.live.slice(0, max).concat(RV.extra);   /* الحد للحقيقية وحدها، وآراء القالب اليدوية تبقى كلها بعدها */
    track.innerHTML = ''; sec.querySelector('.hm-dots').innerHTML = '';
    if (!list.length){ sec.style.display = 'none'; if (RV.etharSec) RV.etharSec.style.display = ''; RV.cards = null; return; }   /* يُخفى ولا يُحذف */
    sec.style.display = ''; if (RV.etharSec) RV.etharSec.style.display = 'none';
    list.forEach(function(rv){ track.appendChild(el('article','hm-card',rvCardHtml(rv))); });
    RV.cards = track.children; RV.idx = 0; rvDots(); rvGo(0); rvRestart();
  }
  function rvDomProducts(){
    var out = [];
    document.querySelectorAll('[data-donation-form-product-id]').forEach(function(n){
      var card = n.closest ? n.closest('.product-inner') : null, t = card && card.querySelector('.product-title'), a = card && card.querySelector('a.d-block[href], .product-image a[href]');
      out.push({ id: n.getAttribute('data-donation-form-product-id'), name: t ? t.textContent.replace(/\s+/g,' ').trim() : '', url: a && a.origin === location.origin ? a.pathname : '' });
    });
    return out;
  }
  function rvCacheGet(){ try { var o = JSON.parse(localStorage.getItem(RV_KEY) || 'null'); if (o && typeof o.t === 'number' && o.t <= Date.now() && Array.isArray(o.items)) return o;   /* وقت مستقبلي = كأنه غير موجود */ } catch(e){} return null; }
  function rvCachePut(items){ try { localStorage.setItem(RV_KEY, JSON.stringify({ t: Date.now(), items: items })); } catch(e){} }
  /* ألوان إضافية فوق CSS الحالي (بلا لمس كتلة CSS الأصلية): نجوم بمفتاح starsColor، وكحلي للاسم والتاريخ، وسطر المشروع */
  function rvStyle(){
    var N = CFG.color;
    document.head.appendChild(el('style', null, [
      'section.hm-reviews{--hm-star:'+rvStarColor()+'}',
      '.hm-reviews .hm-name,.hm-reviews .hm-date{color:'+N+'}',
      '.hm-reviews .hm-date{font-size:12px}',
      '.hm-reviews .hm-dots{flex-wrap:wrap;row-gap:10px}',
      '.hm-reviews .hm-proj{margin:10px 0 0;font-size:13px;line-height:1.7;color:'+N+'}',
      '.hm-reviews .hm-proj a{color:'+N+';font-weight:700;text-decoration:underline;text-underline-offset:3px}',
      '.hm-reviews .hm-avatar{background:'+N+'}'
    ].join('')));
  }
  function buildReviews(){
    if (!CFG.reviewsEnabled || !isHome()) return;
    var extra = CFG.REVIEWS.slice(), etharSec = null;
    if (CFG.ethar && CFG.ethar.section && CFG.ethar.item){
      etharSec = document.querySelector(CFG.ethar.section);
      if (etharSec){
        var seen = {}, own = [];
        etharSec.querySelectorAll(CFG.ethar.item).forEach(function(it){
          var nameEl = CFG.ethar.name ? it.querySelector(CFG.ethar.name) : null, textEl = CFG.ethar.text ? it.querySelector(CFG.ethar.text) : null;
          var text = (textEl ? textEl.textContent : it.textContent).trim().replace(/\s+/g,' ');
          if (!text || seen[text]) return; seen[text] = 1;            /* إيثار يكرر العناصر في السلايدر */
          var imgEl = it.querySelector('img'), img = imgEl && imgEl.getAttribute('src') && !/placeholder|no-image|default/i.test(imgEl.src) && imgEl.naturalWidth > 2 ? imgEl.src : '';
          own.push({ name: nameEl ? nameEl.textContent.trim() : '', stars: 5, text: text, img: img });
        });
        if (CFG.reviewsKeepEthar) extra = extra.concat(shuffle(own, seeded(Math.floor(Date.now()/(7*86400000)))));   /* الخلط الأسبوعي لآراء القالب فقط */
      }
    }
    var sec = el('section','hm-reviews'); sec.setAttribute('dir','rtl');
    sec.innerHTML = '<h2>'+esc(CFG.reviewsTitle)+'</h2><div class="hm-track-wrap"><div class="hm-track"></div></div><div class="hm-dots"></div>'+
      (CFG.reviewsLink ? '<div class="hm-more"><a href="'+esc(CFG.reviewsLink)+'"><span>★</span><span>المزيد من التقييمات</span></a></div>' : '');
    if (etharSec){ etharSec.parentNode.insertBefore(sec, etharSec); } else { mount(CFG.reviewsTarget, sec); }
    if (!CFG.donationsTarget || CFG.donationsTarget === 'after-reviews') { CFG._afterReviews = sec; }
    RV.sec = sec; RV.etharSec = etharSec; RV.extra = extra;
    rvStyle();
    var wrap = sec.querySelector('.hm-track-wrap');
    wrap.addEventListener('mouseenter', function(){ clearInterval(RV.timer); }); wrap.addEventListener('mouseleave', rvRestart);
    addEventListener('resize', function(){ if (RV.cards && RV.cards.length){ rvDots(); rvGo(0); } });   /* مستمع واحد فقط */
    /* من المتصفح أولاً: نتيجة حديثة = بلا طلب. أقدم = تُعرض ثم نحدّثها */
    var c = CFG.reviewsLive ? rvCacheGet() : null, age = c ? (Date.now() - c.t) / 60000 : 1e9;
    if (c && age <= (CFG.reviewsStaleMaxMin || 60)) { try { RV.live = rvFromCache(c.items); } catch(e){} }
    rvPaint();
    if (!CFG.reviewsLive || (c && age <= (CFG.reviewsCacheMin || 10))) return;
    var prods = rvProducts(rvDomProducts(), CFG.reviewProducts); if (!prods.length) return;
    rvLoadAll(prods, function(u, o){ return fetch(u, o); }).then(function(r){
      if (!r || !r.ok) return;                                       /* كل الطلبات فشلت: نترك ما هو ظاهر */
      var next = r.items;
      if (r.ok < r.n){                                               /* فشل جزئي: ندمج مع الظاهر ولا نكتب الكاش */
        next = rvMerge(RV.live.concat(r.items), CFG.reviewsMax || CFG.reviewsPerWeek || 12);
      } else rvCachePut(r.items);
      if (JSON.stringify(next) !== JSON.stringify(RV.live)){ RV.live = next; rvPaint(); }
    }).catch(function(){});
  }

  /* ===================== 2) آخر التبرعات والإهداءات ===================== */
  /* أيقونة التبرع: قلب فيروزي فوق كف كحلية (ألوان الهوية). أيقونة الإهداء: نفس هدية «أهدِ من تحب» في gift.js */
  var IC_DON = '<svg class="hm-ic" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 33C32 33 18 24.5 18 15.5C18 10.5 21.8 7 26 7C28.6 7 30.9 8.4 32 10.6C33.1 8.4 35.4 7 38 7C42.2 7 46 10.5 46 15.5C46 24.5 32 33 32 33Z" fill="#00B5A7"/><rect x="5" y="38" width="9" height="19" rx="2.5" fill="#052560"/><path d="M17 40H25C27.6 40 30 40.9 32 42.4L34.2 44H41C43.2 44 45 45.6 45 47.6C45 47.9 45 48.2 44.9 48.5L53.6 44.6C55.7 43.7 58.1 44.6 59 46.6C59.8 48.5 59 50.7 57.2 51.7L41.5 59.6C39.2 60.8 36.5 61 34 60.3L17 55.6Z" fill="#052560"/></svg>';
  var IC_GIFT = '<svg class="hm-ic hm-ic-gift" viewBox="0 0 64 64" aria-hidden="true"><g><rect x="14" y="30" width="36" height="25" rx="4" fill="#E53935"/><rect x="14" y="32" width="36" height="3" fill="#7A1515" fill-opacity=".45"/><rect x="29" y="35" width="6" height="20" fill="#F5B52A"/><rect x="10" y="22" width="44" height="10" rx="3" fill="#C62828"/><rect x="28" y="22" width="8" height="10" fill="#F5B52A"/><path d="M32 22C25 22 17 20 17 14.5C17 10 23 10 26 13.5C29 17 32 22 32 22Z" fill="none" stroke="#F5B52A" stroke-width="3" stroke-linejoin="round"/><path d="M32 22C39 22 47 20 47 14.5C47 10 41 10 38 13.5C35 17 32 22 32 22Z" fill="none" stroke="#F5B52A" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="22" r="4" fill="#F5A300"/></g></svg>';
  /* صياغة المناسبة بعد «فاعل خير أهدى تبرّعاً في «المشروع»». المفتاح = اسم المناسبة كما يرجعه سكربت الإهداء.
     ما ليس هنا يُكتب «بمناسبة + الاسم». الفارغ = بلا إضافة. */
  var OCC_SAY = {
    'إهداء عام': '',
    'مولود جديد': 'فرحاً بمولود جديد',
    'زواج': 'بمناسبة الزواج',
    'تخرّج': 'بمناسبة التخرّج',
    'نجاح وتفوّق': 'بمناسبة النجاح والتفوّق',
    'حج أو عمرة': 'بمناسبة الحج أو العمرة',
    'وظيفة أو ترقية': 'بمناسبة وظيفة جديدة أو ترقية',
    'منزل جديد': 'بمناسبة المنزل الجديد',
    'رمضان': 'بمناسبة شهر رمضان',
    'عشر ذي الحجة': 'في عشر ذي الحجة',
    'شكر وتقدير': 'شكراً وتقديراً',
    'برّ الوالدين': 'برّاً بالوالدين',
    'دعاء لمريض بالشفاء': 'مع الدعاء لمريض بالشفاء',
    'الحمد لله على السلامة': 'حمداً لله على السلامة'
  };
  function buildDonations(){
    var useDon = !!CFG.dataUrl, useGift = !!(CFG.giftsEnabled && CFG.giftFeedUrl);
    if (!CFG.donationsEnabled || (!useDon && !useGift)) return;
    var p = path(); if (CFG.skipPaths.some(function(s){ return p.indexOf(s)===0; })) return;
    var home = isHome(), DON = [], GIFTS = [], items = [], pastMode = false, ptr = 0, timer, box, list, head, okOnce = false, lastGift = 0;
    function fmt(n){ return Number(n).toLocaleString('en-US')+' ريال'; }
    function ago(t){ var m=Math.max(0,Math.round((Date.now()-new Date(t))/60000)); if(m>CFG.timeMaxMin) return ''; if(m<1) return 'الآن'; return 'قبل '+m+' دقيقة'; }
    function isGift(d){ return d.t === 'gift'; }
    function urgent(d){ return !isGift(d) && !!(CFG.urgentWord && d.project && d.project.indexOf(CFG.urgentWord)>-1); }
    /* الترتيب: التبرعات العاجلة أولاً (الأكبر ثم الأحدث كما كانت)، ثم التبرعات والإهداءات معاً من الأحدث إلى الأقدم */
    function rank(a,b){ var ua=urgent(a)?1:0, ub=urgent(b)?1:0; if(ua!==ub) return ub-ua; var am=Number(a.amount)||0, bm=Number(b.amount)||0, dt=new Date(b.time)-new Date(a.time);
      if(ua){ if(am!==bm) return bm-am; return dt; } if(dt) return dt; return bm-am; }
    function nm(d){ return CFG.showName && d.name ? d.name : 'فاعل خير'; }
    /* الإهداء: لا نأخذ من المصدر إلا المشروع والمناسبة والوقت. لا أسماء ولا رموز ولا مبالغ (وعد لوحة الإهداء) */
    function cleanGift(g){ return { t:'gift', project:String(g.project||''), occ:String(g.occ||''), dead:!!g.dead || String(g.occ||'')==='صدقة عن متوفى', time:g.time }; }
    function giftHtml(d){
      var pr = d.project ? ' في <b>«'+esc(d.project)+'»</b>' : '';
      if (d.dead) return '<b>فاعل خير</b> تصدّق'+pr+' <span style="white-space:nowrap">عن متوفى</span>';
      var say = Object.prototype.hasOwnProperty.call(OCC_SAY, d.occ) ? OCC_SAY[d.occ] : (d.occ ? 'بمناسبة '+d.occ : '');
      return '<b>فاعل خير</b> أهدى تبرّعاً'+pr+(say ? ' '+esc(say) : '');
    }
    /* الصدقة عن متوفى تأخذ أيقونة التبرع الهادئة، لا علبة الهدية */
    function avCls(d){ return isGift(d) && !d.dead ? 'hm-av-gift' : 'hm-av-don'; }
    function avIc(d){ return isGift(d) && !d.dead ? IC_GIFT : IC_DON; }
    function compute(){
      var now = Date.now();
      var ok = DON.filter(function(d){ return d && d.time && !isNaN(new Date(d.time)) && (Number(d.amount)||0) >= CFG.minAmount; })   /* minAmount للتبرعات فقط */
        .concat(GIFTS.filter(function(g){ return g && g.time && !isNaN(new Date(g.time)); }));
      items = ok.filter(function(d){ return (now-new Date(d.time)) < CFG.maxAgeHours*3600000; }).sort(rank);
      pastMode = false;
      if (!items.length && CFG.fallback){
        items = ok.filter(function(d){ return (now-new Date(d.time)) < CFG.fallbackDays*86400000; }).sort(rank); pastMode = items.length > 0;
      }
    }
    /* --- الصندوق (الرئيسية) --- */
    function card(d){
      var time = pastMode||!ago(d.time)?'':'<span class="hm-live-time">'+ago(d.time)+'</span>', av = '<span class="hm-live-av '+avCls(d)+'">'+avIc(d)+'</span>';
      if (isGift(d)) return el('div','hm-live-item', av+'<span class="hm-live-txt">'+giftHtml(d)+'</span>'+time);
      return el('div','hm-live-item', av+'<span class="hm-live-txt"><b>'+esc(nm(d))+'</b> تبرّع'+(d.project?' لـ <b>'+esc(d.project)+'</b>':'')+'</span>'+
        (CFG.hideAmount||!d.amount?'':'<span class="hm-live-amt">'+fmt(d.amount)+'</span>')+time); }
    function renderBox(){
      if (!box){ box = el('section','hm-live'); box.setAttribute('dir','rtl');
        box.innerHTML='<div class="hm-live-box"><div class="hm-live-head"><span class="hm-pulse"></span><h3>آخر التبرعات والإهداءات</h3></div><div class="hm-live-list"></div><div class="hm-live-cta"><a href="'+esc(CFG.donateLink)+'">شارك أهل الخير وتبرّع الآن</a></div></div>';
        if (CFG._afterReviews) CFG._afterReviews.parentNode.insertBefore(box, CFG._afterReviews); else mount(CFG.donationsTarget === 'after-reviews' ? 'footer' : CFG.donationsTarget, box);
        list = box.querySelector('.hm-live-list'); head = box.querySelector('h3');
        list.parentNode.addEventListener('mouseenter',function(){clearInterval(timer);}); list.parentNode.addEventListener('mouseleave',renderBox); }
      clearInterval(timer); list.innerHTML=''; head.textContent = pastMode ? 'من تبرعات وإهداءات الأيام الماضية' : 'آخر التبرعات والإهداءات';
      if (!items.length){ list.innerHTML='<p class="hm-live-empty">كن أول من يتبرّع أو يُهدي اليوم 🤍</p>'; return; }
      var n=Math.min(CFG.show, items.length); for(var i=n-1;i>=0;i--){ var c0=card(items[i]); c0.setAttribute('data-k',i); list.prepend(c0); } ptr=n%items.length;
      if (items.length>CFG.show) timer=setInterval(function(){ var k=ptr%items.length, c=card(items[k]); c.setAttribute('data-k',k); var old=list.querySelector('[data-k="'+k+'"]'); if(old) list.removeChild(old); list.prepend(c); ptr=(ptr+1)%items.length; while(list.children.length>CFG.show) list.removeChild(list.lastChild); }, CFG.rotateMs);
    }
    /* --- الإشعار (الداخلية) --- */
    var toastEl, toastTimer, count = 0, started = false;
    function showToast(d){
      if (!toastEl){ toastEl = el('div','hm-toast'); toastEl.setAttribute('role','status'); document.body.appendChild(toastEl); }
      var sub = []; if (!isGift(d) && d.city) sub.push('📍 '+esc(d.city)); sub.push(esc(CFG.orgName)); if (!pastMode && ago(d.time)) sub.push(ago(d.time));
      var txt = isGift(d) ? giftHtml(d) : '<b>'+esc(nm(d))+'</b> تبرّع'+(CFG.hideAmount||!d.amount?'':' بـ <b>'+fmt(d.amount)+'</b>')+(d.project?' لـ <b>'+esc(d.project)+'</b>':'');
      toastEl.innerHTML = '<span class="hm-toast-ic '+avCls(d)+'">'+avIc(d)+'</span><div class="hm-toast-body"><div class="hm-toast-t">'+txt+'</div><div class="hm-toast-s">'+sub.join(' <span>•</span> ')+'</div></div>'+
        '<button class="hm-toast-x" aria-label="إغلاق">✕</button><span class="hm-toast-bar" style="animation-duration:'+CFG.toastStay+'ms"></span>';
      toastEl.querySelector('.hm-toast-x').onclick = function(){ toastEl.classList.remove('show'); count = CFG.toastMax; };
      requestAnimationFrame(function(){ toastEl.classList.add('show'); });
      clearTimeout(toastTimer); toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, CFG.toastStay);
    }
    function runToasts(){
      if (started || !items.length) return; started = true; var i = 0;
      (function next(){ if (count>=CFG.toastMax) return; if (!document.hidden && items.length){ showToast(items[i%items.length]); i++; count++; } setTimeout(next, CFG.toastEvery); })();
    }
    /* المصدران يُجلبان معاً. إن فشل أحدهما بقي الآخر. وإن تأخر أحدهما أكثر من 5 ثوانٍ نعرض ما وصل ثم نحدّث عند وصوله */
    function paint(){ if (!okOnce) return; compute(); if (home) renderBox(); else setTimeout(runToasts, started?0:CFG.toastFirst); }
    function load(){
      var left = 0, late = false, tm = 0;
      function end(){ left--; if (left <= 0 || late){ clearTimeout(tm); paint(); } }
      var doGift = useGift && (Date.now() - lastGift >= (CFG.giftRefreshMs||0) - 1000);
      if (useDon) left++; if (doGift) left++;
      if (!left) return;
      if (left > 1) tm = setTimeout(function(){ late = true; paint(); }, 5000);
      if (useDon) fetch(CFG.dataUrl, {cache:'no-store'}).then(function(r){ return r.json(); }).then(function(j){ DON = Array.isArray(j)?j:((j&&j.data)||[]); okOnce = true; }).catch(function(){}).then(end);
      if (doGift){ lastGift = Date.now();
        fetch(CFG.giftFeedUrl, {cache:'no-store'}).then(function(r){ return r.json(); }).then(function(j){ if (Array.isArray(j)){ GIFTS = j.filter(function(g){ return g && g.t === 'gift'; }).map(cleanGift); okOnce = true; } }).catch(function(){}).then(end); }
    }
    load(); setInterval(load, CFG.refreshMs);
  }

  function init(){ try { buildReviews(); } catch(e){} try { buildDonations(); } catch(e){} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();


/* MN-CARD-DESC 2026-11-09: يعرض نص الوصف المختصر (بدون ##share##) تحت اسم المشروع في بطاقات الفرص */
(function(){
  var busy=false;
  var NBSP=new RegExp(String.fromCharCode(160),'g');
  function run(){
    if(busy) return; busy=true;
    try{
      var cards=document.querySelectorAll('.product-inner[data-short-description]');
      for(var i=0;i<cards.length;i++){
        var el=cards[i];
        if(el.querySelector('.hm-card-desc')) continue;
        var info=el.querySelector('.product-info'); if(!info) continue;
        var raw=el.getAttribute('data-short-description')||'';
        var d=document.createElement('div');
        d.innerHTML=raw.replace(/##[\s\S]*?##/g,'');
        var txt=(d.textContent||'').replace(NBSP,' ').replace(/\s+/g,' ').trim();
        if(!txt) continue;
        var p=document.createElement('p'); p.className='hm-card-desc'; p.textContent=txt;
        info.insertBefore(p, info.firstChild);
      }
    }catch(e){}
    busy=false;
  }
  run();
  document.addEventListener('DOMContentLoaded',run);
  if(window.MutationObserver){ new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true}); }
})();

/* HM-FIX-LINKS: footer logo index.html -> / and remove hidden loyalty popup (2026-11-09) */
(function(){
  function fixLinks(){
    document.querySelectorAll('a[href="index.html"],a[href$="/index.html"]').forEach(function(a){ a.setAttribute('href','/'); });
    document.querySelectorAll('.loyalty-rewards-popup').forEach(function(p){ p.remove(); });
    document.querySelectorAll('a[href*="loyalty-program-info"]').forEach(function(a){ a.remove(); });
  }
  if(document.readyState!=='loading') fixLinks(); else document.addEventListener('DOMContentLoaded',fixLinks);
  window.addEventListener('load',fixLinks);
  setTimeout(fixLinks,3000);
})();

/* MN-CSS-SYNC 2026-11-10: زد يقدّم لصفحات /products والفرص والتصنيفات والصفحات الداخلية نسخة قديمة مجمّدة من «كود CSS الخاص».
   هذا الجزء ينسخ CSS المنشور من الرئيسية (المصدر الوحيد: سجل CSS في محرر الثيم) ويضيفه للصفحة إن كان ناقصاً. يُحفظ في المتصفح ساعة. */
(function(){
  var MARK='MN-CARD-LIKE-OLD', KEY='mn_css_sync_v1', TTL=3600000;
  /* 2026-11-21: لم يعد وجود العلامة كافياً؛ النسخة المجمّدة قد تحويها وهي ناقصة. الصفحة «محدّثة» فقط إن كان فيها كل أسماء الكتل /* MN-… الموجودة في نسخة الرئيسية. */
  function pageCss(){ var s=document.querySelectorAll('style'); for(var i=0;i<s.length;i++){ if(s[i].id!=='mn-css-sync' && s[i].textContent.indexOf(MARK)>-1) return s[i].textContent; } return ''; }
  function marks(css){ var re=/\/\*\s*(MN-[A-Z0-9-]+)/g, m, out={}; while((m=re.exec(css||''))) out[m[1]]=1; return out; }
  function hasCurrent(ref){ var page=pageCss(); if(!page) return false; if(!ref) return true; var need=marks(ref), have=marks(page); for(var k in need){ if(!have[k]) return false; } return true; }
  function apply(css){ if(!css) return; var el=document.getElementById('mn-css-sync'); if(!el){ el=document.createElement('style'); el.id='mn-css-sync'; } if(el.textContent!==css) el.textContent=css; (document.head||document.documentElement).appendChild(el); }
  function read(){ try{ return JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ return null; } }
  function save(css){ try{ localStorage.setItem(KEY, JSON.stringify({t:Date.now(), css:css})); }catch(e){} }
  function refresh(){
    fetch('/', {credentials:'same-origin', cache:'no-store'}).then(function(r){ return r.text(); }).then(function(html){
      var re=/<style[^>]*>([\s\S]*?)<\/style>/g, m;
      while((m=re.exec(html))){ if(m[1].indexOf(MARK)>-1){ save(m[1]); if(!hasCurrent(m[1])) apply(m[1]); return; } }
    }).catch(function(){});
  }
  function run(){
    if(/^\/(checkout|payment|auth)(\/|$)/.test(location.pathname)) return; /* 2026-11-15: لا مزامنة في صفحة الدفع (كانت تكبّر العناوين) */
    if(location.pathname==='/'){ var own=pageCss(); if(own) save(own); return; } /* الرئيسية هي المصدر: تحفظ نسختها ولا تجلب شيئاً */
    var c=read();
    if(c && c.css && !hasCurrent(c.css)) apply(c.css);
    if(!c || !c.css || (Date.now()-c.t)>TTL) refresh();
  }
  if(document.head && document.querySelector('style')) run(); else document.addEventListener('DOMContentLoaded', run);
})();
/* ============================================================
   MN-RAMADAN-COUNTDOWN — عداد رمضان 1448 (منارات فقط). أُضيف 2026-11-10.
   - الرئيسية: عداد كبير تحت السلايدر.
   - صفحات المشاريع: شريط رفيع في نهاية صفحة المشروع، بعد قسم المشروع وقبل الفوتر، وزره ينقل إلى «جاهز لرمضان».
     في صفحة «جاهز لرمضان» نفسها يُخفى الزر.
   - أبيض من شروق الشمس إلى غروبها في مكة، وكحلي في الليل.
   - زر «مشاركة» في عداد الرئيسية فقط، والرابط المُرسل يفتح الرئيسية وينزل إلى العداد (#ramadan).
   - يختفي تلقائياً مع دخول رمضان (8 فبراير 2027، 00:00 بتوقيت السعودية).
   - تعديل 2026-11-10 بعد التجربة الحية: (1) المحدِّد productBefore صار #nt_footer لأن شريط التواصل غير موجود في المتجر الحي،
     (2) الشاشات الكبيرة: النص والأرقام متجاوران في الوسط بدل الحافتين، (3) العرض 1366 ليطابق بطاقات الفرص.
   ============================================================ */
(function(){
  'use strict';
  if (window.__mnRamadanCountdown) return; window.__mnRamadanCountdown = 1;

  var CFG = {
    target: Date.UTC(2027, 1, 7, 21, 0, 0),      /* 1 رمضان 1448 = الاثنين 8 فبراير 2027، 00:00 بتوقيت السعودية */
    link: '/products/ramadan-ready',
    homeAfter: '.type_slideshow',                 /* العداد الكبير يُدرج بعد هذا العنصر في الرئيسية */
    productBefore: '#nt_footer',                  /* الشريط يُدرج قبل الفوتر، أي بعد قسم المشروع */
    skipPaths: ['/cart','/checkout','/payment','/thank','/orders','/account','/auth']
  };
  if (Date.now() >= CFG.target) return;

  var path = location.pathname.replace(/\/+$/,'') || '/';
  if (CFG.skipPaths.some(function(s){ return path.indexOf(s) === 0; })) return;
  var isHome = path === '/';
  var isProduct = /^\/products\/[^\/]+$/.test(path);
  if (!isHome && !isProduct) return;
  var isRamadanProject = path === CFG.link;

  var CSS = ".mn-rc{--navy:#052560;--teal:#00b5a7;--teal-dark:#008F85;--mint:#EAF8F7;--mint-line:#CFEDEA;--ink:#0F1F19;--muted:#4B5B54;--font:\"Almarai\",\"Tajawal\",\"Segoe UI\",Tahoma,sans-serif;container-type:inline-size;font-family:var(--font);direction:rtl;line-height:1.7}.mn-rc *{box-sizing:border-box}.mn-rc-box{position:relative;overflow:hidden;border-radius:18px;padding:30px 34px;display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;gap:22px clamp(48px,9cqi,120px)}.mn-rc-moon{position:absolute;inset-inline-end:-40px;top:-50px;width:230px;height:230px;opacity:.12;pointer-events:none}.mn-rc-text,.mn-rc-side{position:relative}.mn-rc-eyebrow{font-size:.9rem;font-weight:700;margin:0 0 4px}.mn-rc-title{font-size:clamp(1.5rem,3.2cqi,2.1rem);font-weight:800;line-height:1.3;margin:0 0 6px}.mn-rc-sub{margin:0 0 16px;font-size:1rem;line-height:1.7;max-width:46ch}.mn-rc-dates{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 4px;padding:0;list-style:none}.mn-rc-dates li{border-radius:30px;padding:5px 14px;font-size:.88rem;font-weight:700}.mn-rc-hint{font-size:.78rem;margin:8px 0 0}.mn-rc-side{display:flex;flex-direction:column;gap:14px;align-items:stretch}.mn-rc-tiles{display:grid;grid-template-columns:repeat(4,minmax(74px,1fr));gap:10px}.mn-rc-tile{border-radius:14px;padding:12px 6px 10px;text-align:center}.mn-rc-num{display:block;font-size:clamp(1.7rem,4.2cqi,2.6rem);font-weight:800;line-height:1.15;font-variant-numeric:tabular-nums;direction:ltr}.mn-rc-lbl{display:block;font-size:.85rem;font-weight:700;margin-top:2px}.mn-rc-cta{display:flex;align-items:center;justify-content:center;min-height:50px;border-radius:30px;padding:0 26px;font-size:1.05rem;font-weight:700;text-decoration:none;white-space:nowrap;transition:background .2s,color .2s}.mn-rc-cta:focus-visible{outline:3px solid var(--teal);outline-offset:3px}.mn-rc--navy .mn-rc-box{background:var(--navy)}.mn-rc--navy .mn-rc-moon{color:var(--teal)}.mn-rc--navy .mn-rc-eyebrow{color:var(--teal)}.mn-rc--navy .mn-rc-title{color:#fff}.mn-rc--navy .mn-rc-sub{color:#E3E9F5}.mn-rc--navy .mn-rc-hint{color:#C3CEE4}.mn-rc--navy .mn-rc-dates li{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:#fff}.mn-rc--navy .mn-rc-tile{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18)}.mn-rc--navy .mn-rc-num{color:#fff}.mn-rc--navy .mn-rc-lbl{color:var(--teal)}.mn-rc--navy .mn-rc-cta{background:var(--teal);color:var(--navy)}.mn-rc--navy .mn-rc-cta:hover{background:#fff;color:var(--navy)}.mn-rc--white .mn-rc-box{background:#fff;border:1.5px solid var(--mint-line)}.mn-rc--white .mn-rc-moon{color:var(--teal);opacity:.14}.mn-rc--white .mn-rc-eyebrow{color:var(--teal-dark)}.mn-rc--white .mn-rc-title{color:var(--navy)}.mn-rc--white .mn-rc-sub{color:var(--ink)}.mn-rc--white .mn-rc-hint{color:var(--muted)}.mn-rc--white .mn-rc-dates li{background:var(--mint);border:1px solid var(--mint-line);color:var(--navy)}.mn-rc--white .mn-rc-tile{background:var(--navy)}.mn-rc--white .mn-rc-num{color:#fff}.mn-rc--white .mn-rc-lbl{color:#7FE3DB}.mn-rc--white .mn-rc-cta{background:var(--navy);color:#fff}.mn-rc--white .mn-rc-cta:hover{background:var(--teal-dark);color:#fff}.mn-rc--bar .mn-rc-box{background:var(--navy);display:flex;flex-wrap:wrap;align-items:center;justify-content:center;padding:14px 22px;gap:12px 48px}.mn-rc--bar .mn-rc-moon{position:static;width:30px;height:30px;opacity:1;color:var(--teal);flex:0 0 30px}.mn-rc--bar .mn-rc-text{flex:0 1 auto}.mn-rc--bar .mn-rc-title{color:#fff;font-size:1.2rem;margin:0}.mn-rc--bar .mn-rc-eyebrow,.mn-rc--bar .mn-rc-sub,.mn-rc--bar .mn-rc-dates,.mn-rc--bar .mn-rc-hint{display:none}.mn-rc--bar .mn-rc-side{flex-direction:row;align-items:center;gap:16px}.mn-rc--bar .mn-rc-tiles{display:flex;gap:8px}.mn-rc--bar .mn-rc-tile{display:flex;align-items:baseline;gap:5px;padding:5px 12px;border-radius:30px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2)}.mn-rc--bar .mn-rc-num{font-size:1.25rem;color:#fff}.mn-rc--bar .mn-rc-lbl{font-size:.8rem;margin:0;color:var(--teal)}.mn-rc--bar .mn-rc-cta{min-height:42px;font-size:.95rem;padding:0 20px;background:var(--teal);color:var(--navy)}.mn-rc--bar .mn-rc-cta:hover{background:#fff;color:var(--navy)}.mn-rc--bar.mn-rc--white .mn-rc-box{background:#fff;border:1.5px solid var(--mint-line)}.mn-rc--bar.mn-rc--white .mn-rc-moon{color:var(--teal-dark);opacity:1}.mn-rc--bar.mn-rc--white .mn-rc-title{color:var(--navy)}.mn-rc--bar.mn-rc--white .mn-rc-tile{background:var(--mint);border:1px solid var(--mint-line)}.mn-rc--bar.mn-rc--white .mn-rc-num{color:var(--navy)}.mn-rc--bar.mn-rc--white .mn-rc-lbl{color:var(--teal-dark)}.mn-rc--bar.mn-rc--white .mn-rc-cta{background:var(--navy)}.mn-rc--bar.mn-rc--white .mn-rc-cta:hover{background:var(--teal-dark)}.mn-rc-actions{display:flex;gap:8px;align-items:stretch}.mn-rc-actions .mn-rc-cta{flex:1 1 auto}.mn-rc .mn-rc-share{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:50px;width:auto;min-width:0;margin:0;padding:0 18px!important;border-radius:30px!important;border:1.5px solid currentColor!important;background:transparent!important;box-shadow:none!important;font-family:inherit;font-size:.95rem!important;font-weight:700!important;line-height:1;cursor:pointer}.mn-rc-share svg{width:18px;height:18px;flex:0 0 18px}.mn-rc.mn-rc--navy .mn-rc-share{color:#fff!important}.mn-rc.mn-rc--white .mn-rc-share{color:#052560!important}.mn-rc-menu{display:none;gap:8px}.mn-rc-menu.is-open{display:flex}.mn-rc .mn-rc-menu a,.mn-rc .mn-rc-menu button{flex:1 1 0;display:inline-flex;align-items:center;justify-content:center;min-height:40px;width:auto;min-width:0;margin:0;padding:0 12px!important;border-radius:30px!important;box-shadow:none!important;font-family:inherit;font-size:.88rem!important;font-weight:700!important;line-height:1;text-decoration:none!important;white-space:nowrap;cursor:pointer}.mn-rc.mn-rc--navy .mn-rc-menu a,.mn-rc.mn-rc--navy .mn-rc-menu button{background:rgba(255,255,255,.12)!important;border:1px solid rgba(255,255,255,.25)!important;color:#fff!important}.mn-rc.mn-rc--white .mn-rc-menu a,.mn-rc.mn-rc--white .mn-rc-menu button{background:#EAF8F7!important;border:1px solid #CFEDEA!important;color:#052560!important}.mn-rc-share:focus-visible,.mn-rc-menu a:focus-visible,.mn-rc-menu button:focus-visible{outline:3px solid var(--teal);outline-offset:2px}.mn-rc--bar .mn-rc-share,.mn-rc--bar .mn-rc-menu{display:none!important}.mn-rc .mn-rc-cta,.mn-rc .mn-rc-cta:hover{text-decoration:none!important}.mn-rc.mn-rc--navy .mn-rc-cta,.mn-rc.mn-rc--navy .mn-rc-cta:hover{color:#052560!important}.mn-rc.mn-rc--white .mn-rc-cta,.mn-rc.mn-rc--white .mn-rc-cta:hover{color:#fff!important}.mn-rc .mn-rc-dates,.mn-rc .mn-rc-dates li{list-style:none!important}.mn-rc .mn-rc-dates li{margin:0}.mn-rc--no-cta .mn-rc-cta{display:none!important}@container (max-width:760px){.mn-rc-box{grid-template-columns:1fr;padding:24px 18px;text-align:center}.mn-rc-sub{margin-inline:auto}.mn-rc-dates{justify-content:center}.mn-rc-tiles{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.mn-rc-moon{width:170px;height:170px}.mn-rc--bar .mn-rc-box{justify-content:center;padding:16px 14px}.mn-rc--bar .mn-rc-moon{display:none}.mn-rc--bar .mn-rc-text{flex:1 1 100%}.mn-rc--bar .mn-rc-side{flex-direction:column;width:100%;gap:12px}.mn-rc--bar .mn-rc-tiles{justify-content:center;flex-wrap:wrap;gap:6px}.mn-rc--bar .mn-rc-tile{padding:4px 9px}.mn-rc--bar .mn-rc-num{font-size:1.1rem}.mn-rc--bar .mn-rc-cta{width:100%}.mn-rc--bar .mn-rc-actions{width:100%}}@container (max-width:520px){.mn-rc-box{padding:16px 14px;gap:12px}.mn-rc-eyebrow{display:none}.mn-rc-sub{font-size:.85rem;line-height:1.5;margin:0 auto 8px}.mn-rc-hint{font-size:.7rem;line-height:1.5;margin:6px 0 0}.mn-rc-title{font-size:1.25rem;margin:0 0 8px}.mn-rc-dates{gap:6px;margin:0}.mn-rc-dates li{padding:2px 10px;font-size:.78rem}.mn-rc-side{gap:10px}.mn-rc-tile{padding:7px 4px 6px;border-radius:12px}.mn-rc-num{font-size:1.45rem}.mn-rc-lbl{font-size:.75rem;margin:0}.mn-rc-cta{min-height:42px;font-size:.95rem}.mn-rc .mn-rc-share{min-height:42px;padding:0 12px!important;font-size:.88rem!important}.mn-rc-cta{padding:0 14px}.mn-rc-moon{width:120px;height:120px;top:-30px;inset-inline-end:-30px}.mn-rc--bar .mn-rc-box{padding:12px;gap:8px}.mn-rc--bar .mn-rc-title{font-size:1rem;margin:0}.mn-rc--bar .mn-rc-side{gap:8px}.mn-rc--bar .mn-rc-tiles{flex-wrap:nowrap;gap:5px}.mn-rc--bar .mn-rc-tile{padding:2px 8px;gap:4px}.mn-rc--bar .mn-rc-num{font-size:1rem}.mn-rc--bar .mn-rc-lbl{font-size:.72rem}.mn-rc--bar .mn-rc-cta{min-height:36px;font-size:.88rem}}@media (prefers-reduced-motion:reduce){.mn-rc-cta{transition:none}}";
  var MOON = '<svg class="mn-rc-moon" viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M78 62A38 38 0 1 1 38 22a30 30 0 0 0 40 40z"/></svg>';

  function tile(key, label){
    return '<div class="mn-rc-tile"><span class="mn-rc-num" data-k="'+key+'">0</span><span class="mn-rc-lbl">'+label+'</span></div>';
  }
  function html(){
    /* العنوان div وليس h2 حتى لا يأخذ لون وحجم عناوين المتجر */
    return '<div class="mn-rc-box">'+MOON+
      '<div class="mn-rc-text">'+
        '<p class="mn-rc-eyebrow">رمضان 1448 هـ</p>'+
        '<div class="mn-rc-title" role="heading" aria-level="2">كم باقي على رمضان؟</div>'+
        '<p class="mn-rc-sub">شارك في تجهيز مساجد مكة قبل دخول الشهر الكريم.</p>'+
        '<ul class="mn-rc-dates"><li>الاثنين 8 فبراير 2027</li><li>1 رمضان 1448 هـ</li></ul>'+
        '<p class="mn-rc-hint">حسب تقويم أم القرى، وقد يتغير يوماً واحداً حسب رؤية الهلال.</p>'+
      '</div>'+
      '<div class="mn-rc-side">'+
        '<div class="mn-rc-tiles" role="timer" aria-label="الوقت الباقي على رمضان">'+
          tile('d','يوم')+tile('h','ساعة')+tile('m','دقيقة')+tile('s','ثانية')+
        '</div>'+
        '<div class="mn-rc-actions">'+
          '<a class="mn-rc-cta" href="'+CFG.link+'">تبرع لمشروع جاهز لرمضان</a>'+
          '<button type="button" class="mn-rc-share" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg><span>مشاركة</span></button>'+
        '</div>'+
        '<div class="mn-rc-menu"><a class="mn-rc-wa" href="#" target="_blank" rel="noopener">واتساب</a><button type="button" class="mn-rc-copy">نسخ الرابط</button></div>'+
      '</div>'+
    '</div>';
  }

  /* زر المشاركة: في الجوال يفتح قائمة المشاركة في الجهاز، وفي الحاسوب يُظهر «واتساب» و«نسخ الرابط» */
  function bindShare(host, url, target){
    var btn = host.querySelector('.mn-rc-share'), menu = host.querySelector('.mn-rc-menu'), wa = host.querySelector('.mn-rc-wa'), cp = host.querySelector('.mn-rc-copy');
    if (!btn || !menu || !wa || !cp) return;
    function text(){ return 'كم باقي على رمضان ؟'; }
    function show(on){ menu.classList.toggle('is-open', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) wa.href = 'https://wa.me/?text=' + encodeURIComponent(text() + '\n' + url); }
    btn.addEventListener('click', function(){
      if (menu.classList.contains('is-open')) { show(false); return; }
      var mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (mobile && navigator.share){
        navigator.share({ title: 'كم باقي على رمضان؟', text: text(), url: url }).catch(function(e){ if (!e || e.name !== 'AbortError') show(true); });
      } else show(true);
    });
    cp.addEventListener('click', function(){
      function done(){ cp.textContent = 'تم نسخ الرابط'; setTimeout(function(){ cp.textContent = 'نسخ الرابط'; }, 2000); }
      function fallback(){ try { var t = document.createElement('textarea'); t.value = url; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); document.body.removeChild(t); done(); } catch(e){ cp.textContent = url; } }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fallback); else fallback();
    });
  }

  /* شروق وغروب مكة لكل يوم، بتوقيت السعودية مهما كان بلد الزائر */
  function isDay(){
    var ksa = new Date(Date.now() + 3 * 3600000);
    var N = Math.floor((Date.UTC(ksa.getUTCFullYear(), ksa.getUTCMonth(), ksa.getUTCDate()) - Date.UTC(ksa.getUTCFullYear(), 0, 0)) / 86400000);
    var g = 2 * Math.PI / 365 * (N - 1);
    var eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    var dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    var lat = 21.4225 * Math.PI / 180, lon = 39.8262;
    var ha = Math.acos(Math.cos(90.833 * Math.PI / 180) / (Math.cos(lat) * Math.cos(dec)) - Math.tan(lat) * Math.tan(dec)) * 180 / Math.PI;
    var rise = 720 - 4 * (lon + ha) - eq + 180, set = 720 - 4 * (lon - ha) - eq + 180;
    var now = ksa.getUTCHours() * 60 + ksa.getUTCMinutes();
    return now >= rise && now < set;
  }

  var wrap, host, timer, themeTimer;
  function theme(){
    var day = true; try { day = isDay(); } catch(e){}
    host.classList.toggle('mn-rc--white', day);
    host.classList.toggle('mn-rc--navy', !day);
  }
  function pad(n){ return n < 10 ? '0' + n : String(n); }
  function tick(){
    var left = CFG.target - Date.now();
    if (left <= 0){ clearInterval(timer); clearInterval(themeTimer); if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap); return; }
    var s = Math.floor(left / 1000);
    var v = { d: String(Math.floor(s / 86400)), h: pad(Math.floor(s % 86400 / 3600)), m: pad(Math.floor(s % 3600 / 60)), s: pad(s % 60) };
    var nums = host.querySelectorAll('[data-k]');
    for (var i = 0; i < nums.length; i++) nums[i].textContent = v[nums[i].getAttribute('data-k')];
  }
  function mount(){
    if (document.getElementById('mn-rc-wrap')) return true;
    var ref = document.querySelector(isHome ? CFG.homeAfter : CFG.productBefore);
    if (!ref || !ref.parentNode) return false;
    if (!document.getElementById('mn-rc-style')){
      var st = document.createElement('style'); st.id = 'mn-rc-style'; st.textContent = CSS; document.head.appendChild(st);
    }
    wrap = document.createElement('div'); wrap.id = 'mn-rc-wrap';
    wrap.style.cssText = 'max-width:1366px;margin:' + (isHome ? '24px' : '8px') + ' auto ' + (isHome ? '8px' : '28px') + ';padding:0 15px;box-sizing:border-box;clear:both';
    host = document.createElement('div');
    host.className = 'mn-rc' + (isHome ? '' : ' mn-rc--bar') + (isRamadanProject ? ' mn-rc--no-cta' : '');
    host.innerHTML = html();
    wrap.appendChild(host);
    if (isHome) ref.parentNode.insertBefore(wrap, ref.nextSibling); else ref.parentNode.insertBefore(wrap, ref);
    theme(); tick();
    if (isHome){
      bindShare(host, location.origin + '/#ramadan', CFG.target);
      /* رابط المشاركة ينتهي بـ #ramadan: ننزل بالزائر إلى العداد مباشرة */
      if (location.hash === '#ramadan') setTimeout(function(){ try { wrap.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch(e){ wrap.scrollIntoView(); } }, 400);
    }
    timer = setInterval(tick, 1000);
    themeTimer = setInterval(theme, 60000);
    return true;
  }
  function start(){
    var tries = 0;
    (function attempt(){ try { if (mount()) return; } catch(e){ return; } if (++tries < 20) setTimeout(attempt, 500); })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* MN-TEXT-FIX v2 2026-12-16 (من هامة 275): تصحيح نصوص القالب الثابتة في كل الصفحات.
   يطابق النص كاملاً فقط ويراقب ما يُضاف بعد التحميل. لا يلمس نصوص المتبرعين ولا الأوصاف. */
(function () {
  'use strict';
  if (window.__mnTextFix) return;
  var FIX = {
    'تبرع الان': 'تبرع الآن',
    'ادخل المبلغ': 'أدخل المبلغ',
    'او ادخل مبلغ اخر': 'تبرع بما تجود به نفسك',
    'اضف تقييم': 'أضف تقييماً',
    'ارسل تعلقيك': 'أرسل تعليقك',
    'تم اكتمال الحالة و الحمد لله': 'تم اكتمال الحالة والحمد لله',
    'الاقسام': 'الأقسام',
    'الاسئلة الشائعة': 'الأسئلة الشائعة',
    'عذرا لم نجد تبرعات تطابق كلمات البحث المدخله': 'عذراً، لم نجد تبرعات تطابق كلمات البحث المدخلة',
    'ارفاق رسالة:': 'إرفاق رسالة:',
    'ارفاق رسالة': 'إرفاق رسالة',
    'اغلاق': 'إغلاق',
    'إستبدل نقاطك بمكافات': 'استبدل نقاطك بمكافآت',
    'إعرف المزيد': 'اعرف المزيد',
    'الاكثر تداولاً': 'الأكثر تداولاً',
    'الاكثر تداولا': 'الأكثر تداولاً',
    'الأقل سعر': 'الأقل سعراً',
    'الأعلى سعر': 'الأعلى سعراً',
    'تسجيل دخول': 'تسجيل الدخول',
    'ادخل مبلغ آخر': 'تبرع بما تجود به نفسك',
    'اجمالي التبرعات': 'إجمالي التبرعات',
    'السلة فارغه!': 'السلة فارغة!'
  };
  var ATTRS = ['placeholder', 'aria-label', 'title', 'value'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1, TITLE: 1 };
  var hits = window.__mnTextFix = {};
  function fixed(s, keepSpace) {
    if (!s || s.length > 400) return null;
    var k = s.replace(/\s+/g, ' ').trim();
    if (!k || k.length > 60 || !Object.prototype.hasOwnProperty.call(FIX, k)) return null;
    hits[k] = (hits[k] || 0) + 1;
    return keepSpace ? s.match(/^\s*/)[0] + FIX[k] + s.match(/\s*$/)[0] : FIX[k];
  }
  function fixText(n) {
    var p = n.parentNode;
    if (p && SKIP[p.nodeName]) return;
    var r = fixed(n.nodeValue, true);
    if (r !== null && r !== n.nodeValue) n.nodeValue = r;
  }
  function fixAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      if (a === 'value' && !(el.nodeName === 'INPUT' && /^(button|submit|reset)$/i.test(el.type))) continue;
      var v = el.getAttribute(a);
      if (!v) continue;
      var r = fixed(v, false);
      if (r !== null && r !== v) { el.setAttribute(a, r); if (a === 'value') el.value = r; }
    }
  }
  function scan(root) {
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    fixAttrs(root);
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],input[value]');
    for (var i = 0; i < els.length; i++) fixAttrs(els[i]);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) fixText(n);
  }
  try {
    scan(document.documentElement);
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) scan(m.addedNodes[j]); }
        else if (m.type === 'characterData') { fixText(m.target); }
        else { fixAttrs(m.target); }
      }
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { scan(document.documentElement); });
  } catch (e) { /* لا يوقف المتجر */ }
})();

/* HM-SCHEMA-FIX (2026-11-10) — تكملة بيانات الفرص لجوجل: شحن مجاني + لا استرجاع */
(function(){
  function fix(){
    var ss=document.querySelectorAll('script[type="application/ld+json"]');
    for(var i=0;i<ss.length;i++){
      var s=ss[i],d;
      try{d=JSON.parse(s.textContent);}catch(e){continue;}
      if(!d||String(d['@type']).toLowerCase()!=='product'||!d.offers)continue;
      d['@type']='Product';
      (Array.isArray(d.offers)?d.offers:[d.offers]).forEach(function(x){
        if(x.availability&&x.availability.indexOf('schema.org')<0)x.availability='https://schema.org/'+x.availability;
        x.shippingDetails={'@type':'OfferShippingDetails',
          shippingRate:{'@type':'MonetaryAmount',value:0,currency:'SAR'},
          shippingDestination:{'@type':'DefinedRegion',addressCountry:'SA'},
          deliveryTime:{'@type':'ShippingDeliveryTime',
            handlingTime:{'@type':'QuantitativeValue',minValue:0,maxValue:0,unitCode:'DAY'},
            transitTime:{'@type':'QuantitativeValue',minValue:0,maxValue:0,unitCode:'DAY'}}};
        x.hasMerchantReturnPolicy={'@type':'MerchantReturnPolicy',applicableCountry:'SA',
          returnPolicyCategory:'https://schema.org/MerchantReturnNotPermitted'};
      });
      s.textContent=JSON.stringify(d);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
})();

/* HM-RESERVED-BAR v2: شريط الثيم بعد دفع لم يكتمل. زر الثيم أخضر على أخضر، ولا يفك الحجز للعميل المسجّل. */
(function(){
  var MSG='تبرعك السابق لم يتم.', T_GUEST='أكمل تبرعك', T_USER='ادخل كزائر وتبرّع';
  function setText(bar){
    var n=bar.childNodes;
    for(var i=0;i<n.length;i++){ if(n[i].nodeType===3 && /عملية شراء قائمة/.test(n[i].nodeValue)) n[i].nodeValue=' '+MSG+' '; }
  }
  function look(bar){
    bar.classList.add('hm-rbar');
    if(!document.getElementById('hm-rbar-css')){
      var st=document.createElement('style'); st.id='hm-rbar-css';
      st.textContent='.server-error.hm-rbar{background:#FDECEA!important;color:#7A1F1A!important;text-align:center!important;font-size:18px!important;font-weight:700!important;padding:14px 48px!important;position:relative!important;line-height:1.8!important;border-bottom:1px solid #f3c9c4!important}'
        +'.server-error.hm-rbar .closebtn{position:absolute!important;left:14px!important;right:auto!important;top:50%!important;transform:translateY(-50%)!important;float:none!important;margin:0!important;font-size:26px!important;line-height:1!important;color:#B3413A!important;cursor:pointer!important}'
        +'.server-error.hm-rbar form button{color:#fff!important;font-size:17px!important;font-weight:700!important;padding:8px 22px!important;margin:4px 10px!important;border-radius:8px!important}'
        +'@media(max-width:600px){.server-error.hm-rbar{font-size:15px!important;padding:10px 40px!important}.server-error.hm-rbar form button{font-size:15px!important;padding:7px 16px!important}}';
      document.head.appendChild(st);
    }
    var x=bar.querySelector('.closebtn');
    if(x) x.addEventListener('click',function(){ bar.style.setProperty('display','none','important'); });
  }
  function fix(){
    var bar=document.querySelector('.server-error'); if(!bar) return;
    var form=bar.querySelector('form[action="/cart/clone"]'); if(!form) return;
    var b=form.querySelector('button'); if(!b) return;
    b.style.setProperty('color','#fff','important');
    b.textContent=T_GUEST;
    setText(bar);
    look(bar);
    fetch('/account-orders?hm='+Date.now(),{credentials:'same-origin',cache:'no-store'}).then(function(r){ return r.text(); }).then(function(t){
      if(/Redirecting to/.test(t.slice(0,3000))) return; /* زائر: زر الثيم يفك الحجز */
      b.textContent=T_USER;
      form.addEventListener('submit',function(e){
        e.preventDefault();
        if(b.disabled) return;
        b.disabled=true; b.textContent='لحظة…';
        var tok=(form.querySelector('input[name="_token"]')||{}).value||'';
        var fd=new URLSearchParams(); fd.append('_token',tok);
        fetch('/auth/logout',{method:'POST',body:fd,credentials:'same-origin',headers:{'Content-Type':'application/x-www-form-urlencoded'}})
          .then(function(){ if(/^\/(cart|checkout)/.test(location.pathname)) location.href='/'; else location.reload(); },
                function(){ b.disabled=false; b.textContent=T_USER; });
      });
    }).catch(function(){});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
})();

/* ============================================================
   MN-GIFT-LOADER — يحمّل gift.js («🎁 أهدِ من تحب») من نفس رقم الـcommit
   الإيقاف السريع: احذف هذا الجزء، أو ضع KILL=1 في شيت «إهداءات منارات».
   ============================================================ */
(function(){
  try {
    if (document.getElementById('mn-gift-js')) return;
    var me = document.currentScript && document.currentScript.src;
    if (!me) { var s = document.querySelector('script[src*="manarat-widgets/"][src*="manarat-widgets.js"]') || document.querySelector('script[src*="manarat-widgets.js"]'); me = s && s.src; }
    if (!me || me.indexOf('manarat-widgets.js') < 0) return;
    var g = document.createElement('script');
    g.id = 'mn-gift-js'; g.defer = true;
    g.src = me.replace(/manarat-widgets\.js(\?.*)?$/, 'gift.js');
    (document.head || document.documentElement).appendChild(g);
  } catch (e) {}
})();
/* ============================================================
   إخفاء «العناوين» نهائياً (متجر تبرعات لا يحتاج عناوين):
   1) إخفاء الرابط في القائمة والجوال وصفحة الحساب
   2) تحويل صفحة /account-addresses إلى /account-orders
   الإيقاف السريع: احذف هذا الجزء كاملاً.
   ============================================================ */
(function(){
  try {
    var pa = location.pathname;
    if (/^\/(?:[a-z]{2}\/)?account-addresses(\/|$)/.test(pa)) { location.replace('/account-orders'); return; }
    if (document.getElementById('mn-noaddr-css')) return;
    var st = document.createElement('style');
    st.id = 'mn-noaddr-css';
    st.appendChild(document.createTextNode('.sp-myaccount-nav-link--edit-address, a[href*="account-addresses"] { display: none !important; } ul.nt_mb_menu > li.menu-item:has(> a[href*="account-addresses"]), ul.pa.pe_none > li:has(> a[href*="account-addresses"]) { display: none !important; }'));
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
})();

/* ============================================================
   MN-RECEIPT-LOADER — يحمّل receipt.js («تحميل الإيصال» + صفحة التحقق) من نفس رقم الـcommit
   يعمل فقط في صفحات الفاتورة والشكر، أو مع #receipt=
   الإيقاف السريع: RECEIPT_ON=0 في شيت «إيصالات منارات»، أو احذف هذا الجزء.
   ============================================================ */
(function(){
  try {
    if (document.getElementById('mn-receipt-js')) return;
    var p = location.pathname, h = location.hash || '';
    if (h === '#iysali') { location.replace('/account-orders'); return; }   /* «إيصالي»: صفحة طلباتي في زد */
    if (!/^\/(o\/[A-Za-z0-9]{6,24}\/inv|(order-completed|orders)\/[A-Za-z0-9]{6,24}\/invoice)/.test(p) && h.indexOf('#receipt=') !== 0 && !/^\/(order-completed|orders)\//.test(p) && h !== '#hadiya-complete' && p !== '/account-orders') return;
    var me = document.currentScript && document.currentScript.src;
    if (!me) { var s = document.querySelector('script[src*="manarat-widgets.js"]'); me = s && s.src; }
    if (!me || me.indexOf('manarat-widgets.js') < 0) return;
    var r = document.createElement('script');
    r.id = 'mn-receipt-js'; r.defer = true;
    r.src = me.replace(/manarat-widgets\.js(\?.*)?$/, 'receipt.js');
    (document.head || document.documentElement).appendChild(r);
  } catch (e) {}
})();
/* ============================================================
   MN-WA-FIX — زر واتساب العائم في الثيم: 0555438678 ← 966555438678
   ============================================================ */
(function(){
  try {
    function fixWa(){
      try {
        var els = document.querySelectorAll('.whatsappWrapper a[href], a[href*="whatsapp.com/send"], a[href*="wa.me/"]');
        for (var i = 0; i < els.length; i++) {
          var h = els[i].getAttribute('href') || '';
          if (/phone=0(5\d{8})(?!\d)/.test(h)) els[i].setAttribute('href', h.replace(/phone=0(5\d{8})(?!\d)/, 'phone=966$1'));
        }
      } catch (e) {}
    }
    fixWa();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fixWa);
    window.addEventListener('load', fixWa);
    setTimeout(fixWa, 2000); setTimeout(fixWa, 5000);
  } catch (e) {}
})();

/* MN-CART-AUTH-TEXT: تصحيح نصوص السلة وصفحة الدخول لمتجر جمعية منارات مكة - 2026-11-15
   يبدّل نصوصاً فقط (بدون تغيير الشكل) في مسارات /cart و /auth. */
(function mnTextFix() {
  try {
    var path0 = location.pathname || '';
    if (path0.indexOf('/cart') !== 0 && path0.indexOf('/auth') !== 0) { return; }
    if (window.__mnTextFixOn) { return; }
    window.__mnTextFixOn = true;

    // type: 'eq' = النص كله يطابق، 'in' = جزء من النص
    var RULES = [
      { area: '/cart', type: 'eq', from: 'الكمية', to: 'المبلغ' },
      { area: '/auth', type: 'eq', from: 'الشراء كزائر', to: 'التبرع كزائر' },
      { area: '/auth', type: 'in', from: 'ادخل معلوماتك للشراء كزائر', to: 'أدخل معلوماتك للتبرع كزائر' },
      { area: '/auth', type: 'eq', from: 'الاسم كامل', to: 'الاسم الكامل' }
    ];
    var ATTRS = ['placeholder', 'aria-label', 'title'];
    var timer = null;

    function trim(s) { return String(s).replace(/^\s+|\s+$/g, ''); }

    function fixValue(value, area, extra) {
      var out = value, t = trim(value), i, r;
      for (i = 0; i < RULES.length; i++) {
        r = RULES[i];
        if (r.area !== area) { continue; }
        if (r.type === 'eq') {
          if (t === r.from) { out = out.replace(r.from, r.to); }
        } else if (out.indexOf(r.from) > -1) {
          out = out.split(r.from).join(r.to);
        }
      }
      if (extra) { out = extra(out); }
      return out;
    }

    function fixAuthDesc(s) { return s.replace(/ادناه/g, 'أدناه').replace(/ارسال/g, 'إرسال'); }

    function fixSubtotal(s) { return s.replace(/منتج(?=\s*\d)/g, 'تبرع'); }

    function run() {
      try {
        var path = location.pathname || '';
        var area = path.indexOf('/cart') === 0 ? '/cart' : (path.indexOf('/auth') === 0 ? '/auth' : '');
        if (!area || !document.body) { return; }
        var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        var n, p, v, nv, extra;
        while ((n = w.nextNode())) {
          p = n.parentNode;
          if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.nodeName)) { continue; }
          v = n.nodeValue;
          if (!v) { continue; }
          extra = null;
          if (area === '/auth' && p.closest && p.closest('p.desc')) { extra = fixAuthDesc; }
          if (area === '/cart' && v.indexOf('منتج') > -1 && p.parentNode &&
              (v.indexOf('المجموع الفرعي') > -1 || String(p.parentNode.textContent).indexOf('المجموع الفرعي') > -1)) {
            extra = fixSubtotal;
          }
          nv = fixValue(v, area, extra);
          if (nv !== v) { n.nodeValue = nv; }
        }
        var els = document.querySelectorAll('[placeholder],[aria-label],[title]');
        var i, j, a, av, nav;
        for (i = 0; i < els.length; i++) {
          for (j = 0; j < ATTRS.length; j++) {
            a = ATTRS[j];
            av = els[i].getAttribute(a);
            if (av) {
              nav = fixValue(av, area, null);
              if (nav !== av) { els[i].setAttribute(a, nav); }
            }
          }
        }
        if (area === '/cart' && document.title.indexOf('سلة المشتريات') > -1) {
          document.title = document.title.replace('سلة المشتريات', 'سلة التبرعات');
        }
      } catch (e) {}
    }

    function schedule() {
      if (timer) { clearTimeout(timer); }
      timer = setTimeout(function () { timer = null; run(); }, 80);
    }

    run();
    if (window.MutationObserver && document.body) {
      var mo = new MutationObserver(schedule);
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
      var tt = document.querySelector('title');
      if (tt) { mo.observe(tt, { childList: true, subtree: true, characterData: true }); }
    }
  } catch (e) {}
})();

/* MN-STICKY-DONATE: on phones, a "تبرع الآن" bar at the bottom of opportunity pages until the real button is on screen. 2026-11-21 */
(function(){
  if (!/\/products\/[^\/]+/.test(location.pathname)) return;
  var mq = window.matchMedia('(max-width:767px)');
  function start(){
    var add = document.getElementById('add');
    if (!add || document.getElementById('mn-sticky-donate')) return;
    var cs = getComputedStyle(add);
    var bar = document.createElement('div');
    bar.id = 'mn-sticky-donate';
    bar.setAttribute('aria-hidden', 'true');
    var b = document.createElement('button');
    b.type = 'button';
    b.tabIndex = -1;
    b.textContent = 'تبرع الآن';
    b.style.cssText = 'all:unset;box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:100%;height:48px;border-radius:' + cs.borderRadius + ';background:#052560;color:#fff;font-family:' + cs.fontFamily + ';font-weight:700;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.18);outline-offset:2px';
    b.style.setProperty('font-size', '20px', 'important');
    b.style.setProperty('line-height', '1.3', 'important');
    b.style.setProperty('padding-bottom', '3px', 'important');
    b.addEventListener('focus', function(){ b.style.outline = '2px solid #052560'; });
    b.addEventListener('blur', function(){ b.style.outline = 'none'; });
    bar.appendChild(b);
    function place(){
      var tb = document.querySelector('.kalles_toolbar');
      var tbh = (tb && tb.offsetHeight) ? Math.max(0, window.innerHeight - tb.getBoundingClientRect().top) : 0;
      if (tbh > 120) tbh = 0;
      bar.style.bottom = (tbh + 8) + 'px';
    }
    bar.style.cssText = 'position:fixed;z-index:340;right:10px;left:76px;bottom:8px;transform:translateY(160%);opacity:0;transition:transform .35s,opacity .25s;pointer-events:none';
    document.body.appendChild(bar);
    b.addEventListener('click', function(){
      var f = add.closest('form');
      var form = (f && f.querySelector('.product-shares')) || add;
      form.scrollIntoView({behavior:'smooth', block:'center'});
    });
    var shown = false, last = false;
    function set(v){
      v = v && mq.matches;
      if (v === shown) return;
      shown = v;
      if (v) place();
      bar.style.transform = v ? 'none' : 'translateY(160%)';
      bar.style.opacity = v ? '1' : '0';
      bar.style.pointerEvents = v ? 'auto' : 'none';
      bar.setAttribute('aria-hidden', v ? 'false' : 'true');
      b.tabIndex = v ? 0 : -1;
      document.documentElement.classList.toggle('mn-sticky-on', v);
    }
    if (mq.addEventListener) mq.addEventListener('change', function(){ set(last); }); else if (mq.addListener) mq.addListener(function(){ set(last); });
    function check(){
      last = add.getBoundingClientRect().top > (window.innerHeight - 64);
      set(last);
    }
    var queued = false;
    function onScroll(){
      if (queued) return;
      queued = true;
      setTimeout(function(){ queued = false; check(); }, 60);
    }
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    check();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
/* MN-FOOTER-PAIR: on phones, the "—" of «روابط قد تهمك» or «المساعدة» opens or closes both lists together. 2026-11-21 */
(function(){
  function pair(){
    var c = document.querySelectorAll('.footer__top .row>.col-12');
    if (c.length < 4) return null;
    var a = c[1].querySelector('.widget'), b = c[2].querySelector('.widget');
    return a && b ? [a, b] : null;
  }
  var busy = false;
  document.addEventListener('click', function(e){
    if (busy || !window.matchMedia('(max-width:767px)').matches) return;
    var h = e.target.closest && e.target.closest('.footer__top h3.widget-title');
    if (!h) return;
    var p = pair(); if (!p) return;
    var me = h.closest('.widget');
    var other = me === p[0] ? p[1] : (me === p[1] ? p[0] : null);
    if (!other) return;
    setTimeout(function(){
      var open = me.classList.contains('footer_opened');
      if (other.classList.contains('footer_opened') !== open){
        var oh = other.querySelector('h3.widget-title');
        if (oh){ busy = true; oh.click(); busy = false; }
      }
    }, 80);
  }, true);
})();
/* MN-WA-LIFT: on phones, the WhatsApp button moves up when the bottom navy strip reaches it, so it never covers the license line. 2026-11-21 */
(function(){
  var mq = window.matchMedia('(max-width:767px)');
  function check(){
    var wa = document.querySelector('.whatsappWrapper'), fb = document.querySelector('.footer__bot');
    if (!wa || !fb) return;
    if (!mq.matches){ wa.style.transform = ''; return; }
    var bottomEdge = window.innerHeight - (parseFloat(getComputedStyle(wa).bottom) || 0);
    var lift = Math.max(0, Math.round(bottomEdge - (fb.getBoundingClientRect().top - 12)));
    wa.style.transform = lift ? 'translateY(-' + lift + 'px)' : '';
  }
  var queued = false;
  function onScroll(){
    if (queued) return;
    queued = true;
    setTimeout(function(){ queued = false; check(); }, 60);
  }
  window.addEventListener('scroll', onScroll, {passive: true});
  window.addEventListener('resize', onScroll);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  window.addEventListener('load', check);
  setTimeout(check, 2000);
})();

/* ============================================================
   MN-HIDE-ZID — يخفي «صنع بواسطة زد» وشريطه الرمادي في صفحات الدخول والدفع والشكر والفاتورة
   طلب الجمعية 2026-11-25. للإلغاء: احذف هذا الجزء.
   ============================================================ */
(function(){
  try {
    var s = document.createElement('style');
    s.textContent = 'a.footer-marketing-link{display:none!important}';
    (document.head || document.documentElement).appendChild(s);
    var extra = function (p, a) {   /* هل في الأب صورة أو حقل أو زر خارج رابط زد؟ */
      var x = p.querySelectorAll('img,svg,input,button,select,iframe');
      for (var i = 0; i < x.length; i++) if (!a.contains(x[i])) return true;
      return false;
    };
    var hide = function () {
      document.querySelectorAll('a.footer-marketing-link').forEach(function (a) {
        var e = a, t = (a.textContent || '').trim(), n = 0;   /* حتى 6 مستويات */
        while (t && n < 6 && e.parentElement && e.parentElement !== document.body && (e.parentElement.textContent || '').trim() === t && !extra(e.parentElement, a)) { e = e.parentElement; n++; }
        e.style.setProperty('display', 'none', 'important');
      });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hide); else hide();
    setTimeout(hide, 1500); setTimeout(hide, 4000); setTimeout(hide, 8000);
  } catch (e) {}
})();


/* ============================================================
   MN-HIDE-MAZEED — يخفي نافذة «اختم شرائك بتبرع» (مزيد بلس، تبرعات لجمعيات أخرى) في صفحة الشكر والفاتورة
   قرار الجمعية 2026-11-25 حتى يوقفها دعم زد. للإلغاء: احذف هذا الجزء.
   ============================================================ */
(function(){
  try {
    if (!/^\/(order-completed|orders|o)\//.test(location.pathname)) return;
    var s = document.createElement('style');
    s.textContent = '[id^="mazeedplus"]{display:none!important}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();

/* ============================================================
   MN-HIDE-FAB — يخفي زر التبرع السريع الجانبي (#quickDonationFab) في صفحات:
   الشكر والفاتورة والإيصال (/order-completed، /orders، /o)، «طلباتي» (/account-orders)، السلة (/cart)،
   والإهداء (#hadiya…)، وأثناء فتح نافذة الإهداء أو الإيصال. طلب عبدالله 2026-11-25. للإلغاء: احذف هذا الجزء.
   ============================================================ */
(function(){
  try {
    var s = document.createElement('style');
    s.textContent = 'html.mn-nofab #quickDonationFab,body:has(.mng-ov) #quickDonationFab,body:has(.mnr-ov) #quickDonationFab{display:none!important}';
    (document.head || document.documentElement).appendChild(s);
    var set = function () {
      var p = location.pathname, h = location.hash || '';
      var off = /^\/(order-completed|orders|o)\//.test(p) || p === '/account-orders' || /^\/cart(\/|$)/.test(p) || h.indexOf('#hadiya') === 0;
      document.documentElement.classList.toggle('mn-nofab', off);
    };
    set();
    window.addEventListener('hashchange', set);
  } catch (e) {}
})();

/* MN-FAVICON-LARGE 2026-12-30 (مثل هامة): زد تعرض أيقونة المتجر 32px فتظهر باهتة في قوقل؛ نوجّه روابط icon إلى الأصل 512px لنفس الأيقونة. أيقونة الآيفون تبقى كما هي. للتراجع: احذف هذا الجزء. */
(function(){
  try {
    var h = document.head, l = document.querySelector('link[rel~="icon"]');
    if (!h || !l || h.querySelector('link[data-mn-icon]')) return;
    var u = l.href.replace(/-32x32(\.png)$/, '$1');
    if (u === l.href) return;
    document.querySelectorAll('link[rel~="icon"]').forEach(function(x){ x.href = u; });
    var n = document.createElement('link');
    n.rel = 'icon'; n.type = 'image/png'; n.setAttribute('sizes', '512x512');
    n.href = u; n.setAttribute('data-mn-icon', '1');
    h.insertBefore(n, h.firstChild);
  } catch (e) {}
})();

/* MN-SITE-NAME: اسم الموقع وأيقونته في قوقل — الرئيسية فقط */
(function(){
  try {
    if (location.pathname !== '/' && location.pathname !== '') return;
    var LOGO = 'https://media.zid.store/a2f4b88d-f369-41a4-b2cf-f6e32a5a68b9/39b349f8-3109-4c9e-a320-d7c6e09bb9c8.png';
    if (!document.getElementById('mn-website-ld')) {
      var s = document.createElement('script');
      s.type = 'application/ld+json';
      s.id = 'mn-website-ld';
      s.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://mmcm.sa/#website",
        "name": "جمعية منارات مكة – تبرعات",
        "alternateName": ["جمعية منارات مكة تبرعات", "جمعية منارات مكة للعناية بالمساجد", "جمعية منارات مكة", "mmcm.sa"],
        "url": "https://mmcm.sa/",
        "inLanguage": "ar"
      });
      document.head.appendChild(s);
    }
    var og = document.querySelector('meta[property="og:site_name"]');
    if (og) og.setAttribute('content', 'جمعية منارات مكة – تبرعات');
    var ss = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < ss.length; i++) {
      var d;
      try { d = JSON.parse(ss[i].textContent); } catch (e) { continue; }
      if (d && d['@type'] === 'Organization') {
        d.logo = LOGO;
        d.alternateName = ["جمعية منارات مكة للعناية بالمساجد", "جمعية منارات مكة"];
        ss[i].textContent = JSON.stringify(d);
      }
    }
  } catch (e) {}
})();

/* MN-BANK-BOX — صندوق بيانات التحويل البنكي: يحمّل bank-box.js من نفس الـcommit */
(function () {
  try {
    var s = document.currentScript && document.currentScript.src;
    if (!s) {
      var all = document.getElementsByTagName('script');
      for (var i = all.length - 1; i >= 0; i--) {
        if (/manarat-widgets[^\/]*\/manarat-widgets\.js/.test(all[i].src || '')) { s = all[i].src; break; }
      }
    }
    if (!s || window.__mnBankLoad) return;
    window.__mnBankLoad = 1;
    var g = document.createElement('script');
    g.src = s.split('?')[0].replace(/manarat-widgets\.js$/, 'bank-box.js');
    g.async = true;
    (document.head || document.documentElement).appendChild(g);
  } catch (e) { /* لا يوقف باقي الودجات */ }
})();

/* MN-HIDE-VIEWS 2026-12-16 (مثل هامة): إخفاء «يشاهد فرصة التبرع حاليا N متبرع»؛ الرقم عشوائي من القالب (100 إلى 200) وليس حقيقياً. */
(function () {
  try {
    var s = document.createElement('style'); s.id = 'mn-hide-views';
    s.textContent = '.views-container{display:none!important}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) { /* لا شيء */ }
})();

/* MN-CART-AMOUNT 2026-12-16 (من هامة 303): القالب يعيد رسم صفوف السلة بعد أي تغيير (مبلغ، حذف، «زِد أجرك»)
   ولا يربط خانات المبلغ الجديدة، فيظهر المبلغ المكتوب ولا يُحفظ. نربطها بدالة القالب نفسها بعد كل رسم. */
(function () {
  if (!/^\/(?:(?:ar|en)\/)?cart(\/|$)/.test(location.pathname)) return;
  var inputs = function () { return [].slice.call(document.querySelectorAll('.cart-donation-input')); };
  var mark = function () { inputs().forEach(function (i) { i.__mnBound = 1; }); };
  function rebind() {
    try {
      var all = inputs();
      /* خانة مربوطة من قبل = لم يُعد الرسم، فلا نربط مرتين */
      if (!all.length || all.some(function (i) { return i.__mnBound; })) return;
      if (typeof window.setDonationFormInputListener === 'function') { window.setDonationFormInputListener(); mark(); }
    } catch (e) { /* لا يوقف السلة */ }
  }
  function install() {
    var orig = window.cartProductsHtmlChanged;
    if (typeof orig !== 'function') return false;
    if (orig.__mnAmt) return true;
    mark();
    var w = function () { var r = orig.apply(this, arguments); rebind(); return r; };
    w.__mnAmt = 1;
    window.cartProductsHtmlChanged = w;
    return true;
  }
  var n = 0;
  (function wait() { if (!install() && n++ < 100) setTimeout(wait, 150); })();
})();

/* MN-ALT 2026-12-16: alt للصور الفارغة — تحسين الوصول ومحركات البحث */
(function(){
  var GEN='جمعية منارات مكة للعناية بالمساجد';
  function head(img){ var p=img.parentElement; for(var k=0;k<8&&p;k++){ var h=p.querySelector&&p.querySelector('h1,h2,h3'); if(h&&!h.contains(img)){ return (h.textContent||'').replace(/\s+/g,' ').trim(); } p=p.parentElement; } return ''; }
  function fixAlt(){
    var imgs=document.querySelectorAll('img');
    for(var i=0;i<imgs.length;i++){
      var im=imgs[i]; if((im.getAttribute('alt')||'').trim()) continue;
      /* صور الزينة وأيقونات القالب الصغيرة تبقى بلا وصف */
      if(im.getAttribute('aria-hidden')==='true' || (!im.getAttribute('src') && !im.getAttribute('data-src')) || (im.width && im.width<24)) continue;
      var h=head(im), a=GEN;
      if(im.closest('.img_slider_block')){ a=GEN+' - تبرع آمن وعطاء دائم'; }
      else if(h.indexOf('الجهات الإشرافية')>-1){ a='شعار جهة إشرافية'; }
      else if(h.indexOf('شركاء النجاح')>-1){ a='شعار شريك نجاح'; }
      else if(h.indexOf('خيارات الدفع')>-1){ a='طرق الدفع المتاحة'; }
      else if(h && h.length<80){ a=h; }
      im.setAttribute('alt',a);
    }
  }
  fixAlt();
  document.addEventListener('DOMContentLoaded',fixAlt);
  window.addEventListener('load',fixAlt);
  if(window.MutationObserver){ var t; var mo=new MutationObserver(function(){ clearTimeout(t); t=setTimeout(fixAlt,200); }); mo.observe(document.documentElement,{childList:true,subtree:true}); setTimeout(function(){ mo.disconnect(); },30000); }
})();

/* MN-AMOUNT-CLIP 2026-12-16: همزات «أو أدخل مبلغاً آخر» كانت مقصوصة داخل الخانة (ارتفاع سطر القالب 18 لا يكفي خط Almarai) */
(function () {
  try {
    var s = document.createElement('style'); s.id = 'mn-amount-clip';
    s.textContent = 'input[name="quantity"]::placeholder,#quickDonationInput::placeholder{line-height:1.7!important;overflow:visible!important}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) { /* لا شيء */ }
})();

/* MN-SHARES-LOOK 2026-12-16 (فكرة هامة 261 و266، مكتوبة من جديد لمنارات): الاسم فوق والمبلغ تحته.
   عمودان إذا كانت البطاقة واسعة، وعمود واحد (الاسم يميناً والمبلغ يساراً) إذا ضاقت، فلا يُقطع اسم ولا مبلغ.
   لا يغيّر قيمة أي زر ولا يختار مبلغاً. ON=false يرجع الشكل القديم. */
(function () {
  'use strict';
  var ON = true, MAX = 16, MIN = 12, NARROW = 215;
  if (!ON || window.__mnShares) return; window.__mnShares = 1;
  var B = 'html body .product-shares.mn-sh-b.mn-sh-b.mn-sh-b.mn-sh-b', L = B + ' label.custom-checkbox-label', P = 'html body .nt_pr .product-inner.pr .product-info ';
  var CSS =
    B + '{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;min-width:0!important;gap:10px!important;width:100%!important;max-width:none!important;margin:0 0 12px!important;padding:0!important;height:auto!important;align-content:start!important}' +
    B + '.single{flex:0 0 100%!important}' + B + '.card-share{flex:0 0 auto!important}' +
    B + ' .form-group{display:flex!important;grid-column:auto!important;width:auto!important;max-width:none!important;min-width:0!important;height:auto!important;min-height:0!important;flex:none!important;float:none!important;margin:0!important;padding:0!important}' +
    B + ' .form-group:last-child:nth-child(odd),' + B + '.mn-sh-1 .form-group{grid-column:1/-1!important}' +
    B + ' .checkbox-container{display:flex!important;flex:1 1 auto!important;min-width:0!important;position:relative!important;width:100%!important;margin:0!important;padding:0!important}' +
    B + ' input[name="qnty_choose"]{position:absolute!important;top:0!important;left:0!important;width:100%!important;height:100%!important;margin:0!important;opacity:0!important;z-index:2!important;cursor:pointer!important;-webkit-appearance:none!important;appearance:none!important}' +
    L + '{display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;min-width:0!important;height:auto!important;min-height:66px!important;margin:0!important;padding:8px 6px!important;border:1.5px solid #DDE5EA!important;border-radius:14px!important;background:#fff!important;box-shadow:none!important;text-align:center!important;white-space:normal!important;cursor:pointer!important}' +
    L + '::before,' + L + '::after{display:none!important;content:none!important}' +
    L + '>span{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;width:100%!important;min-width:0!important;margin:0!important;padding:0!important}' +
    L + ' .mn-sn,' + L + ' .mn-sa{display:block!important;max-width:100%!important;white-space:nowrap!important;overflow:visible!important}' +
    L + ' .mn-sn{color:#00746B!important;font-size:16px!important;font-weight:700!important;line-height:1.45!important}' +
    L + ' .mn-sa{color:#4B5A66!important;font-size:15px!important;font-weight:400!important;line-height:1.4!important}' +
    B + '.mn-sh-1 label.custom-checkbox-label{min-height:44px!important;padding:6px 10px!important}' +
    B + '.mn-sh-1 label.custom-checkbox-label>span{flex-direction:row!important;justify-content:space-between!important;gap:6px!important}' +
    B + '.mn-sh-2 label.custom-checkbox-label>span{flex-direction:column!important;justify-content:center!important;gap:0!important}' +
    B + ' input[name="qnty_choose"]:focus-visible+label.custom-checkbox-label{outline:3px solid #8FD9D2!important;outline-offset:2px!important}' +
    B + ' input[name="qnty_choose"]:checked+label.custom-checkbox-label{border-color:#052560!important;box-shadow:inset 0 0 0 1px #052560!important;background:#F3F6FB!important}' +
    /* بطاقات بطول واحد: الأسهم تحت الوصف وصف التبرع أسفل البطاقة */
    P + '.product-info-footer{margin-top:12px!important;padding-top:0!important;flex:1 1 auto!important;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-items:stretch!important;min-height:0!important}' +
    P + '.product-info-footer::before{content:""!important;display:block!important;order:2!important;flex:1 1 0!important;min-height:0!important}' +
    P + '.product-info-footer .product-card-donation-form-container{order:3!important;flex:0 0 auto!important}';
  function en(s) { return String(s || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); }
  function sp(c, t) { var e = document.createElement('span'); e.className = c; e.textContent = t; return e; }
  /* الاسم بلا المبلغ إن كُتب المبلغ في آخره («متر واحد 88 ريال» ← «متر واحد»). «29 ريال» أو «مساهمة 29 ريال» ← «مساهمة» */
  function name(t, v) {
    var n = en(t).replace(/[,٬،]/g, '').replace(new RegExp('\\s*[–—:|-]?\\s*(^|\\s)' + v + '\\s*(ريالاً|ريال|ر\\.?س\\.?|﷼)?\\s*$'), '').replace(/\s+/g, ' ').trim();
    return n || 'مساهمة';
  }
  function look() {
    var bs = document.querySelectorAll('.product-shares');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i], ins = b.querySelectorAll('input[name="qnty_choose"]'), ok = 0;
      if (!ins.length) continue;
      for (var k = 0; k < ins.length; k++) {
        var lb = ins[k].parentNode && ins[k].parentNode.querySelector('label');
        if (!lb) continue;
        if (lb.querySelector('.mn-sa')) { ok++; continue; }
        var v = parseInt(en(ins[k].value), 10), t = (lb.textContent || '').replace(/\s+/g, ' ').trim();
        if (!(v > 0) || !t) continue;
        var h = lb.querySelector('span') || lb;
        lb.setAttribute('data-mn-t', t); ins[k].setAttribute('aria-label', name(t, v) + ' ' + v + ' ريال'); h.textContent = '';
        h.appendChild(sp('mn-sn', name(t, v))); h.appendChild(document.createTextNode(' ')); h.appendChild(sp('mn-sa', v + ' ريال'));
        ok++;
      }
      if (ok === ins.length && !b.classList.contains('mn-sh-b')) b.classList.add('mn-sh-b');
    }
    fit(bs);
  }
  function over(b) {
    var ls = b.querySelectorAll('label.custom-checkbox-label');
    for (var i = 0; i < ls.length; i++) {
      var h = ls[i].querySelector('span'), cs = getComputedStyle(ls[i]);
      var room = ls[i].clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), a = h.querySelector('.mn-sn'), m = h.querySelector('.mn-sa');
      if (!a || !m) continue;
      var need = b.classList.contains('mn-sh-1') && !b.classList.contains('mn-sh-2') ? a.scrollWidth + m.scrollWidth + 6 : Math.max(a.scrollWidth, m.scrollWidth);
      if (need > room + 1) return true;
    }
    return false;
  }
  function size(b, f) {
    var a = b.querySelectorAll('.mn-sn'), m = b.querySelectorAll('.mn-sa'), i;
    for (i = 0; i < a.length; i++) a[i].style.setProperty('font-size', f + 'px', 'important');
    for (i = 0; i < m.length; i++) m[i].style.setProperty('font-size', Math.min(15, f) + 'px', 'important');
  }
  function shrink(b) { for (var f = MAX; ; f -= 0.5) { size(b, f); if (f <= MIN || !over(b)) break; } }
  function fit(bs) {
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i];
      if (!b.classList.contains('mn-sh-b') || !b.clientWidth) continue;
      var key = b.clientWidth + '|' + b.textContent.length + '|' + fonts;
      if (b.getAttribute('data-mn-fit') === key) continue;
      /* الترتيب: عمودان، ثم عمود واحد، ثم عمود واحد والمبلغ تحت الاسم */
      b.classList.remove('mn-sh-1'); b.classList.remove('mn-sh-2');
      if (b.clientWidth < NARROW) b.classList.add('mn-sh-1');
      shrink(b);
      if (over(b) && !b.classList.contains('mn-sh-1')) { b.classList.add('mn-sh-1'); shrink(b); }
      if (over(b)) { b.classList.add('mn-sh-2'); shrink(b); }
      b.setAttribute('data-mn-fit', key);
    }
  }
  var t = 0, fonts = 0;
  function later() { if (!t) t = setTimeout(function () { t = 0; try { look(); } catch (e) { /* يبقى الشكل القديم */ } }, 60); }
  try {
    var st = document.createElement('style'); st.id = 'mn-shares-look'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
    later();
    document.addEventListener('DOMContentLoaded', later); window.addEventListener('load', later); window.addEventListener('resize', later);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fonts = 1; later(); });
    new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) { /* لا يوقف الموقع */ }
})();

/* MN-NCNP-BAR 2026-12-20 (منقول من هامة HM-NCNP-BAR المعتمد، قالب manarat/38): الشريط الرسمي والنافذة بخط المركز الوطني
   (IBM Plex Sans Arabic، ملفات woff2 في fonts/plex، رخصة OFL) وبأحجامه وسماكاته، ورمز المركز في أول سطر التسجيل.
   الخط يُطبّق فقط بعد تحميله (الصنف mn-plex)؛ قبله يبقى الشريط كما كان. لا يعمل في الدفع والدخول. للإيقاف: ON = false */
(function () {
  var ON = true;
  try {
    var path = location.pathname.replace(/^\/(ar|en)(?=\/|$)/, '') || '/';
    if (!ON || /^\/(checkout|payment|auth)(\/|$)/.test(path) || document.getElementById('mn-ncnp-bar')) return;
    var me = document.currentScript && document.currentScript.src;
    if (!me) { var sc = document.querySelector('script[src*="manarat-widgets.js"]'); me = sc && sc.src; }
    if (!me || me.indexOf('manarat-widgets.js') < 0) return;
    var base = me.replace(/manarat-widgets\.js(\?.*)?$/, '');
    var AR = 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC';
    var LA = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
    var ff = '';
    [400, 500, 600].forEach(function (w) {
      [['arabic', AR], ['latin', LA]].forEach(function (s) {
        ff += '@font-face{font-family:"IBM Plex Sans Arabic";font-style:normal;font-weight:' + w + ';font-display:swap;src:url(' + base + 'fonts/plex/ibm-plex-sans-arabic-' + s[0] + '-' + w + '-normal.woff2) format("woff2");unicode-range:' + s[1] + '}';
      });
    });
    var B = 'html body .hg-bar ', P = 'html.mn-plex body .hg-bar ';
    var css = ff + [
      /* رمز المركز: لا يعتمد على الخط */
      B + '.hg-reg{display:block!;position:relative!;padding-inline-start:50px!}',
      B + '.hg-reg>*:not(.mn-ncnp){display:inline!}',
      B + '.hg-reg>a{margin-inline-start:6px!}',
      B + '.mn-ncnp{display:block!;position:absolute!;inset-inline-start:16px!;top:50%!;transform:translateY(-50%)!;width:22px!;height:30px!;background:url(' + base + 'img/site/ncnp-mark.svg) center/contain no-repeat!}',
      /* أيقونتا الصندوقين بخط رفيع مثل شريط سدايا (Hugeicons المجانية، MIT): مشبك ثم قفل */
      B + '.hg-ic.mn-ic i{display:none!}',
      B + '.hg-ic.mn-ic{background:center/24px 24px no-repeat!}',
      B + '.hg-ic.mn-ic-link{background-image:url(' + base + 'img/site/ic-link.svg)!}',
      B + '.hg-ic.mn-ic-lock{background-image:url(' + base + 'img/site/ic-lock.svg)!}',
      /* زر «كيف تتحقق؟» بلا خلفية عند المرور أو اللمس، مثل المركز الوطني (القالب يلوّن الأزرار) */
      B + '.hg-btn,' + B + '.hg-btn:hover,' + B + '.hg-btn:focus,' + B + '.hg-btn:active{background:none!;background-color:transparent!;color:#1B8354!;box-shadow:none!;border:0!}',
      B + '.hg-btn:hover span,' + B + '.hg-btn:focus span,' + B + '.hg-btn:active span{color:#1B8354!}',
      B + '.hg-btn:focus-visible{outline:2px solid #1B8354!;outline-offset:2px!}',
      /* خط المركز وأحجامه بعد تحميل الخط فقط */
      P + ',' + P + '*:not(i){font-family:"IBM Plex Sans Arabic",system-ui,sans-serif!}',
      P + '.hg-title{font-size:14px!;font-weight:500!;line-height:20px!}',
      P + '.hg-btn,' + P + '.hg-btn span{font-size:14px!;font-weight:400!;line-height:20px!}',
      P + 'h4,' + P + 'h4 span{font-size:16px!;font-weight:600!;line-height:24px!}',
      P + '.hg-box p{font-size:14px!;font-weight:400!;line-height:21px!}',
      P + '.hg-reg,' + P + '.hg-reg *{font-size:14px!;font-weight:400!;line-height:24px!}',
      /* الجوال سطر واحد: العبارة والزر بحجم واحد. مقيس في منارات: العبارة القصيرة 17.7em + الزر 4.8em+14px، وعلم 18 وفراغان 8، ورأس الشريط = الشاشة − 43؛ +6 أمان → 97 */
      '@media (max-width:768.9px){' + P + '.hg-title{white-space:nowrap!}' + P + '.hg-btn span{white-space:nowrap!}}',
      '@media (max-width:768.9px){' + P + '.hg-title,' + P + '.hg-btn span{font-size:min(14px,calc((100vw - 97px)/22.5))!}}',
      '@supports (width:1cqi){@media (max-width:768.9px){' + P + '.hg-title,' + P + '.hg-btn span{font-size:min(14px,calc((100cqi - 97px)/22.5))!}}}',
      /* سطر التسجيل سطر واحد دائماً (بعد تحميل الخط فقط؛ قبله يلتف كما كان). 18.2 = عرض «مسجلة لدى المركز الوطني برقم: 1000593700» بخط 1px (رقم منارات، 10 خانات مثل هامة)،
         مقيس في المعاينة: الصندوق الداخلي = عرض الشريط − 94، والشريط = الشاشة − 15؛ +8 أمان → 102 (cqi) و117 (vw) */
      P + '.hg-reg,' + P + '.hg-reg *{white-space:nowrap!}',
      '@media (max-width:768.9px){' + P + '.hg-reg,' + P + '.hg-reg *{font-size:min(14px,max(10.5px,calc((100vw - 117px)/18.2)))!}}',
      '@supports (width:1cqi){@media (max-width:768.9px){' + P + '.hg-reg,' + P + '.hg-reg *{font-size:min(14px,max(10.5px,calc((100cqi - 102px)/18.2)))!}}}'
    ].join('\n').replace(/!(?=[;}])/g, '!important');
    var st = document.createElement('style');
    st.id = 'mn-ncnp-bar';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('500 14px "IBM Plex Sans Arabic"', 'موقع'),
        document.fonts.load('400 14px "IBM Plex Sans Arabic"', 'كيف'),
        document.fonts.load('600 16px "IBM Plex Sans Arabic"', 'روابط')
      ]).then(function (r) {
        if (r.every(function (x) { return x && x.length; })) document.documentElement.classList.add('mn-plex');
      }, function () { /* يبقى الخط الحالي */ });
    }
    /* عبارة أقصر على الجوال (مثل هامة HM-TOPBAR-PHRASE)؛ الكمبيوتر يبقى بالعبارة الكاملة */
    var SHORT = 'موقع رسمي لجمعية أهلية مسجلة في السعودية';
    var mq = window.matchMedia('(max-width:768.9px)'), full = null, k = 0;
    var phrase = function () {
      var t = document.querySelector('.hg-bar .hg-title');
      if (!t) return false;
      if (full === null) full = t.textContent;
      var want = mq.matches ? SHORT : full;
      if (t.textContent !== want) t.textContent = want;
      return true;
    };
    (function waitT() { if (!phrase() && k++ < 200) setTimeout(waitT, 50); })();
    if (mq.addEventListener) mq.addEventListener('change', phrase); else if (mq.addListener) mq.addListener(phrase);
    var n = 0;
    (function wait() {
      var reg = document.querySelector('.hg-bar .hg-reg');
      if (!reg) { if (n++ < 200) setTimeout(wait, 50); return; }
      /* نص السطر مثل المركز الوطني: «مسجلة لدى المركز الوطني برقم:» ثم الرقم كما هو. النص الأصلي محفوظ في data-mn-full */
      var REG = 'مسجلة لدى المركز الوطني برقم:';
      for (var i = 0, c = reg.children; i < c.length; i++) {
        var el = c[i];
        if (el.tagName !== 'SPAN' || el.className === 'mn-ncnp' || el.hasAttribute('data-mn-full')) continue;
        if (el.textContent.indexOf('المركز الوطني') < 0) continue;
        el.setAttribute('data-mn-full', el.textContent);
        el.textContent = REG;
        break;
      }
      [].forEach.call(document.querySelectorAll('.hg-bar .hg-box'), function (bx) {
        var ic = bx.querySelector('.hg-ic'); if (!ic || ic.classList.contains('mn-ic')) return;
        ic.classList.add('mn-ic', /HTTPS/.test(bx.textContent) ? 'mn-ic-lock' : 'mn-ic-link');
      });
      if (reg.querySelector('.mn-ncnp')) return;
      var m = document.createElement('span');
      m.className = 'mn-ncnp';
      m.setAttribute('aria-hidden', 'true');
      reg.insertBefore(m, reg.firstChild);
    })();
  } catch (e) { /* لا يوقف المتجر */ }
})();
