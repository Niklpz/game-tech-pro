// public/js/main.js - JavaScript completo con todos los productos

// Global variables
let currentCurrency = 'COP';
let exchangeRate = 4200;
let cart = [];
let products = [];

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWebsite);
} else {
    initializeWebsite();
}

function initializeWebsite() {
    console.log('🔄 Inicializando GameTech Pro...');

    // Pequeño delay para asegurar que el DOM esté listo
    setTimeout(() => {
        loadAllProducts();
        setupEventListeners();
        setupNavigationButtons(); // ¡NUEVA FUNCIÓN!
        updateCartUI();

        console.log('✅ Sitio web completamente inicializado');
    }, 100);
}

function setupNavigationButtons() {
    console.log('📍 Configurando botones de navegación...');

    // Mapeo de botones a categorías
    const navigationMap = {
        'Computadoras': 'componentes',
        'Periféricos': 'teclados',
        'Componentes': 'componentes',
        'Monitores': 'monitores',
        'Computadoras Gaming': 'componentes',
        'Periféricas Gaming': 'teclados',
        'Componentes PC': 'componentes',
        'Monitores Gaming': 'monitores'
    };

    // Buscar todos los elementos que podrían ser botones de navegación
    const possibleSelectors = [
        'nav a',
        '.nav-link',
        'a[href*="#"]',
        'button',
        '.category-nav',
        '.category-link'
    ];

    possibleSelectors.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            const text = element.textContent.trim();

            if (navigationMap[text]) {
                element.addEventListener('click', function(e) {
                    e.preventDefault();
                    console.log('📍 Navegación clickeada:', text);
                    const category = navigationMap[text];
                    showCategory(category);
                });
            }
        });
    });

    // También buscar por texto específico en cualquier elemento
    document.querySelectorAll('*').forEach(element => {
        const text = element.textContent.trim();
        if (navigationMap[text] && !element.hasAttribute('data-listener-added')) {
            element.setAttribute('data-listener-added', 'true');
            element.style.cursor = 'pointer';
            element.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('📍 Elemento clickeado:', text);
                const category = navigationMap[text];
                showCategory(category);
            });
        }
    });

    console.log('✅ Botones de navegación configurados');
}

function loadAllProducts() {
    products = [
        // ========== REDRAGON ==========
        {
            id: 101,
            name: "Redragon Kumara K552",
            brand: "Redragon",
            category: "teclados",
            price: 250000,
            originalPrice: 300000,
            image: "⌨️",
            rating: 4,
            reviews: 452,
            badge: "BESTSELLER",
            description: "Teclado mecánico gaming con switches Outemu Blue y retroiluminación RGB.",
            specs: {
                "Switches": "Outemu Blue Mechanical",
                "Iluminación": "RGB Rainbow",
                "Teclas": "87 teclas compactas",
                "Conectividad": "USB"
            }
        },
        {
            id: 102,
            name: "Redragon Griffin M607",
            brand: "Redragon",
            category: "mouse",
            price: 120000,
            originalPrice: 150000,
            image: "🖱️",
            rating: 4,
            reviews: 389,
            badge: "POPULAR",
            description: "Ratón gaming con sensor óptico de 7200 DPI y 7 botones programables.",
            specs: {
                "Sensor": "Óptico 7200 DPI",
                "Botones": "7 programables",
                "Iluminación": "RGB"
            }
        },
        {
            id: 103,
            name: "Redragon Zeus X",
            brand: "Redragon",
            category: "audifonos",
            price: 180000,
            originalPrice: 220000,
            image: "🎧",
            rating: 4,
            reviews: 267,
            badge: "RECOMENDADO",
            description: "Audífonos gaming con sonido surround 7.1 y micrófono cancelación de ruido.",
            specs: {
                "Sonido": "Surround 7.1",
                "Micrófono": "Cancelación de ruido",
                "Conectividad": "USB"
            }
        },

        // ========== LOGITECH ==========
        {
            id: 201,
            name: "Logitech G Pro X Superlight",
            brand: "Logitech",
            category: "mouse",
            price: 520000,
            originalPrice: 580000,
            image: "🖱️",
            rating: 5,
            reviews: 342,
            badge: "PRO",
            description: "Ratón gaming inalámbrico ultraligero con sensor HERO 25K DPI.",
            specs: {
                "Sensor": "HERO 25K DPI",
                "Peso": "63 gramos",
                "Conectividad": "Inalámbrico",
                "Batería": "70 horas"
            }
        },
        {
            id: 202,
            name: "Logitech G Pro X",
            brand: "Logitech",
            category: "audifonos",
            price: 650000,
            originalPrice: 720000,
            image: "🎧",
            rating: 5,
            reviews: 189,
            badge: "PREMIUM",
            description: "Audífonos gaming profesionales con tecnología Blue Voice.",
            specs: {
                "Sonido": "Surround 7.1",
                "Micrófono": "Blue Voice",
                "Conectividad": "USB/3.5mm"
            }
        },

        // ========== RAZER ==========
        {
            id: 301,
            name: "Razer BlackWidow V3",
            brand: "Razer",
            category: "teclados",
            price: 720000,
            originalPrice: 800000,
            image: "⌨️",
            rating: 5,
            reviews: 423,
            badge: "ELITE",
            description: "Teclado mecánico gaming con switches Razer Green y Chroma RGB.",
            specs: {
                "Switches": "Razer Green Mechanical",
                "Iluminación": "Chroma RGB",
                "Teclas": "104 teclas",
                "Conectividad": "USB"
            }
        },
        {
            id: 302,
            name: "Razer DeathAdder V2",
            brand: "Razer",
            category: "mouse",
            price: 320000,
            originalPrice: 380000,
            image: "🖱️",
            rating: 4,
            reviews: 567,
            badge: "BESTSELLER",
            description: "Ratón gaming ergonómico con sensor Focus+ 20K DPI.",
            specs: {
                "Sensor": "Focus+ 20K DPI",
                "Botones": "8 programables",
                "Peso": "82 gramos"
            }
        },

        // ========== COMPONENTES PC ==========
        {
            id: 401,
            name: "NVIDIA RTX 4070 Ti",
            brand: "NVIDIA",
            category: "componentes",
            price: 3200000,
            originalPrice: 3500000,
            image: "🎮",
            rating: 5,
            reviews: 89,
            badge: "ULTRA",
            description: "Tarjeta gráfica gaming con 12GB GDDR6X y ray tracing.",
            specs: {
                "Memoria": "12GB GDDR6X",
                "GPU": "RTX 4070 Ti",
                "Conectores": "3x DisplayPort, 1x HDMI"
            }
        },
        {
            id: 402,
            name: "AMD Ryzen 7 7800X3D",
            brand: "AMD",
            category: "componentes",
            price: 1800000,
            originalPrice: 2000000,
            image: "⚡",
            rating: 5,
            reviews: 156,
            badge: "TOP",
            description: "Procesador gaming con tecnología 3D V-Cache para máximo rendimiento.",
            specs: {
                "Núcleos": "8 núcleos / 16 hilos",
                "Frecuencia": "4.2GHz - 5.0GHz",
                "Cache": "96MB L3"
            }
        },
        {
            id: 403,
            name: "Corsair 32GB DDR5",
            brand: "Corsair",
            category: "componentes",
            price: 850000,
            originalPrice: 950000,
            image: "💾",
            rating: 4,
            reviews: 234,
            badge: "RENDIMIENTO",
            description: "Memoria RAM DDR5 5600MHz para gaming de alto rendimiento.",
            specs: {
                "Capacidad": "32GB (2x16GB)",
                "Velocidad": "5600MHz",
                "Latencia": "CL36"
            }
        },

        // ========== MONITORES ==========
        {
            id: 501,
            name: "Samsung Odyssey G7",
            brand: "Samsung",
            category: "monitores",
            price: 2200000,
            originalPrice: 2500000,
            image: "📺",
            rating: 5,
            reviews: 167,
            badge: "QLED",
            description: "Monitor gaming curvo 32\" QLED 240Hz con resolución 1440p.",
            specs: {
                "Tamaño": "32\" Curvo",
                "Resolución": "2560x1440 (QHD)",
                "Refresh Rate": "240Hz",
                "Panel": "QLED"
            }
        },
        {
            id: 502,
            name: "LG UltraGear 27GN800",
            brand: "LG",
            category: "monitores",
            price: 1500000,
            originalPrice: 1800000,
            image: "📺",
            rating: 4,
            reviews: 289,
            badge: "GAMING",
            description: "Monitor gaming 27\" IPS 144Hz con tecnología FreeSync.",
            specs: {
                "Tamaño": "27\"",
                "Resolución": "2560x1440 (QHD)",
                "Refresh Rate": "144Hz",
                "Panel": "IPS"
            }
        },

        // ========== STEELSERIES ==========
        {
            id: 601,
            name: "SteelSeries Arctis Pro",
            brand: "SteelSeries",
            category: "audifonos",
            price: 850000,
            originalPrice: 950000,
            image: "🎧",
            rating: 5,
            reviews: 312,
            badge: "PREMIUM",
            description: "Audífonos gaming de alta fidelidad con sonido Hi-Res y transmisión dual.",
            specs: {
                "Sonido": "Hi-Res Audio",
                "Micrófono": "ClearCast Noise Cancelling",
                "Conectividad": "USB + 3.5mm",
                "Compatibilidad": "PC, PS4, PS5, Switch"
            }
        },
        {
            id: 602,
            name: "SteelSeries Apex Pro",
            brand: "SteelSeries",
            category: "teclados",
            price: 920000,
            originalPrice: 1050000,
            image: "⌨️",
            rating: 5,
            reviews: 278,
            badge: "ELITE",
            description: "Teclado mecánico gaming con switches ajustables OmniPoint.",
            specs: {
                "Switches": "OmniPoint ajustables",
                "Iluminación": "RGB Prism",
                "Teclas": "104 teclas",
                "Respuesta": "Actuación ultra rápida"
            }
        },
        {
            id: 603,
            name: "SteelSeries Rival 600",
            brand: "SteelSeries",
            category: "mouse",
            price: 380000,
            originalPrice: 450000,
            image: "🖱️",
            rating: 4,
            reviews: 421,
            badge: "PRECISIÓN",
            description: "Ratón gaming con sensor TrueMove3+ y sistema de peso personalizable.",
            specs: {
                "Sensor": "TrueMove3+ 12,000 CPI",
                "Botones": "7 programables",
                "Peso": "Ajustable (96-128g)",
                "Iluminación": "RGB Prism"
            }
        },
        {
            id: 604,
            name: "SteelSeries QcK Heavy",
            brand: "SteelSeries",
            category: "accesorios",
            price: 120000,
            originalPrice: 150000,
            image: "🖱️",
            rating: 4,
            reviews: 567,
            badge: "BESTSELLER",
            description: "Alfombrilla gaming XL de 6mm de grosor con superficie optimizada.",
            specs: {
                "Tamaño": "450x400x6mm",
                "Superficie": "Micro-tejido optimizado",
                "Base": "Anti-deslizante",
                "Grosor": "6mm XL"
            }
        }
    ];

    loadProducts();
}

function setupEventListeners() {
    console.log('🔧 Configurando event listeners...');

    // Esperar a que el DOM esté listo
    setTimeout(() => {
        // Category cards
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                console.log('📍 Categoría clickeada:', category);
                showCategory(category);
            });
        });

        // Brand cards
        document.querySelectorAll('.brand-card').forEach(card => {
            card.addEventListener('click', function() {
                const brand = this.getAttribute('data-brand');
                console.log('📍 Marca clickeada:', brand);
                filterByBrand(brand);
            });
        });

        // FAQ questions
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', function() {
                toggleFAQ(this);
            });
        });

        // FAQ link
        const faqLink = document.getElementById('faqLink');
        if (faqLink) {
            faqLink.addEventListener('click', function(e) {
                e.preventDefault();
                showFAQ();
            });
        }

        // Search functionality
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');

        if (searchBtn) {
            searchBtn.addEventListener('click', searchProducts);
        }

        if (searchInput) {
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    searchProducts();
                }
            });

            searchInput.addEventListener('input', function(e) {
                clearTimeout(this.searchTimeout);
                this.searchTimeout = setTimeout(() => {
                    searchProducts();
                }, 500);
            });
        }

        // Cart functionality
        const cartIcon = document.getElementById('cartIcon');
        if (cartIcon) {
            cartIcon.addEventListener('click', toggleCart);
        }

        // Close cart button
        const closeCartBtn = document.getElementById('closeCartBtn');
        if (closeCartBtn) {
            closeCartBtn.addEventListener('click', closeCart);
        }

        // Currency selector
        const currencySelector = document.getElementById('currencySelector');
        if (currencySelector) {
            currencySelector.addEventListener('change', function() {
                changeCurrency(this.value);
            });
        }

        console.log('✅ Event listeners configurados correctamente');
    }, 100);
}

function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase().trim();
    const productsGrid = document.getElementById('productsGrid');

    if (!productsGrid) return;

    if (searchTerm === '') {
        loadProducts();
        return;
    }

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );

    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No se encontraron productos para: "' + searchTerm + '"</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    attachProductEventListeners();
    scrollToProducts();
    showNotification(`Resultados de búsqueda: "${searchTerm}" (${filteredProducts.length} productos)`);
}

function loadProducts(filterCategory = null, filterBrand = null) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) {
        console.log('❌ productsGrid no encontrado');
        return;
    }

    let filteredProducts = products;

    if (filterCategory) {
        filteredProducts = filteredProducts.filter(product => product.category === filterCategory);
    }

    if (filterBrand) {
        filteredProducts = filteredProducts.filter(product => product.brand === filterBrand);
    }

    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No se encontraron productos</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    attachProductEventListeners();
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image" data-product-id="${product.id}">
            <span style="font-size: 3rem;">${product.image}</span>
            <div class="product-badge">${product.badge}</div>
        </div>
        <div class="product-info">
            <div class="product-brand">${product.brand}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">
                <div class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}</div>
                <span class="rating-count">(${product.reviews})</span>
            </div>
            <div class="product-price">
                <span class="price-current">${currentCurrency === 'COP' ? '$' : 'USD $'}${convertPrice(product.price)}</span>
                <span class="price-original">${currentCurrency === 'COP' ? '$' : 'USD $'}${convertPrice(product.originalPrice)}</span>
            </div>
            <div class="product-actions">
                <button class="btn btn-primary add-to-cart-btn" data-product-id="${product.id}">
                    Agregar al Carrito
                </button>
                <button class="btn btn-secondary view-product-btn" data-product-id="${product.id}">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        </div>
    `;
    return card;
}

function attachProductEventListeners() {
    console.log('🔄 Configurando event listeners de productos...');

    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            console.log('🛒 Agregando producto al carrito ID:', productId);
            addToCart(productId);
        });
    });

    // View product buttons
    document.querySelectorAll('.view-product-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            console.log('👀 Viendo detalles producto ID:', productId);
            showProductDetails(productId);
        });
    });

    // Product images
    document.querySelectorAll('.product-image').forEach(img => {
        img.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product-id'));
            console.log('👀 Viendo detalles producto ID:', productId);
            showProductDetails(productId);
        });
    });

    console.log('✅ Event listeners de productos configurados');
}

function convertPrice(price) {
    return currentCurrency === 'USD' ?
        Math.round(price / exchangeRate).toLocaleString() :
        price.toLocaleString();
}

function showCategory(category) {
    console.log('🎯 Mostrando categoría:', category);

    // Mapeo de categorías amigables a categorías técnicas
    const categoryMap = {
        'computadoras': 'componentes',
        'periféricos': 'teclados',
        'componentes': 'componentes',
        'monitores': 'monitores',
        'teclados': 'teclados',
        'mouse': 'mouse',
        'audifonos': 'audifonos',
        'accesorios': 'accesorios'
    };

    const actualCategory = categoryMap[category.toLowerCase()] || category;
    console.log('🎯 Categoría técnica:', actualCategory);

    loadProducts(actualCategory);
    scrollToProducts();
    showNotification(`📁 Mostrando categoría: ${getCategoryName(actualCategory)}`);
}

function getCategoryName(category) {
    const categoryNames = {
        'teclados': 'Teclados Gaming',
        'mouse': 'Mouse Gaming',
        'audifonos': 'Audífonos Gaming',
        'componentes': 'Componentes PC',
        'monitores': 'Monitores Gaming',
        'accesorios': 'Accesorios Gaming'
    };
    return categoryNames[category] || category;
}

function getCategoryName(category) {
    const categoryNames = {
        'teclados': 'Teclados',
        'mouse': 'Mouse',
        'audifonos': 'Audífonos',
        'componentes': 'Componentes PC',
        'monitores': 'Monitores',
        'accesorios': 'Accesorios'
    };
    return categoryNames[category] || category;
}

function filterByBrand(brand) {
    loadProducts(null, brand);
    scrollToProducts();
    showNotification(`Filtrando por marca: ${brand}`);
}

function scrollToProducts() {
    const productosSection = document.getElementById('productos');
    if (productosSection) {
        productosSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function addToCart(productId) {
    console.log('🛒 Intentando agregar producto ID:', productId);

    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
            console.log('➕ Producto existente, cantidad:', existingItem.quantity);
        } else {
            cart.push({ ...product, quantity: 1 });
            console.log('🆕 Nuevo producto agregado al carrito');
        }
        updateCartUI();
        showNotification(`✅ ${product.name} agregado al carrito`);

        // Debug: mostrar contenido del carrito
        console.log('🛒 Carrito actual:', cart);
    } else {
        console.error('❌ Producto no encontrado ID:', productId);
        showNotification('❌ Error: Producto no encontrado');
    }
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    }
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('active');
    }
}

function closeCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.remove('active');
    }
}

function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector('i');
    if (answer && icon) {
        answer.classList.toggle('active');
        icon.classList.toggle('fa-chevron-down');
        icon.classList.toggle('fa-chevron-up');
    }
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    if (notification) {
        notification.textContent = message;
        notification.classList.add('show');
        setTimeout(() => notification.classList.remove('show'), 3000);
    }
}

// ========== FUNCIONES FALTANTES ==========

function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalHTML = `
        <div class="modal-overlay active" id="productModal">
            <div class="modal-content">
                <button class="modal-close" onclick="closeProductModal()">&times;</button>
                <div class="product-detail">
                    <div class="product-detail-image">
                        <span style="font-size: 5rem;">${product.image}</span>
                    </div>
                    <div class="product-detail-info">
                        <span class="product-badge">${product.badge}</span>
                        <h2>${product.name}</h2>
                        <div class="product-brand">${product.brand}</div>
                        <div class="product-rating">
                            ${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}
                            <span>(${product.reviews} reviews)</span>
                        </div>
                        <p class="product-description">${product.description}</p>

                        <div class="product-specs">
                            <h4>Especificaciones:</h4>
                            <ul>
                                ${Object.entries(product.specs).map(([key, value]) =>
                                    `<li><strong>${key}:</strong> ${value}</li>`
                                ).join('')}
                            </ul>
                        </div>

                        <div class="product-detail-price">
                            <span class="price-current">${currentCurrency === 'COP' ? '$' : 'USD $'}${convertPrice(product.price)}</span>
                            <span class="price-original">${currentCurrency === 'COP' ? '$' : 'USD $'}${convertPrice(product.originalPrice)}</span>
                        </div>

                        <button class="btn btn-primary add-to-cart-large" onclick="addToCart(${productId}); closeProductModal()">
                            Agregar al Carrito - ${currentCurrency === 'COP' ? '$' : 'USD $'}${convertPrice(product.price)}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.remove();
    }
}

function changeCurrency(currency) {
    currentCurrency = currency;
    loadProducts();
    updateCartUI();
    showNotification(`Moneda cambiada a: ${currency}`);
}

function showFAQ() {
    const faqSection = document.getElementById('faq');
    if (faqSection) {
        faqSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ========== FUNCIONES DEL CARRITO ==========

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('active');
        updateCartView();
    }
}

function closeCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.remove('active');
    }
}

function updateCartView() {
    const cartItems = document.getElementById('cartItemsContainer');
    const cartTotal = document.getElementById('cartTotalPrice');

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        cartTotal.textContent = '$0';
        return;
    }

    let total = 0;
    let itemsHTML = '';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        itemsHTML += `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${currentCurrency === 'COP' ? '$' : 'USD $'}${convertPrice(item.price)} c/u</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
                    </div>
                </div>
            </div>
        `;
    });

    cartItems.innerHTML = itemsHTML;
    cartTotal.textContent = `${currentCurrency === 'COP' ? '$' : 'USD $'}${convertPrice(total)}`;
}

// ========== NUEVAS FUNCIONALIDADES DEL CARRITO ==========

function proceedToPayment() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío');
        return;
    }

    // Crear mensaje para WhatsApp
    let message = "¡Hola! Quiero comprar los siguientes productos en GameTech Pro:%0A%0A";

    cart.forEach(item => {
        message += `✅ ${item.name}%0A`;
        message += `   Cantidad: ${item.quantity}%0A`;
        message += `   Precio: ${currentCurrency === 'COP' ? '$' : 'USD $'}${convertPrice(item.price)} c/u%0A%0A`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `*TOTAL: ${currentCurrency === 'COP' ? '$' : 'USD $'}${convertPrice(total)}*%0A%0A`;
    message += "¡Gracias! 🎮";

    // Abrir WhatsApp con el número 3023047122
    window.open(`https://wa.me/573023047122?text=${message}`, '_blank');
    closeCart();
}

function clearCart() {
    if (cart.length === 0) {
        showNotification('El carrito ya está vacío');
        return;
    }

    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        cart = [];
        updateCartUI();
        updateCartView();
        showNotification('Carrito vaciado');
    }
}

function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += 1;
        updateCartUI();
        updateCartView();
    }
}

function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            removeFromCart(productId);
            return;
        }
        updateCartUI();
        updateCartView();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    updateCartView();
    showNotification('Producto removido del carrito');
}

console.log('🎮 GameTech Pro JavaScript cargado correctamente');
