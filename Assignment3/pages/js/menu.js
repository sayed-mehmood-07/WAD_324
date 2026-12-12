/* =====================================================
   menu.js  -  Menu page logic
   - products array (array of objects)
   - dynamic cards  (createElement / appendChild / textContent / dataset)
   - filter (.filter), search, sort (.sort)
   - event delegation + .find() + Add to Cart + .reduce()
   Uses lazyLoadImages() from the shared ../../index.js
   ===================================================== */

// ---------- DATA: the original product array (never changed) ----------
const IMG = '../../assets/images/';

const products = [
    { id: 1,  name: 'Durum Kebab',       category: 'kebab',   price: 350,  image: IMG + 'durum-kebab.png',     badge: 'Popular',     description: 'Grilled doner meat, salad and garlic sauce in a warm rolled wrap.' },
    { id: 2,  name: 'Doner Pita',        category: 'kebab',   price: 1000, image: IMG + 'doner-pita.png',      badge: '',            description: 'Doner meat, fresh lettuce, tomato and yogurt sauce in pita bread.' },
    { id: 3,  name: 'Chicken Durum',     category: 'kebab',   price: 800,  image: IMG + 'chicken-durum.png',   badge: '',            description: 'Tender chicken doner with salad and your choice of sauce.' },
    { id: 4,  name: 'Pizza Turca',       category: 'pizza',   price: 2000, image: IMG + 'pizza-turca.png',     badge: "Chef's pick", description: 'Turkish-style pizza topped with doner meat, cheese and peppers.' },
    { id: 5,  name: 'Pizza Pepperoni',   category: 'pizza',   price: 2500, image: IMG + 'pizza-pepperoni.png', badge: '',            description: 'Classic tomato and mozzarella pizza with pepperoni.' },
    { id: 6,  name: 'Burger',            category: 'burgers', price: 1200, image: IMG + 'burger.png',          badge: '',            description: 'Juicy beef patty, cheese, lettuce and tomato in a toasted bun.' },
    { id: 7,  name: 'Chicken Burger',    category: 'burgers', price: 450,  image: IMG + 'chicken-burger.png',  badge: '',            description: 'Crispy chicken fillet with lettuce and creamy sauce.' },
    { id: 8,  name: 'Chicken Nuggets',   category: 'chicken', price: 500,  image: IMG + 'chicken-nuggets.png', badge: '',            description: 'Golden crispy nuggets, 9 pieces, with dipping sauce.' },
    { id: 9,  name: 'Chicken Plate',     category: 'plates',  price: 900,  image: IMG + 'chicken-plate.png',   badge: 'Popular',     description: 'Grilled chicken with fries and salad.' },
    { id: 10, name: 'Mixed Kebab Plate', category: 'plates',  price: 1300, image: IMG + 'mixed-kebab.png',     badge: '',            description: 'Doner meat, fries, salad and bread.' },
    { id: 11, name: 'Durum Menu',        category: 'deals',   price: 700,  image: IMG + 'durum-menu.png',      badge: 'Deal',        description: 'Durum kebab + fries + a drink.' },
    { id: 12, name: 'Family Deal',       category: 'deals',   price: 3975, image: IMG + 'family-deal.png',     badge: 'Deal',        description: '5 SMASH + 5 DRINKS + 2 FRIES.' }
];

// ---------- STATE ----------
let currentCategory = 'all';
let searchText = '';
let sortOption = 'default';
let cart = [];            // each item: { id, name, price, quantity }

// ---------- SMALL HELPERS ----------
function formatPrice(amount) {
    return 'Rs ' + amount.toLocaleString('en-US');
}

// ---------- 1. DYNAMIC RENDERING ----------
function createProductCard(product) {
    const card = document.createElement('article');
    card.classList.add('card');
    card.dataset.id = product.id;               // data attributes identify the product
    card.dataset.category = product.category;
    card.dataset.name = product.name;

    // image part
    const imgBox = document.createElement('div');
    imgBox.classList.add('card-img');

    if (product.badge !== '') {
        const badge = document.createElement('span');
        badge.classList.add('badge');
        badge.textContent = product.badge;
        imgBox.appendChild(badge);
    }

    const img = document.createElement('img');
    img.dataset.src = product.image;            // data-src (lazy loading), NOT src
    img.alt = product.name;
    imgBox.appendChild(img);

    // text part
    const body = document.createElement('div');
    body.classList.add('card-body');

    const title = document.createElement('h3');
    title.textContent = product.name;

    const desc = document.createElement('p');
    desc.classList.add('desc');
    desc.textContent = product.description;

    const foot = document.createElement('div');
    foot.classList.add('card-foot');

    const price = document.createElement('span');
    price.classList.add('price');
    price.textContent = formatPrice(product.price);

    const button = document.createElement('button');
    button.type = 'button';
    button.classList.add('btn', 'add-btn');
    button.dataset.productId = product.id;      // the button knows which product it belongs to
    button.textContent = '+ Add to Cart';

    foot.appendChild(price);
    foot.appendChild(button);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(foot);
    card.appendChild(imgBox);
    card.appendChild(body);

    return card;
}

function renderProducts(list) {
    const grid = document.getElementById('menu-grid');
    grid.textContent = '';                      // remove old cards

    if (list.length === 0) {
        const message = document.createElement('p');
        message.classList.add('no-results');
        message.textContent = 'No products found. Try another search or category.';
        grid.appendChild(message);
    } else {
        list.forEach(function (product) {
            grid.appendChild(createProductCard(product));
        });
    }

    document.getElementById('result-count').textContent =
        'Showing ' + list.length + ' of ' + products.length + ' items';

    lazyLoadImages();
}

function getVisibleProducts() {
    const filtered = products.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (sortOption === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'name-asc') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
}

function updateMenu() {
    renderProducts(getVisibleProducts());
}

function updateCartSummary() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    document.getElementById('cart-items').textContent = totalItems;
    document.getElementById('cart-total').textContent = formatPrice(totalPrice);
    document.getElementById('cart-pill').textContent =
        'Cart: ' + totalItems + ' items | ' + formatPrice(totalPrice);

    const list = document.getElementById('cart-list');
    list.textContent = '';

    cart.forEach(function (item) {
        const li = document.createElement('li');

        const name = document.createElement('span');
        name.classList.add('cart-item-name');
        name.textContent = item.name + '  x ' + item.quantity;

        const lineTotal = document.createElement('span');
        lineTotal.classList.add('cart-item-total');
        lineTotal.textContent = formatPrice(item.price * item.quantity);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.classList.add('remove-btn');
        removeBtn.dataset.removeId = item.id;
        removeBtn.textContent = 'Remove';

        li.appendChild(name);
        li.appendChild(lineTotal);
        li.appendChild(removeBtn);
        list.appendChild(li);
    });

    if (cart.length === 0) {
        document.getElementById('cart-message').textContent = 'Your cart is empty. Click "Add to Cart" on any item.';
    }
}

function addToCart(productId) {
    // .find() searches the ORIGINAL products array
    const product = products.find(p => p.id === productId);
    if (product === undefined) {
        return false;
    }

    // is it already in the cart?
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem !== undefined) {
        cartItem.quantity = cartItem.quantity + 1;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
    }

    document.getElementById('cart-message').textContent = 'Added "' + product.name + '" to your order.';
    updateCartSummary();
    return true;
}

document.addEventListener('DOMContentLoaded', function () {
    const grid = document.getElementById('menu-grid');
    const categories = document.getElementById('categories');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const cartList = document.getElementById('cart-list');
    const clearButton = document.getElementById('clear-cart');


    grid.addEventListener('click', function (e) {
        if (!e.target.classList.contains('add-btn')) {
            return;
        }
        const idText = e.target.dataset.productId;
        if (idText === undefined || idText === '') {
            console.log('Add button has no product id');
            return;
        }
        const added = addToCart(Number(idText));
        if (!added) {
            console.log('Product not found for id: ' + idText);
        }
    });

    categories.addEventListener('click', function (e) {
        const category = e.target.dataset.category;
        if (category === undefined) {
            return;
        }
        currentCategory = category;
        const buttons = categories.querySelectorAll('.cat-btn');
        buttons.forEach(function (btn) {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');
        updateMenu();
    });

    searchInput.addEventListener('input', function () {
        searchText = searchInput.value.trim();
        updateMenu();
    });

    sortSelect.addEventListener('change', function () {
        sortOption = sortSelect.value;
        updateMenu();
    });

    cartList.addEventListener('click', function (e) {
        const removeId = e.target.dataset.removeId;
        if (removeId === undefined) {
            return;
        }
        cart = cart.filter(item => item.id !== Number(removeId));
        updateCartSummary();
    });

    clearButton.addEventListener('click', function () {
        cart = [];
        updateCartSummary();
    });

    updateMenu();
    updateCartSummary();
});
