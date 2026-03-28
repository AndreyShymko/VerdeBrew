const products = [
  { id: 'beans-1', category: 'beans', roast: 'medium', name: 'Brazil Santos Classic', taste: 'шоколад, горіх, карамель', weight: '250 г', price: 345, badge: 'Хіт', description: 'М’який та збалансований смак для щоденного еспресо або фільтра.' },
  { id: 'beans-2', category: 'beans', roast: 'medium', name: 'Colombia Huila Velvet', taste: 'какао, цитрус, тростинний цукор', weight: '250 г', price: 365, badge: 'Новинка', description: 'Соковита колумбійська кава з чистим післясмаком.' },
  { id: 'beans-3', category: 'beans', roast: 'light', name: 'Ethiopia Sidamo Bloom', taste: 'жасмин, ягоди, чай', weight: '250 г', price: 390, badge: 'Світле', description: 'Яскравий аромат і делікатна кислотність для альтернативи.' },
  { id: 'beans-4', category: 'beans', roast: 'dark', name: 'Italian Roast Forte', taste: 'темний шоколад, димок, какао', weight: '250 г', price: 335, badge: 'Темне', description: 'Щільний смак для поціновувачів інтенсивної чашки.' },
  { id: 'beans-5', category: 'beans', roast: 'medium', name: 'Guatemala Antigua', taste: 'карамель, яблуко, какао', weight: '250 г', price: 378, badge: 'Зерно', description: 'Солодкий профіль з приємним фруктовим акцентом.' },
  { id: 'beans-6', category: 'beans', roast: 'light', name: 'Kenya Sunrise AA', taste: 'смородина, цитрус, тростина', weight: '250 г', price: 405, badge: 'Фільтр', description: 'Яскрава кенійська кава з виразною кислотністю.' },
  { id: 'beans-7', category: 'beans', roast: 'medium', name: 'Peru Andes Soft', taste: 'мигдаль, молочний шоколад, слива', weight: '250 г', price: 349, badge: 'Зерно', description: 'Спокійний солодкий профіль для кожного дня.' },
  { id: 'beans-8', category: 'beans', roast: 'dark', name: 'Espresso House Blend', taste: 'горіх, карамель, какао', weight: '250 г', price: 355, badge: 'Еспресо', description: 'Фірмова суміш для насиченої чашки без зайвої гіркоти.' },
  { id: 'beans-9', category: 'beans', roast: 'medium', name: 'Costa Rica Honey Touch', taste: 'мед, цитрус, абрикос', weight: '250 г', price: 382, badge: 'Хіт', description: 'Солодкий honey-процес із м’яким фруктовим тілом.' },
  { id: 'beans-10', category: 'beans', roast: 'light', name: 'Rwanda Lake Kivu', taste: 'червоні ягоди, чай, цукор', weight: '250 г', price: 387, badge: 'Світле', description: 'Витончений профіль для пуроверу та V60.' },
  { id: 'beans-11', category: 'beans', roast: 'medium', name: 'Mexico Chiapas Brown', taste: 'горіх, шоколад, апельсин', weight: '250 г', price: 344, badge: 'Зерно', description: 'М’який смак із теплим шоколадним характером.' },
  { id: 'beans-12', category: 'beans', roast: 'dark', name: 'Midnight Espresso', taste: 'какао, спеції, чорний цукор', weight: '250 г', price: 342, badge: 'Темне', description: 'Інтенсивний смак для молочних кавових напоїв.' },
  { id: 'beans-13', category: 'beans', roast: 'light', name: 'Panama Breeze', taste: 'квітка, лимон, тростина', weight: '250 г', price: 415, badge: 'Фільтр', description: 'Легка та чиста чашка з квітковим ароматом.' },
  { id: 'beans-14', category: 'beans', roast: 'medium', name: 'Honduras Terra', taste: 'карамель, фундук, яблуко', weight: '250 г', price: 352, badge: 'Зерно', description: 'Солодка збалансована кава для дому й офісу.' },
  { id: 'beans-15', category: 'beans', roast: 'medium', name: 'Nicaragua Gold Roast', taste: 'карамель, какао, груша', weight: '250 г', price: 358, badge: 'Новинка', description: 'Округлий смак з м’якою фруктовою нотою.' },
  { id: 'beans-16', category: 'beans', roast: 'dark', name: 'Mocha Night Blend', taste: 'гіркий шоколад, горіх, спеції', weight: '250 г', price: 348, badge: 'Еспресо', description: 'Щільне тіло та довгий післясмак.' },
  { id: 'beans-17', category: 'beans', roast: 'medium', name: 'El Salvador Calm Cup', taste: 'карамель, слива, шоколад', weight: '250 г', price: 360, badge: 'Зерно', description: 'Спокійний солодкий профіль із чистою чашкою.' },
  { id: 'beans-18', category: 'beans', roast: 'light', name: 'Burundi Hilltop', taste: 'ягоди, цитрус, чорний чай', weight: '250 г', price: 398, badge: 'Світле', description: 'Яскрава та ароматна кава для альтернативи.' },
  { id: 'beans-19', category: 'beans', roast: 'medium', name: 'Signature Verde Blend', taste: 'карамель, мигдаль, шоколад', weight: '250 г', price: 339, badge: 'Хіт', description: 'Фірмовий бленд із максимально універсальним профілем.' },
  { id: 'beans-20', category: 'beans', roast: 'dark', name: 'Deep Forest Roast', taste: 'какао, патока, спеції', weight: '250 г', price: 336, badge: 'Темне', description: 'Насичена темна обсмажка для насичених напоїв.' },
  { id: 'drip-1', category: 'drip', roast: 'medium', name: 'Drip Brazil Everyday', taste: 'шоколад, горіх, карамель', weight: '5 пакетів', price: 249, badge: 'Дріп', description: 'Зручний набір дріп-кави для щоденних пауз.' },
  { id: 'drip-2', category: 'drip', roast: 'light', name: 'Drip Ethiopia Floral', taste: 'жасмин, ягоди, чай', weight: '5 пакетів', price: 269, badge: 'Дріп', description: 'Ароматний та легкий набір для альтернативного смаку.' },
  { id: 'drip-3', category: 'drip', roast: 'medium', name: 'Drip Colombia Smooth', taste: 'какао, цитрус, карамель', weight: '5 пакетів', price: 259, badge: 'Хіт', description: 'Збалансований смак без зайвих зусиль.' },
  { id: 'drip-4', category: 'drip', roast: 'dark', name: 'Drip Espresso Strong', taste: 'темний шоколад, какао', weight: '5 пакетів', price: 245, badge: 'Дріп', description: 'Щільний та насичений варіант для ранку.' },
  { id: 'drip-5', category: 'drip', roast: 'medium', name: 'Drip Costa Rica Honey', taste: 'мед, абрикос, цитрус', weight: '5 пакетів', price: 265, badge: 'Новинка', description: 'Солодкий профіль з приємною фруктовою нотою.' },
  { id: 'drip-6', category: 'drip', roast: 'light', name: 'Drip Rwanda Berry', taste: 'ягоди, чай, тростина', weight: '5 пакетів', price: 272, badge: 'Дріп', description: 'Легка і соковита чашка для поціновувачів фруктових нот.' },
  { id: 'drip-7', category: 'drip', roast: 'medium', name: 'Drip Verde Signature', taste: 'карамель, мигдаль, шоколад', weight: '5 пакетів', price: 255, badge: 'Хіт', description: 'Фірмовий смак у швидкому дріп-форматі.' }
];

const roastLabels = { light: 'Світле', medium: 'Середнє', dark: 'Темне' };

function productVisual(type) {
  return `<div class="product-media">${type === 'drip' ? '<div class="product-drip"></div>' : '<div class="product-bag"></div>'}</div>`;
}

function productCard(product) {
  return `
    <article class="product-card">
      <a href="product.html?id=${product.id}">${productVisual(product.category)}</a>
      <div class="tags">
        <span class="tag">${product.badge}</span>
        <span class="tag">${product.category === 'beans' ? 'Зерно' : 'Дріп-кава'}</span>
      </div>
      <div class="product-title-row">
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
      </div>
      <p class="small-muted">${product.taste}</p>
      <div class="price-row">
        <span class="price">${product.price} грн</span>
        <span class="small-muted">${product.weight}</span>
      </div>
      <div class="cart-row">
        <a href="product.html?id=${product.id}" class="text-link">Переглянути</a>
        <button class="btn btn-primary add-to-cart" data-id="${product.id}">Додати</button>
      </div>
    </article>
  `;
}

function renderFeatured() {
  const target = document.getElementById('featured-products');
  if (!target) return;
  const featured = ['beans-1', 'beans-3', 'beans-9', 'drip-3', 'drip-7', 'beans-19']
    .map(id => products.find(p => p.id === id));
  target.innerHTML = featured.map(productCard).join('');
}

function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const roastFilter = document.getElementById('roastFilter');
  const resultsCount = document.getElementById('resultsCount');

  const update = () => {
    const q = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const roast = roastFilter.value;

    const filtered = products.filter(product => {
      const matchesText = [product.name, product.taste, product.description].join(' ').toLowerCase().includes(q);
      const matchesCategory = category === 'all' || product.category === category;
      const matchesRoast = roast === 'all' || product.roast === roast;
      return matchesText && matchesCategory && matchesRoast;
    });

    resultsCount.textContent = filtered.length;
    grid.innerHTML = filtered.map(productCard).join('');
    bindAddToCart();
  };

  [searchInput, categoryFilter, roastFilter].forEach(el => el.addEventListener('input', update));
  update();
}

function renderProductPage() {
  const target = document.getElementById('product-page');
  if (!target) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'beans-1';
  const product = products.find(item => item.id === id) || products[0];
  const related = products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 3);

  target.innerHTML = `
    <section class="product-layout">
      <div class="product-gallery">
        ${product.category === 'drip' ? '<div class="product-drip"></div>' : '<div class="product-bag"></div>'}
      </div>
      <div class="product-copy">
        <p class="eyebrow">${product.category === 'beans' ? 'Кава в зернах' : 'Дріп-кава'}</p>
        <h1>${product.name}</h1>
        <div class="tags">
          <span class="tag">${product.badge}</span>
          <span class="tag">${roastLabels[product.roast]}</span>
          <span class="tag">${product.weight}</span>
        </div>
        <p>${product.description}</p>
        <div class="price-row">
          <span class="price">${product.price} грн</span>
          <span class="small-muted">Нотки смаку: ${product.taste}</span>
        </div>
        <ul class="specs">
          <li>Категорія: ${product.category === 'beans' ? 'Кава в зернах' : 'Дріп-кава'}</li>
          <li>Обсмаження: ${roastLabels[product.roast]}</li>
          <li>Вага / формат: ${product.weight}</li>
          <li>Email для зв’язку: simkoa99@gmail.com</li>
        </ul>
        <div class="hero-actions">
          <button class="btn btn-primary add-to-cart" data-id="${product.id}">Додати у кошик</button>
          <a href="catalog.html" class="btn btn-secondary">Назад до каталогу</a>
        </div>
      </div>
    </section>
    <section class="related-products">
      <div class="section-head">
        <div>
          <p class="eyebrow">Рекомендації</p>
          <h2>Схожі товари</h2>
        </div>
      </div>
      <div class="product-grid">
        ${related.map(productCard).join('')}
      </div>
    </section>
  `;
  bindAddToCart();
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem('verdeCart')) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('verdeCart', JSON.stringify(cart));
}

function updateCartUI() {
  const cart = getCart();
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  });
  const itemsBox = document.getElementById('cart-items');
  if (itemsBox) {
    if (!cart.length) {
      itemsBox.innerHTML = '<div class="cart-item"><strong>Кошик порожній</strong><p class="small-muted">Додайте товари для демонстрації наповнення кошика.</p></div>';
    } else {
      itemsBox.innerHTML = cart.map(item => `
        <div class="cart-item">
          <strong>${item.name}</strong>
          <p class="small-muted">${item.qty} × ${item.price} грн</p>
        </div>
      `).join('');
    }
  }
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  saveCart(cart);
  updateCartUI();
  openCart();
}

function bindAddToCart() {
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.onclick = () => addToCart(button.dataset.id);
  });
}

function openCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('overlay');
  if (!drawer || !overlay) return;
  drawer.classList.add('open');
  overlay.classList.add('show');
}

function closeCart() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('overlay');
  if (!drawer || !overlay) return;
  drawer.classList.remove('open');
  overlay.classList.remove('show');
}

function bindCartControls() {
  document.querySelectorAll('[data-open-cart]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openCart();
    });
  });
  document.querySelectorAll('[data-close-cart]').forEach(btn => btn.addEventListener('click', closeCart));
  document.getElementById('overlay')?.addEventListener('click', closeCart);
}

function bindMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

renderFeatured();
renderCatalog();
renderProductPage();
bindAddToCart();
bindCartControls();
bindMenu();
updateCartUI();
