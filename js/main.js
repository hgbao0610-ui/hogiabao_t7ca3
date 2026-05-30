const products = [
    { id: 1, name: 'Balo Học Sinh Cao Cấp', price: 350000, category: 'hocsinh', image: 'img/img1.jpg' },
    { id: 2, name: 'Balo Laptop ThinkPad', price: 650000, category: 'laptop', image: 'img/img2.jpg' },
    { id: 3, name: 'Balo Thể Thao Nike', price: 450000, category: 'thethao', image: 'img/img3.jpg' },
    { id: 4, name: 'Balo Du Lịch 50L', price: 890000, category: 'dulich', image: 'img/img4.jpg' },
    { id: 5, name: 'Balo Học Sinh Disney', price: 280000, category: 'hocsinh', image: 'img/img5.jpg' },
    { id: 6, name: 'Balo Laptop Dell Professional', price: 720000, category: 'laptop', image: 'img/img6.jpg' },
    { id: 7, name: 'Balo Thể Thao Adidas', price: 520000, category: 'thethao', image: 'img/img7.jpg' },
    { id: 8, name: 'Balo Du Lịch Leo Núi', price: 1200000, category: 'dulich', image: 'img/img8.jpg' },
    { id: 9, name: 'Balo Học Sinh Tiểu Học', price: 220000, category: 'hocsinh', image: 'img/img9.jpg' },
    { id: 10, name: 'Balo Laptop Gaming', price: 850000, category: 'laptop', image: 'img/img10.jpg' },
    { id: 11, name: 'Balo Thể Thao Puma', price: 480000, category: 'thethao', image: 'img/img11.jpg' },
    { id: 12, name: 'Balo Du Lịch Có Bánh Xe', price: 1500000, category: 'dulich', image: 'img/img12.jpg' }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
    updateCartCount();
    initEventListeners();
});

function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h4 class="product-name">${product.name}</h4>
                <p class="product-price">${formatPrice(product.price)}</p>
                <button class="btn-add-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Thêm vào giỏ
                </button>
            </div>
        `;
      
        productCard.addEventListener('click', function(e) {
            if (!e.target.classList.contains('btn-add-cart')) {
                showProductDetail(product.id);
            }
        });
        
        productsGrid.appendChild(productCard);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartCount();
    showNotification('Đã thêm vào giỏ hàng!');
}

function showCart() {
    const modal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>Giỏ hàng trống</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    updateCartTotal();
    modal.style.display = 'block';
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            showCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    showCart();
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = formatPrice(total);
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    const productDetail = document.getElementById('productDetail');
    
    productDetail.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                 <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <h2>${product.name}</h2>
                <p class="product-detail-price">${formatPrice(product.price)}</p>
                <p class="product-detail-desc">
                    Sản phẩm chất lượng cao, thiết kế hiện đại, nhiều ngăn tiện lợi. 
                    Chất liệu bền bỉ, chống nước tốt. Phù hợp cho nhiều mục đích sử dụng.
                </p>
                <button class="btn-add-cart" onclick="addToCart(${product.id}); closeModal();">
                    <i class="fas fa-cart-plus"></i> Thêm vào giỏ hàng
                </button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );
    renderProducts(filteredProducts);
}

function filterByCategory(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');
}

function formatPrice(price) {
    return price.toLocaleString('vi-VN') + 'đ';
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

function initEventListeners() {
   
    document.getElementById('cartBtn').addEventListener('click', showCart);
    
    document.getElementById('loginBtn').addEventListener('click', function() {
        document.getElementById('authModal').style.display = 'block';
    });
  
    document.getElementById('searchBtn').addEventListener('click', searchProducts);
    document.getElementById('searchInput').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') searchProducts();
    });
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        const category = this.getAttribute('data-category');
        if(category){
            e.preventDefault();
            filterByCategory(category);
        }
    });
});
    
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal();
        }
    });
    
    document.querySelector('.btn-checkout').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Giỏ hàng trống!');
            return;
        }
        alert('Cảm ơn bạn đã đặt hàng! Tổng: ' + document.getElementById('cartTotal').textContent);
        cart = [];
        saveCart();
        updateCartCount();
        closeModal();
    });
 document.getElementById("viewProductsBtn").addEventListener("click", function() {
    window.location.href = "products.html";
});
}