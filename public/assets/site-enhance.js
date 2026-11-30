/* =====================================================================
   SITE-ENHANCE.JS — Unified Real-Website Runtime Engine
   Powers persistent cart/checkout/promo/wishlist, single-item detail
   switching, URL-aware search/filter/sort, persistent themes, smart
   forms & history, and role-specific interactive engines across all 67
   sample websites without breaking native styling.
   ===================================================================== */
(function () {
  'use strict';
  if (window.__SE_INIT__) return;
  window.__SE_INIT__ = true;

  const CFG = Object.assign({
    stt: 0,
    role: 'general',
    brand: document.title.replace(/^[^|]*\|\s*/, '').trim() || 'Website',
    listingPage: '',
    detailPage: 'chi-tiet.html',
    hasCart: false,
    freeShipAt: 500000,
    compact: false,
  }, window.__SITE_CFG || {});

  const NS = 'se_' + String(CFG.stt || '0').padStart(2, '0') + '_';
  const PAGE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  /* ---------- Utilities ---------- */
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.prototype.slice.call((el || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[-_/]+/g, ' ').replace(/\s+/g, ' ').trim();
  const fmtVND = (n) => Math.round(Number(n) || 0).toLocaleString('vi-VN') + '₫';

  function parseVND(v) {
    if (typeof v === 'number' && isFinite(v)) return v;
    const s = String(v || '').trim();
    if (!s) return 0;
    const ty = s.match(/(\d+(?:[.,]\d+)?)\s*(?:tỷ|ty)/i);
    if (ty) return Math.round(parseFloat(ty[1].replace(',', '.')) * 1e9);
    const tr = s.match(/(\d+(?:[.,]\d+)?)\s*(?:triệu|trieu|tr\b)/i);
    if (tr) return Math.round(parseFloat(tr[1].replace(',', '.')) * 1e6);
    const k = s.match(/(\d+(?:[.,]\d+)?)\s*k\b/i);
    if (k) return Math.round(parseFloat(k[1].replace(',', '.')) * 1e3);
    const m = s.match(/(\d{1,3}(?:[.,]\d{3})+|\d{4,})/);
    if (m) return parseInt(m[1].replace(/[.,]/g, ''), 10) || 0;
    const n = parseInt(s.replace(/[^\d]/g, ''), 10);
    return isFinite(n) ? n : 0;
  }

  function lsGet(key, fallback) {
    try {
      const raw = localStorage.getItem(NS + key);
      return raw != null ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }
  function lsSet(key, val) {
    try { localStorage.setItem(NS + key, JSON.stringify(val)); } catch {}
  }

  function genCode(prefix) {
    const d = new Date();
    const ymd = String(d.getFullYear()).slice(-2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    return '#' + prefix + '-' + ymd + '-' + Math.floor(1000 + Math.random() * 9000);
  }

  /* ---------- Toast ---------- */
  let toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'se-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
  }

  /* ---------- Unified Modal ---------- */
  let modalEl = null;
  function openModal(title, bodyHTML, opts) {
    if (!modalEl) {
      modalEl = document.createElement('div');
      modalEl.className = 'se-modal';
      modalEl.innerHTML = '<div class="se-modal-box"><button type="button" class="se-modal-x" aria-label="Đóng">✕</button><h3 id="seModalT"></h3><div id="seModalB"></div></div>';
      document.body.appendChild(modalEl);
      modalEl.addEventListener('click', (e) => { if (e.target === modalEl || e.target.closest('.se-modal-x')) closeModal(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modalEl.classList.contains('open')) closeModal(); });
    }
    const box = $('.se-modal-box', modalEl);
    box.classList.toggle('wide', !!(opts && opts.wide));
    $('#seModalT', modalEl).textContent = title || CFG.brand;
    $('#seModalB', modalEl).innerHTML = bodyHTML || '';
    modalEl.classList.add('open');
    return $('#seModalB', modalEl);
  }
  function closeModal() {
    if (modalEl) {
      modalEl.classList.remove('open');
      if (window.__sePlayerStop) window.__sePlayerStop();
    }
  }

  /* ---------- 1. Image Resilience & Motion Safety ---------- */
  function initImages() {
    if (CFG.compact) document.body.classList.add('se-compact');
    $$('.mv-reveal').forEach((el) => el.classList.add('mv-in'));
    $$('img.mv-img').forEach((img) => img.classList.add('mv-in'));

    // Auto-scale square/vertical brand logos so tiny Canva text stays crisp and readable
    const tagLogo = (img) => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0 && (img.naturalWidth / img.naturalHeight) <= 1.35) {
        img.dataset.logoShape = 'square';
      }
    };
    $$('header .logo-img, header .logo img').forEach((img) => {
      if (img.complete) tagLogo(img);
      else img.addEventListener('load', () => tagLogo(img), { once: true });
    });

    const fallbackSvg = (alt) => {
      const lbl = (alt || CFG.brand || 'Hình ảnh').slice(0, 32).replace(/[<>&"]/g, '');
      return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="800" height="500" fill="#eceff3"/><text x="400" y="255" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#6b7280">${lbl}</text></svg>`
      );
    };

    $$('img').forEach((img) => {
      if (img.id === 'qvImg' || img.id === 'quickImg' || img.closest('.modal')) return;
      img.addEventListener('error', function onErr() {
        if (img.dataset.seFallback) return;
        img.dataset.seFallback = '1';
        img.src = fallbackSvg(img.alt);
      });
    });

    // Gallery lightbox for project/interior/photo galleries
    const galImgs = $$('.gallery img, .gal img, .photo-grid img');
    if (galImgs.length && !$('.lb')) {
      const lb = document.createElement('div');
      lb.className = 'se-lb';
      lb.innerHTML = '<button type="button" class="se-modal-x" style="position:fixed;top:16px;right:18px" aria-label="Đóng">✕</button><img alt=""><div class="se-lb-cap"></div>';
      document.body.appendChild(lb);
      lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.se-modal-x')) lb.classList.remove('open'); });
      galImgs.forEach((im) => {
        if (im.closest('a, button')) return;
        im.style.cursor = 'zoom-in';
        im.addEventListener('click', () => {
          $('img', lb).src = im.src;
          $('.se-lb-cap', lb).textContent = im.alt || '';
          lb.classList.add('open');
        });
      });
    }
  }

  /* ---------- 2. Persistent Theme Tone Switcher ---------- */
  function initTonePersistence() {
    const orig = window.applyTone;
    if (typeof orig !== 'function') return;
    window.applyTone = function (i) {
      orig(i);
      lsSet('tone', i);
    };
    const saved = lsGet('tone', null);
    if (saved !== null && saved !== 0) {
      try { orig(saved); } catch {}
    }
  }

  /* ---------- 3. Single-Item Detail Switcher (#muc-1..N) ---------- */
  function initDetailSwitcher() {
    const mucs = $$('[id^="muc-"]').filter((el) => /^muc-\d+$/.test(el.id));
    if (mucs.length < 2) return;

    const items = mucs.map((el, i) => {
      const h = $('h1, h2, h3', el);
      const label = h ? h.textContent.trim().slice(0, 42) : ('Mục ' + (i + 1));
      return { id: el.id, el, label };
    });

    const bar = document.createElement('div');
    bar.className = 'se-muc-bar';
    bar.innerHTML = '<span class="se-muc-bar-label">Chọn mục:</span>' +
      items.map((it) => `<button type="button" class="se-muc-pill" data-muc="${it.id}">${esc(it.label)}</button>`).join('');

    const nav = document.createElement('div');
    nav.className = 'se-muc-nav';
    nav.innerHTML = '<button type="button" class="se-btn ghost sm" id="seMucPrev">← Mục trước</button><span id="seMucPos" style="font-size:13px;color:var(--muted,#666)"></span><button type="button" class="se-btn ghost sm" id="seMucNext">Mục tiếp theo →</button>';

    const firstParent = items[0].el.parentNode;
    firstParent.insertBefore(bar, items[0].el);
    items[items.length - 1].el.insertAdjacentElement('afterend', nav);

    let activeIdx = 0;
    function showMuc(targetId, doScroll) {
      let idx = items.findIndex((x) => x.id === targetId);
      if (idx < 0) idx = 0;
      activeIdx = idx;
      items.forEach((it, i) => it.el.classList.toggle('se-muc-hidden', i !== idx));
      $$('.se-muc-pill', bar).forEach((b, i) => b.classList.toggle('on', i === idx));
      $('#seMucPos', nav).textContent = `${idx + 1} / ${items.length} · ${items[idx].label}`;
      $('#seMucPrev', nav).disabled = idx === 0;
      $('#seMucNext', nav).disabled = idx === items.length - 1;
      if (doScroll) {
        const y = bar.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
      document.dispatchEvent(new CustomEvent('se:muc-change', { detail: items[idx] }));
    }

    bar.addEventListener('click', (e) => {
      const b = e.target.closest('[data-muc]');
      if (!b) return;
      const id = b.getAttribute('data-muc');
      history.replaceState(null, '', '#' + id);
      showMuc(id, true);
    });
    $('#seMucPrev', nav).addEventListener('click', () => {
      if (activeIdx > 0) {
        const id = items[activeIdx - 1].id;
        history.replaceState(null, '', '#' + id);
        showMuc(id, true);
      }
    });
    $('#seMucNext', nav).addEventListener('click', () => {
      if (activeIdx < items.length - 1) {
        const id = items[activeIdx + 1].id;
        history.replaceState(null, '', '#' + id);
        showMuc(id, true);
      }
    });

    const params = new URLSearchParams(location.search);
    const initId = (location.hash && /^#muc-\d+$/.test(location.hash)) ? location.hash.slice(1)
      : (params.get('item') ? ('muc-' + params.get('item').replace(/^muc-/, '')) : items[0].id);
    showMuc(initId, false);

    window.addEventListener('hashchange', () => {
      if (/^#muc-\d+$/.test(location.hash)) showMuc(location.hash.slice(1), true);
    });
    // Intercept same-page #muc-N links
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href*="#muc-"]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const hashPart = href.slice(href.indexOf('#') + 1);
      if (/^muc-\d+$/.test(hashPart) && (href.startsWith('#') || href.split('#')[0].toLowerCase() === PAGE)) {
        e.preventDefault();
        history.replaceState(null, '', '#' + hashPart);
        showMuc(hashPart, true);
      }
    });
  }

  /* ---------- 4. Pagination for Ultra-Long Stacked Lists (e.g. 58-Alchemists bai-1..22) ---------- */
  function initLongListPager() {
    const bais = $$('[id^="bai-"]').filter((el) => /^bai-\d+$/.test(el.id));
    if (bais.length < 8) return;
    const perPage = 6;
    let cur = 1;
    const totalPages = Math.ceil(bais.length / perPage);
    const pager = document.createElement('div');
    pager.className = 'se-pager';
    bais[bais.length - 1].insertAdjacentElement('afterend', pager);

    function render(p) {
      cur = Math.max(1, Math.min(totalPages, p));
      bais.forEach((el, i) => {
        const show = i >= (cur - 1) * perPage && i < cur * perPage;
        el.classList.toggle('se-paged-hidden', !show);
      });
      pager.innerHTML = `<button type="button" data-p="${cur - 1}" ${cur === 1 ? 'disabled' : ''}>← Trước</button>` +
        Array.from({ length: totalPages }, (_, i) => `<button type="button" data-p="${i + 1}" class="${i + 1 === cur ? 'on' : ''}">${i + 1}</button>`).join('') +
        `<button type="button" data-p="${cur + 1}" ${cur === totalPages ? 'disabled' : ''}>Sau →</button>`;
    }
    pager.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-p]');
      if (!b || b.disabled) return;
      render(+b.dataset.p);
      window.scrollTo({ top: Math.max(0, bais[0].parentElement.offsetTop - 90), behavior: 'smooth' });
    });
    render(1);
  }

  /* ---------- 5. Persistent Cart, Promo, Variant Price & Wishlist ---------- */
  const PROMOS = {
    GIAM10: { pct: 10, label: 'Giảm 10% toàn đơn' },
    WELCOME15: { pct: 15, label: 'Giảm 15% khách hàng mới' },
    NGON20: { pct: 20, label: 'Giảm 20% đơn đồ ăn' },
    FREESHIP: { pct: 0, freeShip: true, label: 'Miễn phí vận chuyển' },
  };

  function getCart() { return lsGet('cart', []); }
  function saveCart(list) { lsSet('cart', list); }
  function getWish() { return lsGet('wish', []); }
  function saveWish(list) { lsSet('wish', list); }

  function initCartAndWishlist() {
    const needsCart = CFG.hasCart || CFG.role === 'shop' || CFG.role === 'food' || CFG.role === 'spa' ||
      !!$('#cartDrawer') || typeof window.addCart === 'function' || typeof window.addToCart === 'function' ||
      CFG.stt === 16 || CFG.stt === 17;
    if (!needsCart) return;

    let promoCode = lsGet('promo', '');
    let drawer = $('#cartDrawer');

    // Clear legacy template-only in-memory cart array on initial boot so persistent localStorage cart is the single source of truth
    try { localStorage.removeItem('rosavo_cart'); } catch {}
    if (Array.isArray(window.cart)) window.cart.length = 0;

    // Inject cart drawer + FAB if site is shop/food/merch and doesn't have one
    if (!drawer && (CFG.role === 'shop' || CFG.role === 'food' || CFG.stt === 16 || CFG.stt === 17)) {
      drawer = document.createElement('div');
      drawer.id = 'cartDrawer';
      drawer.className = 'se-cart-drawer';
      drawer.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <h3 style="margin:0">Giỏ hàng</h3>
          <button type="button" class="se-modal-x" style="position:static" onclick="closeCart()" aria-label="Đóng">✕</button>
        </div>
        <div id="cartItems"><p>Giỏ đang trống.</p></div>
        <p style="margin-top:12px">Tổng cộng: <b id="cartTotal">0₫</b></p>
        <form data-demo class="se-cart-checkout" style="margin-top:12px">
          <div class="se-field"><label>Họ tên người nhận</label><input required placeholder="Nguyễn Văn A"></div>
          <div class="se-field"><label>Số điện thoại</label><input type="tel" required placeholder="09xx xxx xxx"></div>
          <div class="se-field"><label>Địa chỉ giao hàng</label><input required placeholder="Số nhà, đường, quận/huyện"></div>
          <div class="se-field"><label>Thanh toán</label><select><option>Thanh toán khi nhận hàng (COD)</option><option>Chuyển khoản ngân hàng</option><option>Ví MoMo / ZaloPay</option></select></div>
          <button class="se-btn" type="submit" style="width:100%">Đặt hàng ngay</button>
          <p class="form-ok"></p>
        </form>`;
      document.body.appendChild(drawer);

      if (!$('.cart-fab') && !$('.se-cart-fab-injected')) {
        const fab = document.createElement('button');
        fab.type = 'button';
        fab.className = 'se-cart-fab-injected';
        fab.innerHTML = '🛒 Giỏ hàng (<span id="cartCount">0</span>)';
        fab.addEventListener('click', () => openCartDrawer());
        document.body.appendChild(fab);
      }
    }

    // Ensure promo bar & free-shipping progress inside drawer
    if (drawer && !$('.se-promo-wrap', drawer)) {
      const wrap = document.createElement('div');
      wrap.className = 'se-promo-wrap';
      wrap.innerHTML = `
        <div class="se-ship-bar" id="seShipBar"></div>
        <div class="se-promo-row">
          <input type="text" id="sePromoIn" placeholder="Mã giảm giá (GIAM10, WELCOME15...)" value="${esc(promoCode)}">
          <button type="button" id="sePromoBtn">Áp dụng</button>
        </div>
        <div id="sePromoMsg" style="font-size:12px;color:var(--primary-dark,var(--primary,#111));min-height:16px"></div>`;
      const itemsBox = $('#cartItems', drawer) || $('.cart-items', drawer);
      if (itemsBox) itemsBox.insertAdjacentElement('afterend', wrap);
      else drawer.appendChild(wrap);

      $('#sePromoBtn', wrap).addEventListener('click', () => {
        const code = ($('#sePromoIn', wrap).value || '').trim().toUpperCase();
        if (!code) {
          promoCode = '';
          lsSet('promo', '');
          $('#sePromoMsg', wrap).textContent = '';
          renderAllCart();
          return;
        }
        if (PROMOS[code]) {
          promoCode = code;
          lsSet('promo', code);
          $('#sePromoMsg', wrap).textContent = '✓ Đã áp mã ' + code + ': ' + PROMOS[code].label;
          toast('Áp dụng mã ' + code + ' thành công!');
        } else {
          $('#sePromoMsg', wrap).textContent = 'Mã chưa đúng. Thử: GIAM10, WELCOME15 hoặc FREESHIP.';
        }
        renderAllCart();
      });
    }

    function openCartDrawer() {
      if (drawer) drawer.classList.add('open');
      const ov = $('#cartOverlay, .cart-overlay');
      if (ov) ov.classList.add('open');
    }
    function closeCartDrawer() {
      if (drawer) drawer.classList.remove('open');
      const ov = $('#cartOverlay, .cart-overlay');
      if (ov) ov.classList.remove('open');
    }

    function addItem(name, rawPrice, qty) {
      let price = parseVND(rawPrice);
      let finalName = String(name || 'Sản phẩm').trim();

      // Check active variant / size selection strictly on detail pages
      if (PAGE === CFG.detailPage) {
        const activeSection = $$('[id^="muc-"]').find((s) => !s.classList.contains('se-muc-hidden')) || document;
        const activeSw = $('.var-sw.on, .size.on, .swatch.on', activeSection);
        if (activeSw && !finalName.includes(activeSw.textContent.trim())) {
          const vTxt = (activeSw.getAttribute('data-label') || activeSw.textContent || '').trim();
          if (vTxt && vTxt.length < 28 && !/^tất cả/i.test(vTxt)) finalName += ' (' + vTxt + ')';
        }
        const volSel = $('aside select, .detail select, .box select', activeSection);
        if (volSel && volSel.selectedOptions && volSel.selectedOptions[0]) {
          const optTxt = volSel.selectedOptions[0].textContent || '';
          const optPrice = parseVND(optTxt);
          if (optPrice > 0 && /₫|đ/i.test(optTxt)) price = optPrice;
        }
      }

      if (!price) price = 150000;
      const list = getCart();
      const addQty = Math.max(1, Number(qty) || 1);
      const found = list.find((x) => x.name === finalName);
      if (found) found.qty += addQty;
      else list.push({ name: finalName, price, qty: addQty });
      saveCart(list);
      renderAllCart();
      toast(`Đã thêm "${finalName}" vào giỏ`);
      openCartDrawer();
    }

    function stepItem(idx, delta) {
      const list = getCart();
      if (!list[idx]) return;
      list[idx].qty += delta;
      if (list[idx].qty <= 0) list.splice(idx, 1);
      saveCart(list);
      renderAllCart();
    }
    function removeItem(idx) {
      const list = getCart();
      list.splice(idx, 1);
      saveCart(list);
      renderAllCart();
    }

    function renderAllCart() {
      const list = getCart();
      // Drain any items pushed directly to global window.cart by native QuickView / detail scripts (e.g. 50-Medizin, 52-Medik, 07-Freshio)
      if (Array.isArray(window.cart) && window.cart.length > 0) {
        const drained = window.cart.splice(0, window.cart.length);
        let lastAdded = '';
        drained.forEach((it) => {
          if (!it || typeof it !== 'object') return;
          const nm = String(it.name || it.n || 'Sản phẩm').trim();
          const pr = parseVND(it.price != null ? it.price : it.p) || 150000;
          const qt = Math.max(1, Number(it.qty != null ? it.qty : it.q) || 1);
          const found = list.find((x) => x.name === nm);
          if (found) found.qty += qt;
          else list.push({ name: nm, price: pr, qty: qt });
          lastAdded = nm;
        });
        saveCart(list);
        if (lastAdded) toast(`Đã thêm "${lastAdded}" vào giỏ`);
      }

      const totalQty = list.reduce((s, x) => s + (x.qty || 1), 0);
      const subtotal = list.reduce((s, x) => s + (x.price || 0) * (x.qty || 1), 0);
      const promo = promoCode ? PROMOS[promoCode] : null;
      const disc = promo && promo.pct ? Math.round(subtotal * promo.pct / 100) : 0;
      const shipFree = subtotal === 0 || subtotal >= CFG.freeShipAt || (promo && promo.freeShip);
      const shipFee = shipFree ? 0 : (CFG.role === 'food' ? 15000 : 30000);
      const grand = Math.max(0, subtotal - disc) + shipFee;

      // Sync every possible cart count element across all 67 templates
      $$('#cartCount, #cCount, #cartBadge, #hdCartCount, #bnCartCount, #cartCountM, .cart-count, .cbadge, [data-cart-count]').forEach((el) => { el.textContent = String(totalQty); });
      // Also update Partdo-style "0Giỏ hàng" badge spans
      $$('a[data-se-cart] span, button[onclick*="openCart"] .hd-badge, button[onclick*="toggleCart"] .bdg').forEach((el) => { el.textContent = String(totalQty); });

      const itemsEl = $('#cartItems') || (drawer && $('.cart-items', drawer));
      if (itemsEl) {
        if (!list.length) {
          itemsEl.innerHTML = '<p style="color:var(--muted,#666);padding:8px 0">Giỏ hàng đang trống. Chọn sản phẩm bạn thích để thêm vào giỏ nhé!</p>';
        } else {
          itemsEl.innerHTML = list.map((x, i) => `
            <div class="se-ci-row">
              <div class="se-ci-info">
                <span class="se-ci-name">${esc(x.name)}</span>
                <span class="se-ci-price">${fmtVND(x.price)} × ${x.qty} = <b>${fmtVND(x.price * x.qty)}</b></span>
              </div>
              <div class="se-qty">
                <button type="button" data-se-step="-1" data-i="${i}" aria-label="Giảm">−</button>
                <span>${x.qty}</span>
                <button type="button" data-se-step="1" data-i="${i}" aria-label="Tăng">+</button>
              </div>
              <button type="button" class="se-ci-del" data-se-del="${i}" aria-label="Xóa">✕</button>
            </div>`).join('');
        }
      }

      const shipBar = $('#seShipBar');
      if (shipBar) {
        if (!list.length) {
          shipBar.style.display = 'none';
        } else {
          shipBar.style.display = 'block';
          const pct = Math.min(100, Math.round((subtotal / CFG.freeShipAt) * 100));
          const remain = Math.max(0, CFG.freeShipAt - subtotal);
          shipBar.innerHTML = shipFree
            ? `✓ Đơn hàng được <b>Miễn phí vận chuyển</b>${disc ? ` · Đã giảm <b>${fmtVND(disc)}</b>` : ''}<div class="se-ship-track"><i style="width:100%"></i></div>`
            : `Mua thêm <b>${fmtVND(remain)}</b> để được Miễn phí vận chuyển (phí hiện tại ${fmtVND(shipFee)})<div class="se-ship-track"><i style="width:${pct}%"></i></div>`;
        }
      }

      $$('#cartTotal, #cTotal').forEach((el) => {
        el.textContent = fmtVND(grand) + (disc ? ` (đã giảm ${fmtVND(disc)})` : '');
      });
      $$('#hdCartTotal').forEach((el) => {
        el.textContent = fmtVND(grand);
      });
    }

    // Event delegation inside cart drawer for +/- and delete
    if (drawer) {
      drawer.addEventListener('click', (e) => {
        const st = e.target.closest('[data-se-step]');
        if (st) { stepItem(+st.dataset.i, +st.dataset.seStep); return; }
        const dl = e.target.closest('[data-se-del]');
        if (dl) { removeItem(+dl.dataset.seDel); return; }
      });
    }

    // Override global cart functions cleanly
    window.addCart = (n, p, q) => addItem(n, p, q);
    window.addToCart = (n, p, q) => addItem(n, p, q);
    window.addCartQty = () => {
      const q = Math.max(1, parseInt($('#qtyInput')?.value || '1', 10) || 1);
      const nm = ($('aside .box h4, .sec-t h1, h1')?.textContent || 'Hộp rau củ tổng hợp 1kg').trim();
      const pr = parseVND($('aside .box .price, .price')?.textContent) || 89000;
      addItem(nm, pr, q);
    };
    window.removeFromCart = (i) => removeItem(i);
    window.renderCart = () => renderAllCart();
    window.openCart = () => openCartDrawer();
    window.closeCart = () => closeCartDrawer();
    window.toggleCart = (open) => {
      if (typeof open === 'boolean') open ? openCartDrawer() : closeCartDrawer();
      else if (drawer) drawer.classList.toggle('open');
    };

    // Handle non-form cart drawer checkouts (50-Medizin, 51-Xmedcar, 52-Medik, 53-MediCenter, 67-Rosavo, 68-Suha)
    function performDrawerCheckout() {
      const cart = getCart();
      if (!cart.length) {
        toast('Giỏ hàng đang trống — vui lòng chọn sản phẩm trước!');
        return;
      }
      const reqInputs = drawer ? $$('input[required]', drawer).filter((i) => i.id !== 'sePromoIn') : [];
      for (const inp of reqInputs) {
        if (!inp.value.trim()) {
          if (typeof inp.reportValidity === 'function') inp.reportValidity();
          else inp.focus();
          toast('Vui lòng nhập đầy đủ Họ tên và Số điện thoại nhận hàng!');
          return;
        }
      }
      const fields = {};
      if (drawer) {
        $$('input, select, textarea', drawer).forEach((el) => {
          if (el.id === 'sePromoIn' || el.type === 'submit' || el.type === 'button') return;
          const lbl = el.getAttribute('aria-label') || el.placeholder || el.name || 'Thông tin';
          if (el.value.trim()) fields[lbl] = el.value.trim();
        });
      }
      const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
      const code = genCode('DH');
      const orders = lsGet('orders', []);
      orders.unshift({ code, items: cart, total, customer: fields, status: 'Đã xác nhận', at: new Date().toLocaleString('vi-VN') });
      lsSet('orders', orders.slice(0, 20));
      saveCart([]);
      if (Array.isArray(window.cart)) window.cart.length = 0;
      renderAllCart();
      reqInputs.forEach((inp) => { inp.value = ''; });
      if (drawer) {
        let ok = $('#cartOk, .form-ok', drawer);
        if (!ok) {
          ok = document.createElement('div');
          ok.className = 'form-ok se-receipt';
          const foot = $('.cd-foot, .cform', drawer) || drawer;
          foot.appendChild(ok);
        }
        ok.innerHTML = `✓ Đặt hàng thành công! Mã đơn: <b>${code}</b> · Tổng: <b>${fmtVND(total)}</b>. ${esc(CFG.brand)} sẽ liên hệ xác nhận trong 15 phút.`;
        ok.style.display = 'block';
      }
      toast('Đặt hàng thành công! ' + code);
    }
    window.checkoutDemo = () => performDrawerCheckout();
    if (drawer && !$('form', drawer)) {
      $$('button', drawer).forEach((b) => {
        if (/thanh toán|đặt hàng|đặt lịch/i.test(b.textContent) && b.id !== 'sePromoBtn') {
          b.removeAttribute('onclick');
          b.addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            performDrawerCheckout();
          });
        }
      });
    }
    window.appAdd = function (name) {
      // Find price from clicked button's card if available
      let price = 65000;
      const cards = $$('.card, .row, .detail, [id^="muc-"]');
      for (const c of cards) {
        if (c.textContent && c.textContent.includes(name)) {
          const pEl = $('.price, .pr', c);
          if (pEl) { const pv = parseVND(pEl.textContent); if (pv > 0) { price = pv; break; } }
        }
      }
      addItem(name, price, 1);
    };

    // Delegate [data-add], [data-add-cart], [data-add-dish], .add-cart buttons (25/50/51/52/64)
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add], [data-add-cart], [data-add-dish], .add-cart');
      if (!btn || btn.getAttribute('onclick')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const card = btn.closest('.card, .p-card, .mini-card, .prod, .detail, .row, article, section');
      const name = btn.getAttribute('data-add-dish') || btn.getAttribute('data-name') || btn.getAttribute('data-add') ||
        (card && $('h3, h2, h4, b', card) ? $('h3, h2, h4, b', card).textContent.trim() : 'Sản phẩm');
      const price = parseVND(btn.getAttribute('data-price') || (card && $('.price, .pr', card) ? $('.price, .pr', card).textContent : 0)) || 120000;
      addItem(name, price, 1);
    }, true);

    // Ensure product cards without ANY existing CTA button still have a clean "Thêm vào giỏ" action
    if (CFG.role === 'shop' || CFG.stt === 17 || CFG.stt === 16) {
      $$('.card, .p-card, .prod').forEach((card) => {
        const priceEl = $('.price', card);
        if (!priceEl) return;
        const already = $('button[onclick*="addCart"], button[onclick*="addToCart"], [data-add], [data-add-cart], .add-cart, a.btn, button.btn, .pactions', card);
        if (already) return;
        // Skip membership/pricing plan cards
        if (card.classList.contains('price-card') || /\/ tháng|\/ năm|\/m²/i.test(priceEl.textContent)) return;
        const h = $('h3, h4, b', card);
        if (!h) return;
        const name = h.textContent.trim();
        const price = parseVND(priceEl.textContent);
        if (!price || price < 10000) return;
        const body = $('.b, .cb', card) || card;
        const wrap = document.createElement('p');
        wrap.style.marginTop = '10px';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn';
        btn.textContent = 'Thêm vào giỏ';
        btn.addEventListener('click', (ev) => { ev.preventDefault(); addItem(name, price, 1); });
        wrap.appendChild(btn);
        body.appendChild(wrap);
      });
    }

    // Wire variant buttons (.var-sw) & volume/size <select> on detail pages to update displayed price live
    $$('.var-sw').forEach((btn) => {
      btn.addEventListener('click', () => {
        const grp = btn.parentElement;
        if (grp) $$('.var-sw', grp).forEach((x) => x.classList.remove('on'));
        btn.classList.add('on');
        toast('Đã chọn phiên bản: ' + btn.textContent.trim());
      });
    });
    $$('aside select, .detail select, .box select').forEach((sel) => {
      const opts = Array.from(sel.options || []).map((o) => o.textContent);
      if (opts.some((t) => /₫|đ/i.test(t))) {
        sel.addEventListener('change', () => {
          const optTxt = sel.selectedOptions[0]?.textContent || '';
          const np = parseVND(optTxt);
          const box = sel.closest('.box, .detail, section');
          const pr = box && $('.price', box);
          if (np > 0 && pr) {
            const old = $('.price-old', pr);
            pr.innerHTML = fmtVND(np) + (old ? old.outerHTML : '');
          }
        });
      }
    });

    // Detail Page Circular Quantity Stepper (- 1 +) + Live-Price Pill CTA (inspired by Dribbble product sheet)
    if (PAGE === CFG.detailPage || PAGE === 'chi-tiet.html') {
      $$('section[id^="muc-"], div[id^="muc-"], .detail, .prod-detail, .detail-grid').forEach((sec) => {
        if ($('.se-detail-buy', sec)) return;
        const btn = $$('button[onclick*="addCart"], button[onclick*="addToCart"], button.add-cart, button[data-add], button[data-add-cart]', sec)
          .find((b) => !b.closest('.card, .p-card, .mini, .mini-card, .l6-bundle, .l6-rel, .phone'));
        if (!btn) return;
        const prEl = $('.price, .pr, .p-price b', sec);
        const hEl = $('h1, h2, h3', sec);
        const rawOn = btn.getAttribute('onclick') || '';
        const om = rawOn.match(/add(?:To)?Cart\(\s*['"]([^'"]+)['"]\s*,\s*([^)]+)\)/i);
        const itemName = (om && om[1]) || btn.getAttribute('data-name') || btn.getAttribute('data-add') || (hEl ? hEl.textContent.trim() : CFG.brand);
        let unitPrice = parseVND((om && om[2]) || btn.getAttribute('data-price') || (prEl ? prEl.textContent : 0));
        if (!unitPrice || unitPrice < 1000) return;

        // Hide any pre-existing native quantity stepper inside this detail block so there are zero duplicate steppers
        $$('.qty-row, .qtyrow', sec).forEach((qRow) => { qRow.style.display = 'none'; });
        sec.dataset.seName = itemName;
        sec.dataset.sePrice = String(unitPrice);

        let qty = 1;
        const buyRow = document.createElement('div');
        buyRow.className = 'se-detail-buy';
        buyRow.innerHTML = `<div class="se-step-wrap" aria-label="Chọn số lượng"><button type="button" class="se-step-btn" data-d="-1" aria-label="Giảm">−</button><span class="se-step-val">1</span><button type="button" class="se-step-btn" data-d="1" aria-label="Tăng">+</button></div>`;

        const hostP = btn.parentElement && btn.parentElement.tagName === 'P' && btn.parentElement.children.length === 1 ? btn.parentElement : null;
        if (hostP) hostP.replaceWith(buyRow);
        else btn.insertAdjacentElement('beforebegin', buyRow);

        btn.removeAttribute('onclick');
        btn.classList.add('se-live-cta');
        buyRow.appendChild(btn);

        const valEl = $('.se-step-val', buyRow);
        const syncCta = () => {
          const liveP = prEl ? parseVND(prEl.textContent) : 0;
          if (liveP >= 1000) unitPrice = liveP;
          sec.dataset.sePrice = String(unitPrice);
          valEl.textContent = String(qty);
          btn.textContent = `Thêm vào giỏ · ${fmtVND(unitPrice * qty)}`;
        };
        $$('.se-step-btn', buyRow).forEach((sb) => {
          sb.addEventListener('click', () => {
            qty = Math.max(1, Math.min(20, qty + (+sb.dataset.d)));
            syncCta();
          });
        });
        $$('select', sec).forEach((sel) => sel.addEventListener('change', () => setTimeout(syncCta, 30)));
        btn.addEventListener('click', (ev) => {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          syncCta();
          addItem(itemName, unitPrice, qty);
        }, true);
        syncCta();
      });

      // Sync sticky mobile bottom buyBar (#buyBar on 68-Suha chi-tiet.html) with the currently active #muc-N section
      const buyBar = $('#buyBar');
      if (buyBar) {
        ['bbAdd', 'bbBuy'].forEach((id) => {
          const bbBtn = $('#' + id, buyBar);
          if (!bbBtn) return;
          bbBtn.addEventListener('click', (ev) => {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            const activeSec = $$('[id^="muc-"]').find((s) => !s.classList.contains('se-muc-hidden')) || $('[id^="muc-1"]');
            const nm = activeSec?.dataset.seName || ($('h2, h1', activeSec)?.textContent || '').trim() || CFG.brand;
            const pr = parseVND(activeSec?.dataset.sePrice || $('.p-price b, .price', activeSec)?.textContent) || 349000;
            const q = Math.max(1, parseInt($('#bbQty', buyBar)?.textContent || '1', 10) || 1);
            addItem(nm, pr, q);
            if (id === 'bbAdd') closeCartDrawer();
          }, true);
        });
      }
    }

    // Wishlist engine (persistent + real drawer/modal across all templates)
    function syncWishUI() {
      const w = getWish();
      $$('.hd-badge, #favCount, #wishCount, [data-wish-count]').forEach((b) => {
        if (b.id === 'cartCount') return;
        b.textContent = String(w.length);
      });
      $$('.wish-btn, .favbtn, .wish-tgl, [data-mt-wish], [aria-label*="Yêu thích"]').forEach((btn) => {
        const card = btn.closest('.card, .p-card, .pcard, .mini-card, article, .hero-grid, .detail');
        const name = (btn.getAttribute('data-name') || (card && $('h3, h4, h1, b', card) ? $('h3, h4, h1, b', card).textContent : '') || '').trim();
        if (name) btn.classList.toggle('on', w.some((x) => x.name === name));
      });
    }
    window.toggleWish = function (btn) {
      const card = btn && btn.closest ? btn.closest('.card, .p-card, .pcard, .mini-card, article, .hero-grid, .detail') : null;
      const name = (btn?.getAttribute?.('data-name') || (card && $('h3, h4, h1, b', card) ? $('h3, h4, h1, b', card).textContent.trim() : '') || '').replace(/^Yêu thích\s+/i, '').trim() || CFG.brand;
      const price = card && $('.price, .pnew', card) ? parseVND($('.price, .pnew', card).textContent) : 0;
      const w = getWish();
      const i = w.findIndex((x) => x.name === name);
      if (i >= 0) { w.splice(i, 1); toast('Đã bỏ khỏi danh sách yêu thích'); }
      else { w.push({ name, price }); toast('Đã lưu "' + name + '" vào yêu thích'); }
      saveWish(w);
      syncWishUI();
    };
    // Capture-phase delegation for card wishlist buttons without inline onclick="toggleWish(this)" (26, 28, 30, 31, 50, 52)
    document.addEventListener('click', (e) => {
      const wb = e.target.closest('.wish-btn, .favbtn, .wish-tgl, [data-mt-wish]');
      if (!wb || wb.getAttribute('onclick')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      window.toggleWish(wb);
    }, true);
    $$('a[aria-label*="yêu thích" i], button[aria-label*="yêu thích" i], .hdact, .hd-ic, #wishBtn').forEach((el) => {
      if (!/yêu thích/i.test((el.getAttribute('aria-label') || '') + ' ' + el.textContent)) return;
      if (el.classList.contains('wish-btn') || el.classList.contains('favbtn') || el.classList.contains('wish-tgl')) return;
      el.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        const w = getWish();
        const html = w.length
          ? w.map((x, i) => `<div class="se-ci-row"><div class="se-ci-info"><span class="se-ci-name">${esc(x.name)}</span>${x.price ? `<span class="se-ci-price">${fmtVND(x.price)}</span>` : ''}</div><button type="button" class="se-btn sm" data-wadd="${i}">Thêm giỏ</button><button type="button" class="se-ci-del" data-wdel="${i}">✕</button></div>`).join('')
          : '<p style="color:var(--muted,#666)">Chưa có sản phẩm yêu thích nào. Hãy bấm biểu tượng trái tim trên sản phẩm để lưu lại nhé.</p>';
        const box = openModal('Danh sách yêu thích (' + w.length + ')', html);
        box.addEventListener('click', (ev) => {
          const a = ev.target.closest('[data-wadd]');
          if (a) { const item = getWish()[+a.dataset.wadd]; if (item) { closeModal(); addItem(item.name, item.price || 150000, 1); } }
          const d = ev.target.closest('[data-wdel]');
          if (d) { const nw = getWish(); nw.splice(+d.dataset.wdel, 1); saveWish(nw); syncWishUI(); closeModal(); toast('Đã xóa khỏi yêu thích'); }
        });
      }, true);
    });

    // Upgrade QuickView modal so it also has working "Thêm vào giỏ"
    const origQV = window.quickView;
    if (typeof origQV === 'function') {
      window.quickView = function (name, desc, img) {
        origQV(name, desc, img);
        const qv = $('#qvModal');
        if (qv && !$('.se-qv-add', qv) && (CFG.role === 'shop' || CFG.role === 'food')) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn se-qv-add';
          b.style.marginRight = '8px';
          b.textContent = 'Thêm vào giỏ';
          b.addEventListener('click', () => {
            qv.classList.remove('open');
            const title = $('#qvTitle')?.textContent || name;
            addItem(title, 450000, 1);
          });
          const link = $('a.btn', qv);
          if (link) link.insertAdjacentElement('beforebegin', b);
        }
      };
    }

    renderAllCart();
    syncWishUI();
  }

  /* ---------- 6. Smart Forms + Order/Booking History ---------- */
  function initSmartForms() {
    document.addEventListener('submit', (e) => {
      const form = e.target;
      if (!(form instanceof HTMLFormElement)) return;
      // Let real GET navigation search forms submit normally (we handle ?q= on target)
      const act = (form.getAttribute('action') || '').trim();
      if (act && /\.html/i.test(act) && !form.hasAttribute('data-demo')) return;

      e.preventDefault();
      e.stopImmediatePropagation();

      // Special: Header search form (with optional category <select class="hs-cat">)
      const searchIn = $('input[type="search"]', form);
      if (searchIn && !form.closest('#cartDrawer') && !$('input[type="email"], input[type="tel"]', form)) {
        const q = searchIn.value.trim();
        const catSel = $('select', form);
        const cat = (catSel && catSel.value && !/^tất cả/i.test(catSel.value.trim())) ? catSel.value.trim() : '';
        if (CFG.listingPage && PAGE !== CFG.listingPage.toLowerCase()) {
          const sp = new URLSearchParams();
          if (q) sp.set('q', q);
          if (cat) sp.set('cat', cat);
          location.href = CFG.listingPage + (sp.toString() ? '?' + sp.toString() : '');
          return;
        }
        const tbIn = $('.se-toolbar input[type="search"]');
        const tbCat = $('.se-toolbar select#seListCat');
        if (tbCat && cat) {
          const matchOpt = Array.from(tbCat.options).find((o) => norm(o.value) === norm(cat) || norm(o.value).includes(norm(cat)));
          if (matchOpt) { tbCat.value = matchOpt.value; tbCat.dispatchEvent(new Event('change')); }
        }
        if (tbIn) { tbIn.value = q || cat; tbIn.dispatchEvent(new Event('input')); }
        return;
      }

      // Collect field values
      const fields = {};
      $$('input, select, textarea', form).forEach((el) => {
        if (el.type === 'submit' || el.type === 'button') return;
        const lbl = el.getAttribute('aria-label') || el.placeholder || el.name || el.id || 'Thông tin';
        if (el.value) fields[lbl] = el.value;
      });

      const isCartForm = !!form.closest('#cartDrawer, .se-cart-drawer');
      const isNewsletter = !!$('input[type="email"]', form) && $$('input, select, textarea', form).length <= 2;
      const isDonate = !!$('#donateAmount', form) || /quyên góp|ủng hộ/i.test(form.textContent);
      const isTaxi = CFG.role === 'taxi' && /điểm đón|tìm tài xế/i.test(form.textContent);
      const isBooking = form.classList.contains('bookbar') || /nhận phòng|đặt phòng|tìm phòng/i.test(form.textContent);

      // Donate live progress bar update
      if (isDonate) {
        const amt = parseVND($('#customAmount', form)?.value || $('#donateAmount', form)?.value || 200000) || 200000;
        const donor = ($('input[placeholder*="tên" i], input[aria-label*="tên" i]', form)?.value || 'Nhà hảo tâm ẩn danh').trim();
        const code = genCode('QG');
        const list = lsGet('donations', []);
        list.unshift({ code, donor, amt, at: new Date().toLocaleString('vi-VN') });
        lsSet('donations', list.slice(0, 30));
        document.dispatchEvent(new CustomEvent('se:donated', { detail: { code, donor, amt } }));
        showFormResult(form, `✓ Cảm ơn <b>${esc(donor)}</b> đã quyên góp <b>${fmtVND(amt)}</b>! Mã biên nhận: <b>${code}</b>. Tiến độ quỹ đã được cập nhật.`);
        toast('Cảm ơn tấm lòng của bạn! ' + code);
        form.reset();
        return;
      }

      // Taxi booking handled by taxi engine
      if (isTaxi) {
        document.dispatchEvent(new CustomEvent('se:taxi-book', { detail: { form, fields } }));
        return;
      }

      // Hotel/Resort search bar on listing page filters rooms & computes nights
      if (isBooking && form.classList.contains('bookbar')) {
        document.dispatchEvent(new CustomEvent('se:hotel-search', { detail: { form, fields } }));
        return;
      }

      // Cart Checkout
      if (isCartForm) {
        const cart = getCart();
        if (!cart.length) {
          toast('Giỏ hàng đang trống — vui lòng chọn sản phẩm trước!');
          return;
        }
        const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
        const code = genCode('DH');
        const orders = lsGet('orders', []);
        orders.unshift({ code, items: cart, total, customer: fields, status: 'Đã xác nhận', at: new Date().toLocaleString('vi-VN') });
        lsSet('orders', orders.slice(0, 20));
        saveCart([]);
        if (typeof window.renderCart === 'function') window.renderCart();
        showFormResult(form, `✓ Đặt hàng thành công! Mã đơn: <b>${code}</b> · Tổng: <b>${fmtVND(total)}</b>. ${esc(CFG.brand)} đã lưu đơn vào lịch sử tài khoản và sẽ liên hệ xác nhận trong 15 phút.`);
        toast('Đặt hàng thành công! ' + code);
        form.reset();
        return;
      }

      // Newsletter
      if (isNewsletter) {
        const mail = ($('input[type="email"]', form)?.value || '').trim();
        showFormResult(form, `✓ Đã đăng ký nhận bản tin với email <b>${esc(mail)}</b>. Cảm ơn bạn đã theo dõi ${esc(CFG.brand)}!`);
        toast('Đăng ký nhận bản tin thành công!');
        form.reset();
        return;
      }

      // General Booking / Consultation / Contact / Registration form
      const code = genCode('YC');
      const subs = lsGet('submissions', []);
      subs.unshift({ code, page: PAGE, fields, at: new Date().toLocaleString('vi-VN') });
      lsSet('submissions', subs.slice(0, 20));
      const summary = Object.entries(fields).slice(0, 3).map(([k, v]) => `${esc(k)}: <b>${esc(v)}</b>`).join(' · ');
      showFormResult(form, `✓ Đã tiếp nhận yêu cầu <b>${code}</b>! ${summary ? '<br>' + summary : ''}<br>Đội ngũ ${esc(CFG.brand)} sẽ liên hệ phản hồi trong thời gian sớm nhất.`);
      toast('Gửi yêu cầu thành công! ' + code);
      form.reset();
    }, true);
  }

  function showFormResult(form, html) {
    let ok = $('.form-ok', form);
    if (!ok) {
      ok = document.createElement('div');
      ok.className = 'form-ok se-receipt';
      form.appendChild(ok);
    }
    ok.innerHTML = html;
    ok.style.display = 'block';
  }

  /* ---------- 7. Account Modal & Zero Dead # Links ---------- */
  function openAccountModal() {
    const user = lsGet('user', null);
    const orders = lsGet('orders', []);
    const subs = lsGet('submissions', []);
    const donations = lsGet('donations', []);
    const rides = lsGet('rides', []);

    const historyHTML = [
      ...orders.map((o) => `<div class="se-ci-row"><div><b>Đơn hàng ${esc(o.code)}</b><br><small>${o.items.length} món · ${fmtVND(o.total)} · ${esc(o.at)}</small></div><span class="badge">${esc(o.status)}</span></div>`),
      ...rides.map((r) => `<div class="se-ci-row"><div><b>Chuyến xe ${esc(r.code)}</b><br><small>${esc(r.from)} → ${esc(r.to)} · ${fmtVND(r.fare)}</small></div><span class="badge">${esc(r.status)}</span></div>`),
      ...donations.map((d) => `<div class="se-ci-row"><div><b>Quyên góp ${esc(d.code)}</b><br><small>${esc(d.donor)} · ${fmtVND(d.amt)} · ${esc(d.at)}</small></div><span class="badge">Đã ghi nhận</span></div>`),
      ...subs.map((s) => `<div class="se-ci-row"><div><b>Yêu cầu ${esc(s.code)}</b><br><small>${esc(s.at)}</small></div><span class="badge">Đã tiếp nhận</span></div>`),
    ].join('') || '<p style="color:var(--muted,#666);font-size:13.5px">Chưa có giao dịch hoặc yêu cầu nào được lưu trên trình duyệt này.</p>';

    const authHTML = user
      ? `<div class="se-receipt" style="margin-top:0;margin-bottom:14px">Xin chào <b>${esc(user.name)}</b> (${esc(user.phone || user.email)}) <button type="button" class="se-btn ghost sm" id="seLogoutBtn" style="margin-left:8px">Đăng xuất</button></div>`
      : `<form id="seLoginForm" style="margin-bottom:16px">
          <div class="se-row2">
            <div class="se-field"><label>Họ tên</label><input id="seUName" required placeholder="Nguyễn Minh Anh"></div>
            <div class="se-field"><label>Email hoặc SĐT</label><input id="seUPhone" required placeholder="09xx xxx xxx"></div>
          </div>
          <button type="submit" class="se-btn sm">Đăng nhập / Tạo tài khoản nhanh</button>
        </form>`;

    const box = openModal('Tài khoản & Lịch sử · ' + CFG.brand, `${authHTML}<h4 style="margin:12px 0 6px">Lịch sử đơn hàng & đặt lịch</h4>${historyHTML}`);
    const lf = $('#seLoginForm', box);
    if (lf) {
      lf.addEventListener('submit', (ev) => {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        const u = { name: $('#seUName', box).value.trim(), phone: $('#seUPhone', box).value.trim() };
        lsSet('user', u);
        toast('Đăng nhập thành công! Xin chào ' + u.name);
        openAccountModal();
      });
    }
    const lo = $('#seLogoutBtn', box);
    if (lo) {
      lo.addEventListener('click', () => { lsSet('user', null); toast('Đã đăng xuất'); openAccountModal(); });
    }
  }

  function initDeadLinkGuard() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a) return;
      const href = (a.getAttribute('href') || '').trim();
      const txt = (a.textContent || a.getAttribute('aria-label') || a.title || '').trim();

      // Header account/login triggers (including icon buttons pointing to lien-he.html or #)
      const aria = (a.getAttribute('aria-label') || '').trim();
      if (/tài khoản của tôi|đăng nhập/i.test(aria) || ((href === '#' || href === '') && /đăng nhập|tài khoản/i.test(txt))) {
        e.preventDefault();
        openAccountModal();
        return;
      }
      if ((href === '#' || href === '') && /giỏ hàng/i.test(txt)) {
        e.preventDefault();
        if (typeof window.openCart === 'function') window.openCart();
        return;
      }
      if ((href === '#' || href === '') && /sao chép|copy/i.test(txt)) {
        e.preventDefault();
        if (navigator.clipboard) navigator.clipboard.writeText(location.href).catch(() => {});
        toast('Đã sao chép liên kết trang này!');
        return;
      }
      if ((href === '#' || href === '') && /chia sẻ|facebook|youtube|instagram|zalo|tiktok|linkedin|\bx\b/i.test(txt)) {
        e.preventDefault();
        if (navigator.clipboard) navigator.clipboard.writeText(location.href).catch(() => {});
        toast(`Đã chuẩn bị chia sẻ ${CFG.brand} (${txt || 'Mạng xã hội'}) · Đã sao chép link!`);
        return;
      }
      if ((href === '#' || href === '') && /english|français|deutsch|tiếng việt/i.test(txt)) {
        e.preventDefault();
        toast('Đã chọn ngôn ngữ hiển thị: ' + txt);
        return;
      }
      if (href === '#' || href === '#!') {
        e.preventDefault();
        toast('Đang hiển thị nội dung tại trang này');
      }
    });
  }

  /* ---------- 8. URL-Aware Mega-Menu Routing & Universal Listing Filter/Sort ---------- */
  function initSearchAndListing() {
    // Pass ?cat= from mega-menu & homepage category/genre links
    const listFile = CFG.listingPage;
    if (listFile) {
      $$(`.mega a[href="${listFile}"], .genres a[href="${listFile}"], .cats a[href="${listFile}"], .side li a[href="${listFile}"]`).forEach((a) => {
        const t = a.textContent.trim();
        if (!t || /tất cả|xem thêm|cửa hàng|dự án|tất cả/i.test(t) || a.getAttribute('href').includes('?')) return;
        a.setAttribute('href', `${listFile}?cat=${encodeURIComponent(t)}`);
      });
    }

    // Wire clickable sidebar categories on listing pages (e.g. <li>Chăm sóc da (24)</li>)
    const isListing = (CFG.listingPage && PAGE === CFG.listingPage.toLowerCase()) ||
      /^(san-pham|du-an|khoa-hoc|lop-hoc|phong|tour|bat-dong-san|dich-vu|phim|su-kien|phong-choi|tin-tuc|thuc-don|chuong-trinh|muc-vu|bac-si|doi-ngu|nghe-si|shop|thanh-phan)\.html$/.test(PAGE);
    if (!isListing) return;

    // Locate main item grid
    const grids = $$('.grid, .prod-grid, .shop-grid, .row-grid, .list-grid, .cards, .team, .rank-list, .appbody');
    let mainGrid = null, bestCount = 0;
    for (const g of grids) {
      if (g.closest('header, footer, .mega, .modal')) continue;
      const kids = Array.from(g.children).filter((c) => c.matches('article, .card, .p-card, .prop-item, .pf-item, .rank-row, .row, .mini-card, .prod, .doc-card'));
      if (kids.length > bestCount) { bestCount = kids.length; mainGrid = g; }
    }
    if (!mainGrid || bestCount < 3) return;

    const cards = Array.from(mainGrid.children).filter((c) => c.nodeType === 1);
    // Extract metadata per card (prefer human badge text over raw slug for display, keep both for matching)
    const cardMeta = cards.map((el, origIdx) => {
      const title = ($('h3, h4, h2, b', el)?.textContent || el.textContent || '').trim();
      const rawSlug = (el.getAttribute('data-cat') || '').trim();
      const badgeTxt = ($('.badge, .tag, .cat', el)?.textContent || '').trim();
      const cat = (badgeTxt && badgeTxt.length < 32) ? badgeTxt : rawSlug;
      const price = parseVND(el.getAttribute('data-price') || ($('.price, .pr', el)?.textContent || ''));
      const fullText = norm(el.textContent + ' ' + rawSlug + ' ' + badgeTxt + ' ' + (el.getAttribute('data-name') || ''));
      return { el, origIdx, title, cat, rawSlug, price, fullText };
    });

    const catPairs = [];
    const seenCat = new Set();
    for (const c of cardMeta) {
      if (!c.cat || c.cat.length > 32) continue;
      const nk = norm(c.cat);
      if (seenCat.has(nk)) continue;
      seenCat.add(nk);
      const label = c.cat.includes('-') ? c.cat.replace(/-/g, ' ').replace(/^\w/, (ch) => ch.toUpperCase()) : c.cat;
      catPairs.push({ value: nk, label });
    }
    const cats = catPairs;
    const hasPrices = cardMeta.filter((c) => c.price > 0).length >= 2;

    // Inject clean .se-toolbar above mainGrid
    const tb = document.createElement('div');
    tb.className = 'se-toolbar';
    tb.innerHTML = `
      <input type="search" id="seListQ" placeholder="Tìm nhanh theo tên, từ khóa..." aria-label="Tìm nhanh">
      ${cats.length >= 2 ? `<select id="seListCat" aria-label="Lọc theo danh mục"><option value="">Tất cả danh mục (${cards.length})</option>${cats.map((c) => `<option value="${esc(c.value)}">${esc(c.label)}</option>`).join('')}</select>` : ''}
      ${hasPrices ? `<select id="seListSort" aria-label="Sắp xếp"><option value="default">Sắp xếp: Mặc định</option><option value="asc">Giá: Thấp → Cao</option><option value="desc">Giá: Cao → Thấp</option><option value="az">Tên: A → Z</option></select>` : ''}
      <button type="button" class="se-reset" id="seListReset" style="display:none">Xóa lọc</button>
      <span class="se-count" id="seListCount">Hiển thị ${cards.length}/${cards.length} mục</span>`;
    mainGrid.insertAdjacentElement('beforebegin', tb);

    const qIn = $('#seListQ', tb);
    const catSel = $('#seListCat', tb);
    const sortSel = $('#seListSort', tb);
    const resetBtn = $('#seListReset', tb);
    const countEl = $('#seListCount', tb);

    let emptyEl = document.createElement('div');
    emptyEl.className = 'se-empty-msg';
    emptyEl.style.display = 'none';
    emptyEl.textContent = 'Không tìm thấy mục phù hợp với bộ lọc hiện tại. Hãy thử từ khóa khác hoặc bấm "Xóa lọc".';
    mainGrid.appendChild(emptyEl);

    function applyListFilter() {
      const q = norm(qIn.value);
      const catVal = catSel ? norm(catSel.value) : '';
      const sortVal = sortSel ? sortSel.value : 'default';

      let ordered = cardMeta.slice();
      if (sortVal === 'asc') ordered.sort((a, b) => (a.price || 1e15) - (b.price || 1e15));
      else if (sortVal === 'desc') ordered.sort((a, b) => (b.price || 0) - (a.price || 0));
      else if (sortVal === 'az') ordered.sort((a, b) => a.title.localeCompare(b.title, 'vi'));
      else ordered.sort((a, b) => a.origIdx - b.origIdx);

      let shown = 0;
      ordered.forEach((item) => {
        const okQ = !q || item.fullText.includes(q);
        const okC = !catVal || norm(item.cat).includes(catVal) || item.fullText.includes(catVal);
        const ok = okQ && okC;
        item.el.style.display = ok ? '' : 'none';
        mainGrid.appendChild(item.el);
        if (ok) shown++;
      });
      mainGrid.appendChild(emptyEl);
      emptyEl.style.display = shown === 0 ? 'block' : 'none';
      countEl.textContent = `Hiển thị ${shown}/${cards.length} mục`;
      resetBtn.style.display = (q || catVal || sortVal !== 'default') ? '' : 'none';
    }

    qIn.addEventListener('input', applyListFilter);
    if (catSel) catSel.addEventListener('change', applyListFilter);
    if (sortSel) sortSel.addEventListener('change', applyListFilter);
    resetBtn.addEventListener('click', () => {
      qIn.value = '';
      if (catSel) catSel.value = '';
      if (sortSel) sortSel.value = 'default';
      applyListFilter();
    });

    // Wire sidebar <li> items to filter directly on click!
    $$('.side .box li').forEach((li) => {
      if ($('a', li)) return;
      const raw = li.textContent.replace(/\(\d+\)/g, '').trim();
      if (!raw || raw.length > 35 || /₫|đ|0979|@/.test(raw)) return;
      li.style.cursor = 'pointer';
      li.addEventListener('click', () => {
        if (catSel) {
          const matchOpt = Array.from(catSel.options).find((o) => norm(o.value) === norm(raw) || norm(o.value).includes(norm(raw)));
          if (matchOpt) catSel.value = matchOpt.value;
          else qIn.value = raw;
        } else {
          qIn.value = raw;
        }
        applyListFilter();
        tb.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    // Wire color swatches (.at-sw)
    $$('.at-sw').forEach((sw) => {
      sw.addEventListener('click', () => {
        const wasOn = sw.classList.contains('on');
        $$('.at-sw').forEach((x) => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
        if (!wasOn) {
          sw.classList.add('on');
          sw.setAttribute('aria-pressed', 'true');
          toast('Đã chọn lọc theo: ' + (sw.getAttribute('aria-label') || 'tông màu'));
        }
      });
    });

    // Auto-read ?q= and ?cat= from URL
    const params = new URLSearchParams(location.search);
    const uq = params.get('q');
    const uc = params.get('cat');
    if (uq) { qIn.value = uq; }
    if (uc) {
      if (catSel) {
        const matchOpt = Array.from(catSel.options).find((o) => norm(o.value) === norm(uc) || norm(o.value).includes(norm(uc)));
        if (matchOpt) catSel.value = matchOpt.value;
        else qIn.value = uc;
      } else {
        qIn.value = uc;
      }
    }
    if (uq || uc) applyListFilter();
  }

  /* ---------- 9. ROLE-SPECIFIC REAL INTERACTIVE ENGINES ---------- */

  // A. TAXI BOOKING ENGINE (65 - Taxify / Alo Xe)
  function initTaxiEngine() {
    if (CFG.role !== 'taxi') return;
    const RATES = [
      { key: 'pho-thong', label: 'Phổ thông 4 chỗ', rate: 12000, eta: 3, driver: 'Trần Văn Hùng', plate: '51F-238.47', star: '4,9' },
      { key: 'tien-nghi', label: 'Tiện nghi 4 chỗ', rate: 15000, eta: 5, driver: 'Lê Minh Đức', plate: '51G-604.12', star: '4,9' },
      { key: 'bay-cho', label: '7 chỗ gia đình', rate: 17000, eta: 6, driver: 'Phạm Quốc Bảo', plate: '51H-882.19', star: '4,9' },
      { key: 'xe-may', label: 'Xe máy', rate: 6000, eta: 2, driver: 'Nguyễn Văn Tài', plate: '59T2-415.08', star: '4,8' },
    ];
    const ROUTES = {
      'tan son nhat': 8.2, 'san bay': 8.2, 'quan 7': 7.5, 'phu my hung': 8.8, 'landmark': 4.6,
      'binh thanh': 5.1, 'thao dien': 6.4, 'thu duc': 14.5, 'ben xe': 9.3, 'vung tau': 96, 'da lat': 305,
    };
    function estKm(from, to) {
      const n = norm((from || '') + ' ' + (to || ''));
      for (const [k, v] of Object.entries(ROUTES)) { if (n.includes(k)) return v; }
      const seed = Math.abs((from + to).split('').reduce((a, c) => a + c.charCodeAt(0), 0));
      return +(3.5 + (seed % 115) / 10).toFixed(1);
    }

    // Upgrade web booking forms on index.html & dat-xe.html
    $$('.book form, form[data-demo]').forEach((form) => {
      const sel = $('select', form);
      const fareBox = $('.fare', form);
      const ins = $$('input', form);
      if (!sel || !fareBox || ins.length < 2) return;

      // Add quick route chips
      if (!$('.se-taxi-chips', form)) {
        const chips = document.createElement('div');
        chips.className = 'se-slots se-taxi-chips';
        chips.style.margin = '8px 0 10px';
        ['Sân bay Tân Sơn Nhất', 'Landmark 81', 'Quận 7 Phú Mỹ Hưng', 'Thảo Điền Q2'].forEach((dest) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'se-slot';
          b.textContent = '→ ' + dest;
          b.addEventListener('click', () => {
            if (!ins[0].value) ins[0].value = '123 Nguyễn Huệ, Quận 1';
            ins[1].value = dest;
            recalc();
          });
          chips.appendChild(b);
        });
        ins[1].insertAdjacentElement('afterend', chips);
      }

      function recalc() {
        const km = estKm(ins[0].value || 'Quận 1', ins[1].value || 'Sân bay Tân Sơn Nhất');
        const idx = Math.max(0, sel.selectedIndex);
        const r = RATES[idx] || RATES[0];
        const total = 10000 + Math.round(km * r.rate);
        fareBox.innerHTML = `<span>Quãng đường ước tính · <b>${km} km</b> · Đón ~${r.eta} phút</span><b>≈ ${fmtVND(total)}</b>`;
        form.dataset.seKm = km;
        form.dataset.seFare = total;
        form.dataset.seRateIdx = idx;
      }
      ins.forEach((i) => i.addEventListener('input', recalc));
      sel.addEventListener('change', recalc);
      // Sync clicking .cars .car cards with select
      $$('.cars .car').forEach((card, i) => {
        card.addEventListener('click', () => {
          if (sel.options[i]) { sel.selectedIndex = i; recalc(); }
        });
      });
      recalc();
    });

    document.addEventListener('se:taxi-book', (ev) => {
      const { form } = ev.detail;
      const ins = $$('input', form);
      const from = ins[0]?.value.trim() || '123 Nguyễn Huệ, Quận 1';
      const to = ins[1]?.value.trim() || 'Sân bay Tân Sơn Nhất';
      const idx = +(form.dataset.seRateIdx || 0);
      const r = RATES[idx] || RATES[0];
      const km = +(form.dataset.seKm || estKm(from, to));
      const fare = +(form.dataset.seFare || (10000 + Math.round(km * r.rate)));
      const code = genCode('XE');
      const rides = lsGet('rides', []);
      rides.unshift({ code, from, to, km, fare, vehicle: r.label, driver: r.driver, plate: r.plate, status: 'Tài xế đang đến', at: new Date().toLocaleTimeString('vi-VN') });
      lsSet('rides', rides.slice(0, 15));
      showFormResult(form, `✓ Đã đặt chuyến <b>${code}</b> (${esc(r.label)}) · ${km} km · <b>${fmtVND(fare)}</b><br>Tài xế <b>${r.driver}</b> (★ ${r.star} · Biển số <b>${r.plate}</b>) đang đến điểm đón trong <b>${r.eta} phút</b>!`);
      toast('Đã tìm thấy tài xế ' + r.driver + ' (' + code + ')');
      renderPhoneTrips();
    });

    // Also make embedded phone mockup (#axApp) book real persisted rides!
    const axBook = $('#axBook');
    if (axBook) {
      axBook.addEventListener('click', () => {
        const dest = ($('#axDest')?.value || '').trim() || 'Sân bay Tân Sơn Nhất';
        const selCar = $('.ax-car.on');
        const cName = ($('b', selCar)?.textContent || 'Phổ thông 4 chỗ').trim();
        const r = RATES.find((x) => x.label === cName) || RATES[0];
        const km = estKm('Vị trí hiện tại', dest);
        const fare = 10000 + Math.round(km * r.rate);
        const code = genCode('XE');
        const rides = lsGet('rides', []);
        rides.unshift({ code, from: 'Vị trí hiện tại', to: dest, km, fare, vehicle: r.label, driver: r.driver, plate: r.plate, status: 'Đã nhận', at: new Date().toLocaleTimeString('vi-VN') });
        lsSet('rides', rides.slice(0, 15));
        const t = $('#axToast');
        if (t) { t.textContent = `✓ ${code}: Tài xế ${r.driver} (${r.plate}) đang tới · ${km} km · ${fmtVND(fare)}`; t.classList.add('on'); }
        renderPhoneTrips();
      });
    }
    function renderPhoneTrips() {
      const pane = $('[data-pane="nhan"]');
      if (!pane) return;
      const rides = lsGet('rides', []);
      if (!rides.length) return;
      pane.innerHTML = rides.slice(0, 4).map((r) => `<div class="ax-item"><span class="tag">${esc(r.code)} · ${esc(r.status)}</span><b>${esc(r.from)} → ${esc(r.to)}</b><p>${esc(r.vehicle)} · ${esc(r.driver)} (${esc(r.plate)}) · <b>${fmtVND(r.fare)}</b></p></div>`).join('');
    }
    renderPhoneTrips();
  }

  // B. HOTEL / RESORT / RENTAL / TOUR BOOKING ENGINE (35, 44, 45, 46, 47)
  function initBookingEngine() {
    if (!['hotel', 'rental', 'tour'].includes(CFG.role)) return;
    const today = new Date();
    const tmr = new Date(today.getTime() + 86400000 * 2);
    const iso = (d) => d.toISOString().slice(0, 10);

    // Pre-fill date inputs cleanly
    $$('input[type="date"]').forEach((inp, idx) => {
      if (!inp.value) inp.value = idx % 2 === 0 ? iso(today) : iso(tmr);
      inp.min = iso(today);
    });

    function openBookingModal(itemName, unitPrice) {
      const labelUnit = CFG.role === 'tour' ? 'khách' : 'đêm';
      const basePrice = unitPrice || (CFG.role === 'tour' ? 2890000 : 1450000);
      const box = openModal((CFG.role === 'tour' ? 'Đặt tour · ' : 'Đặt phòng · ') + itemName, `
        <form id="seBookForm">
          <div class="se-row2">
            <div class="se-field"><label>${CFG.role === 'tour' ? 'Ngày khởi hành' : 'Ngày nhận phòng'}</label><input type="date" id="seBkIn" value="${iso(today)}" min="${iso(today)}" required></div>
            ${CFG.role === 'tour'
              ? `<div class="se-field"><label>Số khách</label><input type="number" id="seBkQty" value="2" min="1" max="20" required></div>`
              : `<div class="se-field"><label>Ngày trả phòng</label><input type="date" id="seBkOut" value="${iso(tmr)}" min="${iso(today)}" required></div>`}
          </div>
          <div class="se-row2">
            <div class="se-field"><label>Họ tên khách</label><input id="seBkName" required placeholder="Nguyễn Văn A"></div>
            <div class="se-field"><label>Số điện thoại</label><input id="seBkPhone" type="tel" required placeholder="09xx xxx xxx"></div>
          </div>
          <div class="se-receipt" id="seBkCalc" style="margin-bottom:14px"></div>
          <button type="submit" class="se-btn" style="width:100%">Xác nhận đặt chỗ</button>
          <div id="seBkRes"></div>
        </form>`);

      function calc() {
        let units = 1;
        if (CFG.role === 'tour') {
          units = Math.max(1, parseInt($('#seBkQty', box).value, 10) || 1);
        } else {
          const d1 = new Date($('#seBkIn', box).value);
          const d2 = new Date($('#seBkOut', box).value);
          units = Math.max(1, Math.round((d2 - d1) / 86400000) || 1);
        }
        const total = units * basePrice;
        $('#seBkCalc', box).innerHTML = `Đơn giá: <b>${fmtVND(basePrice)}/${labelUnit}</b> × <b>${units} ${labelUnit}</b> = <b style="font-size:17px">${fmtVND(total)}</b> (đã gồm thuế & bữa sáng)`;
        return { units, total };
      }
      $$('input', box).forEach((i) => i.addEventListener('change', calc));
      calc();

      $('#seBookForm', box).addEventListener('submit', (ev) => {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        const { units, total } = calc();
        const code = genCode('BK');
        const subs = lsGet('submissions', []);
        subs.unshift({ code, page: PAGE, fields: { 'Dịch vụ': itemName, 'Số lượng': `${units} ${labelUnit}`, 'Tổng tiền': fmtVND(total), 'Khách': $('#seBkName', box).value }, at: new Date().toLocaleString('vi-VN') });
        lsSet('submissions', subs.slice(0, 20));
        $('#seBkRes', box).innerHTML = `<div class="se-receipt">✓ Đặt chỗ thành công! Mã đặt chỗ: <b>${code}</b> · <b>${esc(itemName)}</b> · Tổng: <b>${fmtVND(total)}</b>. Xác nhận đã được lưu vào tài khoản.</div>`;
        toast('Đặt chỗ thành công! ' + code);
      });
    }

    // Handle .bookbar search form
    document.addEventListener('se:hotel-search', (ev) => {
      const { form } = ev.detail;
      const dates = $$('input[type="date"]', form);
      let nights = 2;
      if (dates.length >= 2 && dates[0].value && dates[1].value) {
        nights = Math.max(1, Math.round((new Date(dates[1].value) - new Date(dates[0].value)) / 86400000));
      }
      const guests = $('select', form)?.value || '2 khách';
      showFormResult(form, `✓ Tìm thấy các phòng trống cho <b>${esc(guests)}</b> · <b>${nights} đêm</b> (${esc(dates[0]?.value || '')} → ${esc(dates[1]?.value || '')}). Bấm "Đặt ngay" trên hạng phòng bên dưới để giữ chỗ!`);
      toast(`Đã lọc phòng trống cho ${nights} đêm`);
    });

    // Wire existing room/tour CTAs cleanly without stacking duplicate vertical buttons
    $$('.card, .p-card, .room-card, article, section[id^="muc-"], div[id^="muc-"]').forEach((card) => {
      if (card.closest('header, footer, .mega')) return;
      const pr = $('.price, .pr', card);
      const h = $('h1, h2, h3, h4', card);
      if (!pr || !h || $('.se-bk-trigger', card)) return;
      const name = h.textContent.trim();
      const price = parseVND(pr.textContent);
      if (!price) return;
      const cta = $('a.btn[href="lien-he.html"], a[href="lien-he.html"], a.btn, button.btn', card);
      if (cta) {
        const origHref = cta.getAttribute('href') || '';
        cta.classList.add('se-bk-trigger');
        cta.addEventListener('click', (e) => {
          e.preventDefault();
          openBookingModal(name, price);
          if (origHref && origHref.includes('chi-tiet')) {
            const box = $('#seModalB');
            if (box && !$('.se-detail-link', box)) {
              const p = document.createElement('p');
              p.className = 'se-detail-link';
              p.style.cssText = 'margin-top:10px;text-align:center;font-size:13px';
              p.innerHTML = `<a href="${esc(origHref)}" style="text-decoration:underline;color:var(--primary-dark,var(--primary,#111))">Xem thông tin chi tiết đầy đủ →</a>`;
              box.appendChild(p);
            }
          }
        });
      } else {
        const body = $('.b, .cb, .panel', card) || card;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn se-bk-trigger';
        btn.style.marginTop = '8px';
        btn.textContent = CFG.role === 'tour' ? 'Đặt tour ngay' : 'Đặt phòng ngay';
        btn.addEventListener('click', (e) => { e.preventDefault(); openBookingModal(name, price); });
        body.appendChild(btn);
      }
    });
  }

  // C. VISA CALCULATOR (48 - Kadavu)
  function initVisaEngine() {
    if (CFG.role !== 'visa') return;
    const anchor = $('.container .sec-t') || $('.page-h');
    if (!anchor || PAGE === 'lien-he.html') return;
    const DATA = {
      'Mỹ (B1/B2)': { fee: 4850000, days: '15–25 ngày làm việc', docs: 'Hộ chiếu còn hạn >6 tháng, DS-160, chứng minh công việc & tài chính, lịch hẹn phỏng vấn.' },
      'Úc (Subclass 600)': { fee: 5200000, days: '14–21 ngày làm việc', docs: 'Hộ chiếu, sao kê 3 tháng gần nhất, xác nhận việc làm, lịch trình chi tiết.' },
      'Schengen (Châu Âu)': { fee: 4200000, days: '12–18 ngày làm việc', docs: 'Hộ chiếu, bảo hiểm du lịch >=30.000 EUR, vé máy bay/khách sạn dự kiến, chứng minh tài chính.' },
      'Nhật Bản / Hàn Quốc': { fee: 2350000, days: '7–10 ngày làm việc', docs: 'Hộ chiếu, ảnh 4.5×4.5, xác nhận công việc, sổ tiết kiệm tối thiểu 100 triệu.' },
      'Canada (Du lịch / Thăm thân)': { fee: 4950000, days: '20–30 ngày làm việc', docs: 'Hộ chiếu, sinh trắc học VFS, thư mời (nếu thăm thân), giấy tờ tài sản & công việc.' },
    };
    const w = document.createElement('section');
    w.className = 'container';
    w.innerHTML = `<div class="se-box-widget">
      <h3>Tra cứu nhanh phí & thời gian xét duyệt Visa</h3>
      <div class="se-row2">
        <div class="se-field"><label>Quốc gia / Khu vực</label><select id="seVisaC">${Object.keys(DATA).map((k) => `<option>${esc(k)}</option>`).join('')}</select></div>
        <div class="se-field"><label>Số đương đơn</label><input type="number" id="seVisaN" value="1" min="1" max="10"></div>
      </div>
      <div class="se-receipt" id="seVisaOut"></div>
    </div>`;
    anchor.parentNode.insertBefore(w, anchor.nextSibling);
    function upd() {
      const k = $('#seVisaC', w).value;
      const n = Math.max(1, parseInt($('#seVisaN', w).value, 10) || 1);
      const d = DATA[k];
      $('#seVisaOut', w).innerHTML = `<b>${esc(k)}</b> (${n} hồ sơ) · Phí trọn gói dự kiến: <b>${fmtVND(d.fee * n)}</b> · Thời gian: <b>${d.days}</b><br><small>Hồ sơ cơ bản: ${d.docs}</small>`;
    }
    $('#seVisaC', w).addEventListener('change', upd);
    $('#seVisaN', w).addEventListener('input', upd);
    upd();
  }

  // D. REAL ESTATE MORTGAGE CALCULATOR & COMPARE (36, 37, 38)
  function initRealEstateEngine() {
    if (CFG.role !== 'realestate') return;
    if (PAGE === 'chi-tiet.html') {
      const target = $('.article, .layout, [id^="muc-1"]');
      if (target && !$('#seMortgage')) {
        const firstPrice = parseVND($('.price')?.textContent) || 4500000000;
        const box = document.createElement('div');
        box.id = 'seMortgage';
        box.className = 'se-box-widget';
        box.innerHTML = `<h3>Ước tính vay ngân hàng mua bất động sản</h3>
          <div class="se-row2">
            <div class="se-field"><label>Giá trị BĐS (VNĐ)</label><input type="number" id="seReP" value="${firstPrice}" step="100000000"></div>
            <div class="se-field"><label>Trả trước (%): <b id="seRePctLbl">30%</b></label><input type="range" id="seRePct" min="10" max="80" value="30"></div>
            <div class="se-field"><label>Thời hạn vay (năm): <b id="seReYrLbl">20 năm</b></label><input type="range" id="seReYr" min="5" max="30" value="20"></div>
            <div class="se-field"><label>Lãi suất (%/năm)</label><input type="number" id="seReRate" value="8.2" step="0.1" min="4" max="15"></div>
          </div>
          <div class="se-receipt" id="seReOut"></div>`;
        target.insertAdjacentElement('afterend', box);
        function calc() {
          const P = Math.max(0, +$('#seReP', box).value || 0);
          const pct = +$('#seRePct', box).value;
          const yrs = +$('#seReYr', box).value;
          const r = (+$('#seReRate', box).value / 100) / 12;
          const loan = P * (1 - pct / 100);
          const n = yrs * 12;
          const monthly = r > 0 ? loan * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : loan / n;
          $('#seRePctLbl', box).textContent = pct + '%';
          $('#seReYrLbl', box).textContent = yrs + ' năm';
          $('#seReOut', box).innerHTML = `Cần trả trước: <b>${fmtVND(P - loan)}</b> · Số tiền vay: <b>${fmtVND(loan)}</b><br>Trả góp ước tính hàng tháng: <b style="font-size:18px">${fmtVND(monthly)}/tháng</b>`;
        }
        $$('input', box).forEach((i) => i.addEventListener('input', calc));
        calc();
      }
    }
  }

  // E. OTT STREAMING ENGINE (17 - Streamit / Sóng Phim)
  function initStreamingEngine() {
    if (CFG.role !== 'streaming') return;
    let timer = null;
    function openPlayer(title, poster, epLabel) {
      let playing = true, sec = 142, dur = 2700, subOn = true, qual = '4K HDR';
      const fmtT = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      const SUBS = [
        '“Mọi manh mối đều dẫn về tầng 19 của tòa nhà này...”',
        '“Đừng tin bất kỳ ai trước khi xem xong đoạn camera hành lang.”',
        '“Chúng ta chỉ còn đúng 12 phút trước khi chuyến tàu khởi hành.”',
        '“Sự thật luôn nằm ở chi tiết mà ai cũng nghĩ là bình thường.”',
      ];
      const box = openModal(title + (epLabel ? ' · ' + epLabel : ''), `
        <div class="se-player-stage playing" id="seStage">
          <img class="se-player-bg" src="${esc(poster || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=70')}" alt="">
          <div class="se-player-sub" id="seSubTxt">${SUBS[0]}</div>
          <div class="se-player-ctrl">
            <input type="range" id="seSeek" min="0" max="${dur}" value="${sec}" style="width:100%">
            <div class="se-player-bar">
              <button type="button" id="sePlayTog">⏸ Tạm dừng</button>
              <span id="seTime" style="font-size:12.5px">${fmtT(sec)} / ${fmtT(dur)}</span>
              <button type="button" id="seSubTog" class="on">CC Tiếng Việt</button>
              <button type="button" id="seQualBtn">${qual}</button>
              <button type="button" id="seMyListBtn" style="margin-left:auto">+ Danh sách xem</button>
            </div>
          </div>
        </div>
        <div class="se-slots">
          ${[1, 2, 3, 4, 5, 6].map((n) => `<button type="button" class="se-slot ${n === 1 ? 'on' : ''}" data-ep="Tập ${n}">Tập ${n}</button>`).join('')}
        </div>`, { wide: true });

      const stage = $('#seStage', box);
      const seek = $('#seSeek', box);
      const timeEl = $('#seTime', box);
      const subEl = $('#seSubTxt', box);
      const listBtn = $('#seMyListBtn', box);

      function saveProgress() {
        const w = lsGet('watch', []);
        const rest = w.filter((x) => x.title !== title);
        rest.unshift({ title, pct: Math.round(sec / dur * 100), at: new Date().toLocaleTimeString('vi-VN') });
        lsSet('watch', rest.slice(0, 10));
      }
      function tick() {
        if (!playing) return;
        sec = (sec + 1) % dur;
        seek.value = sec;
        timeEl.textContent = `${fmtT(sec)} / ${fmtT(dur)}`;
        subEl.textContent = SUBS[Math.floor(sec / 6) % SUBS.length];
        if (sec % 5 === 0) saveProgress();
      }
      clearInterval(timer);
      timer = setInterval(tick, 1000);
      window.__sePlayerStop = () => clearInterval(timer);
      saveProgress();

      $('#sePlayTog', box).addEventListener('click', (e) => {
        playing = !playing;
        stage.classList.toggle('playing', playing);
        e.target.textContent = playing ? '⏸ Tạm dừng' : '▶ Tiếp tục';
      });
      seek.addEventListener('input', () => { sec = +seek.value; timeEl.textContent = `${fmtT(sec)} / ${fmtT(dur)}`; });
      $('#seSubTog', box).addEventListener('click', (e) => {
        subOn = !subOn;
        e.target.classList.toggle('on', subOn);
        subEl.style.display = subOn ? 'block' : 'none';
      });
      $('#seQualBtn', box).addEventListener('click', (e) => {
        const qs = ['4K HDR', '1080p HD', '720p'];
        qual = qs[(qs.indexOf(qual) + 1) % qs.length];
        e.target.textContent = qual;
        toast('Đã chuyển chất lượng video: ' + qual);
      });
      const myList = lsGet('mylist', []);
      if (myList.includes(title)) { listBtn.textContent = '✓ Đã lưu danh sách'; listBtn.classList.add('on'); }
      listBtn.addEventListener('click', () => {
        const ml = lsGet('mylist', []);
        const idx = ml.indexOf(title);
        if (idx >= 0) { ml.splice(idx, 1); listBtn.textContent = '+ Danh sách xem'; listBtn.classList.remove('on'); toast('Đã bỏ khỏi Danh sách xem'); }
        else { ml.push(title); listBtn.textContent = '✓ Đã lưu danh sách'; listBtn.classList.add('on'); toast('Đã thêm "' + title + '" vào Danh sách xem'); }
        lsSet('mylist', ml);
      });
      $$('[data-ep]', box).forEach((b) => b.addEventListener('click', () => {
        $$('[data-ep]', box).forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
        sec = 0;
        $('#seModalT').textContent = title + ' · ' + b.dataset.ep;
        toast('Đang phát ' + title + ' - ' + b.dataset.ep);
      }));
    }

    // Wire "▶ Phát ngay", Live Channels, and Device Control
    $$('a.btn, button.btn').forEach((b) => {
      if (/phát ngay|xem ngay|xem trailer/i.test(b.textContent)) {
        b.addEventListener('click', (e) => {
          e.preventDefault();
          const sec = b.closest('.hslide, section, article, .detail') || document;
          const title = ($('h1, h2, h3, .hs-t', sec)?.textContent || 'Vụ Án Tầng 19').trim();
          const img = $('img', sec)?.src;
          openPlayer(title, img, '');
        });
      }
    });
    $$('.livecard').forEach((lc) => {
      lc.style.cursor = 'pointer';
      lc.addEventListener('click', () => openPlayer($('h3', lc)?.textContent.trim() || 'Kênh trực tiếp', '', 'TRỰC TIẾP'));
    });

    // Make episode table rows ("▶ Xem") and #muc-N movie detail panels directly playable
    $$('table tr').forEach((tr) => {
      const tds = $$('td', tr);
      if (tds.length >= 4 && /▶\s*Xem/i.test(tds[3].textContent)) {
        tds[3].style.cursor = 'pointer';
        tds[3].style.color = 'var(--primary, #e50914)';
        tds[3].style.fontWeight = '700';
        tds[3].addEventListener('click', () => openPlayer('Vụ Án Tầng 19', '', `Tập ${tds[0].textContent.trim()}: ${tds[1].textContent.trim()}`));
      }
    });
    if (PAGE === 'chi-tiet.html') {
      $$('section[id^="muc-"]').forEach((sec) => {
        const panel = $('.panel', sec);
        if (!panel || $('.se-play-ep', panel)) return;
        const title = ($('h2, h3', panel)?.textContent || 'Phim chọn lọc').trim();
        const img = $('img', sec)?.src;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn se-play-ep';
        b.style.marginTop = '12px';
        b.textContent = '▶ Phát phim ngay';
        b.addEventListener('click', () => openPlayer(title, img, 'Full HD'));
        panel.appendChild(b);
      });
    }

    // Real persistent Device Control ("Gỡ thiết bị")
    const removedDevs = lsGet('removed_devs', []);
    $$('table tr').forEach((tr) => {
      const dev = $('td', tr)?.textContent.trim();
      if (dev && removedDevs.includes(dev)) tr.remove();
      const btn = $('button', tr);
      if (btn && /gỡ thiết bị/i.test(btn.textContent)) {
        btn.removeAttribute('onclick');
        btn.addEventListener('click', () => {
          const list = lsGet('removed_devs', []);
          if (dev && !list.includes(dev)) list.push(dev);
          lsSet('removed_devs', list);
          tr.remove();
          toast('Đã gỡ thiết bị "' + dev + '" khỏi tài khoản');
        });
      }
    });

    // Membership plan selection modal
    $$('.price-card a.btn').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const card = a.closest('.price-card');
        const plan = $('h3', card)?.textContent.trim() || 'Tiêu Chuẩn';
        const price = $('.price', card)?.textContent.trim() || '149.000đ / tháng';
        const box = openModal('Đăng ký gói ' + plan, `
          <p style="margin-bottom:12px">Gói đã chọn: <b>${esc(plan)}</b> (${esc(price)}) · Miễn phí dùng thử 7 ngày đầu.</p>
          <form id="sePlanForm">
            <div class="se-field"><label>Email tài khoản</label><input type="email" required placeholder="ban@email.com"></div>
            <div class="se-field"><label>Phương thức thanh toán</label><select><option>Ví MoMo</option><option>Thẻ Visa / Mastercard</option><option>ZaloPay</option></select></div>
            <button type="submit" class="se-btn" style="width:100%">Kích hoạt dùng thử 7 ngày</button>
          </form>`);
        $('#sePlanForm', box).addEventListener('submit', (ev) => {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          lsSet('plan', plan);
          box.innerHTML = `<div class="se-receipt">✓ Đã kích hoạt gói <b>${esc(plan)}</b> thành công! Chúc bạn xem phim vui vẻ trên Sóng Phim.</div>`;
          toast('Kích hoạt gói ' + plan + ' thành công!');
        });
      });
    });
  }

  // F. MUSIC CONTINUOUS WEB AUDIO ENGINE (16 - Croma / Muối Biển Band)
  function initMusicEngine() {
    if (CFG.role !== 'music') return;
    let ctx = null, gain = null, loopTimer = null, step = 0, isAudioOn = false;
    const TRACK_CHORDS = [
      [[261.63, 329.63, 392.00], [220.00, 261.63, 329.63], [174.61, 220.00, 261.63], [196.00, 246.94, 293.66]],
      [[293.66, 349.23, 440.00], [233.08, 293.66, 349.23], [261.63, 329.63, 392.00], [220.00, 261.63, 329.63]],
      [[246.94, 293.66, 369.99], [196.00, 246.94, 293.66], [220.00, 277.18, 329.63], [146.83, 220.00, 293.66]],
    ];
    let trackIdx = 0;

    function playChord() {
      if (!ctx || !isAudioOn) return;
      const chords = TRACK_CHORDS[trackIdx % TRACK_CHORDS.length];
      const freqs = chords[step % chords.length];
      step++;
      const now = ctx.currentTime;
      freqs.forEach((f) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(0.07, now + 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, now + 1.55);
        osc.connect(g);
        g.connect(gain);
        osc.start(now);
        osc.stop(now + 1.6);
      });
    }
    function startAudio() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!ctx) {
          ctx = new AC();
          gain = ctx.createGain();
          gain.gain.value = (+($('#volRange')?.value || 80) / 100) * 0.6;
          gain.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') ctx.resume();
        isAudioOn = true;
        clearInterval(loopTimer);
        playChord();
        loopTimer = setInterval(playChord, 1650);
      } catch {}
    }
    function stopAudio() {
      isAudioOn = false;
      clearInterval(loopTimer);
    }

    const vol = $('#volRange');
    if (vol) vol.addEventListener('input', () => { if (gain) gain.gain.value = (+vol.value / 100) * 0.6; });

    document.addEventListener('click', (e) => {
      if (e.target.closest('#playBtn, .hero-play, .pl-row, [onclick*="selectTrack"], [onclick*="togglePlay"]')) {
        setTimeout(() => {
          const pb = $('#playBtn');
          if (pb && pb.textContent.includes('⏸')) startAudio();
          else stopAudio();
        }, 60);
      }
      if (e.target.closest('[onclick*="nextTrack"]')) { trackIdx = (trackIdx + 1) % 3; step = 0; }
      if (e.target.closest('[onclick*="prevTrack"]')) { trackIdx = (trackIdx + 2) % 3; step = 0; }
    });
  }

  // G. THEATER SEATS (15), NIGHTCLUB VIP (18), ESCAPE ROOM SLOTS (19)
  function initEventTicketEngine() {
    if (!['theater', 'club', 'escape'].includes(CFG.role)) return;
    function openTicketModal(title, basePrice) {
      const price = basePrice || (CFG.role === 'escape' ? 220000 : 450000);
      if (CFG.role === 'theater') {
        const taken = new Set(['A3', 'A4', 'B5', 'C2', 'C6']);
        const picked = new Set();
        const rows = ['A', 'B', 'C', 'D'];
        const grid = rows.map((r) => [1, 2, 3, 4, 5, 6, 7, 8].map((c) => {
          const id = r + c;
          const vip = r === 'A' || r === 'B';
          return `<button type="button" class="se-seat ${vip ? 'vip' : ''} ${taken.has(id) ? 'taken' : ''}" data-seat="${id}" ${taken.has(id) ? 'disabled' : ''}>${id}</button>`;
        }).join('')).join('');
        const box = openModal('Chọn ghế · ' + title, `
          <div style="text-align:center;background:var(--dark,#111);color:#fff;padding:6px;border-radius:6px;font-size:12px;letter-spacing:2px;margin-bottom:8px">SÂN KHẤU</div>
          <div class="se-seats">${grid}</div>
          <p style="font-size:12.5px;color:var(--muted,#666)">Hàng A–B: VIP (${fmtVND(price + 150000)}/ghế) · Hàng C–D: Tiêu chuẩn (${fmtVND(price)}/ghế)</p>
          <div class="se-receipt" id="seSeatSum" style="margin-bottom:12px">Vui lòng chọn ít nhất 1 ghế.</div>
          <form id="seSeatForm">
            <div class="se-row2">
              <div class="se-field"><label>Họ tên</label><input required placeholder="Nguyễn Văn A"></div>
              <div class="se-field"><label>Số điện thoại</label><input type="tel" required placeholder="09xx xxx xxx"></div>
            </div>
            <button type="submit" class="se-btn" style="width:100%">Đặt vé điện tử</button>
          </form>`);
        function calc() {
          let tot = 0;
          picked.forEach((id) => { tot += (id[0] === 'A' || id[0] === 'B') ? price + 150000 : price; });
          $('#seSeatSum', box).innerHTML = picked.size ? `Ghế đã chọn: <b>${[...picked].join(', ')}</b> (${picked.size} vé) · Tổng: <b>${fmtVND(tot)}</b>` : 'Vui lòng chọn ít nhất 1 ghế.';
          return tot;
        }
        $$('.se-seat:not(.taken)', box).forEach((s) => s.addEventListener('click', () => {
          const id = s.dataset.seat;
          if (picked.has(id)) { picked.delete(id); s.classList.remove('on'); }
          else { picked.add(id); s.classList.add('on'); }
          calc();
        }));
        $('#seSeatForm', box).addEventListener('submit', (ev) => {
          ev.preventDefault(); ev.stopImmediatePropagation();
          if (!picked.size) { toast('Vui lòng chọn ít nhất 1 ghế!'); return; }
          const tot = calc();
          const code = genCode('VE');
          const subs = lsGet('submissions', []);
          subs.unshift({ code, page: PAGE, fields: { 'Vở diễn': title, 'Ghế': [...picked].join(', '), 'Tổng': fmtVND(tot) }, at: new Date().toLocaleString('vi-VN') });
          lsSet('submissions', subs.slice(0, 20));
          box.innerHTML = `<div class="se-receipt">✓ Xuất vé thành công! Mã vé: <b>${code}</b><br>Chương trình: <b>${esc(title)}</b> · Ghế: <b>${[...picked].join(', ')}</b> · Tổng: <b>${fmtVND(tot)}</b>.</div>`;
          toast('Đặt vé thành công! ' + code);
        });
      } else {
        const isEsc = CFG.role === 'escape';
        const slots = isEsc ? ['10:00', '12:00', '14:30', '17:00', '19:30', '21:30'] : ['21:00 (GA)', '22:00 (VIP Table)', '23:00 (VVIP Sofa)'];
        let chosenSlot = slots[0];
        const box = openModal((isEsc ? 'Đặt phòng chơi · ' : 'Đặt vé / Bàn VIP · ') + title, `
          <form id="seEvtForm">
            <div class="se-row2">
              <div class="se-field"><label>Ngày</label><input type="date" value="${new Date().toISOString().slice(0, 10)}" required></div>
              <div class="se-field"><label>${isEsc ? 'Số người chơi (2–8)' : 'Số lượng vé / khách'}</label><input type="number" id="seEvtQty" value="${isEsc ? 4 : 2}" min="1" max="12" required></div>
            </div>
            <div class="se-field"><label>${isEsc ? 'Chọn khung giờ còn trống' : 'Chọn hạng vé / bàn'}</label><div class="se-slots">${slots.map((s, i) => `<button type="button" class="se-slot ${i ? '' : 'on'}" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>
            <div class="se-row2">
              <div class="se-field"><label>Họ tên</label><input required placeholder="Nguyễn Văn A"></div>
              <div class="se-field"><label>Số điện thoại</label><input type="tel" required placeholder="09xx xxx xxx"></div>
            </div>
            <div class="se-receipt" id="seEvtCalc" style="margin-bottom:12px"></div>
            <button type="submit" class="se-btn" style="width:100%">Xác nhận đặt chỗ</button>
          </form>`);
        function calc() {
          const q = Math.max(1, +$('#seEvtQty', box).value || 1);
          const unit = isEsc ? Math.max(170000, price - Math.max(0, q - 2) * 10000) : (chosenSlot.includes('VVIP') ? price * 2.5 : chosenSlot.includes('VIP') ? price * 1.6 : price);
          const tot = Math.round(unit * q);
          $('#seEvtCalc', box).innerHTML = `Khung giờ/hạng: <b>${esc(chosenSlot)}</b> · ${q} người × ${fmtVND(unit)} = <b>${fmtVND(tot)}</b>`;
          return tot;
        }
        $$('[data-s]', box).forEach((b) => b.addEventListener('click', () => {
          $$('[data-s]', box).forEach((x) => x.classList.remove('on'));
          b.classList.add('on');
          chosenSlot = b.dataset.s;
          calc();
        }));
        $('#seEvtQty', box).addEventListener('input', calc);
        calc();
        $('#seEvtForm', box).addEventListener('submit', (ev) => {
          ev.preventDefault(); ev.stopImmediatePropagation();
          const tot = calc();
          const code = genCode('EV');
          const subs = lsGet('submissions', []);
          subs.unshift({ code, page: PAGE, fields: { 'Sự kiện/Phòng': title, 'Khung': chosenSlot, 'Tổng': fmtVND(tot) }, at: new Date().toLocaleString('vi-VN') });
          lsSet('submissions', subs.slice(0, 20));
          box.innerHTML = `<div class="se-receipt">✓ Đặt chỗ thành công! Mã xác nhận: <b>${code}</b> · <b>${esc(title)}</b> (${esc(chosenSlot)}) · Tổng: <b>${fmtVND(tot)}</b>.</div>`;
          toast('Đặt chỗ thành công! ' + code);
        });
      }
    }

    $$('.card, article, section[id^="muc-"], div[id^="muc-"]').forEach((card) => {
      if (card.closest('header, footer, .mega') || $('.se-tk-trigger', card)) return;
      const h = $('h1, h2, h3, h4', card);
      if (!h) return;
      const a = $('a.btn, button.btn, a[href="lien-he.html"]', card);
      if (a) {
        const origHref = a.getAttribute('href') || '';
        a.classList.add('se-tk-trigger');
        a.addEventListener('click', (e) => {
          e.preventDefault();
          openTicketModal(h.textContent.trim(), parseVND($('.price', card)?.textContent));
          if (origHref && origHref.includes('chi-tiet')) {
            const box = $('#seModalB');
            if (box && !$('.se-detail-link', box)) {
              const p = document.createElement('p');
              p.className = 'se-detail-link';
              p.style.cssText = 'margin-top:10px;text-align:center;font-size:13px';
              p.innerHTML = `<a href="${esc(origHref)}" style="text-decoration:underline;color:var(--primary-dark,var(--primary,#111))">Xem thông tin chi tiết đầy đủ →</a>`;
              box.appendChild(p);
            }
          }
        });
      } else if ($('.price, .badge', card) && (PAGE === CFG.listingPage || PAGE === CFG.detailPage)) {
        const body = $('.b, .cb, .panel', card) || card;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn se-tk-trigger';
        btn.style.marginTop = '8px';
        btn.textContent = CFG.role === 'theater' ? 'Chọn ghế & đặt vé' : CFG.role === 'escape' ? 'Chọn giờ chơi' : 'Đặt bàn / Vé VIP';
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          openTicketModal(h.textContent.trim(), parseVND($('.price', card)?.textContent));
        });
        body.appendChild(btn);
      }
    });
  }

  // H. BLOG READING PROGRESS, BOOKMARK, LIVE COMMENTS & RECIPE SCALER (02, 03, 04, 05)
  function initBlogEngine() {
    if (CFG.role !== 'blog') return;
    if (PAGE === 'bai-viet.html') {
      // Reading progress bar
      const prog = document.createElement('div');
      prog.className = 'se-read-prog';
      document.body.appendChild(prog);
      window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
      }, { passive: true });

      // Recipe Servings Scaler for 04 - Lemon & Limes
      if (CFG.stt === 4) {
        const ingList = $('ul li')?.closest('ul');
        if (ingList && !$('#seScaler')) {
          const bar = document.createElement('div');
          bar.id = 'seScaler';
          bar.className = 'se-slots';
          bar.style.margin = '10px 0 14px';
          bar.innerHTML = '<span style="font-size:13px;font-weight:700;align-self:center;margin-right:4px">Khẩu phần:</span>' +
            [2, 4, 6].map((n) => `<button type="button" class="se-slot ${n === 4 ? 'on' : ''}" data-srv="${n}">${n} người</button>`).join('');
          ingList.insertAdjacentElement('beforebegin', bar);
          const origItems = $$('li', ingList).map((li) => {
            li.style.cursor = 'pointer';
            li.addEventListener('click', () => {
              li.style.textDecoration = li.style.textDecoration ? '' : 'line-through';
              li.style.opacity = li.style.textDecoration ? '.55' : '1';
            });
            return { el: li, text: li.textContent };
          });
          $$('[data-srv]', bar).forEach((b) => b.addEventListener('click', () => {
            $$('[data-srv]', bar).forEach((x) => x.classList.remove('on'));
            b.classList.add('on');
            const factor = +b.dataset.srv / 4;
            origItems.forEach((it) => {
              it.el.textContent = it.text.replace(/\b(\d+(?:[.,]\d+)?)\s*(g|kg|ml|l|muỗng|thìa|quả|trái|củ|nhánh|tép|lát|chén)\b/gi, (_, num, unit) => {
                const v = parseFloat(num.replace(',', '.')) * factor;
                return (Number.isInteger(v) ? v : +v.toFixed(1)) + ' ' + unit;
              });
            });
            toast(`Đã tự động điều chỉnh định lượng cho ${b.dataset.srv} người`);
          }));
        }
        // Make "In công thức" actually trigger window.print()
        window.showPrintNote = function () { toast('Đang mở hộp thoại in công thức...'); setTimeout(() => window.print(), 250); };
      }

      // Live persisted Comments widget at bottom of article
      const article = $('.article') || $('main') || $('.container');
      if (article && !$('#seComments')) {
        const cKey = 'cmts_' + (location.hash || 'main');
        const box = document.createElement('div');
        box.id = 'seComments';
        box.className = 'se-box-widget';
        box.innerHTML = `<h3>Bình luận độc giả</h3>
          <div id="seCmtList"></div>
          <form id="seCmtForm" style="margin-top:14px">
            <div class="se-field"><label>Tên của bạn</label><input id="seCmtName" required placeholder="Minh Anh"></div>
            <div class="se-field"><label>Nội dung bình luận</label><textarea id="seCmtTxt" rows="3" required placeholder="Chia sẻ cảm nhận hoặc câu hỏi của bạn..."></textarea></div>
            <button type="submit" class="se-btn sm">Gửi bình luận</button>
          </form>`;
        article.appendChild(box);
        const seed = [{ name: 'Thu Hằng', txt: 'Bài viết chi tiết và rất dễ áp dụng, cảm ơn tác giả nhiều nhé!', at: 'Hôm qua' }];
        function draw() {
          const list = lsGet(cKey, seed);
          $('#seCmtList', box).innerHTML = list.map((c) => `<div class="se-cmt-item"><b>${esc(c.name)}</b><span class="se-cmt-meta">${esc(c.at)}</span><p style="margin-top:4px">${esc(c.txt)}</p></div>`).join('');
        }
        $('#seCmtForm', box).addEventListener('submit', (ev) => {
          ev.preventDefault(); ev.stopImmediatePropagation();
          const list = lsGet(cKey, seed);
          list.unshift({ name: $('#seCmtName', box).value.trim(), txt: $('#seCmtTxt', box).value.trim(), at: 'Vừa xong' });
          lsSet(cKey, list.slice(0, 30));
          $('#seCmtForm', box).reset();
          draw();
          toast('Đã đăng bình luận của bạn!');
        });
        draw();
      }
    }
  }

  // I. CHARITY LIVE DONATION PROGRESS ENGINE (54, 55, 56)
  function initCharityEngine() {
    if (CFG.role !== 'charity') return;
    // Wire preset donation amount buttons
    $$('button').forEach((b) => {
      const m = b.textContent.trim().match(/^(\d{1,3}(?:\.\d{3})+)\s*[đ₫]$/);
      if (!m) return;
      const val = parseVND(m[1]);
      b.addEventListener('click', () => {
        const hi = $('#donateAmount'); if (hi) hi.value = val;
        const ci = $('#customAmount'); if (ci) ci.value = val;
        if (b.parentElement) $$('button', b.parentElement).forEach((x) => x.classList.remove('on'));
        b.classList.add('on');
      });
    });

    function syncTotal() {
      const list = lsGet('donations', []);
      const added = list.reduce((s, d) => s + (d.amt || 0), 0);
      const totEl = $('#donateTotal');
      if (totEl && added > 0) {
        if (!totEl.dataset.base) totEl.dataset.base = parseVND(totEl.textContent) || 1250000000;
        totEl.textContent = fmtVND((+totEl.dataset.base) + added);
      }
    }
    document.addEventListener('se:donated', syncTotal);
    syncTotal();
  }

  // J. CLINIC APPOINTMENT & EDUCATION ENROLLMENT & PRICING TOGGLE
  function initClinicAndEducationAndPricing() {
    // Clinic appointment slots modal (49, 53)
    if (CFG.role === 'clinic') {
      const openAppt = (docOrSvc) => {
        const slots = ['08:00', '09:30', '11:00', '14:00', '15:30', '17:00'];
        let slot = slots[0];
        const box = openModal('Đặt lịch khám · ' + docOrSvc, `
          <form id="seApptF">
            <div class="se-row2">
              <div class="se-field"><label>Ngày khám</label><input type="date" value="${new Date().toISOString().slice(0, 10)}" required></div>
              <div class="se-field"><label>Số điện thoại</label><input type="tel" required placeholder="09xx xxx xxx"></div>
            </div>
            <div class="se-field"><label>Chọn khung giờ khám</label><div class="se-slots">${slots.map((s, i) => `<button type="button" class="se-slot ${i ? '' : 'on'}" data-s="${s}">${s}</button>`).join('')}</div></div>
            <div class="se-field"><label>Họ tên bệnh nhân</label><input required placeholder="Nguyễn Văn A"></div>
            <button type="submit" class="se-btn" style="width:100%">Xác nhận đặt lịch khám</button>
          </form>`);
        $$('[data-s]', box).forEach((b) => b.addEventListener('click', () => {
          $$('[data-s]', box).forEach((x) => x.classList.remove('on'));
          b.classList.add('on'); slot = b.dataset.s;
        }));
        $('#seApptF', box).addEventListener('submit', (ev) => {
          ev.preventDefault(); ev.stopImmediatePropagation();
          const code = genCode('PK');
          const subs = lsGet('submissions', []);
          subs.unshift({ code, page: PAGE, fields: { 'Khám/Bác sĩ': docOrSvc, 'Giờ khám': slot }, at: new Date().toLocaleString('vi-VN') });
          lsSet('submissions', subs.slice(0, 20));
          box.innerHTML = `<div class="se-receipt">✓ Đặt lịch khám thành công! Mã phiếu hẹn: <b>${code}</b> · <b>${esc(docOrSvc)}</b> lúc <b>${slot}</b>.</div>`;
          toast('Đã cấp phiếu hẹn ' + code);
        });
      };
      $$('.card, article').forEach((card) => {
        const a = $('a[href="lien-he.html"]', card);
        const h = $('h3, h4', card);
        if (a && h && /đặt lịch|đặt khám|tư vấn/i.test(a.textContent)) {
          a.addEventListener('click', (e) => { e.preventDefault(); openAppt(h.textContent.trim()); });
        }
      });
    }

    // Education course enrollment modal (10, 11, 12, 13, 14, 60)
    if (CFG.role === 'education') {
      $$('.card, article').forEach((card) => {
        const a = $('a.btn[href="lien-he.html"], a[href="lien-he.html"]', card);
        const h = $('h3, h4', card);
        if (!a || !h || !/đăng ký|học thử|ghi danh|nhận tư vấn/i.test(a.textContent)) return;
        a.addEventListener('click', (e) => {
          e.preventDefault();
          const title = h.textContent.trim();
          const fee = $('.price', card)?.textContent.trim() || 'Liên hệ học phí';
          const box = openModal('Đăng ký khóa học · ' + title, `
            <p style="margin-bottom:10px">Chương trình: <b>${esc(title)}</b> · ${esc(fee)}</p>
            <form id="seEduF">
              <div class="se-row2">
                <div class="se-field"><label>Họ tên học viên</label><input required placeholder="Nguyễn Minh Anh"></div>
                <div class="se-field"><label>Số điện thoại</label><input type="tel" required placeholder="09xx xxx xxx"></div>
              </div>
              <div class="se-field"><label>Lịch học mong muốn</label><select><option>Tối Thứ 2–4–6 (19:00)</option><option>Tối Thứ 3–5–7 (19:00)</option><option>Cuối tuần Thứ 7 & CN</option><option>Học online tự chủ tiến độ</option></select></div>
              <button type="submit" class="se-btn" style="width:100%">Xác nhận ghi danh</button>
            </form>`);
          $('#seEduF', box).addEventListener('submit', (ev) => {
            ev.preventDefault(); ev.stopImmediatePropagation();
            const code = genCode('HV');
            const subs = lsGet('submissions', []);
            subs.unshift({ code, page: PAGE, fields: { 'Khóa học': title, 'Học phí': fee }, at: new Date().toLocaleString('vi-VN') });
            lsSet('submissions', subs.slice(0, 20));
            box.innerHTML = `<div class="se-receipt">✓ Ghi danh thành công! Mã học viên: <b>${code}</b> · <b>${esc(title)}</b>. Cố vấn học tập sẽ gửi lịch khai giảng qua điện thoại/Zalo.</div>`;
            toast('Ghi danh thành công! ' + code);
          });
        });
      });
    }

    // Architecture / Construction quick cost estimator on gioi-thieu/du-an/chi-tiet (01, 34, 63)
    if (['architecture', 'construction'].includes(CFG.role) && (PAGE === 'chi-tiet.html' || PAGE === 'du-an.html')) {
      const anchor = $('.container .sec-t');
      if (anchor && !$('#seArchEst')) {
        const w = document.createElement('div');
        w.id = 'seArchEst';
        w.className = 'se-box-widget';
        w.innerHTML = `<h3>Dự toán nhanh chi phí thiết kế & thi công</h3>
          <div class="se-row2">
            <div class="se-field"><label>Loại công trình</label><select id="seAcType"><option value="350000">Biệt thự / Nhà ở (thiết kế 350k/m²)</option><option value="300000">Căn hộ / Penthouse (thiết kế 300k/m²)</option><option value="6800000">Thi công trọn gói chìa khóa trao tay (6,8 tr/m²)</option><option value="4200000">Thi công phần thô & nhân công (4,2 tr/m²)</option></select></div>
            <div class="se-field"><label>Tổng diện tích sàn (m²)</label><input type="number" id="seAcArea" value="240" min="30" max="5000"></div>
          </div>
          <div class="se-receipt" id="seAcOut"></div>`;
        anchor.parentNode.appendChild(w);
        function calc() {
          const rate = +$('#seAcType', w).value;
          const area = Math.max(20, +$('#seAcArea', w).value || 100);
          $('#seAcOut', w).innerHTML = `Diện tích <b>${area} m²</b> × ${fmtVND(rate)}/m² = <b style="font-size:18px">${fmtVND(rate * area)}</b> <small>(ước tính sơ bộ, nhận bảng bóc tách chi tiết tại trang Liên hệ)</small>`;
        }
        $('#seAcType', w).addEventListener('change', calc);
        $('#seAcArea', w).addEventListener('input', calc);
        calc();
      }
    }

    // SaaS / Law / Agency pricing cards interactive selection (23-Nexi, 42-Abogado, 62-AppCo, etc.)
    if (['saas', 'law', 'finance', 'agency'].includes(CFG.role)) {
      $$('.price-card a.btn').forEach((a) => {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          const c = a.closest('.price-card');
          const plan = $('h3', c)?.textContent.trim() || 'Gói tiêu chuẩn';
          const price = $('.price', c)?.textContent.trim() || '';
          const box = openModal('Đăng ký gói · ' + plan, `
            <p style="margin-bottom:10px">Gói đã chọn: <b>${esc(plan)}</b> ${price ? `(${esc(price)})` : ''}</p>
            <form id="seSaasF">
              <div class="se-field"><label>Họ tên / Doanh nghiệp</label><input required placeholder="Công ty ABC"></div>
              <div class="se-field"><label>Email công việc</label><input type="email" required placeholder="contact@company.vn"></div>
              <button type="submit" class="se-btn" style="width:100%">Bắt đầu ngay</button>
            </form>`);
          $('#seSaasF', box).addEventListener('submit', (ev) => {
            ev.preventDefault(); ev.stopImmediatePropagation();
            const code = genCode('GOI');
            box.innerHTML = `<div class="se-receipt">✓ Đã tạo yêu cầu kích hoạt gói <b>${esc(plan)}</b> (${code})! Chuyên viên sẽ gửi thông tin kích hoạt trong 15 phút.</div>`;
            toast('Đăng ký gói ' + plan + ' thành công!');
          });
        });
      });
    }

    // 08 - Partdo Auto Parts Vehicle Finder (Hãng xe -> Dòng xe -> Năm -> Tra cứu)
    if (CFG.stt === 8) {
      const makeSel = $('select[aria-label="Hãng xe"]');
      const modelSel = $('select[aria-label="Dòng xe"]');
      const yearSel = $('select[aria-label="Năm"]');
      if (makeSel && modelSel) {
        const MODELS = {
          Toyota: ['Vios', 'Camry', 'Innova', 'Fortuner', 'Corolla Cross'],
          Honda: ['Civic', 'CR-V', 'City', 'HR-V', 'Accord'],
          Hyundai: ['Accent', 'Tucson', 'SantaFe', 'Creta', 'Elantra'],
          Ford: ['Ranger', 'Everest', 'Territory', 'Explorer'],
        };
        const syncModels = () => {
          const mk = (makeSel.value || 'Toyota').replace(/^Hãng xe:\s*/i, '').trim();
          const list = MODELS[mk] || MODELS.Toyota;
          modelSel.innerHTML = list.map((m) => `<option value="${m}">${m}</option>`).join('');
        };
        makeSel.addEventListener('change', syncModels);
        syncModels();
        const bar = makeSel.closest('.searchbar, form, div');
        const goBtn = bar && $('button.btn', bar);
        if (goBtn) {
          goBtn.addEventListener('click', (ev) => {
            ev.preventDefault();
            const mk = (makeSel.value || 'Toyota').replace(/^Hãng xe:\s*/i, '').trim();
            const md = modelSel.value || '';
            const yr = (yearSel?.value || '2022').replace(/^Năm:\s*/i, '').trim();
            toast(`Đang hiển thị phụ tùng tương thích ${mk} ${md} (${yr})`);
            if (PAGE !== 'san-pham.html') {
              location.href = 'san-pham.html?q=' + encodeURIComponent(mk);
            } else {
              const grid = $('#prodGrid') || $('.grid');
              if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        }
      }
    }
  }

  /* ---------- BOOTSTRAP ---------- */
  function boot() {
    try { initImages(); } catch {}
    try { initTonePersistence(); } catch {}
    try { initDetailSwitcher(); } catch {}
    try { initLongListPager(); } catch {}
    try { initCartAndWishlist(); } catch {}
    try { initSmartForms(); } catch {}
    try { initDeadLinkGuard(); } catch {}
    try { initSearchAndListing(); } catch {}
    try { initTaxiEngine(); } catch {}
    try { initBookingEngine(); } catch {}
    try { initVisaEngine(); } catch {}
    try { initRealEstateEngine(); } catch {}
    try { initStreamingEngine(); } catch {}
    try { initMusicEngine(); } catch {}
    try { initEventTicketEngine(); } catch {}
    try { initBlogEngine(); } catch {}
    try { initCharityEngine(); } catch {}
    try { initClinicAndEducationAndPricing(); } catch {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
