/* =========================================================
   MN-BANK-BOX v5 (منارات — مرن بعرض الحاوية + تعرّف بالنص) — صندوق بيانات التحويل البنكي (مطابق لصورة عبدالله 2026-12-04)
   يعمل فقط على صفحة المشروع، ويتعرف على الخلية من نصها (v5): لا يشترط إطار #E8ECEB.
   الفقرات الثلاث بالضبط: «مصرف الراجحي» ورقم الحساب والآيبان، داخل الخلية نفسها (لا خلية متداخلة).
   القياسات من الصورة الهدف (بطاقة 507px):
     حشوة 26، شعار 92px وبعده عن حافة المحتوى اليمنى 16، اسم المصرف 22px عريض،
     اسم المشروع 18px عريض يسار، فاصل #EEF1F0، سطر اسم الحساب بين الطرفين،
     كبسولة 62px (حاسوب 56، جوال 52) إطار #CFD6D4 خلفية #FAFBFB، زر نسخ 44px مربع مدور بإطار #CACBCB.
   v3: البطاقة تأخذ كامل عرض الحاوية في كل المقاسات (بلا حد 460px). جوال (≤480px) كما هو.
   ========================================================= */
(function () {
  try {
    if (location.pathname.indexOf('/products/') === -1) return;
    var ACC = '324000010006080360153';
    var IBAN = 'SA95 8000 0324 6080 1036 0153';
    var IBAN_COPY = 'SA9580000324608010360153';
    var BRAND = 'مصرف الراجحي';
    var ACC_LABEL = 'اسم الحساب';
    var MARK = 'M753.926,395.751c9.027,5.203,17.821,10.267,26.611,15.337c6.485,3.741,12.999,7.434,19.443,11.246 c11.762,6.958,18.586,17.319,20.846,30.732c0.247,1.467,0.255,2.986,0.257,4.481c0.018,14.997,0.068,29.995-0.009,44.992 c-0.052,10.173-3.892,18.931-10.435,26.592c-3.507,4.106-7.841,7.136-12.496,9.799c-11.41,6.524-22.795,13.094-34.157,19.703 c-7.475,4.349-15.522,6.34-24.123,5.881c-6.303-0.337-12.331-1.962-17.828-5.107c-14.659-8.385-29.281-16.834-43.861-25.355 c-2.138-1.25-3.726-1.5-6.053-0.129c-14.262,8.403-28.662,16.572-42.993,24.858c-7.413,4.286-15.402,6.181-23.91,5.736 c-7.368-0.386-14.104-2.848-20.453-6.566c-11.557-6.769-23.272-13.273-34.741-20.187c-13.555-8.171-20.86-20.252-21.057-36.211 c-0.177-14.329-0.034-28.661-0.038-42.992c-0.003-10.251,3.537-19.185,10.041-27.01c3.394-4.083,7.563-7.196,12.155-9.831 c14.357-8.241,28.656-16.584,43.032-24.793c1.552-0.886,1.976-1.873,1.971-3.54c-0.051-16.997-0.259-33.998,0.037-50.99 c0.267-15.308,6.954-27.465,20-35.583c10.448-6.502,21.273-12.397,31.942-18.541c2.811-1.618,5.623-3.243,8.508-4.721 c4.564-2.339,9.441-3.535,14.558-4.044c9.472-0.944,18.098,1.405,26.227,6.119c11.37,6.594,22.72,13.223,34.166,19.682 c9.382,5.295,15.982,12.889,19.806,22.925c1.673,4.391,2.519,8.971,2.534,13.652c0.056,16.997,0.022,33.994,0.022,50.991 C753.926,393.785,753.926,394.695,753.926,395.751z M674.88,505.613c0.336-0.093,0.424-0.099,0.493-0.139 c14.409-8.304,28.921-16.436,43.182-24.986c7.868-4.717,12.032-11.982,12.038-21.352c0.01-15.907-0.021-31.815,0.038-47.722 c0.006-1.614-0.468-2.509-1.904-3.33c-13.789-7.88-27.466-15.958-41.307-23.745c-8.33-4.686-16.904-4.495-25.209,0.227 c-13.589,7.727-27.086,15.617-40.666,23.361c-1.568,0.894-2.173,1.857-2.164,3.69c0.077,15.657,0.057,31.315,0.04,46.972 c-0.011,10.073,4.59,17.468,13.089,22.576c3.776,2.27,7.631,4.41,11.449,6.612C654.258,493.717,664.555,499.658,674.88,505.613z M596.096,422.602c-1.113,0.591-1.776,0.917-2.415,1.286c-10.372,5.994-20.699,12.068-31.125,17.966 c-6.944,3.928-10.521,9.817-10.593,17.681c-0.127,13.747-0.109,27.496-0.006,41.243c0.057,7.595,3.499,13.404,10.087,17.23 c12.086,7.019,24.16,14.059,36.323,20.943c5.995,3.392,12.33,3.534,18.346,0.175c11.184-6.244,22.214-12.767,33.301-19.184 c0.449-0.26,0.836-0.63,1.352-1.025c-0.675-0.457-1.136-0.814-1.637-1.102c-9.445-5.437-18.877-10.895-28.348-16.286 c-7.612-4.332-13.769-10.146-18.297-17.649c-4.757-7.883-6.982-16.47-6.988-25.652c-0.007-10.832-0.002-21.663-0.002-32.495 C596.096,424.827,596.096,423.922,596.096,422.602z M698.51,518.924c0.878,0.587,1.525,1.074,2.221,1.476 c10.59,6.104,21.183,12.202,31.783,18.289c6.453,3.706,13.021,3.756,19.439,0.111c12.219-6.939,24.367-14.006,36.494-21.105 c6.332-3.707,9.553-9.418,9.615-16.697c0.118-13.907,0.139-27.817-0.008-41.723c-0.08-7.547-3.47-13.341-10.137-17.154 c-9.384-5.366-18.715-10.825-28.075-16.232c-1.843-1.065-3.718-2.075-5.914-3.297c0,1.306,0,2.201,0,3.097 c0,11.16,0.027,22.319-0.022,33.479c-0.01,2.234-0.135,4.495-0.499,6.695c-2.503,15.143-10.179,26.866-23.393,34.803 c-5.773,3.467-11.65,6.762-17.478,10.136C707.937,513.462,703.342,516.125,698.51,518.924z M619.426,382.272 c0.998-0.501,1.658-0.794,2.281-1.152c9.664-5.544,19.262-11.206,28.997-16.621c16.119-8.966,32.421-8.873,48.542-0.111 c9.859,5.358,19.458,11.194,29.179,16.805c0.61,0.352,1.272,0.616,2.047,0.987c0.056-0.707,0.117-1.118,0.117-1.53 c0.005-13.157,0.012-26.314-0.011-39.472c-0.002-0.903-0.156-1.821-0.355-2.706c-1.285-5.692-4.617-9.857-9.623-12.741 c-11.887-6.847-23.764-13.712-35.676-20.516c-6.623-3.783-13.303-3.699-19.927,0.057c-3.544,2.009-7.062,4.063-10.589,6.101 c-8.567,4.949-17.193,9.801-25.68,14.883c-6.076,3.638-9.292,9.113-9.299,16.304c-0.011,12.241-0.003,24.482-0.003,36.724 C619.426,380.167,619.426,381.051,619.426,382.272z';
    var LOGO = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="526 277 298 290"><path fill="#221AFB" d="' + MARK + '"/></svg>');
    var ICON_COPY = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path></svg>';
    var ICON_OK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"></path></svg>';

    function addCss() {
      if (document.getElementById('mn-bank-css2')) return;
      var C = 'td.hm-bk-card ';
      var st = document.createElement('style');
      st.id = 'mn-bank-css2';
      st.textContent =
        /* الجدول والبطاقة */
        'table.hm-bk-table{border-collapse:separate!important;border-spacing:0!important;table-layout:fixed!important;width:100%!important;max-width:100%!important;min-width:0!important;margin:0!important;border:0!important;background:transparent!important}' +
        'table.hm-bk-table td.hm-bk-card{display:block!important;box-sizing:border-box!important;width:100%!important;border:1px solid #E8ECEB!important;border-radius:20px!important;background:#fff!important;box-shadow:0 4px 16px rgba(0,0,0,.06)!important;padding:24px!important;overflow:hidden!important;text-align:right!important;direction:rtl!important}' +
        C + 'p{margin:0!important;padding:0!important}' +
        C + 'p.hm-bk-empty{display:none!important}' +
        /* صف الشعار واسم المصرف: الشعار يمين والنص يسار */
        C + 'p.hm-bk-brand{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;margin:16px 0 0!important;padding:0 14px 0 0!important;text-align:right!important}' +
        C + '.hm-bk-logo{display:block!important;width:84px!important;height:auto!important;max-width:28%!important;flex:none!important;margin:0!important;transform:none!important}' +
        C + '.hm-bk-bname{font-size:22px!important;font-weight:700!important;color:#1f2937!important;line-height:1.3!important;margin:0 0 16px!important;white-space:nowrap!important}' +
        /* اسم المشروع على اليسار */
        C + 'p.hm-bk-proj{text-align:left!important;margin:2px 0 0!important;font-size:18px!important;font-weight:700!important;color:#1f2937!important;line-height:1.35!important}' +
        C + 'p.hm-bk-proj span{font-size:inherit!important;font-weight:inherit!important;color:inherit!important}' +
        /* الفاصل + سطر اسم الحساب بين الطرفين */
        C + 'p.hm-bk-accline{display:flex!important;align-items:baseline!important;justify-content:space-between!important;gap:12px!important;margin:16px 0 0!important;padding:16px 0 0!important;border-top:1px solid #EEF1F0!important;line-height:1.5!important}' +
        C + '.hm-bk-lbl{font-size:15px!important;font-weight:400!important;color:#6B7280!important;white-space:nowrap!important;flex:none!important}' +
        C + '.hm-bk-val{font-size:15px!important;font-weight:500!important;color:#1f2937!important;text-align:left!important}' +
        /* الكبسولات */
        C + 'p.hm-bk-cap{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;height:56px!important;box-sizing:border-box!important;margin:12px 0 0!important;padding:0 20px 0 8px!important;border:1px solid #CFD6D4!important;border-radius:999px!important;background:#FAFBFB!important;direction:rtl!important}' +
        C + 'p.hm-bk-accline + p.hm-bk-cap{margin-top:20px!important}' +
        C + '.hm-bk-num{direction:ltr!important;unicode-bidi:isolate!important;font-size:16px!important;font-weight:400!important;color:#1f2937!important;white-space:nowrap!important;letter-spacing:.2px!important;overflow:hidden!important;text-overflow:clip!important;min-width:0!important}' +
        C + '.hm-bk-cp{width:40px!important;height:40px!important;min-width:40px!important;box-sizing:border-box!important;border:1px solid #CACBCB!important;border-radius:11px!important;background:transparent!important;color:#3A3B3B!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;margin:0!important;cursor:pointer!important;box-shadow:none!important;flex:none!important}' +
        C + '.hm-bk-cp.hm-bk-done{background:#E0F5F3!important;border-color:#8FD9D2!important;color:#052560!important}' +
        /* جوال */
        '@media (max-width:480px){' +
          'table.hm-bk-table td.hm-bk-card{padding:18px!important;border-radius:18px!important}' +
          C + 'p.hm-bk-brand{margin:10px 0 0!important;padding:0 8px 0 0!important}' +
          C + '.hm-bk-logo{width:64px!important}' +
          C + '.hm-bk-bname{font-size:20px!important;margin:0 0 12px!important}' +
          C + 'p.hm-bk-proj{font-size:16px!important}' +
          C + 'p.hm-bk-accline{margin:12px 0 0!important;padding:12px 0 0!important;gap:8px!important}' +
          C + '.hm-bk-lbl,' + C + '.hm-bk-val{font-size:13px!important}' +
          C + 'p.hm-bk-cap{height:52px!important;margin:10px 0 0!important;padding:0 14px 0 6px!important}' +
          C + 'p.hm-bk-accline + p.hm-bk-cap{margin-top:16px!important}' +
          C + '.hm-bk-num{font-size:14px!important;letter-spacing:0!important}' +
          C + '.hm-bk-cp{width:38px!important;height:38px!important;min-width:38px!important;border-radius:10px!important}' +
        '}' +
        '@media (max-width:350px){table.hm-bk-table td.hm-bk-card{padding:14px!important}' + C + 'p.hm-bk-cap{gap:6px!important;padding:0 10px 0 5px!important}' + C + '.hm-bk-num{font-size:13px!important}}' +
        '@media (max-width:330px){' + C + '.hm-bk-num{font-size:12px!important}}';
      document.head.appendChild(st);
    }

    function addCls(el, c) { el.className = (el.className ? el.className + ' ' : '') + c; }
    function norm(s) { return (s || '').replace(/[\s ]+/g, ' ').replace(/^\s+|\s+$/g, ''); }

    function fallback(t, ok) {
      try {
        var ta = document.createElement('textarea');
        ta.value = t; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta); ta.focus(); ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        ok();
      } catch (e) {}
    }
    function copyText(t, ok) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(t).then(ok, function () { fallback(t, ok); });
          return;
        }
      } catch (e) {}
      fallback(t, ok);
    }

    function makeCap(p, shown, copy, label) {
      p.textContent = '';
      addCls(p, 'hm-bk-cap');
      var n = document.createElement('span');
      n.className = 'hm-bk-num';
      n.setAttribute('dir', 'ltr');
      n.textContent = shown;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hm-bk-cp';
      b.setAttribute('aria-label', label);
      b.setAttribute('title', label);
      b.innerHTML = ICON_COPY;
      b.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        copyText(copy, function () {
          b.className = 'hm-bk-cp hm-bk-done';
          b.innerHTML = ICON_OK;
          setTimeout(function () { b.className = 'hm-bk-cp'; b.innerHTML = ICON_COPY; }, 2000);
        });
      });
      p.appendChild(n);   /* الرقم أولًا = يمين (rtl) */
      p.appendChild(b);   /* زر النسخ = يسار */
    }

    function makeBrand(p) {
      p.textContent = '';
      addCls(p, 'hm-bk-brand');
      var img = document.createElement('img');
      img.className = 'hm-bk-logo';
      img.src = LOGO;
      img.alt = 'شعار مصرف الراجحي';
      var sp = document.createElement('span');
      sp.className = 'hm-bk-bname';
      sp.textContent = BRAND;
      p.appendChild(img);  /* يمين */
      p.appendChild(sp);   /* يسار */
    }

    function makeAccLine(p, t) {
      var rest = t.substring(ACC_LABEL.length).replace(/^[\s:：]+/, '');
      p.textContent = '';
      addCls(p, 'hm-bk-accline');
      var l = document.createElement('span');
      l.className = 'hm-bk-lbl';
      l.textContent = ACC_LABEL;
      var v = document.createElement('span');
      v.className = 'hm-bk-val';
      v.textContent = rest;
      p.appendChild(l);  /* يمين */
      p.appendChild(v);  /* يسار */
    }

    function run() {
      var tds = document.querySelectorAll('td');
      for (var i = 0; i < tds.length; i++) {
        var td = tds[i];
        if (td.getAttribute('data-hm-bank')) continue;
        /* v5: التعرف بالنص لا بلون الإطار، فلا تسقط البطاقة إن أعاد محرر زد كتابة تنسيق الخلية */
        var tx = norm(td.textContent);
        if (tx.indexOf(BRAND) === -1 || tx.indexOf(ACC) === -1) continue;
        var ps = td.querySelectorAll('p');
        var pAcc = null, pIban = null, pBrand = null, k, t;
        for (k = 0; k < ps.length; k++) {
          if (ps[k].closest && ps[k].closest('td') !== td) continue;
          t = norm(ps[k].textContent);
          if (t === ACC) pAcc = ps[k];
          else if (t === IBAN) pIban = ps[k];
          else if (t === BRAND) pBrand = ps[k];
        }
        if (!pAcc || !pIban || !pBrand) continue;
        td.setAttribute('data-hm-bank', '2');
        addCss();
        addCls(td, 'hm-bk-card');
        var tb = td.closest ? td.closest('table') : null;
        if (tb) addCls(tb, 'hm-bk-table');
        for (k = 0; k < ps.length; k++) {
          var p = ps[k];
          if (p.closest && p.closest('td') !== td) continue;
          if (p === pAcc || p === pIban || p === pBrand) continue;
          t = norm(p.textContent);
          if (!t) { if (!p.querySelector('img')) addCls(p, 'hm-bk-empty'); continue; }
          if (t.indexOf(ACC_LABEL) === 0) makeAccLine(p, t);
          else if (p.className.indexOf('hm-bk-') === -1) addCls(p, 'hm-bk-proj');
        }
        makeBrand(pBrand);
        makeCap(pAcc, ACC, ACC, 'نسخ رقم الحساب');
        makeCap(pIban, IBAN, IBAN_COPY, 'نسخ رقم الآيبان');
      }
    }

    /* يصغّر خط الرقم تلقائيًا حتى يظهر كاملًا داخل الكبسولة مهما كان عرض الشاشة */
    function fit() {
      var cards = document.querySelectorAll('td[data-hm-bank="2"]');
      for (var c = 0; c < cards.length; c++) {
        var ns = cards[c].querySelectorAll('.hm-bk-num'), i, n, best = 99, base = 0;
        for (i = 0; i < ns.length; i++) {
          n = ns[i];
          n.style.removeProperty('font-size');
          var fs = parseFloat(getComputedStyle(n).fontSize) || 14, g = 0;
          base = fs;
          while (n.clientWidth > 0 && n.scrollWidth > n.clientWidth && fs > 9 && g++ < 40) {
            fs -= 0.25;
            n.style.setProperty('font-size', fs + 'px', 'important');
          }
          if (fs < best) best = fs;
        }
        /* نفس الحجم للكبسولتين */
        if (best < base) {
          for (i = 0; i < ns.length; i++) ns[i].style.setProperty('font-size', best + 'px', 'important');
        } else {
          for (i = 0; i < ns.length; i++) ns[i].style.removeProperty('font-size');
        }
      }
    }
    var ft = 0;
    function fitLater() { clearTimeout(ft); ft = setTimeout(function () { try { fit(); } catch (e) {} }, 120); }
    window.addEventListener('resize', fitLater);
    window.addEventListener('orientationchange', fitLater);
    window.addEventListener('load', fitLater);

    run();
    try { fit(); } catch (e) {}
    try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLater); } catch (e) {}
    var tries = 0;
    var iv = setInterval(function () { tries++; try { run(); fit(); } catch (e) {} if (tries >= 12) clearInterval(iv); }, 700);
  } catch (e) { /* لا يوقف باقي الودجات */ }
})();

/* ==== mn-bk-fold: طي صندوق التحويل البنكي لكل الزوار ==== */
;(function () {
  'use strict';
  var d = document, root = d.documentElement;
  if (!d.querySelectorAll || !root.classList || root.getAttribute('data-mn-bk-fold')) return;
  root.setAttribute('data-mn-bk-fold', '1');

  var WAIT = 'mn-bk-fold-wait', HIDE = 'mn-bk-fold-hide', BTN = 'mn-bk-fold-btn';
  var T_CLOSED = 'تفضّل التحويل البنكي؟', T_HINT = 'اضغط هنا', T_OPEN = 'إخفاء التحويل البنكي';
  var n = 0, timer = null, mo = null;

  // صمام أمان: أي خطأ = يظهر الصندوق كما كان
  function done() {
    root.classList.remove(WAIT);
    if (mo) { mo.disconnect(); mo = null; }
  }

  var S = 'button.' + BTN;
  var LOOK = '{display:flex!important;align-items:center;justify-content:center;gap:8px;' +
    'width:100%!important;box-sizing:border-box!important;margin:16px 0!important;padding:14px 16px!important;' +
    'background:#052560!important;background-image:none!important;color:#fff!important;' +
    'border:0!important;border-radius:12px!important;font:inherit;font-size:16px!important;' +
    'font-weight:700!important;line-height:1.4!important;cursor:pointer;opacity:1!important;' +
    'box-shadow:none!important;filter:none!important;transform:none!important;' +
    'text-decoration:none!important;-webkit-appearance:none;appearance:none;' +
    '-webkit-tap-highlight-color:transparent}';
  var css =
    '.' + HIDE + '{display:none!important}' +
    'html.' + WAIT + ' table.hm-bk-table:not([data-mn-fold]){display:none!important}' +
    S + ',' + S + ':hover,' + S + ':focus,' + S + ':active' + LOOK +
    S + '::before,' + S + '::after{content:none!important}' +
    S + ':focus{outline:3px solid #8FD9D2!important;outline-offset:2px}' +
    S + ':focus:not(:focus-visible){outline:0!important}' +
    S + ' .mn-bk-fold-hint{font-size:12px!important;font-weight:400!important;line-height:1.4!important}' +
    S + ' .mn-bk-fold-arrow{display:inline-block;transition:transform .2s}' +
    S + '[aria-expanded="true"] .mn-bk-fold-arrow{transform:rotate(180deg)}' +
    '@media (max-width:350px){' + S + ',' + S + ':hover,' + S + ':focus,' + S + ':active{font-size:14px!important;gap:5px!important;padding:14px 8px!important}' + S + ' .mn-bk-fold-hint{font-size:11px!important}}';

  try {
    root.classList.add(WAIT);
    var st = d.createElement('style');
    st.id = 'mn-bk-fold-css';
    st.appendChild(d.createTextNode(css));
    (d.head || root).appendChild(st);
  } catch (e) { done(); return; }

  function fold(t) {
    t.setAttribute('data-mn-fold', '1');
    if (!t.id) t.id = 'mn-bk-fold-t' + (++n);

    var h = t.previousElementSibling;
    if (!(h && h.tagName === 'H3' && (h.textContent || '').indexOf('التحويل البنكي') > -1)) h = null;

    var b = d.createElement('button');
    b.type = 'button';
    b.className = BTN;
    b.setAttribute('aria-controls', t.id);
    var tx = d.createElement('span');
    var ar = d.createElement('span');
    ar.className = 'mn-bk-fold-arrow';
    ar.setAttribute('aria-hidden', 'true');
    ar.textContent = '▾';
    /* «اضغط هنا» أصغر من باقي الزر (طلب عبدالله 2026-12-16) */
    var sm = d.createElement('span');
    sm.className = 'mn-bk-fold-hint';
    b.appendChild(tx);
    b.appendChild(sm);
    b.appendChild(ar);

    function set(open) {
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      tx.textContent = open ? T_OPEN : T_CLOSED;
      sm.textContent = open ? '' : T_HINT;
      sm.style.display = open ? 'none' : '';
      t.classList[open ? 'remove' : 'add'](HIDE);
      if (h) h.classList[open ? 'remove' : 'add'](HIDE);
      // بعد الفتح: نطلب من الصندوق يعيد ضبط حجم الأرقام لعرض الشاشة
      if (open) {
        try { window.dispatchEvent(new Event('resize')); } catch (e) {
          try { var ev = d.createEvent('UIEvents'); ev.initUIEvent('resize', true, false, window, 0); window.dispatchEvent(ev); } catch (e2) {}
        }
      }
    }
    b.addEventListener('click', function (e) {
      e.preventDefault();
      set(b.getAttribute('aria-expanded') !== 'true');
    });

    b._mnT = t; b._mnH = h;
    var first = h || t;
    first.parentNode.insertBefore(b, first);
    set(false);
  }

  function run() {
    try {
      var i, bs = d.querySelectorAll(S), ts;
      for (i = 0; i < bs.length; i++) {
        if (!bs[i]._mnT || !root.contains(bs[i]._mnT)) {
          if (bs[i]._mnH) bs[i]._mnH.classList.remove(HIDE);
          if (bs[i].parentNode) bs[i].parentNode.removeChild(bs[i]);
        }
      }
      ts = d.querySelectorAll('table.hm-bk-table:not([data-mn-fold])');
      for (i = 0; i < ts.length; i++) if (ts[i].parentNode) fold(ts[i]);
    } catch (e) { done(); }
  }

  run();
  d.addEventListener('DOMContentLoaded', run);
  if (window.MutationObserver) {
    try {
      mo = new MutationObserver(function () {
        clearTimeout(timer);
        timer = setTimeout(run, 80);
      });
      mo.observe(root, { childList: true, subtree: true });
    } catch (e) { mo = null; }
  }
  setTimeout(function () { run(); done(); }, 20000);
})();

/* ===== mn-fac-fold: طي جدول «تفاصيل مرافق المسجد» بزر مغلق (2026-12-29) =====
   يُلصق في آخر bank-box.js. لا يلمس كود البنك. أي خطأ = يبقى الجدول ظاهراً كما هو. */
;(function () {
  'use strict';
  var d = document, root = d.documentElement;
  if (location.pathname.indexOf('/products/') === -1) return;
  if (!d.querySelectorAll || !root.classList || root.getAttribute('data-mn-fac-fold')) return;
  root.setAttribute('data-mn-fac-fold', '1');

  var HEAD = 'تفاصيل مرافق المسجد', HIDE = 'mn-fac-hide', BTN = 'mn-fac-btn', TB = 'mn-fac-table';
  var n = 0, timer = null, mo = null, S = 'button.' + BTN, T = 'table.' + TB;

  var css =
    '.' + HIDE + '{display:none!important}' +
    S + ',' + S + ':hover,' + S + ':focus,' + S + ':active{display:flex!important;align-items:center;justify-content:center;gap:8px;' +
      'width:100%!important;box-sizing:border-box!important;margin:16px 0!important;padding:13px 16px!important;' +
      'background:#fff!important;background-image:none!important;color:#052560!important;border:1.5px solid #052560!important;' +
      'border-radius:12px!important;font:inherit;font-size:16px!important;font-weight:700!important;line-height:1.4!important;' +
      'cursor:pointer;box-shadow:none!important;transform:none!important;-webkit-appearance:none;appearance:none}' +
    S + '::before,' + S + '::after{content:none!important}' +
    S + ':focus-visible{outline:3px solid #8FD9D2!important;outline-offset:2px}' +
    S + ' .mn-fac-arrow{display:inline-block;transition:transform .2s}' +
    S + '[aria-expanded="true"] .mn-fac-arrow{transform:rotate(180deg)}' +
    T + '{width:100%!important;border-collapse:collapse!important;margin:0 0 16px!important;font-size:15px!important;color:#1f2937!important}' +
    T + ' td{border:1px solid #E8ECEB!important;padding:10px 8px!important;text-align:center!important}' +
    T + ' tr:first-child td{background:#F3F7F7!important;color:#052560!important}';

  function clean(s) { return (s || '').replace(/\s+/g, ' ').replace(/^ | $/g, ''); }

  function tableAfter(h) {
    var x = h.nextElementSibling;
    if (!x) return null;
    if (x.tagName === 'TABLE') return x;
    /* بعض القوالب تغلّف الجدول بحاوية تمرير */
    var t = /^H[1-6]$/.test(x.tagName) ? null : x.querySelector('table');
    return t && clean(x.textContent) === clean(t.textContent) ? x : null;
  }

  function fold(h, box) {
    var t = box.tagName === 'TABLE' ? box : box.querySelector('table');
    t.classList.add(TB);
    if (!box.id) box.id = 'mn-fac-' + (++n);
    var b = d.createElement('button'), tx = d.createElement('span'), ar = d.createElement('span');
    b.type = 'button'; b.className = BTN;
    b.setAttribute('aria-controls', box.id);
    ar.className = 'mn-fac-arrow'; ar.setAttribute('aria-hidden', 'true'); ar.textContent = '▾';
    b.appendChild(tx); b.appendChild(ar);
    function set(open) {
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      tx.textContent = open ? 'إخفاء تفاصيل المرافق' : HEAD;
      box.classList[open ? 'remove' : 'add'](HIDE);
    }
    b.addEventListener('click', function (e) { e.preventDefault(); set(b.getAttribute('aria-expanded') !== 'true'); });
    b._h = h; b._box = box;
    h.parentNode.insertBefore(b, h);
    h.classList.add(HIDE);
    h._mnFac = b;
    set(false);
  }

  function run() {
    try {
      var i, j, bs = d.querySelectorAll(S), hs, hid, live = [], box;
      for (i = 0; i < bs.length; i++) {
        /* زر يتيم (المتجر أعاد رسم الوصف أو نسخه): نزيله */
        if (bs[i]._h && root.contains(bs[i]._h) && root.contains(bs[i]._box)) live.push(bs[i]);
        else bs[i].parentNode.removeChild(bs[i]);
      }
      /* أي عنصر مخفي لا يملكه زر حي: نظهره */
      hid = d.querySelectorAll('.' + HIDE);
      for (i = 0; i < hid.length; i++) {
        for (j = 0; j < live.length; j++) if (live[j]._h === hid[i] || live[j]._box === hid[i]) break;
        if (j === live.length) hid[i].classList.remove(HIDE);
      }
      hs = d.querySelectorAll('h2,h3,h4');
      for (i = 0; i < hs.length; i++) {
        if ((hs[i]._mnFac && live.indexOf(hs[i]._mnFac) > -1) || clean(hs[i].textContent) !== HEAD) continue;
        box = tableAfter(hs[i]);
        if (box) fold(hs[i], box);
      }
    } catch (e) { if (mo) mo.disconnect(); }
  }

  try {
    var st = d.createElement('style');
    st.id = 'mn-fac-css'; st.appendChild(d.createTextNode(css));
    (d.head || root).appendChild(st);
  } catch (e) { return; }
  run();
  d.addEventListener('DOMContentLoaded', run);
  if (window.MutationObserver) {
    mo = new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(run, 80); });
    mo.observe(root, { childList: true, subtree: true });
  }
  setTimeout(function () { run(); if (mo) mo.disconnect(); }, 20000);
})();

/* MN-PROGRESS-PCT 2026-12-29 (طلب عبدالله): زد يطبع «%» بلا رقم في بطاقة المشروع ما دام المبلغ صفراً.
   نحسب النسبة من المبلغين المكتوبين في البطاقة نفسها، لأي مشروع عليه شريط في كل المتجر.
   صفحة المشروع والمشاريع بلا شريط لا تتأثر. للإيقاف: احذف هذه الكتلة. */
(function(){try{
if(window.__mnPct)return;window.__mnPct=1;
function num(s){
  s=String(s||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[,٬\s]/g,'').replace('٫','.');
  return /^\d+(\.\d+)?$/.test(s)?parseFloat(s):NaN;
}
function label(c,t){
  var p=c/t*100+1e-9;
  if(c<=0)return '0%';
  if(p<0.1)return '<0.1%';
  return (p<10?Math.floor(p*10)/10:Math.floor(p))+'%';
}
function fix(w){
  var n=w.querySelector('.progress-numbers'),tr=w.querySelector('.progress'),b=tr&&tr.querySelector('.progress-bar');
  if(!n||!b)return;
  var v=n.querySelectorAll('.charity_price_wrapper');
  var c=v.length===2?num(v[0].textContent):NaN,t=v.length===2?num(v[1].textContent):NaN,key=c+'/'+t;
  if(w.getAttribute('data-mn-pct')===key)return;
  w.setAttribute('data-mn-pct',key);
  if(!(t>0&&c>=0)){if(b.textContent.trim()==='%')b.textContent='';return;}
  var p=Math.min(100,c/t*100),l=tr.querySelector('.mn-pct');
  b.textContent='';
  b.style.width=p+'%';
  b.style.minWidth=c>0?'4px':'0';
  if(!l){l=document.createElement('span');l.className='mn-pct';tr.appendChild(l);}
  tr.style.position='relative';
  l.setAttribute('dir','ltr');
  l.style.cssText='position:absolute;top:0;bottom:0;left:8px;display:flex;align-items:center;font-size:11px;font-weight:700;line-height:1;color:'+(p>85?'#fff':'#052560');
  l.textContent=label(c,t);
}
function run(){try{document.querySelectorAll('.progress-wrapper').forEach(fix);document.querySelectorAll(U).forEach(urgent)}catch(e){}}
var U=['2cb9788f-28fa-4975-87ff-fd54fbf4ee3a','12cc144f-c2cd-4362-a4ca-e898942de087','9f42fe61-6416-489b-a280-dfeeaf74e073','79c66c0e-c23d-472f-bb1b-658c16df37d7'].map(function(i){return '.donation-product-message-tag-open-permanent[data-donation-message-lang="ar"][data-donation-message-product-id="'+i+'"]'}).join(',');
function urgent(e){if(e.textContent.trim()==='فرصة دائمة')e.textContent='فرصة عاجلة'}
var P='.progress-numbers .collected-money-text',st=document.createElement('style');
st.textContent=P+'{color:#4B5563!important}'+P+' .charity_price_wrapper{color:#006B64!important;font-weight:700}'+P+'~.collected-money-text .charity_price_wrapper{color:#052560!important}';
st.textContent+=U+'{background-color:#DE2236!important;color:#fff!important}';
if(/^\/(ar|en)?\/?$/.test(location.pathname)){var R='.type_featured_collection:has([data-donation-message-product-id="2cb9788f-28fa-4975-87ff-fd54fbf4ee3a"]) .products';
st.textContent+='@media(max-width:767px){'+R+'{display:flex!important;flex-wrap:nowrap!important;justify-content:flex-start!important;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none}'+R+'::-webkit-scrollbar{display:none}'+R+'>.product{flex:0 0 84%!important;max-width:84%!important;scroll-snap-align:center}}';}
(document.head||document.documentElement).appendChild(st);
var tm=0;
function start(){
  run();
  new MutationObserver(function(){if(!tm)tm=setTimeout(function(){tm=0;run()},150)}).observe(document.body,{childList:true,subtree:true});
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
}catch(e){}})();
