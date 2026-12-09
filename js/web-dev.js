// ===== FAQ-аккордеон =====
document.querySelectorAll('.faq__item').forEach(item => {
    const btn = item.querySelector('.faq__q');
    const answer = item.querySelector('.faq__a');

    btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('faq__item--open');

        // Закрываем все остальные (режим «один открыт»)
        document.querySelectorAll('.faq__item').forEach(other => {
            other.classList.remove('faq__item--open');
            other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
            other.querySelector('.faq__a').style.maxHeight = null;
        });

        if (!isOpen) {
            item.classList.add('faq__item--open');
            btn.setAttribute('aria-expanded', 'true');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

/* web-dev.js — доработанный FAQ-аккордеон */
document.querySelectorAll('.faq__item').forEach(item => {
    const btn = item.querySelector('.faq__q');
    const answer = item.querySelector('.faq__a');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('faq__item--open');

        document.querySelectorAll('.faq__item').forEach(other => {
            other.classList.remove('faq__item--open');
            const q = other.querySelector('.faq__q');
            const a = other.querySelector('.faq__a');
            if (q) q.setAttribute('aria-expanded', 'false');
            if (a) a.style.maxHeight = null;
        });

        if (!isOpen) {
            item.classList.add('faq__item--open');
            btn.setAttribute('aria-expanded', 'true');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

/* Пересчёт высоты открытого ответа при ресайзе */
window.addEventListener('resize', () => {
    const open = document.querySelector('.faq__item--open .faq__a');
    if (open) open.style.maxHeight = open.scrollHeight + 'px';
}, { passive: true });