// Анимации на скролле
document.addEventListener('DOMContentLoaded', () => {
    const products = document.querySelectorAll('.product');
    const statBoxes = document.querySelectorAll('.stat-box');
    const serviceBoxes = document.querySelectorAll('.service-box');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Одноразовая анимация
            }
        });
    }, { threshold: 0.1 }); // Уменьшили threshold до 0.1 для лучшей оптимизации на мобильных устройствах (элемент становится видимым, когда 10% в viewport).

    products.forEach(product => {
        observer.observe(product);
    });

    // Анимация для квадратов по одному
    statBoxes.forEach((box, index) => {
        setTimeout(() => {
            observer.observe(box);
        }, index * 300); // Задержка 300ms между каждым
    });

    serviceBoxes.forEach((box, index) => {
        setTimeout(() => {
            observer.observe(box);
        }, index * 300); // Задержка 300ms между каждым
    });

    const naplavkaBoxes = document.querySelectorAll('.naplavka-box');
    naplavkaBoxes.forEach((box, index) => {
        setTimeout(() => {
            observer.observe(box);
        }, index * 300);
    });

    // Smooth scroll для кнопки "Каталог продукции"
    const catalogBtn = document.querySelector('.catalog-btn');
    if (catalogBtn) {
        catalogBtn.addEventListener('click', function(e) {
            e.preventDefault(); // Предотвращаем стандартное поведение ссылки.
            const firstProduct = document.querySelector('.product'); // Находим первый блок с классом .product.
            if (firstProduct) {
                const rect = firstProduct.getBoundingClientRect(); // Получаем координаты элемента относительно viewport.
                const offset = -150; // Регулируемый параметр в пикселях: отрицательное значение скроллит выше (чтобы учесть фиксированную шапку и избежать перескока; измените на -100 для большего отступа вверх или -50 для меньшего).
                window.scrollTo({
                    top: rect.top + window.scrollY + offset, // Вычисляем точную позицию с учетом offset (window.scrollY - текущий скролл страницы).
                    behavior: 'smooth' // Плавный скролл (behavior: 'smooth' для анимации; измените на 'auto' для мгновенного).
                });
            }
        });
    }

    // Smooth scroll для кнопки "Наши контакты"
    const contactsBtn = document.querySelector('.contacts-btn');
    if (contactsBtn) {
        contactsBtn.addEventListener('click', function(e) {
            e.preventDefault(); // Предотвращаем стандартное поведение ссылки (мгновенный прыжок по якорю #contacts).
            document.querySelector('#contacts').scrollIntoView({ behavior: 'smooth' }); // Прокручиваем к блоку #contacts плавно (behavior: 'smooth' обеспечивает анимацию скролла; измените на 'auto' для мгновенного, если нужно).
        });
    }

// Анимация для components-box по очереди (аналогично naplavka-box)
const componentsBoxes = document.querySelectorAll('.components-box');
componentsBoxes.forEach((box, index) => {
    setTimeout(() => {
        observer.observe(box); // Наблюдатель для анимации (делает блоки видимыми по очереди при скролле).
    }, index * 300); // Задержка 300ms между каждым (измените 300 для корректировки скорости появления по очереди, например, на 500 для медленнее).
});

    // Smooth scroll для кнопки "Ознакомиться"
document.querySelector('.ozna-btn').addEventListener('click', function(e) {
    e.preventDefault(); // Предотвращаем стандартное поведение ссылки.
    const firstProduct = document.querySelector('.product'); // Находим первый блок с классом .product.
    if (firstProduct) {
        const rect = firstProduct.getBoundingClientRect(); // Получаем координаты элемента относительно viewport.
        const offset = -80; // Регулируемый параметр в пикселях: отрицательное значение скроллит выше (чтобы учесть фиксированную шапку; измените на -100 для большего отступа вверх или -50 для меньшего).
        window.scrollTo({
            top: rect.top + window.scrollY + offset, // Вычисляем точную позицию с учетом offset.
            behavior: 'smooth' // Плавный скролл (behavior: 'smooth' для анимации; измените на 'auto' для мгновенного).
        });
    }
});

// Smooth scroll для кнопки "Ознакомиться" в components.html (аналогично products)
document.querySelector('.ozna-btn').addEventListener('click', function(e) {
    e.preventDefault(); // Предотвращаем стандартное поведение ссылки.
    const firstProduct = document.querySelector('.product'); // Находим первый блок с классом .product.
    if (firstProduct) {
        const rect = firstProduct.getBoundingClientRect(); // Получаем координаты элемента относительно viewport.
        const offset = -80; // Регулируемый параметр в пикселях: отрицательное значение скроллит выше (чтобы учесть фиксированную шапку; измените на -100 для большего отступа вверх или -50 для меньшего).
        window.scrollTo({
            top: rect.top + window.scrollY + offset, // Вычисляем точную позицию с учетом offset.
            behavior: 'smooth' // Плавный скролл.
        });
    }
});

});
