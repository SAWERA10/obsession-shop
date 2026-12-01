/* OBSESSION — demo storefront logic */
(function () {
  'use strict';

  var IMG = function (id, w) {
    return 'https://images.unsplash.com/photo-' + id + '?w=' + (w || 800) + '&q=80&auto=format&fit=crop';
  };

  var PRODUCTS = [
    { id: 1,  name: 'Tailored Wool Blazer',    cat: 'clothing',    price: 348, was: null, badge: 'NEW',  isNew: true,  img: '1594938298603-c8148c4dae35', colors: ['#1c1c1c', '#5b4a36', '#31435c'], sizes: ['S', 'M', 'L', 'XL'], desc: 'Half-canvassed and cut slim through the waist, in a breathable Italian wool twill.' },
    { id: 2,  name: 'Leather Biker Jacket',    cat: 'clothing',    price: 498, was: 625,  badge: '-20%', isNew: false, img: '1551028719-00167b16eac5', colors: ['#241a12', '#1c1c1c'], sizes: ['S', 'M', 'L', 'XL'], desc: 'Full-grain lambskin with a quilted shoulder and antique brass hardware.' },
    { id: 3,  name: 'Essential Heavy Tee',     cat: 'clothing',    price: 58,  was: null, badge: null,   isNew: false, img: '1521572163474-6864f9cf17ab', colors: ['#ffffff', '#1c1c1c', '#8a8378'], sizes: ['XS', 'S', 'M', 'L', 'XL'], desc: 'A 220gsm heavyweight cotton tee that keeps its shape, wash after wash.' },
    { id: 4,  name: 'Field Utility Jacket',    cat: 'clothing',    price: 278, was: null, badge: 'NEW',  isNew: true,  img: '1591047139829-d91aecb6caea', colors: ['#4a4a38', '#1c1c1c'], sizes: ['S', 'M', 'L', 'XL'], desc: 'Four-pocket utility jacket in dry waxed canvas. Built for weather, cut for the city.' },
    { id: 5,  name: 'Slim Indigo Jeans',       cat: 'clothing',    price: 148, was: null, badge: null,   isNew: false, img: '1542272604-787c3835535d', colors: ['#26324e', '#1c1c1c', '#7d7466'], sizes: ['30', '32', '34', '36'], desc: 'Japanese selvedge denim with just enough stretch. Slim, never skinny.' },
    { id: 6,  name: 'Cloud Fleece Hoodie',     cat: 'clothing',    price: 118, was: 148,  badge: '-20%', isNew: false, img: '1556821840-3a63f95609a7', colors: ['#d8cfc0', '#1c1c1c', '#5c6650'], sizes: ['S', 'M', 'L', 'XL'], desc: 'Brushed-back fleece with a double-lined hood and a fit that layers cleanly.' },
    { id: 7,  name: 'Oxford Button-Down Shirt',cat: 'clothing',    price: 128, was: null, badge: null,   isNew: true,  img: '1603252109303-2751441dd157', colors: ['#ffffff', '#a9bfd6', '#e8dcc8'], sizes: ['S', 'M', 'L', 'XL'], desc: 'Garment-washed Oxford cloth with a button-down collar. Tucked or not, it works.' },
    { id: 8,  name: 'Double-Breasted Suit',    cat: 'clothing',    price: 598, was: null, badge: 'NEW',  isNew: true,  img: '1507679799987-c73779587ccf', colors: ['#1c1c1c', '#31435c', '#4c4438'], sizes: ['38', '40', '42', '44'], desc: 'Our sharpest silhouette: peak lapels, a roped shoulder and a tapered trouser.' },
    { id: 9,  name: 'Court Leather Sneakers',  cat: 'shoes',       price: 178, was: null, badge: 'NEW',  isNew: true,  img: '1549298916-b41d501d3772', colors: ['#ffffff', '#1c1c1c'], sizes: ['8', '9', '10', '11', '12'], desc: 'Full-grain leather uppers on a cushioned cup sole. The white sneaker, done properly.' },
    { id: 10, name: 'Heritage Runner',         cat: 'shoes',       price: 158, was: 198,  badge: '-20%', isNew: false, img: '1560769629-975ec94e6a86', colors: ['#d9a441', '#31435c', '#1c1c1c'], sizes: ['8', '9', '10', '11', '12'], desc: 'A retro runner profile in suede and mesh, with all-day foam underfoot.' },
    { id: 11, name: 'Everyday Knit Sneakers',  cat: 'shoes',       price: 138, was: null, badge: null,   isNew: false, img: '1600185365483-26d7a4cc7519', colors: ['#8a8378', '#ffffff', '#1c1c1c'], sizes: ['8', '9', '10', '11', '12'], desc: 'One-piece knit upper that fits like a sock and breathes like one too.' },
    { id: 12, name: 'Suede Desert Boots',      cat: 'shoes',       price: 198, was: null, badge: null,   isNew: false, img: '1608231387042-66d1773070a5', colors: ['#b09a7a', '#4a3826'], sizes: ['8', '9', '10', '11', '12'], desc: 'Sand suede on a natural crepe sole. Smarter than a sneaker, easier than a brogue.' },
    { id: 13, name: 'Heritage Chronograph',    cat: 'accessories', price: 298, was: null, badge: 'NEW',  isNew: true,  img: '1523170335258-f5ed11844a49', colors: ['#b08d4f', '#1c1c1c'], sizes: ['One Size'], desc: 'A 40mm brushed-steel case, sapphire glass and a Horween leather strap.' },
    { id: 14, name: 'Leather Weekender Pack',  cat: 'accessories', price: 248, was: 310,  badge: '-20%', isNew: false, img: '1553062407-98eeb64c6a62', colors: ['#6b4a2f', '#1c1c1c'], sizes: ['One Size'], desc: 'Vegetable-tanned leather that scuffs beautifully and carries a laptop, gym kit and more.' },
    { id: 15, name: 'Acetate Sunglasses',      cat: 'accessories', price: 128, was: null, badge: null,   isNew: false, img: '1511499767150-a48a237f0083', colors: ['#1c1c1c', '#6b4a2f'], sizes: ['One Size'], desc: 'Hand-polished Italian acetate frames with nylon UV400 lenses.' },
    { id: 16, name: 'Noir Eau de Parfum',      cat: 'accessories', price: 96,  was: null, badge: null,   isNew: true,  img: '1541643600914-78b084683601', colors: ['#1c1c1c'], sizes: ['50ml', '100ml'], desc: 'Cedar, vetiver and a little smoke. Our signature scent, bottled at 50ml and 100ml.' }
  ];

  var LOOK_IDS = [13, 14, 15, 16];
  var cart = []; /* {id, size, qty} */
  var activeFilter = 'all';
  var searchTerm = '';

  var grid = document.getElementById('productGrid');
  var lookGrid = document.getElementById('lookGrid');
  var noResults = document.getElementById('noResults');

  function money(n) { return '$' + n.toFixed(2); }
  function byId(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }

  function cardHTML(p) {
    var badge = p.badge ? '<span class="badge' + (p.badge.indexOf('-') === 0 ? ' sale-badge' : '') + '">' + p.badge + '</span>' : '';
    var price = p.was
      ? '<span class="was">' + money(p.was) + '</span><span class="now-sale">' + money(p.price) + '</span>'
      : money(p.price);
    var swatches = p.colors.map(function (c) { return '<span class="swatch" style="background:' + c + '"></span>'; }).join('');
    return '<article class="card" data-id="' + p.id + '">' +
      '<div class="card-media">' + badge +
      '<img src="' + IMG(p.img) + '" alt="' + p.name + '" loading="lazy" onerror="this.style.visibility=\'hidden\'">' +
      '<button class="quick-btn" data-quick="' + p.id + '">Quick View</button></div>' +
      '<div class="card-info"><p class="card-cat">' + p.cat + '</p>' +
      '<h3 class="card-name">' + p.name + '</h3>' +
      '<p class="card-price">' + price + '</p>' +
      '<div class="swatches">' + swatches + '</div>' +
      '<button class="add-btn" data-add="' + p.id + '">Add to Cart</button></div></article>';
  }

  function matches(p) {
    var f = activeFilter;
    var okFilter = f === 'all' || (f === 'new' ? p.isNew : f === 'sale' ? !!p.was : p.cat === f);
    var okSearch = !searchTerm || (p.name + ' ' + p.cat).toLowerCase().indexOf(searchTerm) !== -1;
    return okFilter && okSearch;
  }

  function renderGrid() {
    var list = PRODUCTS.filter(matches);
    grid.innerHTML = list.map(cardHTML).join('');
    noResults.hidden = list.length > 0;
  }

  function renderLook() {
    lookGrid.innerHTML = LOOK_IDS.map(function (id) { return cardHTML(byId(id)); }).join('');
  }

  /* ---------- Cart ---------- */
  var drawer = document.getElementById('cartDrawer');
  var scrim = document.getElementById('scrim');
  var cartItemsEl = document.getElementById('cartItems');
  var cartEmptyEl = document.getElementById('cartEmpty');
  var cartFootEl = document.getElementById('cartFoot');

  function cartCountTotal() { return cart.reduce(function (s, i) { return s + i.qty; }, 0); }
  function cartSubtotal() { return cart.reduce(function (s, i) { return s + byId(i.id).price * i.qty; }, 0); }

  function renderCart() {
    var count = cartCountTotal();
    document.getElementById('cartCount').textContent = count;
    document.getElementById('cartHeadCount').textContent = '(' + count + ')';
    cartEmptyEl.style.display = cart.length ? 'none' : 'block';
    cartFootEl.style.display = cart.length ? 'block' : 'none';
    cartItemsEl.innerHTML = cart.map(function (item, idx) {
      var p = byId(item.id);
      return '<div class="cart-item">' +
        '<img src="' + IMG(p.img, 200) + '" alt="' + p.name + '" onerror="this.style.visibility=\'hidden\'">' +
        '<div class="ci-info"><p class="ci-name">' + p.name + '</p>' +
        '<p class="ci-meta">Size ' + item.size + ' · ' + money(p.price) + '</p>' +
        '<div class="ci-controls"><span class="qty-mini">' +
        '<button data-dec="' + idx + '" aria-label="Decrease">−</button><span>' + item.qty + '</span>' +
        '<button data-inc="' + idx + '" aria-label="Increase">+</button></span>' +
        '<button class="ci-remove" data-remove="' + idx + '">Remove</button></div></div>' +
        '<span class="ci-price">' + money(p.price * item.qty) + '</span></div>';
    }).join('');
    document.getElementById('cartSubtotal').textContent = money(cartSubtotal());
  }

  function addToCart(id, size, qty) {
    size = size || byId(id).sizes[Math.min(1, byId(id).sizes.length - 1)];
    qty = qty || 1;
    var found = null;
    cart.forEach(function (i) { if (i.id === id && i.size === size) found = i; });
    if (found) found.qty += qty; else cart.push({ id: id, size: size, qty: qty });
    renderCart();
    showToast('Added to cart — ' + byId(id).name + ' (Size ' + size + ')');
  }

  function openCart() { drawer.classList.add('open'); scrim.classList.add('open'); }
  function closeCart() { drawer.classList.remove('open'); scrim.classList.remove('open'); }

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ---------- Quick view ---------- */
  var quickModal = document.getElementById('quickModal');
  var qId = null, qSize = null, qQty = 1;

  function openQuick(id) {
    var p = byId(id);
    qId = id; qQty = 1; qSize = p.sizes[Math.min(1, p.sizes.length - 1)];
    document.getElementById('qImg').src = IMG(p.img, 1000);
    document.getElementById('qImg').alt = p.name;
    document.getElementById('qCat').textContent = p.cat;
    document.getElementById('qName').textContent = p.name;
    document.getElementById('qPrice').innerHTML = p.was
      ? '<span class="was">' + money(p.was) + '</span>' + money(p.price)
      : money(p.price);
    document.getElementById('qDesc').textContent = p.desc;
    document.getElementById('qQty').textContent = qQty;
    document.getElementById('qSizes').innerHTML = p.sizes.map(function (s) {
      return '<button class="size-btn' + (s === qSize ? ' selected' : '') + '" data-size="' + s + '">' + s + '</button>';
    }).join('');
    quickModal.hidden = false;
  }
  function closeQuick() { quickModal.hidden = true; }

  /* ---------- Checkout ---------- */
  var checkoutModal = document.getElementById('checkoutModal');
  function openCheckout() {
    if (!cart.length) return;
    closeCart();
    var sub = cartSubtotal();
    var ship = sub >= 150 ? 0 : 12;
    document.getElementById('checkoutLines').innerHTML = cart.map(function (i) {
      var p = byId(i.id);
      return '<div class="co-line"><span>' + p.name + ' · Size ' + i.size + ' × ' + i.qty + '</span><span>' + money(p.price * i.qty) + '</span></div>';
    }).join('');
    document.getElementById('coSubtotal').textContent = money(sub);
    document.getElementById('coShipping').textContent = ship === 0 ? 'Free' : money(ship);
    document.getElementById('coTotal').textContent = money(sub + ship);
    document.getElementById('orderMsg').textContent = '';
    checkoutModal.hidden = false;
  }

  /* ---------- Filters & nav ---------- */
  function setFilter(f) {
    activeFilter = f;
    document.querySelectorAll('.filter-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-filter') === f);
    });
    renderGrid();
  }
  document.getElementById('filters').addEventListener('click', function (e) {
    var b = e.target.closest('.filter-btn');
    if (b) setFilter(b.getAttribute('data-filter'));
  });
  document.querySelectorAll('[data-nav]').forEach(function (el) {
    el.addEventListener('click', function () { setFilter(el.getAttribute('data-nav')); });
  });

  /* ---------- Global click delegation ---------- */
  document.addEventListener('click', function (e) {
    var quick = e.target.closest('[data-quick]');
    if (quick) { openQuick(parseInt(quick.getAttribute('data-quick'), 10)); return; }
    var add = e.target.closest('[data-add]');
    if (add) { addToCart(parseInt(add.getAttribute('data-add'), 10)); return; }
    var inc = e.target.closest('[data-inc]');
    if (inc) { cart[parseInt(inc.getAttribute('data-inc'), 10)].qty++; renderCart(); return; }
    var dec = e.target.closest('[data-dec]');
    if (dec) {
      var i = parseInt(dec.getAttribute('data-dec'), 10);
      cart[i].qty--;
      if (cart[i].qty <= 0) cart.splice(i, 1);
      renderCart(); return;
    }
    var rem = e.target.closest('[data-remove]');
    if (rem) { cart.splice(parseInt(rem.getAttribute('data-remove'), 10), 1); renderCart(); return; }
    var sizeBtn = e.target.closest('[data-size]');
    if (sizeBtn) {
      qSize = sizeBtn.getAttribute('data-size');
      document.querySelectorAll('#qSizes .size-btn').forEach(function (b) {
        b.classList.toggle('selected', b.getAttribute('data-size') === qSize);
      });
      return;
    }
    if (e.target.closest('[data-close]')) { closeQuick(); checkoutModal.hidden = true; }
  });

  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.getElementById('checkoutBtn').addEventListener('click', openCheckout);

  document.getElementById('qPlus').addEventListener('click', function () {
    qQty++; document.getElementById('qQty').textContent = qQty;
  });
  document.getElementById('qMinus').addEventListener('click', function () {
    if (qQty > 1) qQty--;
    document.getElementById('qQty').textContent = qQty;
  });
  document.getElementById('qAdd').addEventListener('click', function () {
    if (qId !== null) { addToCart(qId, qSize, qQty); closeQuick(); openCart(); }
  });

  document.getElementById('placeOrderBtn').addEventListener('click', function () {
    document.getElementById('orderMsg').textContent = 'Thank you. Order #OBS-2026-0142 confirmed (demo). A confirmation email is on its way.';
    cart = [];
    renderCart();
  });

  /* ---------- Search & menu ---------- */
  var searchBar = document.getElementById('searchBar');
  document.getElementById('searchBtn').addEventListener('click', function () {
    searchBar.classList.toggle('open');
    if (searchBar.classList.contains('open')) document.getElementById('searchInput').focus();
  });
  function runSearch() {
    searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
    renderGrid();
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  }
  document.getElementById('searchGo').addEventListener('click', runSearch);
  document.getElementById('searchInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') runSearch();
  });
  document.getElementById('burgerBtn').addEventListener('click', function () {
    document.getElementById('mainNav').classList.toggle('open');
  });

  /* ---------- Newsletter ---------- */
  document.getElementById('newsletterForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = document.getElementById('newsletterEmail').value.trim();
    if (email) {
      document.getElementById('newsletterMsg').textContent = 'Welcome to the list. Your 10% code is on its way to ' + email + '.';
      document.getElementById('newsletterEmail').value = '';
    }
  });

  /* ---------- Modals: backdrop & escape ---------- */
  [quickModal, checkoutModal].forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target === m) m.hidden = true; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeQuick(); checkoutModal.hidden = true; closeCart(); }
  });

  renderGrid();
  renderLook();
  renderCart();
})();
