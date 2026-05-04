// === ДАННЫЕ О ТОВАРАХ ===
const products = [
    { id: 1, title: "AirPods 3 premium", price: 620, image: "./img/AirPods 3 premium.jfif", rating: 4.8, category: "headphones", description: "Беспроводные наушники AirPods 3 premium с улучшенным качеством звука. Пространственное аудио, адаптивный эквалайзер, до 30 часов работы с кейсом." },
    { id: 2, title: "AirPods 3 premium +", price: 760, image: "./img/AirPods 3 premium.jfif", rating: 4.8, category: "headphones", description: "Расширенная версия AirPods 3 с улучшенным микрофоном и шумоподавлением. Идеально для звонков и музыки." },
    { id: 3, title: "AirPods 4 premium", price: 860, image: "./img/AirPods 4 premium.jpg", rating: 4.8, category: "headphones", description: "Новое поколение AirPods 4 с обновлённым дизайном и улучшенной эргономикой. Комфортная посадка на весь день." },
    { id: 4, title: "AirPods 4 premium +", price: 1570, image: "./img/AirPods 4 premium.jpg", rating: 4.8, category: "headphones", description: "Топовая версия AirPods 4 с активным шумоподавлением и прозрачным режимом. Премиальное качество звука." },
    { id: 5, title: "AirPods Pro 2 premium", price: 960, image: "./img/AirPods Pro 2 premium.jpg", rating: 4.8, category: "headphones", description: "Профессиональные наушники с активным шумоподавлением. Адаптивный звук, персонализированное пространственное аудио." },
    { id: 6, title: "AirPods Pro 2 lux", price: 960, image: "./img/AirPods Pro 2 premium.jpg", rating: 4.8, category: "headphones", description: "Lux версия AirPods Pro 2 с улучшенными материалами и расширенной гарантией. Премиальный опыт использования." },
    { id: 7, title: "AirPods Max 2 premium", price: 4950, image: "./img/AirPods Max premium.jpg", rating: 4.8, category: "headphones", description: "Полноразмерные наушники премиум-класса. Вычислительное аудио, активное шумоподавление, до 20 часов работы." },
    { id: 8, title: "AirPods Max premium", price: 4950, image: "./img/AirPods Max premium.jpg", rating: 4.8, category: "headphones", description: "Флагманские наушники Apple с непревзойдённым качеством звука. Алюминиевые чашки, сетчатый оголовье." },
    { id: 9, title: "Marshall MAJOR IV", price: 2350, image: "./img/Marshall major iv.jpg", rating: 4.8, category: "headphones", description: "Легендарный звук Marshall в компактном формате. 80+ часов работы, беспроводная зарядка, складная конструкция." },
    { id: 10, title: "Marshall MAJOR V", price: 3150, image: "./img/Marshall major v.jpg", rating: 4.8, category: "headphones", description: "Новое поколение MAJOR с улучшенным звучанием и увеличенным временем работы. Классический дизайн Marshall." },
    { id: 11, title: "X9 MINI", price: 1300, image: "./img/X9 mini.jpg", rating: 4.8, category: "Smart-Watch", description: "Компактные смарт-часы с мониторингом здоровья. Пульс, сон, шаги, уведомления. До 7 дней работы." },
    { id: 12, title: "X8 PRO", price: 1300, image: "./img/X8 pro.jpg", rating: 4.8, category: "Smart-Watch", description: "Продвинутые смарт-часы с AMOLED дисплеем. GPS, NFC, более 100 спортивных режимов." },
    { id: 13, title: "Х8+ ULTRA", price: 1350, image: "./img/X8+ Ultra.jpg", rating: 4.8, category: "Smart-Watch", description: "Флагманские смарт-часы в ультра-прочном корпусе. Сапфировое стекло, титановый корпус, до 14 дней работы." },
    { id: 14, title: "Apple Pencil 1", price: 1200, image: "./img/Pencil 1.jpg", rating: 4.8, category: "accessories", description: "Стиlus первого поколения для iPad. Точное рисование, низкая задержка, магнитное крепление." },
    { id: 15, title: "Apple Pencil 2", price: 1170, image: "./img/Pencil 1.jpg", rating: 4.8, category: "accessories", description: "Стиlus второго поколения с беспроводной зарядкой. Двойное касание для переключения инструментов." },
    { id: 16, title: "Фен Dyson HD16", price: 4800, image: "./img/Dyson HD16.jpg", rating: 4.8, category: "hair-dryers", description: "Интеллектуальный фен с контролем температуры. Защита волос от перегрева, 5 насадок в комплекте." },
    { id: 17, title: "Выпрямитель Dyson", price: 7000, image: "./img/Выпрямитель Dyson.jpg", rating: 4.8, category: "hair-dryers", description: "Беспроводной выпрямитель для идеальных локонов. До 45 минут работы, 5 температурных режимов." },
    { id: 19, title: "Стайлер Dyson HS 05 Long", price: 7150, image: "./img/Dyson HS05 Long.jpg", rating: 4.8, category: "hair-dryers", description: "Многофункциональный стайлер для длинных волос. 6 насадок, автоматическая завивка, бережная укладка." },
    { id: 20, title: "Стайлер Dyson HS 08", price: 8800, image: "./img/Dyson HS08.jpg", rating: 4.8, category: "hair-dryers", description: "Новейший стайлер Dyson с улучшенной технологией. Быстрая укладка, меньше повреждений волос." },
    { id: 21, title: "Фен Dyson", price: 2500, image: "./img/Dyson.jpg", rating: 4.8, category: "hair-dryers", description: "Компактный фен Dyson для путешествий. Мощный поток воздуха, лёгкий вес, складная ручка." }
];

// === КОНСТАНТЫ ===
const MIN_ORDER_QUANTITY = 5;
let cart = [];
let favorites = [];

// === ИНИЦИАЛИЗАЦИЯ ПОСЛЕ ЗАГРУЗКИ DOM ===
document.addEventListener('DOMContentLoaded', () => {
    // Получаем все элементы
    const cartIcon = document.getElementById('cartIcon');
    const wishlistIcon = document.getElementById('wishlistIcon');
    const cartModal = document.getElementById('cartModal');
    const wishlistModal = document.getElementById('wishlistModal');
    const orderFormModal = document.getElementById('orderFormModal');
    const productDetailModal = document.getElementById('productDetailModal');
    const closeCart = document.getElementById('closeCart');
    const closeWishlist = document.getElementById('closeWishlist');
    const closeOrderForm = document.getElementById('closeOrderForm');
    const closeProductDetail = document.getElementById('closeProductDetail');
    const overlay = document.getElementById('overlay');
    const cartItems = document.getElementById('cartItems');
    const wishlistItems = document.getElementById('wishlistItems');
    const totalAmount = document.getElementById('totalAmount');
    const cartCount = document.querySelector('.cart-count');
    const wishlistCount = document.querySelector('.wishlist-count');
    const openOrderFormBtn = document.getElementById('openOrderFormBtn');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const viewProductsBtn = document.getElementById('viewProductsBtn');
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    const navLinks = document.querySelectorAll('.nav-link');
    const pageContents = document.querySelectorAll('.page-content');
    const mainContent = document.getElementById('mainContent');
    const siteLogo = document.querySelector('.logo');
    
    // Элементы детального просмотра товара
    const detailImage = document.getElementById('detailImage');
    const detailTitle = document.getElementById('detailTitle');
    const detailPrice = document.getElementById('detailPrice');
    const detailRating = document.getElementById('detailRating');
    const detailDescription = document.getElementById('detailDescription');
    const detailQuantity = document.getElementById('detailQuantity');
    const quantityMinus = document.getElementById('quantityMinus');
    const quantityPlus = document.getElementById('quantityPlus');
    const addToCartDetail = document.getElementById('addToCartDetail');
    
    let currentProductId = null;

    // Проверка на существование элементов
    if (!cartIcon || !cartModal || !overlay) {
        console.error('Некоторые элементы не найдены в DOM');
        return;
    }

    // === ОБРАБОТЧИКИ СОБЫТИЙ ===
    
    // 🔥 Клик по логотипу - ПЕРЕЗАГРУЗКА САЙТА
    if (siteLogo) {
        siteLogo.style.cursor = 'pointer';
        siteLogo.addEventListener('click', (e) => {
            e.preventDefault();
            location.reload();
        });
    }

    // Открытие корзины
    cartIcon.addEventListener('click', () => {
        cartModal.classList.add('active');
        overlay.classList.add('active');
        updateCartDisplay();
    });

    // Открытие избранного
    wishlistIcon.addEventListener('click', () => {
        wishlistModal.classList.add('active');
        overlay.classList.add('active');
        updateWishlistDisplay();
    });

    // Закрытие модальных окон
    closeCart.addEventListener('click', () => {
        cartModal.classList.remove('active');
        overlay.classList.remove('active');
    });

    closeWishlist.addEventListener('click', () => {
        wishlistModal.classList.remove('active');
        overlay.classList.remove('active');
    });

    closeOrderForm.addEventListener('click', () => {
        orderFormModal.classList.remove('active');
        clearFormErrors();
    });

    closeProductDetail.addEventListener('click', () => {
        productDetailModal.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Закрытие при клике на overlay (фон)
    overlay.addEventListener('click', () => {
        cartModal.classList.remove('active');
        wishlistModal.classList.remove('active');
        orderFormModal.classList.remove('active');
        productDetailModal.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Закрытие детального просмотра при клике НА ФОН
    if (productDetailModal) {
        productDetailModal.addEventListener('click', (e) => {
            if (e.target === productDetailModal) {
                productDetailModal.classList.remove('active');
                overlay.classList.remove('active');
            }
        });
    }

    // Открытие формы заказа
    if (openOrderFormBtn) {
        openOrderFormBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Корзина пуста!', 'error');
                return;
            }
            
            const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
            if (totalQuantity < MIN_ORDER_QUANTITY) {
                showNotification(`Минимальный заказ для оптовой покупки — ${MIN_ORDER_QUANTITY} единиц товара! Сейчас у вас ${totalQuantity}.`, 'error');
                return;
            }
            
            orderFormModal.classList.add('active');
        });
    }

    // Вкладки
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            
            const tabId = tab.getAttribute('data-tab');
            document.getElementById(`tab-${tabId}`).classList.add('active');
            
            if (tabId === 'all') {
                renderProducts(products, 'productsContainer');
            } else {
                const filteredProducts = products.filter(product => product.category === tabId);
                renderProducts(filteredProducts, `${tabId}Container`);
            }
        });
    });

    // Навигация
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            
            pageContents.forEach(p => p.classList.remove('active'));
            
            switch(page) {
                case 'about':
                    document.getElementById('aboutPage').classList.add('active');
                    break;
                case 'delivery':
                    document.getElementById('deliveryPage').classList.add('active');
                    break;
                case 'warranty':
                    document.getElementById('warrantyPage').classList.add('active');
                    break;
                case 'returns':
                    document.getElementById('returnsPage').classList.add('active');
                    break;
                case 'contacts':
                    document.getElementById('contactsPage').classList.add('active');
                    break;
                case 'headphones':
                case 'Smart-Watch':
                case 'accessories':
                case 'hair-dryers':
                    activateTab(page);
                    break;
                case 'home':
                default:
                    mainContent.style.display = 'block';
                    break;
            }
        });
    });

    // Кнопка "Смотреть акции"
    if (viewProductsBtn) {
        viewProductsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelector('.section-title').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // Поиск
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            if (query.length === 0) {
                searchResults.style.display = 'none';
                return;
            }
            
            const filteredProducts = products.filter(product =>
                product.title.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );
            
            if (filteredProducts.length > 0) {
                searchResults.innerHTML = '';
                filteredProducts.forEach(product => {
                    const resultItem = document.createElement('div');
                    resultItem.className = 'search-result-item';
                    resultItem.innerHTML = `
                        <div class="search-result-title">${product.title}</div>
                        <div class="search-result-price">${product.price.toLocaleString()} ₽</div>
                    `;
                    resultItem.addEventListener('click', () => {
                        addToCart(product.id);
                        searchInput.value = '';
                        searchResults.style.display = 'none';
                    });
                    searchResults.appendChild(resultItem);
                });
                searchResults.style.display = 'block';
            } else {
                searchResults.innerHTML = '<div class="search-result-item">Товары не найдены</div>';
                searchResults.style.display = 'block';
            }
        });

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }

    // Оформление заказа
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', () => {
            clearFormErrors();
            
            const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
            if (totalQuantity < MIN_ORDER_QUANTITY) {
                showNotification(`Минимальный заказ — ${MIN_ORDER_QUANTITY} единиц товара!`, 'error');
                return;
            }
            
            const customerName = document.getElementById('customerName').value.trim();
            const customerPhone = document.getElementById('customerPhone').value.trim();
            const customerEmail = document.getElementById('customerEmail').value.trim();
            const deliveryAddress = document.getElementById('deliveryAddress').value.trim();
            const deliveryMethod = document.getElementById('deliveryMethod').value;
            const paymentMethod = document.getElementById('paymentMethod').value;
            
            let isValid = true;
            
            if (!customerName) { showError('customerName'); isValid = false; }
            if (!customerPhone || !isValidPhone(customerPhone)) { showError('customerPhone'); isValid = false; }
            if (customerEmail && !isValidEmail(customerEmail)) { showError('customerEmail'); isValid = false; }
            if (!deliveryAddress) { showError('deliveryAddress'); isValid = false; }
            if (!deliveryMethod) { showError('deliveryMethod'); isValid = false; }
            if (!paymentMethod) { showError('paymentMethod'); isValid = false; }
            
            if (!isValid) {
                showNotification('Заполните все обязательные поля', 'error');
                return;
            }
            
            showNotification('Заказ успешно оформлен!', 'success');
            orderFormModal.classList.remove('active');
            cart = [];
            updateCartCount();
            updateCartDisplay();
            
            document.getElementById('customerName').value = '';
            document.getElementById('customerPhone').value = '';
            document.getElementById('customerEmail').value = '';
            document.getElementById('deliveryAddress').value = '';
            document.getElementById('deliveryMethod').value = '';
            document.getElementById('paymentMethod').value = '';
            document.getElementById('orderComment').value = '';
        });
    }

    // === ОБРАБОТЧИКИ ДЛЯ ДЕТАЛЬНОГО ПРОСМОТРА ТОВАРА ===
    
    // Уменьшение количества
    if (quantityMinus) {
        quantityMinus.addEventListener('click', (e) => {
            e.stopPropagation();
            const currentValue = parseInt(detailQuantity.value);
            if (currentValue > 1) {
                detailQuantity.value = currentValue - 1;
            }
        });
    }

    // Увеличение количества
    if (quantityPlus) {
        quantityPlus.addEventListener('click', (e) => {
            e.stopPropagation();
            const currentValue = parseInt(detailQuantity.value);
            detailQuantity.value = currentValue + 1;
        });
    }

    // Валидация ввода количества
    if (detailQuantity) {
        detailQuantity.addEventListener('input', () => {
            let value = parseInt(detailQuantity.value);
            if (isNaN(value) || value < 1) {
                detailQuantity.value = 1;
            }
        });
    }

    // 🔥 Добавление в корзину из детального просмотра - ИСПРАВЛЕНО
    if (addToCartDetail) {
        addToCartDetail.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            
            console.log('Кнопка нажата, currentProductId:', currentProductId);
            
            if (currentProductId) {
                const quantity = parseInt(detailQuantity.value) || 1;
                console.log('Добавляем товар ID:', currentProductId, 'Количество:', quantity);
                
                const product = products.find(p => p.id === currentProductId);
                if (product) {
                    addToCartWithQuantity(currentProductId, quantity);
                    // Закрываем модальное окно
                    if (productDetailModal) {
                        productDetailModal.classList.remove('active');
                    }
                    if (overlay) {
                        overlay.classList.remove('active');
                    }
                } else {
                    showNotification('Товар не найден!', 'error');
                }
            } else {
                showNotification('Ошибка: товар не выбран!', 'error');
            }
        });
    } else {
        console.error('Кнопка addToCartDetail не найдена!');
    }

    // === ИНИЦИАЛИЗАЦИЯ ===
    renderProducts(products, 'productsContainer');
    updateCartCount();
    updateWishlistCount();
    pageContents.forEach(page => page.classList.remove('active'));
});

// === ФУНКЦИИ ===

function activateTab(tabId) {
    document.getElementById('mainContent').style.display = 'block';
    document.querySelectorAll('.page-content').forEach(page => page.classList.remove('active'));
    
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    const tabButton = document.querySelector(`[data-tab="${tabId}"]`);
    if (tabButton) {
        tabButton.classList.add('active');
        document.getElementById(`tab-${tabId}`).classList.add('active');
        
        if (tabId === 'all') {
            renderProducts(products, 'productsContainer');
        } else {
            const filteredProducts = products.filter(product => product.category === tabId);
            renderProducts(filteredProducts, `${tabId}Container`);
        }
    }
}

function renderProducts(productsToRender, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    if (productsToRender.length === 0) {
        container.innerHTML = '<p style="text-align: center; font-size: 1.2rem; color: #777; padding: 2rem;">Товары не найдены</p>';
        return;
    }
    
    productsToRender.forEach(product => {
        const isFavorite = favorites.some(item => item.id === product.id);
        
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <div class="product-price">${product.price.toLocaleString()} ₽</div>
                <div class="product-rating">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))} ${product.rating}</div>
                <p class="product-description" style="font-size: 0.9rem; color: #666; margin: 10px 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; height: 40px;">${product.description}</p>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">В корзину</button>
                    <button class="wishlist ${isFavorite ? 'active' : ''}" data-id="${product.id}">${isFavorite ? '❤️' : '♡'}</button>
                </div>
            </div>
        `;
        
        // Клик на карточку - просмотр товара
        productCard.style.cursor = 'pointer';
        productCard.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart') && !e.target.classList.contains('wishlist')) {
                openProductDetail(product.id);
            }
        });
        
        container.appendChild(productCard);
    });
    
    // Обработчики для кнопок "В корзину"
    container.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const btn = e.currentTarget;
            const id = parseInt(btn.getAttribute('data-id'));
            addToCart(id);
        });
    });
    
    // Обработчики для кнопок "В избранное"
    container.querySelectorAll('.wishlist').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(parseInt(e.target.getAttribute('data-id')));
        });
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCartCount();
        showNotification(`${product.title} добавлен в корзину!`, 'success');
        updateCartDisplay();
    }
}

function addToCartWithQuantity(productId, quantity) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
        updateCartCount();
        showNotification(`${product.title} (${quantity} шт.) добавлен в корзину!`, 'success');
        updateCartDisplay();
    }
}

function toggleFavorite(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const index = favorites.findIndex(item => item.id === productId);
        
        if (index === -1) {
            favorites.push({ ...product });
            showNotification(`${product.title} в избранном!`, 'success');
        } else {
            favorites.splice(index, 1);
            showNotification(`${product.title} удалён из избранного!`, 'success');
        }
        
        updateWishlistCount();
        
        document.querySelectorAll(`.wishlist[data-id="${productId}"]`).forEach(button => {
            const isFavorite = favorites.some(item => item.id === productId);
            button.classList.toggle('active', isFavorite);
            button.textContent = isFavorite ? '❤️' : '♡';
        });
    }
}

function removeFromWishlist(productId) {
    const index = favorites.findIndex(item => item.id === productId);
    if (index !== -1) {
        const product = favorites[index];
        favorites.splice(index, 1);
        updateWishlistCount();
        updateWishlistDisplay();
        showNotification(`${product.title} удалён из избранного!`, 'success');
        
        document.querySelectorAll(`.wishlist[data-id="${productId}"]`).forEach(button => {
            button.classList.remove('active');
            button.textContent = '♡';
        });
    }
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }
}

function updateWishlistCount() {
    const wishlistCount = document.querySelector('.wishlist-count');
    if (wishlistCount) {
        wishlistCount.textContent = favorites.length;
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');
    const openOrderFormBtn = document.getElementById('openOrderFormBtn');
    
    if (!cartItems || !totalAmount || !openOrderFormBtn) return;
    
    cartItems.innerHTML = '';
    let total = 0;
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    const minOrderInfo = document.createElement('div');
    minOrderInfo.className = 'min-order-info';
    minOrderInfo.innerHTML = `
        <div class="min-order-progress">
            <span>📦 Товаров: ${totalQuantity} из ${MIN_ORDER_QUANTITY}</span>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${Math.min((totalQuantity / MIN_ORDER_QUANTITY) * 100, 100)}%"></div>
            </div>
        </div>
        ${totalQuantity < MIN_ORDER_QUANTITY 
            ? `<p class="min-order-warning">⚠️ Минимум ${MIN_ORDER_QUANTITY} единиц (опт)</p>` 
            : '<p class="min-order-success">✅ Минимальный заказ выполнен!</p>'}
    `;
    cartItems.appendChild(minOrderInfo);
    
    if (cart.length === 0) {
        cartItems.innerHTML += '<p class="empty-cart">Корзина пуста</p>';
        totalAmount.textContent = '0';
        updateCheckoutButton(0);
        return;
    }
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">${item.price.toLocaleString()} ₽</div>
                <div class="quantity-controls">
                    <button class="quantity-btn minus" data-id="${item.id}">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                    <button class="quantity-btn plus" data-id="${item.id}">+</button>
                </div>
                <div class="cart-item-total">${itemTotal.toLocaleString()} ₽</div>
                <button class="remove-item" data-id="${item.id}">Удалить</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    totalAmount.textContent = total.toLocaleString();
    updateCheckoutButton(totalQuantity);
    
    cartItems.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            const item = cart.find(i => i.id === id);
            if (item && item.quantity > 1) {
                updateQuantity(id, -1);
            }
        });
    });
    
    cartItems.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', () => updateQuantity(parseInt(btn.getAttribute('data-id')), 1));
    });
    
    cartItems.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', () => {
            const id = parseInt(input.getAttribute('data-id'));
            const newQuantity = parseInt(input.value);
            if (newQuantity >= 1) {
                updateQuantityDirect(id, newQuantity);
            } else {
                input.value = 1;
            }
        });
    });
    
    cartItems.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => removeFromCart(parseInt(btn.getAttribute('data-id'))));
    });
}

function updateCheckoutButton(totalQuantity) {
    const openOrderFormBtn = document.getElementById('openOrderFormBtn');
    if (!openOrderFormBtn) return;
    
    if (totalQuantity < MIN_ORDER_QUANTITY) {
        openOrderFormBtn.disabled = true;
        openOrderFormBtn.textContent = `Минимум ${MIN_ORDER_QUANTITY} (сейчас ${totalQuantity})`;
    } else {
        openOrderFormBtn.disabled = false;
        openOrderFormBtn.textContent = 'Оформить заказ';
    }
}

function updateWishlistDisplay() {
    const wishlistItems = document.getElementById('wishlistItems');
    if (!wishlistItems) return;
    
    wishlistItems.innerHTML = '';
    
    if (favorites.length === 0) {
        wishlistItems.innerHTML = '<p class="empty-cart">Избранное пусто</p>';
        return;
    }
    
    favorites.forEach(item => {
        const wishlistItem = document.createElement('div');
        wishlistItem.className = 'wishlist-item';
        wishlistItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="wishlist-item-image">
            <div class="wishlist-item-details">
                <div class="wishlist-item-title">${item.title}</div>
                <div class="wishlist-item-price">${item.price.toLocaleString()} ₽</div>
                <div class="wishlist-item-actions">
                    <button class="add-to-cart-wishlist" data-id="${item.id}">В корзину</button>
                    <button class="view-product-wishlist" data-id="${item.id}">👁️ Просмотр</button>
                    <button class="remove-from-wishlist" data-id="${item.id}">🗑️ Удалить</button>
                </div>
            </div>
        `;
        wishlistItems.appendChild(wishlistItem);
    });
    
    document.querySelectorAll('.add-to-cart-wishlist').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        });
    });
    
    document.querySelectorAll('.view-product-wishlist').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(e.target.getAttribute('data-id'));
            openProductDetail(productId);
        });
    });
    
    document.querySelectorAll('.remove-from-wishlist').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromWishlist(productId);
        });
    });
    
    document.querySelectorAll('.wishlist-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart-wishlist') && 
                !e.target.classList.contains('view-product-wishlist') && 
                !e.target.classList.contains('remove-from-wishlist')) {
                const productId = parseInt(e.target.closest('.wishlist-item').querySelector('.view-product-wishlist').getAttribute('data-id'));
                openProductDetail(productId);
            }
        });
    });
}

function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        currentProductId = productId;
        
        const detailImage = document.getElementById('detailImage');
        const detailTitle = document.getElementById('detailTitle');
        const detailPrice = document.getElementById('detailPrice');
        const detailRating = document.getElementById('detailRating');
        const detailDescription = document.getElementById('detailDescription');
        const detailQuantity = document.getElementById('detailQuantity');
        const productDetailModal = document.getElementById('productDetailModal');
        const overlay = document.getElementById('overlay');
        
        if (detailImage) {
            detailImage.src = product.image;
            detailImage.alt = product.title;
        }
        if (detailTitle) {
            detailTitle.textContent = product.title;
        }
        if (detailPrice) {
            detailPrice.textContent = `${product.price.toLocaleString()} ₽`;
        }
        if (detailRating) {
            detailRating.innerHTML = `${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))} ${product.rating}`;
        }
        if (detailDescription) {
            detailDescription.textContent = product.description || 'Описание товара';
        }
        if (detailQuantity) {
            detailQuantity.value = 1;
        }
        
        if (productDetailModal) {
            productDetailModal.classList.add('active');
        }
        if (overlay) {
            overlay.classList.add('active');
        }
    }
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) {
            item.quantity = 1;
        }
        updateCartDisplay();
        updateCartCount();
    }
}

function updateQuantityDirect(id, newQuantity) {
    const item = cart.find(item => item.id === id);
    if (item) {
        if (newQuantity < 1) {
            newQuantity = 1;
        }
        item.quantity = newQuantity;
        updateCartDisplay();
        updateCartCount();
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartDisplay();
    updateCartCount();
}

function isValidPhone(phone) {
    const phoneRegex = /^(\+7|7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(fieldId) {
    const formGroup = document.querySelector(`#${fieldId}`)?.closest('.form-group');
    if (formGroup) {
        formGroup.classList.add('error');
    }
}

function clearFormErrors() {
    document.querySelectorAll('.form-group.error').forEach(group => {
        group.classList.remove('error');
    });
}

function showNotification(message, type = 'success') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}