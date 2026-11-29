function getRoot() {
    return document.body.dataset.root;
}
function createNavLink(text, href, pageName, currentPage) {
    const link = document.createElement('a');
    link.textContent = text;
    link.href = href;
    link.dataset.page = pageName;
    if (pageName === currentPage) {
        link.classList.add('active');
    }
    return link;
}

function createNavbar() {
    const root = getRoot();
    const currentPage = document.body.dataset.page;

    const navbar = document.createElement('header');
    navbar.classList.add('navbar');

    const brand = document.createElement('a');
    brand.classList.add('brand');
    brand.href = root + 'index.html';

    const logo = document.createElement('img');
    logo.classList.add('logo');
    logo.src = root + 'assets/images/logo.jpg';
    logo.alt = 'Al Karam Kebab Logo';

    const brandName = document.createElement('span');
    brandName.classList.add('brand-name');
    brandName.textContent = 'AL ';
    const brandSpan = document.createElement('span');
    brandSpan.textContent = 'KARAM KEBAB';
    brandName.appendChild(brandSpan);

    brand.appendChild(logo);
    brand.appendChild(brandName);

    const hamburger = document.createElement('button');
    hamburger.classList.add('hamburger');
    hamburger.type = 'button';
    hamburger.setAttribute('aria-label', 'Toggle navigation menu');
    for (let i = 0; i < 3; i++) {
        hamburger.appendChild(document.createElement('span'));
    }

    const nav = document.createElement('nav');
    nav.classList.add('nav-links');
    nav.appendChild(createNavLink('Home', root + 'index.html', 'home', currentPage));
    nav.appendChild(createNavLink('Menu', root + 'pages/html/menu.html', 'menu', currentPage));
    nav.appendChild(createNavLink('AI Food Assistant', root + 'pages/html/assistant.html', 'assistant', currentPage));

    const themeButton = document.createElement('button');
    themeButton.classList.add('theme-toggle');
    themeButton.type = 'button';
    themeButton.id = 'theme-toggle';
    nav.appendChild(themeButton);

    navbar.appendChild(brand);
    navbar.appendChild(hamburger);
    navbar.appendChild(nav);

    document.body.insertBefore(navbar, document.body.firstChild);

    hamburger.addEventListener('click', function () {
        nav.classList.toggle('open');
        hamburger.classList.toggle('active');
    });

    nav.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
            nav.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
            nav.classList.remove('open');
            hamburger.classList.remove('active');
        }
    });
}

function createFooter() {
    const footer = document.createElement('footer');
    footer.classList.add('footer');

    const title = document.createElement('h3');
    title.textContent = 'AL KARAM KEBAB';

    const slogan = document.createElement('p');
    slogan.textContent = 'Good Food, Great Taste!';

    const copyright = document.createElement('p');
    copyright.textContent = '\u00A9 2026 Al Karam Kebab. All rights reserved.';

    footer.appendChild(title);
    footer.appendChild(slogan);
    footer.appendChild(copyright);

    document.body.appendChild(footer);
}

function applyTheme(theme) {
    const button = document.getElementById('theme-toggle');
    if (theme === 'dark') {
        document.body.classList.add('dark');
        button.textContent = 'Light Mode';
    } else {
        document.body.classList.remove('dark');
        button.textContent = 'Dark Mode';
    }
}

function setupTheme() {
    const button = document.getElementById('theme-toggle');
    let savedTheme = localStorage.getItem('alKaramTheme');   
    if (savedTheme !== 'dark') {
        savedTheme = 'light';
    }
    applyTheme(savedTheme);

    button.addEventListener('click', function () {
        let newTheme = 'dark';
        if (document.body.classList.contains('dark')) {
            newTheme = 'light';
        }
        localStorage.setItem('alKaramTheme', newTheme);       
        applyTheme(newTheme);
    });
}

let totalLazyImages = 0;

function isInViewport(img) {
    const rect = img.getBoundingClientRect();
    return rect.top < window.innerHeight + 100 && rect.bottom > 0;
}

function lazyLoadImages() {

    const pending = document.querySelectorAll('img[data-src]');

    pending.forEach(function (img) {
        if (isInViewport(img)) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }
    });

    updateLazyStatus();
}

function updateLazyStatus() {
    const status = document.getElementById('lazy-status');
    if (!status) {
        return;
    }
    const loaded = totalLazyImages - document.querySelectorAll('img[data-src]').length;
    status.textContent = 'Lazy loading: ' + loaded + ' / ' + totalLazyImages + ' images loaded';
}

function setupLazyLoading() {
    totalLazyImages = document.querySelectorAll('img[data-src]').length;
    lazyLoadImages();
    window.addEventListener('scroll', lazyLoadImages);
    window.addEventListener('resize', lazyLoadImages);
    window.addEventListener('load', lazyLoadImages);
}

document.addEventListener('DOMContentLoaded', function () {
    createNavbar();
    createFooter();
    setupTheme();
    setupLazyLoading();
});
