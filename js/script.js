// ================== LOCAL STORAGE SETUP ==================
let users = JSON.parse(localStorage.getItem('users')) || [];
let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// ================== DOM ELEMENTS ==================
const loginLink = document.getElementById('loginLink');
const registerLink = document.getElementById('registerLink');
const userInfo = document.getElementById('userInfo');
const logoutBtn = document.getElementById('logoutBtn');

const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const totalPriceEl = document.getElementById('totalPrice');

const addToCartBtns = document.querySelectorAll('.add-to-cart');
const favoriteBtns = document.querySelectorAll('.favorite');

const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');

// ================== NAVBAR UPDATE ==================
function updateNavbar() {
    if(loggedInUser) {
        loginLink.classList.add('d-none');
        registerLink.classList.add('d-none');
        userInfo.classList.remove('d-none');
        userInfo.textContent = `Hello, ${loggedInUser.username}`;
        logoutBtn.classList.remove('d-none');
        cartIcon.classList.remove('d-none');
    } else {
        loginLink.classList.remove('d-none');
        registerLink.classList.remove('d-none');
        userInfo.classList.add('d-none');
        logoutBtn.classList.add('d-none');
        cartIcon.classList.add('d-none');
    }
}

// ================== CART FUNCTIONS ==================
function renderCart() {
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div>
                <h6>${item.name}</h6>
                <p>$${item.price}</p>
            </div>
            <div>
                <button class="decrease" data-id="${item.id}">-</button>
                <span>${item.qty}</span>
                <button class="increase" data-id="${item.id}">+</button>
                <button class="remove" data-id="${item.id}">❌</button>
            </div>
        `;
        cartItems.appendChild(div);
    });

    totalPriceEl.textContent = `$${total}`;
}

// ================== CART SIDEBAR TOGGLE ==================
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

// ================== LOGOUT ==================
logoutBtn.addEventListener('click', () => {
    loggedInUser = null;
    localStorage.removeItem('loggedInUser');
    updateNavbar();
});

// ================== ADD TO CART & FAVORITE ==================
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if(!loggedInUser) {
            window.location.href = 'Register.html';
            return;
        }

        const card = e.target.closest('.card');
        const name = card.querySelector('.card-title').textContent;
        // const price = parseFloat(card.querySelector('.card-text').textContent.replace('$',''));
           const price = parseFloat(card.querySelector('.card-text').textContent.split('$')[1]);
        const img = card.querySelector('img').src;
        const id = name.replace(/\s/g, '');

        const existing = cart.find(item => item.id === id);
        if(existing) {
            cart = cart.filter(item => item.id !== id);
            e.target.textContent = 'Add to Cart';
        } else {
            cart.push({id,name,price,image:img,qty:1});
            e.target.textContent = 'Remove from Cart';
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        document.getElementById('cartCount').textContent = cart.length;
    });
});

favoriteBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if(!loggedInUser) {
            window.location.href = 'Register.html';
            return;
        }

        const card = e.target.closest('.card');
        const name = card.querySelector('.card-title').textContent;
        // const price = parseFloat(card.querySelector('.card-text').textContent.replace('$',''));
           const price = parseFloat(card.querySelector('.card-text').textContent.split('$')[1]);
        const img = card.querySelector('img').src;
        const id = name.replace(/\s/g, '');

        const existing = favorites.find(item => item.id === id);
        if(existing) {
            favorites = favorites.filter(item => item.id !== id);
            e.target.classList.remove('active');
        } else {
            favorites.push({id,name,price,image:img});
            e.target.classList.add('active');
        }
        localStorage.setItem('favorites', JSON.stringify(favorites));
    });
});


// ================== SEARCH + FILTER ==================
function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value.toLowerCase();
    const price = priceFilter.value;

    document.querySelectorAll('#productsContainer .col-md-4').forEach(cardCol => {
        const card = cardCol.querySelector('.card');
        
        // جلب اسم المنتج
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        
        // جلب السعر بطريقة صحيحة (زي ما صلحناها في التوتل)
        const priceText = card.querySelector('.card-text').textContent;
        const priceNum = parseFloat(priceText.split('$')[1]);
        
        // جلب التصنيف (بنجيب كل فقرات p ونختار التانية اللي فيها التصنيف)
        const categoryText = card.querySelectorAll('p')[1].textContent.toLowerCase();

        // 1. هل اسم المنتج بيحتوي على كلمة البحث؟
        let textMatch = title.includes(searchText);

        // 2. هل التصنيف مطابق؟
        let categoryMatch = true;
        if(category !== 'all') {
            categoryMatch = categoryText.includes(category);
        }

        // 3. هل السعر مطابق للفلتر؟
        let priceMatch = true;
        if(price === 'low' && priceNum >= 100) priceMatch = false;
        if(price === 'mid' && (priceNum < 100 || priceNum > 300)) priceMatch = false;
        if(price === 'high' && priceNum <= 300) priceMatch = false;

        // لو المنتج حقق الـ 3 شروط (بحث + تصنيف + سعر)، نظهره، غير كده نخفيه
        if(textMatch && categoryMatch && priceMatch) {
            cardCol.style.display = 'block';
        } else {
            cardCol.style.display = 'none';
        }
    });
}

// تأكد إن مستمعي الأحداث (Event Listeners) موجودين زي ما هما
searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);
priceFilter.addEventListener('change', filterProducts);


// ================== INITIALIZE ==================
updateNavbar();
renderCart();
document.getElementById('cartCount').textContent = cart.length;

// ================== MARK FAVORITES ACTIVE ==================
favoriteBtns.forEach(btn => {
    const card = btn.closest('.card');
    const name = card.querySelector('.card-title').textContent.replace(/\s/g,'');
    if(favorites.some(item => item.id === name)) {
        btn.classList.add('active');
    }
});


// ================== CART ITEM BUTTONS ==================
cartItems.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if(!id) return;

    let item = cart.find(i => i.id === id);

    if(e.target.classList.contains('increase')) {
        item.qty += 1;
    } 
    else if(e.target.classList.contains('decrease')) {
        if(item.qty > 1) item.qty -= 1;
    }
    else if(e.target.classList.contains('remove')) {
        cart = cart.filter(i => i.id !== id);
        document.querySelectorAll('.add-to-cart').forEach(btn=>{
            const card = btn.closest('.card');
            const name = card.querySelector('.card-title').textContent.replace(/\s/g,'');
            if(name===id) btn.textContent='Add to Cart';
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    document.getElementById('cartCount').textContent = cart.length;
});