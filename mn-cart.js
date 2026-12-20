/* ============================================================
   mn-cart.js — جمعية منارات مكة للعناية بالمساجد (متجر زد mmcm.sa، 3264753)
   2026-12-20 — اعتمده عبدالله:
   MN-COLORS    ألوان القالب الافتراضية (أخضر #507A62 وذهبي) → كحلي منارات #052560 وفيروزي #00B5A7، والعناوين كحلية
   MN-CART-LOOK شكل السلة: اسم الفرصة بحجم معقول، «إجمالي تبرعك:» والمبلغ بولد كحلي، زر «تبرع الآن» كحلي كبير
   MN-CART-TEXT «المجموع:» → «إجمالي تبرعك:»، إخفاء «المجموع الفرعي» وعنوان «قيمة التبرع»
   MN-AJRAK     صندوق «زِد أجرك» في السلة: مغلق على الجوال، مفتوح على الكمبيوتر
   الإيقاف: COLORS_ON / CART_TEXT_ON / AJRAK_ON = false. الرجوع الكامل: commit السابق في «تعديل JS».
   ============================================================ */
(function () {
  'use strict';
  if (window.__mnCartJs) return; window.__mnCartJs = 1;
  var FONT = 'Almarai,Tajawal,Tahoma,Arial,sans-serif';

  /* ===== MN-COLORS + MN-CART-LOOK ===== */
  var COLORS_ON = true;
  function css() {
    if (!COLORS_ON || document.getElementById('mn-cart-css')) return;
    var s = document.createElement('style'); s.id = 'mn-cart-css';
    s.textContent =
      ':root{--main-color:#052560!important;--hover-main-color:#031A45!important;--secondary-color:#052560!important}' +
      '.kalles-section h1,.kalles-section h2,.kalles-section h3:not(.product-title),.kalles-section h4:not(.product-title),.kalles-section .section-title,.kalles-section .widget-title,h3.section-title{color:#052560}' +
      'h1.product_title,.product-page h1,.product-details h1,.product-info h1,.nt_pr h3.product-title,.nt_pr .product-title a,.nt_pr .product-inner .product-image h3.product-title{color:#052560!important}' +
      '.cart-product-col-details h1,.cart-product-col-details h1 a{font-size:clamp(16px,0.6vw + 13px,20px)!important;font-weight:700!important;line-height:1.4!important;color:#052560!important;margin:0!important;letter-spacing:normal!important}' +
      '.cart-product-col-img img.cart-product-image{max-width:80px!important;height:auto!important;border-radius:10px}' +
      '.cart_total_total strong{font-size:18px!important;font-weight:700!important;color:#052560!important;text-transform:none!important}' +
      '.cart_total_total .cart_tot_price{font-size:clamp(22px,0.8vw + 19px,26px)!important;font-weight:800!important;color:#052560!important}' +
      '.cart__footer a.btn_checkout,a.btn_checkout.button_primary{display:flex!important;align-items:center;justify-content:center;min-height:52px!important;height:auto!important;border-radius:12px!important;background:#052560!important;border-color:#052560!important;color:#fff!important;font-size:19px!important;font-weight:700!important;text-transform:none!important}' +
      '.cart__footer a.btn_checkout:hover{background:#031A45!important;border-color:#031A45!important;color:#fff!important}';
    (document.head || document.documentElement).appendChild(s);
  }

  /* ======================= أدوات صغيرة ======================= */
  function h(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined && txt !== null) e.textContent = txt; return e; }
  function btn(cls, txt, fn) { var b = h('button', cls, txt); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function toEn(s) { return String(s === undefined || s === null ? '' : s).replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 1632); }).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }); }
  function lsGet(k, maxAge) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); if (!v || typeof v !== 'object') return null; if (maxAge && (!v.ts || Date.now() - v.ts > maxAge)) { localStorage.removeItem(k); return null; } return v; } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* لا شيء */ } }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) { /* لا شيء */ } }

  /* ===== MN-AJRAK: قسم «زِد أجرك» في السلة ===== */
  /* في صفحة السلة فقط: يقترح مشروعين آخرين (غير الموجودين في السلة) بأزرار مبالغ سريعة.
     الإضافة تتم بـ zid.store.cart.addProduct، والتراجع بـ removeProduct، وتحديث السلة بـ html-view الخاص بالقالب.
     AJRAK_ON=false يوقفه كله. لا يعمل في الدفع. */
  var AJRAK_ON = true;
  /* فترة التجربة: القسم يظهر فقط لمن فتح رابطاً فيه mn_ajrak=1 (يُحفظ 7 أيام)، و mn_ajrak=0 يلغيه.
     بعد نجاح التجارب: AJRAK_GATE=false فيظهر للجميع. */
  var AJRAK_GATE = false, AJRAK_KEY = 'mn_ajrak', AJRAK_TTL = 7 * 24 * 3600e3;
  function ajrakAllowed() {
    if (!AJRAK_GATE) return true;
    var s = location.search || '';
    if (/[?&]mn_ajrak=0(&|$)/.test(s)) { lsDel(AJRAK_KEY); return false; }
    if (/[?&]mn_ajrak=1(&|$)/.test(s)) { lsSet(AJRAK_KEY, {ts: Date.now()}); return true; }
    return !!lsGet(AJRAK_KEY, AJRAK_TTL);
  }
  var AJ_IMG = 'https://img.zid.store/img/fit=scale-down,width=120,height=120/https://media.zid.store/a2f4b88d-f369-41a4-b2cf-f6e32a5a68b9/';
  /* الترتيب: أول مشروعين غير موجودين في السلة. السطران الأولان اعتمدهما عبدالله 2026-12-20 */
  var AJ_LIST = [
    {slug: 'water', id: 'd3275251-b27b-40f4-8269-4d9abc14cbc3', img: '40af3360-9983-464a-a5ca-c9fb3920a7f6.webp', name: 'سقيا المساجد', line: 'اسقِ المصلين في بيوت الله'},
    {slug: 'mobile-musalla', id: 'ffdae33e-8784-451c-88d8-b2861ed0fb8f', img: '9f790201-7787-4d1e-85c6-983e7c261735.webp', name: 'المصلّى المتنقّل', line: 'هيّئ مصلّى لعابري السبيل'},
    {slug: 'taqwa-trio', id: '86c3bd31-749f-4861-9eff-e29f6685333b', img: '9e22d571-1eba-47a5-9196-6b117abce7f6.webp', name: 'ثلاثية التقوى', line: 'سقيا وعناية وتطييب لبيوت الله'},
    {slug: 'perfume', id: '1b4bd39d-b93f-473b-b6ca-72228c3f2d18', img: 'c82f3ead-0f70-4d2e-923f-2b4c5c594c0c.webp', name: 'تطييب المساجد', line: 'طيّب بيوت الله للمصلين'}
  ];
  var AJ_AMTS = [50, 30, 20];
  var AJ_MSG_KEY = 'mn_ajrak_msg';

  function ajNoDash(s) { return String(s || '').replace(/-/g, ''); }
  function ajStyle() {
    if (document.getElementById('mn-ajrak-css')) return;
    var s = document.createElement('style'); s.id = 'mn-ajrak-css';
    s.textContent = '#mn-ajrak{font-family:' + FONT + ';direction:rtl;text-align:right}' +
      '#mn-ajrak button{font-family:inherit;cursor:pointer;margin:0;box-shadow:none}' +
      '#mn-ajrak .mn-aj-b{height:44px;border-radius:10px!important;background:#fff!important;border:1px solid #052560!important;color:#052560!important;font-size:13px!important;font-weight:700!important;padding:0 4px!important;line-height:1.2;min-width:0;text-transform:none!important}' +
      '#mn-ajrak .mn-aj-b.mn-aj-on{background:#052560!important;color:#fff!important}' +
      '#mn-ajrak .mn-aj-b:disabled{opacity:.55;cursor:default}' +
      '#mn-ajrak .mn-aj-go{height:44px;border-radius:10px!important;background:#052560!important;border:1px solid #052560!important;color:#fff!important;font-size:13px!important;font-weight:700!important;padding:0 18px!important;text-transform:none!important}' +
      '#mn-ajrak .mn-aj-go:disabled{opacity:.55;cursor:default}' +
      '.cart__footer.mn-aj-in #mn-ajrak{margin:0 0 16px!important;max-width:none!important}' +
      '@media (min-width:768px){.cart__footer.mn-aj-in>.row{align-items:flex-end}' +
      '.cart__footer.mn-aj-in #mn-ajrak{margin:0!important}' +
      '.cart__footer.mn-aj-in>.row>div>a.btn_checkout{margin-bottom:0!important}' +
      '.cart__footer.mn-aj-in>.row>div>div:last-child{margin-top:0!important}}' +
      /* MN-AJRAK-CLOSED: الصندوق مغلق في الجوال (أقل من 768) ويُفتح بالضغط؛ على الكمبيوتر مفتوح دائماً */
      '#mn-ajrak .mn-aj-head{display:flex!important;align-items:center;gap:10px;width:100%!important;min-height:48px;height:auto!important;background:none!important;border:0!important;border-radius:8px!important;padding:0!important;text-align:right!important;color:#052560!important;text-transform:none!important;letter-spacing:normal!important;white-space:normal!important;line-height:1.5!important}' +
      '#mn-ajrak .mn-aj-head:focus-visible{outline:2px solid #052560!important;outline-offset:4px}' +
      '#mn-ajrak .mn-aj-tx{flex:1;min-width:0;display:block}' +
      '#mn-ajrak .mn-aj-t{display:block;font-size:16px;font-weight:700;color:#052560;margin-bottom:2px}' +
      '#mn-ajrak .mn-aj-s{display:block;font-size:13px;font-weight:400;color:#45608A}' +
      '#mn-ajrak .mn-aj-s.mn-aj-done{color:#052560;font-weight:700}' +
      '#mn-ajrak .mn-aj-pics{display:flex;flex:0 0 auto}' +
      '#mn-ajrak .mn-aj-pics img{width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #fff;box-shadow:0 0 0 1px #CFEDEA;box-sizing:border-box}' +
      '#mn-ajrak .mn-aj-pics img+img{margin-right:-10px}' +
      '#mn-ajrak .mn-aj-chev{flex:0 0 32px;width:32px;height:32px;border-radius:50%;background:#fff;border:1px solid #CFEDEA;display:flex;align-items:center;justify-content:center;box-sizing:border-box}' +
      '#mn-ajrak.mn-aj-open .mn-aj-chev svg{transform:rotate(180deg)}' +
      '#mn-ajrak.mn-aj-open .mn-aj-pics{display:none}' +
      '#mn-ajrak .mn-aj-body{display:none}#mn-ajrak.mn-aj-open .mn-aj-body{display:block;padding-top:6px}' +
      '@media (prefers-reduced-motion:no-preference){#mn-ajrak .mn-aj-chev svg{transition:transform .2s}}' +
      '@media (max-width:359.9px){#mn-ajrak .mn-aj-head{gap:6px}#mn-ajrak .mn-aj-pics img{width:24px;height:24px}#mn-ajrak .mn-aj-pics img+img{margin-right:-8px}#mn-ajrak .mn-aj-chev{flex-basis:28px;width:28px;height:28px}#mn-ajrak.mn-aj-has .mn-aj-pics{display:none}}' +
      '@media (min-width:768px){#mn-ajrak .mn-aj-head{min-height:0;cursor:default;pointer-events:none;margin-bottom:10px!important}#mn-ajrak .mn-aj-pics,#mn-ajrak .mn-aj-chev{display:none!important}#mn-ajrak .mn-aj-body{display:block!important;padding-top:0!important}}' +
      '#mn-ajrak .mn-aj-link{background:none!important;border:0!important;padding:0 4px!important;color:#052560!important;text-decoration:underline;font-size:13px!important;text-transform:none!important;height:auto}';
    (document.head || document.documentElement).appendChild(s);
  }

  /* السلة من زد: {products:[{id,product_id,quantity}], total} أو null */
  function ajCart() {
    return zid.store.cart.fetch().then(function (r) {
      var c = r && r.data && r.data.cart;
      if (!c) return null;
      var t = c.total && c.total.value !== undefined ? c.total.value : c.total_value;
      return {products: c.products || [], total: Number(t) || 0, reserved: !!c.is_reserved};
    }).catch(function () { return null; });
  }
  /* يعيد رسم صفوف السلة والمجموع بنفس طريقة القالب (cartProductsHtmlChanged) */
  function ajRefresh() {
    return fetch('/api/v1/cart/html-view?template=template_for_cart_products_list', {headers: {'custom-theme': '1'}, credentials: 'same-origin'})
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.html !== undefined && j.html !== null && typeof window.cartProductsHtmlChanged === 'function') {
          /* مثل القالب: تحديث cartObj ونموذج Apple Pay بالمجموع الجديد */
          try { if (j.cart && typeof window.cartLoadEmbeddedForm === 'function') { window.cartObj = j.cart; window.cartLoadEmbeddedForm(); } } catch (e) { /* لا شيء */ }
          window.cartProductsHtmlChanged(j.html, j.cart);
          try { if (window.__mnAjPlace) window.__mnAjPlace(); } catch (e) { /* لا شيء */ }
          try { if (typeof window.fetchCart === 'function') window.fetchCart(); } catch (e) { /* شارة السلة فقط */ }
          return true;
        }
        return false;
      }).catch(function () { return false; });
  }
  function ajMin(p) {
    return fetch('/api/v1/products/' + p.id, {credentials: 'same-origin'}).then(function (r) { return r.text(); })
      .then(function (t) { var m = t.match(/"min_quantity_per_cart"\s*:\s*(\d+)/); return m ? Math.max(1, parseInt(m[1], 10)) : 10; })
      .catch(function () { return 10; });
  }
  function ajIsReserved(x) {
    var s = '';
    try { s = typeof x === 'string' ? x : JSON.stringify(x) + ' ' + (x && x.message || ''); } catch (e) { s = String(x); }
    return /ERROR_CART_IS_RESERVED/.test(s);
  }
  /* نموذج مخفي وقت الضغط فقط؛ أي عناصر أخرى بنفس المعرفات يعاد تسميتها مؤقتاً */
  function ajAddProduct(pid, amt) {
    var ids = ['product-id', 'product-quantity', 'auth'], held = [], fid = 'product-form-' + pid, old = document.getElementById(fid);
    if (old && old.parentNode) old.parentNode.removeChild(old);
    ids.forEach(function (id) {
      var els = document.querySelectorAll('[id="' + id + '"]');
      for (var i = 0; i < els.length; i++) { held.push([els[i], id]); els[i].id = id + '-mn-hold'; }
    });
    var f = document.createElement('form');
    f.id = fid; f.style.display = 'none';
    f.innerHTML = '<input type="hidden" id="product-id" name="product_id" value="' + pid + '">' +
      '<input type="hidden" id="auth" value="">' +
      '<input name="quantity" id="product-quantity" value="' + amt + '">';
    document.body.appendChild(f);
    function done() {
      if (f.parentNode) f.parentNode.removeChild(f);
      held.forEach(function (x) { x[0].id = x[1]; });
    }
    var pr;
    try { pr = Promise.resolve(zid.store.cart.addProduct({formId: fid})); } catch (e) { pr = Promise.reject(e); }
    return pr.then(function (r) { done(); return r; }, function (e) { done(); throw e; });
  }

  /* MN-CART-TEXT: نصوص سلة أوضح للمتبرع (اعتمده عبدالله لمنارات 2026-12-20): بلا «المجموع الفرعي ( منتج N )»،
     بلا عنوان «قيمة التبرع» الفارغ، و«المجموع:» تصير «إجمالي تبرعك:». لكل الزوار في /cart/view فقط. */
  var CART_TEXT_ON = true;
  function cartText() {
    if (!CART_TEXT_ON || window.__mnCartText) return;
    if (!/^\/cart\/view\/?$/.test(location.pathname)) return;
    window.__mnCartText = 1;
    var st = document.createElement('style'); st.id = 'mn-cart-text';
    st.textContent = '.cart_total_sub_totals,.cart_total_sub_totals+br{display:none!important}' +
      '.cart_header .col-3.tc.tr_md{visibility:hidden!important}';
    (document.head || document.documentElement).appendChild(st);
    var busyT = false;
    function relabel() {
      if (busyT) return; busyT = true;
      try {
        var els = document.querySelectorAll('.cart_total_total .col-auto, .cart_total_total strong');
        for (var i = 0; i < els.length; i++) {
          var ns = els[i].childNodes;
          for (var j = 0; j < ns.length; j++) {
            if (ns[j].nodeType === 3 && /المجموع\s*:/.test(ns[j].nodeValue)) ns[j].nodeValue = ns[j].nodeValue.replace(/المجموع\s*:/, 'إجمالي تبرعك:');
          }
        }
      } catch (e) { /* لا شيء */ }
      busyT = false;
    }
    relabel();
    var t = 0;
    if (window.MutationObserver) new MutationObserver(function () { if (!t) t = setTimeout(function () { t = 0; relabel(); }, 60); })
      .observe(document.body || document.documentElement, {childList: true, subtree: true});
  }
  function ajrak() {
    if (!AJRAK_ON || window.__mnAjrak || !ajrakAllowed()) return;
    if (!/^\/cart\/view\/?$/.test(location.pathname)) return;
    window.__mnAjrak = 1;
    var saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(AJ_MSG_KEY) || 'null'); sessionStorage.removeItem(AJ_MSG_KEY); } catch (e) { saved = null; }
    var tries = 0;
    (function wait() {
      var foot = document.querySelector('.cart__footer');
      if (foot && window.zid && zid.store && zid.store.cart) return ajInit(foot, saved);
      if (++tries < 40) setTimeout(wait, 250);
    })();
  }

  function ajInit(foot, saved) {
    ajCart().then(function (cart) {
      if (!cart || !cart.products.length) return;
      if (document.getElementById('mn-ajrak')) return;
      var inCart = {};
      cart.products.forEach(function (p) { inCart[ajNoDash(p.product_id)] = 1; });
      var list = [];
      if (saved && saved.slugs) {
        saved.slugs.forEach(function (sl) { AJ_LIST.forEach(function (p) { if (p.slug === sl) list.push(p); }); });
      } else {
        AJ_LIST.forEach(function (p) { if (list.length < 2 && !inCart[ajNoDash(p.id)]) list.push(p); });
      }
      if (!list.length) return;
      Promise.all(list.map(ajMin)).then(function (mins) { ajBuild(foot, list, mins, saved); });
    });
  }

  function ajBuild(foot, list, mins, saved) {
    ajStyle();
    var box = h('div'); box.id = 'mn-ajrak';
    box.style.cssText = 'background:#EAF8F7;border:1px solid #CFEDEA;border-radius:12px;padding:12px 14px;margin:16px auto;max-width:720px;box-sizing:border-box;font-family:' + FONT + ';direction:rtl';
    var AJ_LINE = 'أضف مشروعاً آخر إلى تبرعك';
    var head = btn('mn-aj-head', '', function () { if (!wide()) setOpen(!isOpen); });
    head.setAttribute('aria-controls', 'mn-aj-body');
    var tx0 = h('span', 'mn-aj-tx'), st = h('span', 'mn-aj-s', AJ_LINE), pics = h('span', 'mn-aj-pics'), chev = h('span', 'mn-aj-chev');
    var tt = h('span', 'mn-aj-t', 'زِد أجرك '); var hs = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); hs.setAttribute('width', '16'); hs.setAttribute('height', '16'); hs.setAttribute('viewBox', '0 0 24 24'); hs.setAttribute('aria-hidden', 'true'); hs.style.cssText = 'vertical-align:-2px;margin-right:4px'; hs.innerHTML = '<path fill="#008F85" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.9 4.5 6.6 4.5c2 0 3.4 1 4.4 2.4 1-1.4 2.4-2.4 4.4-2.4 3.7 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z"/>'; tt.appendChild(hs);
    add(tx0, tt, st);
    pics.setAttribute('aria-hidden', 'true'); chev.setAttribute('aria-hidden', 'true');
    list.forEach(function (p) { var i = h('img'); i.src = AJ_IMG + p.img; i.alt = ''; i.width = 40; i.height = 40; pics.appendChild(i); });
    chev.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#052560" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    add(head, tx0, pics, chev);
    var body = h('div', 'mn-aj-body'); body.id = 'mn-aj-body';
    add(box, head, body);
    var isOpen = false, mq = window.matchMedia ? window.matchMedia('(min-width:768px)') : null;
    function wide() { return !!(mq && mq.matches); }
    /* السطر المغلق: العبارة، أو مجموع ما أضافه المتبرع من هذا الصندوق */
    function sync() {
      var sum = 0, w = wide();
      rows.forEach(function (R) { if (R.added) sum += Number(R.added.amt) || 0; });
      var done = sum > 0 && !isOpen && !w;
      st.textContent = done ? '✓ تمت إضافة ' + sum + ' ريال إلى تبرعك' : AJ_LINE;
      st.classList.toggle('mn-aj-done', done);
      box.classList.toggle('mn-aj-has', done);
      if (w) { head.removeAttribute('aria-expanded'); head.setAttribute('role', 'presentation'); }
      else { head.setAttribute('aria-expanded', String(isOpen)); head.removeAttribute('role'); }
      head.tabIndex = w ? -1 : 0;
    }
    function setOpen(v) { isOpen = v; box.classList.toggle('mn-aj-open', v); sync(); }
    var busy = false, rows = [];
    function lock(v) {
      busy = v;
      body.querySelectorAll('button').forEach(function (b) { b.disabled = v; });
    }

    list.forEach(function (p, idx) {
      var min = mins[idx], R = {p: p, min: min, added: null, btns: {}};
      var wrap = h('div'); wrap.style.cssText = 'padding:10px 0;' + (idx ? 'border-top:1px solid #CFEDEA;' : '');
      var top = h('div'); top.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:10px';
      var im = h('img'); im.src = AJ_IMG + p.img; im.alt = p.name; im.width = 48; im.height = 48;
      im.style.cssText = 'width:48px;height:48px;border-radius:8px;object-fit:cover;flex:0 0 48px';
      var tx = h('div'); tx.style.cssText = 'min-width:0';
      var nm = h('div', '', p.name); nm.style.cssText = 'font-size:14px;font-weight:700;color:#052560';
      var ln = h('div', '', p.line); ln.style.cssText = 'font-size:12px;color:#45608A';
      add(tx, nm, ln); add(top, im, tx);
      var grid = h('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:8px';
      AJ_AMTS.forEach(function (a) {
        if (a < min) return;
        var b = btn('mn-aj-b', a + ' ريال', function () { choose(R, a, b); });
        R.btns[a] = b; grid.appendChild(b);
      });
      var other = btn('mn-aj-b', 'مبلغ آخر', function () {
        R.inputRow.style.display = R.inputRow.style.display === 'none' ? 'flex' : 'none';
        if (R.inputRow.style.display === 'flex') R.input.focus();
      });
      grid.appendChild(other);
      /* خانة المبلغ */
      var ir = h('div'); ir.style.cssText = 'display:none;gap:8px;margin-top:8px;align-items:stretch';
      var inp = h('input'); inp.type = 'text'; inp.setAttribute('inputmode', 'numeric'); inp.setAttribute('autocomplete', 'off');
      inp.placeholder = 'اكتب المبلغ (' + min + ' ريال أو أكثر)';
      inp.style.cssText = 'flex:1;min-width:0;height:44px;border:1px solid #CFEDEA;border-radius:10px;padding:0 12px;font-size:16px;font-family:inherit;background:#fff;direction:rtl;box-sizing:border-box';
      var go = btn('mn-aj-go', 'أضف', function () {
        var v = parseInt(toEn(inp.value).replace(/[^0-9]/g, ''), 10);
        if (!v || v < min) { msg(R, 'أقل مبلغ لهذا المشروع ' + min + ' ريال', '#052560'); return; }
        choose(R, v, other);
      });
      add(ir, inp, go);
      var m = h('div'); m.style.cssText = 'font-size:13px;margin-top:8px;display:none';
      R.inputRow = ir; R.input = inp; R.msg = m; R.other = other;
      add(wrap, top, grid, ir, m); body.appendChild(wrap); rows.push(R);
    });

    function msg(R, text, color, extra) {
      R.msg.innerHTML = ''; R.msg.style.display = 'block'; R.msg.style.color = color || '#45608A';
      R.msg.appendChild(document.createTextNode(text));
      if (extra) { R.msg.appendChild(document.createTextNode(' ')); R.msg.appendChild(extra); }
    }
    function clearOn(R) {
      Object.keys(R.btns).forEach(function (k) { R.btns[k].classList.remove('mn-aj-on'); R.btns[k].textContent = k + ' ريال'; });
      R.other.classList.remove('mn-aj-on'); R.other.textContent = 'مبلغ آخر';
    }
    function showAdded(R, amt, srcBtn) {
      clearOn(R);
      var b = srcBtn || R.btns[amt] || R.other;
      b.classList.add('mn-aj-on'); b.textContent = '✓ ' + amt + ' ريال';
      var undo = btn('mn-aj-link', 'تراجع', function () { undoAdd(R); });
      msg(R, '✓ تمت إضافة ' + amt + ' ريال إلى تبرعك، تقبّل الله منك', '#052560', undo);
      sync();
    }
    function findItem(cart, p) {
      var key = ajNoDash(p.id), hit = null;
      cart.products.forEach(function (x) { if (ajNoDash(x.product_id) === key) hit = x; });
      return hit;
    }
    function reserved(R) {
      var go = btn('mn-aj-link', 'إكمال التبرع', function () {
        var as = document.querySelectorAll('a.btn_checkout'), a = null;
        for (var i = 0; i < as.length; i++) if (as[i].offsetParent) { a = as[i]; break; }
        if (!a) a = as[0] || null;
        if (a && a.href) location.href = a.href;
      });
      go.style.color = '#052560'; go.style.setProperty('color', '#052560', 'important');
      msg(R, 'لا يمكن الإضافة الآن لوجود تبرع لم يكتمل.', '#052560', go);
    }
    function removeAdded(R) {
      if (!R.added) return Promise.resolve(true);
      var it = R.added;
      /* لا نعرف رقم السطر في السلة: نبحث عنه أولاً، ولا نقول «تم» والمبلغ باقٍ */
      if (!it.id) return ajCart().then(function (c) {
        if (!c) return false;
        var x = findItem(c, R.p);
        if (!x) return true;
        R.added = {id: x.id, pid: x.product_id, amt: it.amt};
        return removeAdded(R);
      });
      return Promise.resolve(zid.store.cart.removeProduct(it.id, it.pid)).catch(function () {})
        .then(function () { return ajCart(); })
        .then(function (c) {
          if (!c) return false;
          var still = false;
          c.products.forEach(function (x) { if (String(x.id) === String(it.id)) still = true; });
          return !still;
        });
    }
    function choose(R, amt, srcBtn) {
      if (busy) return;
      lock(true); R.msg.style.display = 'none';
      var p = R.p;
      /* زد نفسها تعيد تحميل الصفحة عند رفض الإضافة لسلة محجوزة، فنفحص الحجز قبل الطلب حتى تبقى الرسالة ظاهرة */
      ajCart().then(function (c0) {
        if (c0 && c0.reserved) return {status: 'error', data: {code: 'ERROR_CART_IS_RESERVED'}};
        return removeAdded(R).then(function (ok) {
          if (!ok) throw {mnQuiet: 1};
          R.added = null;
          return ajAddProduct(p.id, amt);
        });
      }).then(function (res) {
        if (res && res.status === 'success') return ajCart().then(function (c) {
          var it = c && findItem(c, p);
          R.added = {id: it ? it.id : null, pid: it ? it.product_id : ajNoDash(p.id), amt: amt};
          showAdded(R, amt, srcBtn);
          return ajRefresh().then(function (okR) {
            var present = it && document.querySelector('[data-cart-product-id="' + it.id + '"]');
            if (!okR || !present) {
              try {
                if (!sessionStorage.getItem(AJ_MSG_KEY)) {
                  sessionStorage.setItem(AJ_MSG_KEY, JSON.stringify({slugs: list.map(function (x) { return x.slug; }), slug: p.slug, amt: amt, id: it ? it.id : null}));
                  location.reload();
                }
              } catch (e) { /* يبقى السطر ظاهراً بدون إعادة تحميل */ }
            }
          });
        });
        if (ajIsReserved(res)) reserved(R); else msg(R, 'تعذّرت الإضافة، حاول مرة أخرى', '#45608A');
      }).catch(function (e) {
        if (ajIsReserved(e)) reserved(R); else msg(R, 'تعذّرت الإضافة، حاول مرة أخرى', '#45608A');
      }).then(function () {
        /* تبديل فشل بعد حذف القديم: لا زر مظلل، والمجموع من زد */
        if (!R.added) { clearOn(R); ajRefresh(); }
        lock(false); sync(); recheck();
      });
    }
    function undoAdd(R) {
      if (busy) return;
      lock(true);
      ajCart().then(function (c0) {
        if (c0 && c0.reserved) { reserved(R); return null; }
        return removeAdded(R);
      }).then(function (ok) {
        if (ok === null) return;
        if (ok) { R.added = null; clearOn(R); R.msg.style.display = 'none'; return ajRefresh(); }
        msg(R, 'تعذّر التراجع، حاول مرة أخرى', '#45608A');
      }).catch(function () { msg(R, 'تعذّر التراجع، حاول مرة أخرى', '#45608A'); })
        .then(function () { lock(false); sync(); recheck(); });
    }
    /* لو غيّر المتبرع المبلغ أو حذف المشروع من صف السلة نفسه: نحدّث الصندوق حتى لا يذكر مبلغاً غير صحيح */
    var seq = 0;
    function recheck() {
      if (busy || !rows.some(function (R) { return R.added; })) return;
      var my = ++seq;
      ajCart().then(function (c) {
        if (!c || busy || my !== seq) return;
        rows.forEach(function (R) {
          if (!R.added) return;
          var x = findItem(c, R.p), q = x ? Number(x.quantity) : 0;
          if (!x) { R.added = null; clearOn(R); R.msg.style.display = 'none'; }
          else if (q && q !== Number(R.added.amt)) { R.added = {id: x.id, pid: x.product_id, amt: q}; showAdded(R, q); }
        });
        sync();
      });
    }
    /* للاختبار اليدوي: يعرض حالة النجاح دون طلب حقيقي */
    window.__mnAjrakApi = {rows: rows, showAdded: showAdded, reserved: reserved, setAdded: function (i, amt, id) { rows[i].added = {id: id, pid: ajNoDash(rows[i].p.id), amt: amt}; showAdded(rows[i], amt); }};

    /* المكان: العمود الفارغ في أسفل السلة (يمين المجموع على الكمبيوتر، فوقه في الجوال). وإلا قبل أسفل السلة كما كان */
    function place() {
      var f = document.querySelector('.cart__footer') || foot;
      var slot = null, cols = f.querySelectorAll('.row > div');
      for (var i = 0; i < cols.length; i++) {
        if (cols[i].parentNode.parentNode !== f) continue;
        if (!cols[i].querySelector('.cart-totals-wrapper, a.btn_checkout') && !cols[i].textContent.trim()) { slot = cols[i]; break; }
        if (cols[i].contains(box)) { slot = cols[i]; break; }
      }
      if (slot) {
        if (box.parentNode !== slot) slot.appendChild(box);
        f.classList.add('mn-aj-in');
      } else if (!box.parentNode || !document.body.contains(box)) {
        f.parentNode.insertBefore(box, f);
      }
    }
    window.__mnAjPlace = place;
    /* القالب يعيد رسم أسفل السلة عند تغيير الكمية أو الحذف: نعيد الصندوق لمكانه بعدها */
    try {
      if (typeof window.cartProductsHtmlChanged === 'function' && !window.cartProductsHtmlChanged.__mnAj) {
        var orig = window.cartProductsHtmlChanged;
        var wrapped = function () { var r = orig.apply(this, arguments); try { place(); recheck(); } catch (e) { /* لا شيء */ } return r; };
        wrapped.__mnAj = 1;
        window.cartProductsHtmlChanged = wrapped;
      }
    } catch (e) { /* لا شيء */ }
    place();
    if (saved && saved.slug) {
      rows.forEach(function (R) {
        if (R.p.slug === saved.slug) { R.added = {id: saved.id, pid: ajNoDash(R.p.id), amt: saved.amt}; showAdded(R, saved.amt); }
      });
      setOpen(true);
    }
    sync();
    try { if (mq && mq.addEventListener) mq.addEventListener('change', sync); else if (mq && mq.addListener) mq.addListener(sync); } catch (e) { /* لا شيء */ }
  }


  function start() {
    if (/^\/(checkout|payment|auth)(\/|$)/.test(location.pathname)) return;
    try { css(); } catch (e) { /* لا شيء */ }
    try { cartText(); } catch (e) { /* لا شيء */ }
    try { ajrak(); } catch (e) { /* السلة تبقى كما هي */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
