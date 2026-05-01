const products = [
    {
        id: 1,
        title: "NovAge+ Multi-Active Anti-Ageing Day Cream",
        category: "Skincare",
        price: "Rs. 7,499",
        oldPrice: "Rs. 8,999",
        image: "images/Multi-Active Anti-Ageing Night Cream Light.jpg",
        badge: "SALE"
    },
    {
        id: 2,
        title: "Giordani Gold Serum Infused Bronzing Pearls",
        category: "Makeup",
        price: "Rs. 4,299",
        oldPrice: "",
        image: "images/Giordani Gold Serum Infused Bronzing Pearls.jpg",
        badge: "BESTSELLER"
    },
    {
        id: 3,
        title: "Milk & Honey Gold Smoothing Sugar Scrub",
        category: "Bath & Body",
        price: "Rs. 2,199",
        oldPrice: "Rs. 2,699",
        image: "images/milk and honey sugar scrub.jpg",
        badge: "SALE"
    },
    {
        id: 4,
        title: "Love Nature Aloe Vera Gel Cream",
        category: "Skincare",
        price: "Rs. 1,499",
        oldPrice: "",
        image: "images/Oriflame Love Nature Gel Cream Aloe Vera.jpg",
        badge: ""
    },
    {
        id: 5,
        title: "Amber Elixir Eau de Parfum",
        category: "Fragrance",
        price: "Rs. 6,899",
        oldPrice: "Rs. 7,999",
        image: "images/Amber Elixir.jpg",
        badge: "NEW"
    },
    {
        id: 6,
        title: "Optimals Even Out Illuminating Serum",
        category: "Skincare",
        price: "Rs. 3,599",
        oldPrice: "",
        image: "images/Opt Even Out Illuminating Serum(Ready Stock).jpg",
        badge: ""
    },
    {
        id: 7,
        title: "The ONE Everlasting Sync Foundation",
        category: "Makeup",
        price: "Rs. 2,999",
        oldPrice: "Rs. 3,499",
        image: "images/_THE ONE EVERLASTING SYNC FOUNDATION_.jpg",
        badge: "SALE"
    },
    {
        id: 8,
        title: "Love Potion Secrets Eau de Parfum",
        category: "Fragrance",
        price: "Rs. 5,499",
        oldPrice: "",
        image: "images/Love Potion Secrets Eau de Parfum.jpg",
        badge: ""
    },
    {
        id: 9,
        title: "Eleo Hair Oil",
        category: "Hair",
        price: "Rs. 2,199",
        oldPrice: "Rs. 2,799",
        image: "images/Eleo Hair Oil.jpg",
        badge: "SALE"
    },
    {
        id: 10,
        title: "Milk & Honey Gold Shampoo",
        category: "Hair",
        price: "Rs. 1,599",
        oldPrice: "",
        image: "images/Milk & Honey Gold Shampoo.jpg",
        badge: ""
    },
    {
        id: 11,
        title: "WellnessPack Woman",
        category: "Wellness",
        price: "Rs. 8,999",
        oldPrice: "",
        image: "images/WellnessPack Woman.jpg",
        badge: "BESTSELLER"
    },
    {
        id: 12,
        title: "Omega 3 Supplements",
        category: "Wellness",
        price: "Rs. 4,599",
        oldPrice: "Rs. 5,199",
        image: "images/Omega 3 Supplements.jpg",
        badge: "SALE"
    },
    {
        id: 13,
        title: "HairX Advanced Care Fall Defence Shampoo",
        category: "Hair",
        price: "Rs. 1,899",
        oldPrice: "",
        image: "images/HairX Advanced Care Fall Defence Shampoo.jpg",
        badge: "NEW"
    },
    {
        id: 14,
        title: "HairX Advanced Care Weather Resist Conditioner",
        category: "Hair",
        price: "Rs. 1,899",
        oldPrice: "Rs. 2,199",
        image: "images/HairX Advanced Care Weather Resist Conditioner.jpg",
        badge: "SALE"
    },
    {
        id: 15,
        title: "Nutrishake Natural Strawberry Flavour",
        category: "Wellness",
        price: "Rs. 6,999",
        oldPrice: "",
        image: "images/Nutrishake Natural Strawberry Flavour.jpg",
        badge: ""
    },
    {
        id: 16,
        title: "Astaxanthin & Bilberry Extract",
        category: "Wellness",
        price: "Rs. 5,299",
        oldPrice: "",
        image: "images/Astaxanthin & Bilberry Extract.jpg",
        badge: "BESTSELLER"
    },
    {
        id: 17,
        title: "THE ONE Colour Stylist Super Pout Lipstick",
        category: "Makeup",
        price: "Rs. 1,499",
        oldPrice: "Rs. 1,999",
        image: "images/THE ONE Colour Stylist Super Pout Lipstick.jpg",
        badge: "SALE"
    },
    {
        id: 18,
        title: "Love Nature Shower Gel Energising Mint & Raspberry",
        category: "Bath & Body",
        price: "Rs. 1,199",
        oldPrice: "",
        image: "images/Love Nature Shower Gel Energising Mint & Raspberry.jpg",
        badge: ""
    },
    {
        id: 19,
        title: "Love Nature Hair Oil Coconut Oil",
        category: "Hair",
        price: "Rs. 899",
        oldPrice: "Rs. 1,200",
        image: "images/Love Nature Hair Oil Coconut Oil.jpg",
        badge: "SALE"
    },
    {
        id: 20,
        title: "Duologi Anti-Flake Purifying Shampoo",
        category: "Hair",
        price: "Rs. 2,499",
        oldPrice: "",
        image: "images/Duologi Anti-Flake Purifying Shampoo.jpg",
        badge: "NEW"
    },
    {
        id: 21,
        title: "Marine Calcium & Vitamin D",
        category: "Wellness",
        price: "Rs. 3,599",
        oldPrice: "",
        image: "images/Marine Calcium & Vitamin D.jpg",
        badge: ""
    },
    {
        id: 22,
        title: "Hair & Nail NutriComplex",
        category: "Wellness",
        price: "Rs. 5,999",
        oldPrice: "Rs. 6,500",
        image: "images/Hair & Nail NutriComplex.jpg",
        badge: "SALE"
    }
];

function renderProducts(filter = null) {
    const productGrid = document.getElementById('product-grid');
    if (!productGrid) return;

    let html = '';
    const filteredProducts = filter ? products.filter(p => p.category === filter) : products;
    
    filteredProducts.forEach(product => {
        const badgeHtml = product.badge ? `<span class="product-badge">${product.badge}</span>` : '';
        const oldPriceHtml = product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : '';
        
        html += `
            <div class="product-card">
                <div class="product-image-container">
                    ${badgeHtml}
                    <img src="${product.image}" alt="${product.title}" class="product-image">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Bag</button>
                </div>
                <div class="product-info">
                    <p class="product-category">${product.category}</p>
                    <h3 class="product-title">${product.title}</h3>
                    <div class="product-price">
                        <span class="current-price">${product.price}</span>
                        ${oldPriceHtml}
                    </div>
                </div>
            </div>
        `;
    });
    
    productGrid.innerHTML = html;
}

function renderCategoryProducts(category) {
    renderProducts(category);
}

function renderAllProducts() {
    renderProducts();
}

let cartCount = 0;
function updateCartCountUI() {
    const cart = JSON.parse(localStorage.getItem('oriflame_cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('oriflame_cart')) || [];
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('oriflame_cart', JSON.stringify(cart));
    updateCartCountUI();
    
    // Add simple animation
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 200);
    }
    
    alert(`${product.title} added to bag!`);
}

// Mobile Menu Dynamic Injection
function setupMobileMenu() {
    const drawerHtml = `
        <div class="drawer-overlay" id="drawer-overlay"></div>
        <div class="mobile-drawer" id="mobile-drawer">
            <div class="drawer-header">
                <a href="index.html" class="logo">
                    <h1 style="font-size: 1.5rem; letter-spacing: 3px; font-family: 'Playfair Display', serif;">ORIFLAME</h1>
                </a>
                <div class="close-drawer" id="close-drawer"><i class="fas fa-times"></i></div>
            </div>
            <div class="drawer-links">
                <a href="skincare.html">Skincare</a>
                <a href="makeup.html">Makeup</a>
                <a href="fragrance.html">Fragrance</a>
                <a href="bath-body.html">Bath & Body</a>
                <a href="hair.html">Hair</a>
                <a href="wellness.html">Wellness</a>
                <a href="offers.html" style="color: #d32f2f;">Offers</a>
                <hr style="border: none; border-top: 1px solid #eee; margin: 10px 0;">
                <a href="login.html"><i class="far fa-user"></i> My Account</a>
                <a href="register.html">Become a Member</a>
                <a href="wishlist.html"><i class="far fa-heart"></i> Wishlist</a>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', drawerHtml);

    const menuBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.getElementById('close-drawer');
    const drawer = document.getElementById('mobile-drawer');
    const overlay = document.getElementById('drawer-overlay');

    if (menuBtn && drawer && overlay) {
        menuBtn.addEventListener('click', () => {
            drawer.classList.add('open');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; 
        });

        const closeMenu = () => {
            drawer.classList.remove('open');
            overlay.classList.remove('active');
            document.body.style.overflow = ''; 
        };

        if (closeBtn) closeBtn.addEventListener('click', closeMenu);
        if (overlay) overlay.addEventListener('click', closeMenu);
    }
}

// Newsletter submit logic
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing to Oriflame Beauty Club!');
        e.target.reset();
    });
}

// Login State Management
function checkLoginState() {
    const isLoggedIn = localStorage.getItem('oriflame_logged_in') === 'true';
    const userDropdown = document.querySelector('.user-dropdown');
    const userIconLink = document.querySelector('.user-icon-link');
    const userIcon = userIconLink ? userIconLink.querySelector('i') : null;
    
    if (!userDropdown || !userIconLink) return;

    if (isLoggedIn) {
        if (userIcon) {
            userIcon.classList.remove('far');
            userIcon.classList.add('fas');
            userIcon.style.color = 'var(--primary-color)';
        }
        
        // Update text from "Sign In" to "Hi, Rida"
        userIconLink.innerHTML = `<i class="fas fa-user" style="color: var(--primary-color)"></i> <span class="user-name-text" style="font-size: 0.75rem; margin-left: 8px; font-weight: 600; color: var(--primary-color);">Hi, Rida</span>`;
        
        userDropdown.innerHTML = `
            <p style="padding: 0.8rem 1.5rem; font-size: 0.8rem; border-bottom: 1px solid #eee; margin-bottom: 5px;">Welcome back, Rida!</p>
            <a href="account.html">My Profile</a>
            <a href="orders.html">My Orders</a>
            <a href="#" onclick="logoutUser(event)">Logout</a>
        `;
    } else {
        // Reset to original "Sign In"
        userIconLink.innerHTML = `<i class="far fa-user"></i> Sign In`;
        
        userDropdown.innerHTML = `
            <a href="login.html">Sign In</a>
            <a href="register.html">Register</a>
            <a href="account.html">My Account</a>
        `;
    }
}

function loginUser() {
    localStorage.setItem('oriflame_logged_in', 'true');
}

function logoutUser(e) {
    if (e) e.preventDefault();
    localStorage.removeItem('oriflame_logged_in');
    window.location.href = 'index.html';
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    checkLoginState();
    updateCartCountUI();
    setupMobileMenu();
    
    // Check if we are on a category page (handled by inline script in those views)
    if (document.body.classList.contains('home-page') || !document.querySelector('.category-header')) {
        renderAllProducts();
    }
});
