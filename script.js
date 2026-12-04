
// Отримання всіх секцій та посилань
const sections = document.querySelectorAll('.page-section');
const links = document.querySelectorAll('.nav-link');

// Функція перемикання розділів
function navigate() {
    const currentPage = window.location.hash.slice(1) || 'catalog';

    const targetSection = document.getElementById(currentPage);

    if (!targetSection || !targetSection.classList.contains('page-section')) {
        window.location.hash = 'catalog';
        return;
    }

    sections.forEach(section => {
        section.classList.add('is-hidden');
    });

    targetSection.classList.remove('is-hidden');

    links.forEach(link => {
        link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + currentPage
        );
    });
}

// Відстеження зміни маршруту
window.addEventListener('hashchange', navigate);

// Початкове відображення
navigate();

// Глобальний секундомір
let seconds = 0;

const timerElement = document.getElementById('timer');

window.setInterval(() => {
    seconds++;
    timerElement.textContent = seconds;
}, 1000);

// Обробка форми
const form = document.getElementById('feedback-form');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    document.getElementById('form-result').textContent =
        'Дякуємо! Ваше повідомлення прийнято.';

    form.reset();
});
