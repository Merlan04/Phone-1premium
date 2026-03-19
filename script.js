// Бургер меню функциональность
const burgerBtn = document.querySelector('.fa-bars').parentElement;
const header = document.querySelector('.header');
const btns = document.querySelector('.btns');

let menuOpen = false;

burgerBtn.addEventListener('click', function() {
    menuOpen = !menuOpen;

    if(menuOpen) {
        // Открываем меню
        btns.classList.add('mobile-menu-open');
        burgerBtn.classList.add('burger-active');
    } else {
        // Закрываем меню
        btns.classList.remove('mobile-menu-open');
        burgerBtn.classList.remove('burger-active');
    }
});

// Закрываем меню при клике на элемент меню
const menuItems = document.querySelectorAll('.btn');
menuItems.forEach(item => {
    item.addEventListener('click', function() {
        if(menuOpen && item !== burgerBtn) {
            menuOpen = false;
            btns.classList.remove('mobile-menu-open');
            burgerBtn.classList.remove('burger-active');
        }
    });
});

// Закрываем меню при клике вне меню
document.addEventListener('click', function(event) {
    if(!event.target.closest('.btns') && !event.target.closest('.fa-bars')) {
        if(menuOpen) {
            menuOpen = false;
            btns.classList.remove('mobile-menu-open');
            burgerBtn.classList.remove('burger-active');
        }
    }
});

// Анимация поиска
const searchInput = document.querySelector('.search-input');
const searchIcon = document.querySelector('.search-icon');

searchIcon.addEventListener('click', function() {
    searchInput.focus();
    searchInput.style.boxShadow = '0 0 10px rgba(0, 0, 0, 0.2)';
    setTimeout(() => {
        searchInput.style.boxShadow = 'none';
    }, 300);
});

searchInput.addEventListener('focus', function() {
    this.style.transform = 'scale(1.02)';
});

searchInput.addEventListener('blur', function() {
    this.style.transform = 'scale(1)';
});

// Анимация категорий при наведении
const products = document.querySelectorAll('.product');
products.forEach(product => {
    product.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });

    product.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Анимация товаров
const boxes = document.querySelectorAll('.box');
boxes.forEach((box, index) => {
    box.style.opacity = '0';
    box.style.transform = 'translateY(20px)';

    setTimeout(() => {
        box.style.transition = 'all 0.5s ease-out';
        box.style.opacity = '1';
        box.style.transform = 'translateY(0)';
    }, index * 50);
});

// Функция просмотра всех товаров
const viewAllButtons = document.querySelectorAll('.viewall');
viewAllButtons.forEach(button => {
    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
            alert('Переход на страницу всех товаров этой категории');
        }, 100);
    });
});

// Счетчик кликов на товары
const itemDescriptions = document.querySelectorAll('.itemdescriotion');
itemDescriptions.forEach(item => {
    item.addEventListener('click', function() {
        // Добавляем в корзину
        const cartBtn = document.querySelector('.fa-cart-shopping').parentElement;
        cartBtn.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1)';
        }, 200);
    });
});

// Плавная прокрутка к разделам
const navItems = document.querySelectorAll('.footertext');
navItems.forEach(item => {
    item.addEventListener('click', function() {
        const text = this.textContent.trim();
        const section = document.querySelector(`legend`);
        if(section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Подсчет количества товаров в каждой категории
window.addEventListener('load', function() {
    const fieldsets = document.querySelectorAll('fieldset');
    fieldsets.forEach(fieldset => {
        const boxes = fieldset.querySelectorAll('.box:not(.view)');
        console.log(`Категория: ${fieldset.querySelector('legend').textContent} - ${boxes.length} товаров`);
    });
});

// Анимация при скролле (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('fieldset').forEach(fieldset => {
    fieldset.style.opacity = '0';
    fieldset.style.transform = 'translateY(30px)';
    fieldset.style.transition = 'all 0.6s ease-out';
    observer.observe(fieldset);
});

// Анимация footer при наведении
const footerTexts = document.querySelectorAll('.footertext');
footerTexts.forEach(text => {
    text.addEventListener('mouseenter', function() {
        this.style.paddingLeft = '10px';
        this.style.color = 'white';
    });

    text.addEventListener('mouseleave', function() {
        this.style.paddingLeft = '0px';
        this.style.color = 'lightgrey';
    });
});

// Функция валидации поля поиска
searchInput.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
        const searchValue = this.value.trim();
        if(searchValue.length > 0) {
            console.log('Поиск по запросу:', searchValue);
            this.value = '';
        }
    }
});

// Функция подписки на email
const mailInput = document.querySelector('.mail-input');
const mailIcon = document.querySelector('.mail-icon');

mailIcon.addEventListener('click', function() {
    const email = mailInput.value.trim();
    if(email.length > 0 && email.includes('@')) {
        mailInput.style.borderColor = 'green';
        mailInput.placeholder = '✓ Спасибо за подписку!';
        mailInput.value = '';
        setTimeout(() => {
            mailInput.style.borderColor = '';
            mailInput.placeholder = 'Введите ваш email';
        }, 2000);
    } else {
        mailInput.style.borderColor = 'red';
        mailInput.placeholder = 'Пожалуйста, введите корректный email';
        setTimeout(() => {
            mailInput.style.borderColor = '';
            mailInput.placeholder = 'Введите ваш email';
        }, 2000);
    }
});

// Добавление активного класса к текущей странице
const currentLocation = location.href;
const footerLinks = document.querySelectorAll('.footertext');
footerLinks.forEach(link => {
    if(link.textContent === 'ГЛАВНАЯ') {
        link.style.color = 'white';
        link.style.fontWeight = 'bold';
    }
});

// Анимация иконок социальных сетей
const socialIcons = document.querySelectorAll('.followicons i');
socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.2) rotate(10deg)';
        this.style.transition = 'all 0.3s ease';
    });

    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

console.log('✅ JavaScript загружен и готов!');