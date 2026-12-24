(function () {
  'use strict';

  const CFG = window.SITE_CONFIG;
  const CATS = window.CATEGORIES;
  const TASKS = window.TASKS;
  const TOOLS = window.TOOLS;
  const toolById = Object.fromEntries(TOOLS.map(t => [t.id, t]));
  for (const group of TOOLS) {
    for (const option of group.variants || []) {
      toolById[option.id] = {...group, ...option, parent:group.id, variants:null};
    }
  }
  const catById = Object.fromEntries(CATS.map(c => [c.id, c]));

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const fmt = n => n.toLocaleString('ru-RU');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Иконки категорий (заглушки, пока нет фото) ----------
  const ICONS = {
    hammer: '<path d="M14 18h22l6 6v6H30l-4 6v22h-8V36l-4-4Z" fill="currentColor"/><path d="M42 24h8v8h-8z" fill="currentColor" opacity=".6"/>',
    drill: '<path d="M10 20h30a6 6 0 0 1 6 6v4a6 6 0 0 1-6 6H32l-4 22H18l2-22h-10Z" fill="currentColor"/><path d="M46 26h8v4h-8z" fill="currentColor" opacity=".6"/>',
    saw: '<circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="6 4"/><circle cx="32" cy="32" r="6" fill="currentColor"/>',
    grinder: '<rect x="8" y="26" width="34" height="12" rx="6" fill="currentColor"/><circle cx="48" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="5"/>',
    laser: '<rect x="20" y="20" width="24" height="24" rx="4" fill="currentColor"/><path d="M4 32h14M46 32h14M32 4v14M32 46v14" stroke="currentColor" stroke-width="3" opacity=".6"/>',
    vacuum: '<rect x="16" y="22" width="26" height="30" rx="8" fill="currentColor"/><path d="M42 30c10 0 14 6 14 14v12" fill="none" stroke="currentColor" stroke-width="4" opacity=".6"/><circle cx="22" cy="56" r="4" fill="currentColor"/><circle cx="36" cy="56" r="4" fill="currentColor"/>',
    mixer: '<path d="M16 16h28l6 26H10Z" fill="currentColor"/><path d="M14 42l-4 16M46 42l4 16" stroke="currentColor" stroke-width="4" opacity=".6"/>',
    heat: '<rect x="8" y="20" width="38" height="24" rx="12" fill="currentColor"/><path d="M50 24c4 3 4 13 0 16M56 20c6 5 6 19 0 24" fill="none" stroke="currentColor" stroke-width="3" opacity=".6"/>',
    bolt: '<path d="M36 4 14 36h14l-4 24 26-34H36Z" fill="currentColor"/>',
    leaf: '<path d="M12 52C12 24 30 10 54 10c0 26-14 42-42 42Z" fill="currentColor"/><path d="M12 52 40 24" stroke="#141414" stroke-width="3"/>',
  };
  function iconFor(tool) {
    const key = (catById[tool.cat] || {}).icon || 'bolt';
    return `<svg class="tool-icon" viewBox="0 0 64 64" aria-hidden="true">${ICONS[key]}</svg>`;
  }
  function media(tool) {
    return tool.image ? `<img src="${esc(tool.image)}" alt="${esc(tool.name)}" loading="lazy">` : iconFor(tool);
  }

  // ---------- Цены ----------
  const dayPrice = window.DALRENT_PRICING.dayPrice;
  const tariffRows = tool => window.DALRENT_PRICING.rateBands(tool).map(band => ({
    ...band,
    label: band.end === null ? `От ${band.start} суток` : band.start === band.end ? `${band.start} сутки` : `${band.start}–${band.end} суток`
  }));
  const pageUrl = id => {
    const tool = toolById[id];
    const page = toolById[tool?.parent || id];
    return (page?.slug ? '/' + page.slug + '/' : '/product.html?tool=' + encodeURIComponent(tool?.parent || id)) + (tool?.offerOnly ? '#combo' : '');
  };
  const isProductPage = !!document.querySelector('#productPage');

  // ---------- Хранилище ----------
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* приватный режим */ }
    },
  };

  // ---------- Состояние ----------
  const state = {
    query: '',
    cat: 'all',
    task: null,
    onlyStock: false,
    sort: 'popular',
    cart: store.get('dalrent_cart', []).filter(i => toolById[i.id]),
    booking: store.get('dalrent_booking', {}),
  };
  function saveCart() {
    store.set('dalrent_cart', state.cart);
    $('#cartCount').textContent = state.cart.reduce((s, i) => s + i.qty, 0);
  }

  // ---------- Контакты из конфига ----------
  function fillContacts() {
    $$('[data-phone]').forEach(a => { a.textContent = CFG.phone; a.href = 'tel:' + CFG.phoneRaw; });
    $$('[data-phone-btn]').forEach(a => { a.href = 'tel:' + CFG.phoneRaw; a.textContent = 'Позвонить ' + CFG.phone; });
    $$('[data-email]').forEach(a => { a.textContent = CFG.email; a.href = 'mailto:' + CFG.email; });
    $$('[data-address]').forEach(el => el.textContent = CFG.address);
    $$('[data-hours]').forEach(el => el.textContent = CFG.hours);
    $$('[data-city]').forEach(el => el.textContent = CFG.city);
    $$('[data-delivery]').forEach(el => el.textContent = fmt(CFG.deliveryPrice));
    $$('[data-count-tools]').forEach(el => el.textContent = TOOLS.reduce((s, t) => s + t.stock, 0) + '+');
    $('#year').textContent = new Date().getFullYear();
  }

  // ---------- Фильтры ----------
  function renderCats() {
    const counts = {};
    const catalogTools = TOOLS.filter(t => !t.offerOnly);
    catalogTools.forEach(t => counts[t.cat] = (counts[t.cat] || 0) + 1);
    const items = [{ id: 'all', name: 'Все инструменты' }, ...CATS];
    $('#catList').innerHTML = items.map(c => `
      <li><button data-cat="${c.id}" class="${state.cat === c.id ? 'is-active' : ''}">
        <span>${esc(c.name)}</span><small>${c.id === 'all' ? catalogTools.length : counts[c.id] || 0}</small>
      </button></li>`).join('') + '<li><a class="accessories-link" href="osnastka-dlya-instrumentov/">Оснастка для инструментов ↗</a></li>';
  }
  function renderTaskChips() {
    const html = TASKS.map(t => `<button class="chip ${state.task === t.id ? 'is-active' : ''}" data-task="${t.id}">${esc(t.name)}</button>`).join('');
    $('#taskFilter').innerHTML = html;
    $('#heroTasks').innerHTML = html;
  }

  function searchText(value) {
    return value.toLowerCase().replace(/ё/g, 'е')
      .replace(/макита/g,'makita').replace(/бош/g,'bosch').replace(/керхер/g,'karcher')
      .replace(/ä/g,'a').replace(/аспрo|аспро/g,'aspro').replace(/хилти/g,'hilti')
      .replace(/[-–—/]+/g,' ').trim();
  }
  function filtered() {
    const q = searchText(state.query);
    let list = TOOLS.filter(t => {
      if (t.offerOnly) return false;
      if (state.cat !== 'all' && t.cat !== state.cat) return false;
      if (state.task && !t.tasks.includes(state.task)) return false;
      if (state.onlyStock && !(t.stock > 0 || t.confirmedAvailable)) return false;
      if (q) {
        const hay = searchText([t.name, t.brand, t.short, ...(t.variants || []).map(o => o.name), catById[t.cat].name, ...t.tasks.map(id => (TASKS.find(x => x.id === id) || {}).name)].join(' '));
        if (!q.split(/\s+/).every(w => hay.includes(w))) return false;
      }
      return true;
    });
    const sorters = {
      popular: (a, b) => (b.catalogPriority || 0) - (a.catalogPriority || 0) || (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || a.price - b.price,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name, 'ru'),
    };
    return list.sort(sorters[state.sort]);
  }

  function availability(t) { return ''; }
  function inCart(id) { return state.cart.some(i => i.id === id); }

  function renderGrid() {
    if (!$('#grid')) return;
    const list = filtered();
    const active = [];
    if (state.cat !== 'all') active.push(catById[state.cat].name);
    if (state.task) active.push(TASKS.find(t => t.id === state.task).name);
    if (state.query) active.push('«' + state.query + '»');
    $('#resultInfo').innerHTML = `Найдено: <b>${list.length}</b>${active.length ? ' · ' + esc(active.join(', ')) + '<button data-reset>Сбросить</button>' : ''}`;

    if (!list.length) {
      $('#grid').innerHTML = `<div class="empty"><h3>Ничего не нашли</h3><p>Попробуйте изменить запрос или позвоните — подберём инструмент под задачу.</p><button class="btn btn--dark" data-reset>Показать все</button></div>`;
      return;
    }
    $('#grid').innerHTML = list.map(t => `
      <article class="card" ${t.page ? '' : `data-open="${t.id}" tabindex="0" aria-label="${esc(t.name)}"`}>
        <div class="card__media ${t.image ? 'has-photo' : ''}">
          ${t.page ? `<a class="card__image-link" href="${pageUrl(t.id)}" aria-label="${esc(t.name)}">${media(t)}</a>` : media(t)}
          ${t.popular ? '<span class="badge">Хит проката</span>' : ''}
          <span class="card__brand">${esc(t.brand)}</span>
        </div>
        <div class="card__body">
          ${availability(t)}
          <h3 class="card__title">${t.page ? `<a href="${pageUrl(t.id)}">${esc(t.name)}</a>` : esc(t.name)}</h3>
          <p class="card__short">${esc(t.short)}</p>${t.priceEstimated ? '<p class="deposit-note">Ориентировочная цена</p>' : ''}
          <div class="card__foot">
            <div class="price">${t.variants ? 'от ' + fmt(Math.min(...t.variants.map(o => dayPrice(o,7)))) : fmt(t.price)} ₽ <small>/ сутки</small></div>
            ${t.variants ? `<a class="btn btn--primary card__add" href="${pageUrl(t.id)}">Выбрать</a>` : `<button class="btn btn--primary card__add ${inCart(t.id) ? 'is-added' : ''}" data-add="${t.id}">${inCart(t.id) ? '✓ В списке' : 'Арендовать'}</button>`}
          </div>
        </div>
      </article>`).join('');
  }

  function update() { renderCats(); renderTaskChips(); renderGrid(); }

  function resetFilters() {
    Object.assign(state, { query: '', cat: 'all', task: null, onlyStock: false });
    $('#query').value = ''; $('#heroQuery').value = ''; $('#onlyStock').checked = false;
    update();
  }

  // ---------- Карточка инструмента ----------
  function openProduct(id) {
    const t = toolById[id];
    if (!t) return;
    if (t.page) { window.location.href = pageUrl(id); return; }
    const tasks = t.tasks.map(tid => (TASKS.find(x => x.id === tid) || {}).name).filter(Boolean);
    $('#productBody').innerHTML = `
      <div class="product">
        <div class="product__media">${media(t)}</div>
        <div class="product__info">
          ${availability(t)}
          <h2 id="pmTitle">${esc(t.name)}</h2>
          ${t.technicalOnly ? '' : `<p>${esc(t.short)}</p>`}
          <div class="price-table" ${tariffRows(t).length === 4 ? 'style="grid-template-columns:repeat(2,minmax(0,1fr))"' : ''}>
            ${tariffRows(t).map(band => `<button type="button" data-tariff="${t.id}" data-days="${band.start}" aria-label="${band.label}, ${fmt(band.price)} рублей за сутки — рассчитать аренду"><span>${band.label}</span><b>${fmt(band.price)} ₽</b></button>`).join('')}
          </div>
          <h4>Характеристики</h4>
          <table class="specs">${Object.entries(t.specs).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</table>
          ${tasks.length ? `<h4>Подходит для</h4><p style="margin:0;font-size:14px">${esc(tasks.join(' · '))}</p>` : ''}
          ${t.wearPricePerMm ? `<div class="consumables-note"><b>Износ диска — ${fmt(t.wearPricePerMm)} ₽ за 1 мм</b></div>` : ''}
          <div class="product__actions">
            <button class="btn btn--primary btn--lg" data-book="${t.id}">Забронировать</button>
            <button class="btn btn--ghost btn--lg" data-add-close="${t.id}">${inCart(t.id) ? '✓ В списке' : 'Добавить в список'}</button>
          </div>
        </div>
      </div>`;
    openLayer('#productModal');
  }

  function renderProductPage(selected) {
    const id = $('#productPage')?.dataset.tool || new URLSearchParams(window.location.search).get('tool');
    const group = toolById[id];
    const options = group?.variants;
    const t = options ? toolById[(options.find(o => o.id === selected) || options[0]).id] : group;
    const root = $('#productPage');
    if (t?.offerOnly) { window.location.replace(pageUrl(t.id)); return; }
    if (t?.page && !root.dataset.tool) { window.location.replace(pageUrl(t.id) + window.location.hash); return; }
    if (!t || !t.page) {
      root.innerHTML = '<h1>Инструмент не найден</h1><p>Вернитесь в каталог и выберите инструмент.</p>';
      return;
    }
    document.title = t.name + ' — аренда во Владивостоке | DALRENT';
    document.querySelector('meta[name="description"]').content = t.short + ' Аренда от ' + dayPrice(t, 7) + ' ₽/сутки.';
    const combo = t.combo ? toolById[t.combo] : null;
    const consumablesText = tool => tool.consumables ? `${tool.consumables.qty} × ${fmt(tool.consumables.unitPrice)} ₽ = ${fmt(tool.consumables.qty * tool.consumables.unitPrice)} ₽` : '';
    const savings = (tool, days) => tool.components.reduce((sum, key) => sum + dayPrice(toolById[key], days), 0) - dayPrice(tool, days);
    root.innerHTML = `
      <div class="product-detail">
        <div class="gallery">
          ${t.image ? `<a href="${esc(t.image)}" target="_blank" rel="noopener" aria-label="Открыть главное фото в полном размере" id="galleryLink"><img id="galleryMain" class="gallery__main" src="${esc(t.image)}" alt="${esc(t.name)}" width="560" height="504"></a>
          <div class="gallery__thumbs">${t.images.map((src, i) => `<button type="button" class="gallery__thumb" data-gallery-image="${esc(src)}" aria-label="Фото ${i + 1}" aria-pressed="${i === 0}"><img src="${esc(src)}" alt="${esc((t.imageAlts || ['Общий вид', 'Дополнительный вид', 'Инструмент с кейсом'])[i] || t.name)}" width="90" height="80"></button>`).join('')}</div><p class="deposit-note">Нажмите на фото, чтобы открыть его в полном размере.</p>` : `<div class="gallery__placeholder">${iconFor(t)}<p>Фото скоро добавим</p></div>`}
          ${t.components ? '<p class="deposit-note">В комбо также входит пылесос Vactool B12M20.</p>' : ''}
        </div>
        <div class="product-detail__info">
          <p class="eyebrow">${t.components ? 'Выгоднее комплектом' : 'Прокат инструмента · Владивосток'}</p>
          <h1>${esc(group.name)}</h1>
          ${options ? `<div class="variant-picker" role="group" aria-label="Выберите вариант">
            ${options.map(o => `<button type="button" data-variant="${o.id}" aria-pressed="${t.id===o.id}"><strong>${esc(o.height)}</strong>${esc(o.label)}</button>`).join('')}
          </div><p class="variant-name" aria-live="polite">${esc(t.name)}</p>` : ''}
          ${t.technicalOnly ? '' : `<p class="product-detail__lead">${esc(t.short)}</p>`}
          ${availability(t)}
          <div class="price-table" ${tariffRows(t).length === 4 ? 'style="grid-template-columns:repeat(2,minmax(0,1fr))"' : ''}>
            ${tariffRows(t).map(band => `<button type="button" data-tariff="${t.id}" data-days="${band.start}" aria-label="${band.label}, ${fmt(band.price)} рублей за сутки — рассчитать аренду"><span>${band.label}</span><b>${fmt(band.price)} ₽</b><span>за сутки</span></button>`).join('')}
          </div>
          <p class="deposit-note">${t.priceEstimated ? "Ориентировочные цены аренды. Точную стоимость подтвердит менеджер." : "Тариф применяется ко всему сроку аренды."}</p>
          ${t.consumables ? `<div class="consumables-note"><b>Диски: ${consumablesText(t)}</b><p>Оплачиваются дополнительно при получении и остаются у вас после аренды.</p></div>` : ''}
          ${t.wearPricePerMm ? `<div class="consumables-note"><b>Износ диска — ${fmt(t.wearPricePerMm)} ₽ за 1 мм</b></div>` : ''}
          <div class="product__actions"><button class="btn btn--primary btn--lg" data-book="${t.id}">Рассчитать аренду</button><button class="btn btn--ghost" data-add="${t.id}">В список аренды</button></div>
          <p class="deposit-note">Выберите даты — покажем аренду, расходники и всю сумму при получении.</p>
        </div>
      </div>
      ${combo ? `<section class="combo-offer" id="combo"><div><p class="eyebrow">Дополнительно к штроборезу</p><h2>Взять вместе с пылесосом</h2><p>${esc(toolById[combo.parent].name)} + строительный пылесос Vactool B12M20.</p><p>Цена за весь комплект: <b>1–2 суток — ${fmt(dayPrice(combo, 1))} ₽/сутки; 3–6 суток — ${fmt(dayPrice(combo, 3))} ₽/сутки; от 7 суток — ${fmt(dayPrice(combo, 7))} ₽/сутки.</b></p>${combo.priceNote ? `<p>${esc(combo.priceNote)}</p>` : ''}<p>${combo.consumables ? `Диски: ${consumablesText(combo)} дополнительно, остаются у вас.` : ''}</p><p>Экономия за сутки: ${[1, 3, 7].map(d => fmt(savings(combo, d)) + ' ₽').join(' / ')} для сроков 1–2 / 3–6 / от 7 суток.</p></div>${t.id === combo.parent ? `<button class="btn btn--primary" data-book="${combo.id}">Взять с пылесосом</button>` : `<a class="btn btn--primary" href="${pageUrl(combo.id)}">Выбрать на странице штробореза →</a>`}</section>` : ''}
      ${t.components ? `<section class="combo-offer"><div><h2>Экономия с комбо</h2><p>На каждые сутки аренды: ${[1, 3, 7].map(d => fmt(savings(t, d)) + ' ₽').join(' / ')} при сроке 1–2 / 3–6 / от 7 суток.</p><p>Диски оплачиваются отдельно: ${consumablesText(t)}.</p></div></section>` : ''}
      <div class="product-details-grid">
        <section><h2>Характеристики</h2><table class="specs"><tbody>${Object.entries(t.specs).map(([key, value]) => `<tr><td>${esc(key)}</td><td>${esc(value)}</td></tr>`).join('')}</tbody></table>
        </section>
        <section><h2>Получение и возврат</h2><p>Самовывоз или доставка. Доставка по городу — бесплатно, за город — от 450 ₽.</p><p>При получении оформляем договор проката инструмента и оборудования.</p><p>Верните инструмент в том же состоянии и комплектации, в которых он был выдан.</p>
        ${t.related ? `<a class="related-link" href="${pageUrl(t.related)}">Добавить совместимый пылесос Vactool B12M20 →</a>` : ''}
        ${t.components ? t.components.map(key => `<p><a class="related-link" href="${pageUrl(key)}">${esc(toolById[key].name)} →</a></p>`).join('') : ''}
        </section>
      </div>`;
  }

  // ---------- Слои (модалки) ----------
  let lastFocus = null;
  function openLayer(sel) {
    lastFocus = document.activeElement;
    $(sel).hidden = false;
    document.body.classList.add('no-scroll');
    const close = $(sel + ' .modal__close');
    if (close) close.focus();
  }
  function closeLayer(el) {
    el.hidden = true;
    if ($$('.modal:not([hidden]), .drawer:not([hidden])').length === 0) document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }

  // ---------- Список аренды ----------
  function addToCart(id, silent) {
    const item = state.cart.find(i => i.id === id);
    if (item) { if (!silent) toast('Уже в списке аренды'); return; }
    // Выбор комплекта заменяет по одной ранее выбранной отдельной позиции.
    const components = toolById[id].components;
    if (components) {
      components.forEach(componentId => {
        const separate = state.cart.find(i => i.id === componentId);
        if (separate) separate.qty -= 1;
      });
      state.cart = state.cart.filter(i => i.qty > 0);
    }
    state.cart.push({ id, qty: 1 });
    saveCart();
    renderGrid();
    const btn = $('#cartOpen');
    btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    if (!silent) toast('Добавлено: ' + toolById[id].name);
  }
  function changeQty(id, delta) {
    const item = state.cart.find(i => i.id === id);
    if (!item) return;
    const max = toolById[id].stock == null ? Infinity : Math.max(toolById[id].stock, 1);
    item.qty += delta;
    if (item.qty > max) { item.qty = max; toast('В наличии только ' + max + ' шт.'); }
    if (item.qty < 1) state.cart = state.cart.filter(i => i.id !== id);
    saveCart();
    renderGrid();
    renderCart();
  }

  function isoDate(d) {
    const z = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  }
  function daysBetween(a, b) {
    const ms = new Date(b + 'T12:00') - new Date(a + 'T12:00');
    return Math.max(1, Math.round(ms / 86400000));
  }

  function calc() {
    const b = state.booking;
    const days = b.start && b.end ? daysBetween(b.start, b.end) : 1;
    const delivery = b.delivery === 'outside' ? CFG.outsideDeliveryPrice : 0;
    const result = window.DALRENT_PRICING.calculate(state.cart, toolById, days, delivery);
    result.priceEstimated = state.cart.some(i => toolById[i.id].priceEstimated);
    return result;
  }

  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
    return many;
  }

  function renderCart() {
    const body = $('#cartBody');
    if (!state.cart.length) {
      body.innerHTML = `<div class="cart-empty"><p>Список аренды пуст.<br>Добавьте инструмент из каталога.</p><button class="btn btn--primary" data-goto-catalog>Перейти в каталог</button></div>`;
      return;
    }
    const today = isoDate(new Date());
    const b = state.booking;
    if (!b.start || b.start < today) b.start = today;
    if (!b.end || b.end <= b.start) { const d = new Date(b.start + 'T12:00'); d.setDate(d.getDate() + 1); b.end = isoDate(d); }
    if (!b.delivery) b.delivery = 'pickup';
    const c = calc();

    body.innerHTML = `
      <div>${state.cart.map(i => {
        const t = toolById[i.id];
        return `<div class="cart-item">
          <div class="cart-item__icon">${media(t)}</div>
          <div><div class="cart-item__name">${esc(t.name)}</div><div class="cart-item__price">${fmt(dayPrice(t, c.days))} ₽ / сутки</div></div>
          <div class="qty"><button data-qty="${t.id}" data-d="-1" aria-label="Меньше">−</button><span>${i.qty}</span><button data-qty="${t.id}" data-d="1" aria-label="Больше">+</button></div>
        </div>`;
      }).join('')}</div>

      <form class="form" id="bookingForm" novalidate>
        <input name="website" type="text" hidden tabindex="-1" autocomplete="off">
        <div class="form__row">
          <label class="field"><span>Дата получения</span><input type="date" name="start" min="${today}" value="${b.start}" required></label>
          <label class="field"><span>Дата возврата</span><input type="date" name="end" min="${b.start}" value="${b.end}" required></label>
        </div>
        <div class="seg seg--delivery">
          <label><input type="radio" name="delivery" value="pickup" ${b.delivery === 'pickup' ? 'checked' : ''}>Самовывоз<small>Бесплатно</small></label>
          <label><input type="radio" name="delivery" value="delivery" ${b.delivery === 'delivery' ? 'checked' : ''}>По городу<small>Бесплатно</small></label>
          <label><input type="radio" name="delivery" value="outside" ${b.delivery === 'outside' ? 'checked' : ''}>За город<small>от ${fmt(CFG.outsideDeliveryPrice)} ₽</small></label>
        </div>
        <label class="field" ${b.delivery !== 'pickup' ? '' : 'hidden'} data-address-field><span>Адрес доставки</span><input name="address" value="${esc(b.address || '')}" placeholder="Улица, дом, квартира"></label>

        <div class="summary">
          <div><span>Срок аренды</span><b>${c.days} ${plural(c.days, 'сутки', 'суток', 'суток')}</b></div>
          <div><span>Аренда</span><span>${fmt(c.base)} ₽</span></div>
          ${c.discount ? `<div class="discount"><span>Скидка за срок аренды</span><span>−${fmt(c.discount)} ₽</span></div>` : `<div class="muted"><span>Тариф за весь срок — по выбранному инструменту</span></div>`}
          ${b.delivery !== 'pickup' ? `<div><span>Доставка</span><span>${c.delivery ? 'от ' + fmt(c.delivery) + ' ₽' : 'Бесплатно'}</span></div>` : ''}
          ${c.consumables ? `${c.consumableItems.map(i => `<div><span>${esc(i.name)} · ${i.quantity} шт. × ${fmt(i.unitPrice)} ₽</span><span>${fmt(i.total)} ₽</span></div>`).join('')}<p class="deposit-note">Диски оплачиваются при получении и остаются у вас.</p>` : ''}
          <div><span>Аренда и расходы</span><span>${c.delivery ? 'от ' : ''}${fmt(c.total)} ₽</span></div>
          ${c.priceEstimated ? '<p class="deposit-note">Расчёт предварительный: цены аренды подтвердит менеджер.</p>' : ''}
          ${state.cart.filter(i => toolById[i.id].wearPricePerMm).map(i => `<p class="deposit-note">${esc(toolById[i.id].name)}: износ диска — ${fmt(toolById[i.id].wearPricePerMm)} ₽ за 1 мм.</p>`).join('')}
          <div class="total"><span>При получении</span><span>${c.delivery ? 'от ' : ''}${fmt(c.payable)} ₽</span></div>
          ${c.delivery ? '<p class="deposit-note">Точную стоимость доставки за город подтвердит менеджер.</p>' : ''}
        </div>

        <label class="field"><span>Ваше имя</span><input name="name" autocomplete="name" value="${esc(b.name || '')}" required></label>
        <label class="field"><span>Телефон</span><input name="phone" type="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" value="${esc(b.phone || '')}" required></label>
        <label class="field"><span>Комментарий</span><textarea name="comment" rows="2" placeholder="Что планируете делать? Поможем с выбором">${esc(b.comment || '')}</textarea></label>
        <label class="consent"><input type="checkbox" name="consent" ${b.consent ? 'checked' : ''}> <span>Согласен на обработку персональных данных для оформления брони</span></label>
        <a href="/privacy/" target="_blank" rel="noopener" style="display:inline-block;font-size:14px;color:inherit;text-decoration:underline;text-underline-offset:3px">Политика конфиденциальности</a>
        <button class="btn btn--primary btn--lg btn--block" type="submit" ${CFG.formEndpoint ? '' : 'disabled'}>Отправить заявку</button>
        <p class="deposit-note" style="text-align:center">${CFG.formEndpoint ? 'Оплата при получении. Менеджер подтвердит наличие и бронь.' : 'Онлайн-приём заявок пока не подключён.'}</p>
      </form>`;
  }

  function readForm(form) {
    const fd = new FormData(form);
    Object.assign(state.booking, {
      start: fd.get('start'), end: fd.get('end'), delivery: fd.get('delivery'),
      address: fd.get('address') || '', name: fd.get('name'), phone: fd.get('phone'),
      comment: fd.get('comment'), consent: !!fd.get('consent'),
    });
    if (state.booking.end <= state.booking.start) {
      const d = new Date(state.booking.start + 'T12:00'); d.setDate(d.getDate() + 1);
      state.booking.end = isoDate(d);
    }
    store.set('dalrent_booking', { name: state.booking.name, phone: state.booking.phone });
  }

  function setError(input, msg) {
    const field = input.closest('.field');
    field.classList.add('is-error');
    if (!field.querySelector('.field__err')) field.insertAdjacentHTML('beforeend', `<span class="field__err">${msg}</span>`);
  }

  async function submitBooking(form) {
    if (form.dataset.sending === "true") return;
    readForm(form);
    $$('.field.is-error', form).forEach(f => { f.classList.remove('is-error'); const e = f.querySelector('.field__err'); if (e) e.remove(); });
    const b = state.booking;
    let ok = true;
    if (!b.name || b.name.trim().length < 2) { setError(form.elements.namedItem('name'), 'Укажите имя'); ok = false; }
    if (!/^[+\d\s().-]+$/.test(b.phone) || !/^\d{10,15}$/.test(b.phone.replace(/\D/g, ''))) { setError(form.elements.namedItem('phone'), 'Проверьте номер телефона'); ok = false; }
    if (b.delivery !== 'pickup' && b.address.trim().length < 5) { setError(form.elements.namedItem('address'), 'Укажите адрес доставки'); ok = false; }
    if (!b.consent) { toast('Нужно согласие на обработку данных'); ok = false; }
    if (!ok) return;
    if (!CFG.formEndpoint) {
      toast('Онлайн-приём заявок пока не подключён. Заявка не отправлена.');
      return;
    }

    const c = calc();
    const signature = JSON.stringify([state.cart, b]);
    if (!state.pendingSubmission || state.pendingSubmission.signature !== signature) {
      state.pendingSubmission = { signature, number: 'DR-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2, 8).toUpperCase() };
    }
    const order = {
      number: state.pendingSubmission.number,
      website: form.elements.namedItem('website').value,
      createdAt: new Date().toISOString(),
      customer: { name: b.name.trim(), phone: b.phone.trim(), comment: b.comment || '' },
      dates: { start: b.start, end: b.end, days: c.days },
      delivery: b.delivery !== 'pickup' ? { type: b.delivery === 'outside' ? 'За город' : 'По городу', address: b.address, price: c.delivery, estimated: b.delivery === 'outside' } : { type: 'Самовывоз' },
      items: state.cart.map(i => ({ id: i.id, name: toolById[i.id].name, qty: i.qty, pricePerDay: dayPrice(toolById[i.id], c.days) })),
      wearItems: state.cart.filter(i => toolById[i.id].wearPricePerMm).map(i => ({ name: toolById[i.id].name, pricePerMm: toolById[i.id].wearPricePerMm, qty: i.qty })),
      priceEstimated: c.priceEstimated,
      rent: c.rent, consumables: c.consumables, consumableItems: c.consumableItems, total: c.total, payable: c.payable,
    };

    const btn = form.querySelector('[type=submit]');
    form.dataset.sending = 'true';
    btn.disabled = true; btn.textContent = 'Отправляем…';
    try {
      await sendBooking(order);
    } catch (e) {
      toast('Не удалось подтвердить отправку. Корзина сохранена. Свяжитесь с нами: ' + CFG.phone);
      return;
    } finally {
      delete form.dataset.sending;
      btn.disabled = false; btn.textContent = 'Отправить заявку';
    }

    state.pendingSubmission = null;
    state.cart = [];
    saveCart();
    renderGrid();
    $('#cartBody').innerHTML = `
      <div class="success">
        <div class="success__icon">✓</div>
        <h3>Заявка ${order.number} получена</h3>
        <p>Менеджер свяжется с вами по номеру ${esc(order.customer.phone)}, чтобы подтвердить наличие, стоимость и бронь.</p>
        <p>Аренда: <b>${fmt(order.rent)} ₽</b>, расходники: <b>${fmt(order.consumables)} ₽</b></p><p>При получении: <b>${order.delivery.estimated ? 'от ' : ''}${fmt(order.payable)} ₽</b></p>
        <button class="btn btn--dark" data-close>Готово</button>
      </div>`;
  }

  async function sendBooking(order) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    try {
      const res = await fetch(CFG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          requestId: order.number,
          name: order.customer.name,
          phone: order.customer.phone,
          message: orderText(order),
          consent: true,
          website: order.website || '',
        }),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const result = await res.json();
      if (result.success !== true && result.success !== 'true') {
        throw new Error('Delivery not confirmed');
      }
    } finally {
      clearTimeout(timer);
    }
  }

  function orderText(o) {
    return [
      `Заявка ${o.number}`,
      `Клиент: ${o.customer.name}, ${o.customer.phone}`,
      `Даты: ${o.dates.start} — ${o.dates.end} (${o.dates.days} сут.)`,
      `${o.delivery.type}${o.delivery.address ? ': ' + o.delivery.address : ''}`,
      ...o.items.map(i => `• ${i.name} × ${i.qty} — ${i.pricePerDay} ₽/сут`),
      `Аренда: ${o.rent} ₽; диски: ${o.consumables} ₽`,
      ...(o.wearItems || []).map(i => `Износ диска (${i.name}, ${i.qty} шт.): ${i.pricePerMm} ₽ за 1 мм.`),
      ...(o.consumableItems || []).map(i => `Расходник: ${i.name} × ${i.quantity} — ${i.total} ₽`),
      o.delivery.type !== 'Самовывоз' ? `Доставка: ${o.delivery.estimated ? 'от ' : ''}${o.delivery.price} ₽` : '',
      `Итого: ${o.delivery.estimated ? 'от ' : ''}${o.total} ₽`,
      `При получении: ${o.delivery.estimated ? 'от ' : ''}${o.payable} ₽`,
      o.priceEstimated ? 'Цены предварительные, требуют подтверждения менеджером.' : '',
      o.customer.comment ? `Комментарий: ${o.customer.comment}` : '',
    ].filter(Boolean).join('\n');
  }

  // ---------- Тост ----------
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-shown'), 2600);
  }

  function scrollToCatalog() { if (isProductPage) window.location.href = '/#catalog'; else $('#catalog').scrollIntoView({ behavior: 'smooth' }); }

  // ---------- События ----------
  function bind() {
    document.addEventListener('click', e => {
      const t = e.target;
      const el = sel => t.closest(sel);

      if (el('[data-variant]')) {
        const id = el('[data-variant]').dataset.variant;
        renderProductPage(id);
        document.querySelector('[data-variant][aria-pressed="true"]').focus({preventScroll:true});
        return;
      }
      if (el('[data-tariff]')) {
        const button = el('[data-tariff]');
        const days = Number(button.dataset.days);
        const today = isoDate(new Date());
        const start = state.booking.start && state.booking.start >= today ? state.booking.start : today;
        const end = new Date(start + 'T12:00');
        end.setDate(end.getDate() + days);
        Object.assign(state.booking, { start, end: isoDate(end) });
        addToCart(button.dataset.tariff, true);
        closeLayer($('#productModal'));
        renderCart(); openLayer('#cartDrawer');
        return;
      }
      if (el('[data-gallery-image]')) {
        const b = el('[data-gallery-image]');
        $('#galleryMain').src = b.dataset.galleryImage;
        $('#galleryLink').href = b.dataset.galleryImage;
        $$('.gallery__thumb').forEach(t => t.setAttribute('aria-pressed', String(t === b)));
        return;
      }
      if (el('[data-add]')) { e.stopPropagation(); addToCart(el('[data-add]').dataset.add); return; }
      if (el('[data-open]')) { openProduct(el('[data-open]').dataset.open); return; }
      if (el('[data-cat]')) {
        state.cat = el('[data-cat]').dataset.cat; update();
        if (window.innerWidth <= 860) $('#filters').classList.remove('is-open');
        return;
      }
      if (el('[data-task]')) {
        const id = el('[data-task]').dataset.task;
        state.task = state.task === id ? null : id;
        update();
        if (el('#heroTasks')) scrollToCatalog();
        return;
      }
      if (el('[data-reset]')) { resetFilters(); return; }
      if (el('[data-book]')) {
        addToCart(el('[data-book]').dataset.book, true);
        closeLayer($('#productModal'));
        renderCart(); openLayer('#cartDrawer');
        return;
      }
      if (el('[data-add-close]')) { addToCart(el('[data-add-close]').dataset.addClose); closeLayer($('#productModal')); return; }
      if (el('[data-qty]')) { const form = $('#bookingForm'); if (form) readForm(form); const b = el('[data-qty]'); changeQty(b.dataset.qty, +b.dataset.d); return; }
      if (el('[data-goto-catalog]')) { closeLayer($('#cartDrawer')); scrollToCatalog(); return; }
      if (el('[data-close]')) { closeLayer(el('.modal, .drawer')); return; }
      if (el('#cartOpen')) { renderCart(); openLayer('#cartDrawer'); return; }
      if (el('#burger')) { $('#nav').classList.toggle('is-open'); return; }
      if (el('#nav a')) { $('#nav').classList.remove('is-open'); return; }
      if (el('#filtersToggle')) { $('#filters').classList.toggle('is-open'); return; }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const open = $$('.modal:not([hidden]), .drawer:not([hidden])').pop();
        if (open) closeLayer(open);
      }
      if (e.key === 'Enter' && e.target.matches('.card')) openProduct(e.target.dataset.open);
    });

    // Пересчёт брони при изменении дат / доставки
    document.addEventListener('change', e => {
      const form = e.target.closest('#bookingForm');
      if (!form) return;
      if (['start', 'end', 'delivery'].includes(e.target.name)) {
        readForm(form);
        renderCart();
      }
    });
    document.addEventListener('submit', e => {
      if (e.target.id === 'bookingForm') { e.preventDefault(); submitBooking(e.target); }
    });

    if (isProductPage) return;
    $('#heroSearch').addEventListener('submit', e => {
      e.preventDefault();
      state.query = $('#heroQuery').value;
      $('#query').value = state.query;
      state.cat = 'all';
      state.task = null;
      update();
      scrollToCatalog();
    });
    let qTimer;
    $('#query').addEventListener('input', e => {
      clearTimeout(qTimer);
      qTimer = setTimeout(() => { state.query = e.target.value; renderGrid(); }, 150);
    });
    $('#sort').addEventListener('change', e => { state.sort = e.target.value; renderGrid(); });
    $('#onlyStock').addEventListener('change', e => { state.onlyStock = e.target.checked; renderGrid(); });
  }

  fillContacts();
  saveCart();
  if (isProductPage) renderProductPage(); else update();
  bind();
})();
