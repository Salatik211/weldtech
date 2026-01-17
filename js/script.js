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
    }, { threshold: 0.1 });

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

     // ... (previous JS content remains the same)

const naplavkaBoxes = document.querySelectorAll('.naplavka-box');
naplavkaBoxes.forEach((box, index) => {
    setTimeout(() => {
        observer.observe(box);
    }, index * 300);
});
});