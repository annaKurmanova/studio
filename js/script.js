/* script.js — переписанный и исправленный */
(function () {
    'use strict';

    /* ===== Мобильное меню ===== */
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    const closeMobileMenu = () => {
        if (!nav) return;
        nav.classList.remove('nav--open');
        if (burger) {
            burger.classList.remove('burger--active');
            burger.setAttribute('aria-expanded', 'false');
            burger.setAttribute('aria-label', 'Открыть меню');
        }
    };

    if (burger && nav) {
        burger.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('nav--open');
            burger.classList.toggle('burger--active', isOpen);
            burger.setAttribute('aria-expanded', String(isOpen));
            burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
        });

        nav.querySelectorAll('.nav__link').forEach((link) => {
            if (link.classList.contains('nav__link--dropdown')) return;
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('click', (e) => {
            if (!nav.classList.contains('nav--open')) return;
            if (nav.contains(e.target) || burger.contains(e.target)) return;
            closeMobileMenu();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('nav--open')) {
                closeMobileMenu();
                burger.focus();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) closeMobileMenu();
        }, { passive: true });
    }

    /* ===== Тень хедера ===== */
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.style.boxShadow = window.scrollY > 10
                ? '0 4px 16px rgba(0, 0, 0, .08)'
                : 'none';
        }, { passive: true });
    }

    /* ===== Обработка форм (главная и внутренние страницы) ===== */
    // Объединяем логику для обеих форм, чтобы не дублировать код
    const forms = [
        { el: document.getElementById('contactForm'), status: document.getElementById('formStatus') },
        { el: document.getElementById('pageContactForm'), status: document.getElementById('pageFormStatus') }
    ];

    forms.forEach(item => {
        const form = item.el;
        const status = item.status;

        if (form && status) {
            const setStatus = (text, isOk) => {
                status.textContent = text;
                status.className = 'form__status';
                if (text) status.classList.add(isOk ? 'form__status--ok' : 'form__status--err');
            };

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                setStatus('', false);

                const name = form.name.value.trim();
                const email = form.email.value.trim();
                const phone = form.phone ? form.phone.value.trim() : '';
                const message = form.message.value.trim();
                const agree = form.agree.checked;

                if (!name || !email || !message) {
                    setStatus('Заполните обязательные поля.', false);
                    return;
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    setStatus('Введите корректный email.', false);
                    return;
                }
                if (phone && !/^[\d\s()+\-]{7,20}$/.test(phone)) {
                    setStatus('Введите корректный телефон.', false);
                    return;
                }
                if (!agree) {
                    setStatus('Подтвердите согласие с политикой.', false);
                    return;
                }

                // Отправка на сервер (при необходимости):
                // fetch('/api/contact', { method: 'POST', body: new FormData(form) });

                setStatus('Спасибо! Заявка отправлена — свяжемся с вами в течение дня.', true);
                form.reset();

                // Очищаем поле тарифа, если оно есть
                const planField = form.querySelector('input[name="plan"]');
                if (planField) planField.value = '';
            });
        }
    });

    /* ===== Кнопка «Наверх» ===== */
    const toTop = document.getElementById('toTop');
    if (toTop) {
        const toggleToTop = () => {
            toTop.classList.toggle('is-visible', window.scrollY > 400);
        };

        window.addEventListener('scroll', toggleToTop, { passive: true });
        toggleToTop();

        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ===== Выпадающие меню «Услуги» и «Цены» ===== */
    const dropdowns = document.querySelectorAll('.nav__dropdown');

    dropdowns.forEach((dropdown) => {
        const trigger = dropdown.querySelector('.nav__link--dropdown');
        const submenu = dropdown.querySelector('.nav__submenu');

        if (!trigger || !submenu) return;

        const closeDropdown = () => {
            dropdown.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
        };

        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            // Закрываем другие открытые dropdown
            dropdowns.forEach((other) => {
                if (other !== dropdown) {
                    other.classList.remove('is-open');
                    const otherTrigger = other.querySelector('.nav__link--dropdown');
                    if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                }
            });

            const isOpen = dropdown.classList.toggle('is-open');
            trigger.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target)) closeDropdown();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && dropdown.classList.contains('is-open')) {
                closeDropdown();
                trigger.focus();
            }
        });

        submenu.addEventListener('click', (e) => {
            if (e.target.closest('.nav__sublink')) {
                closeDropdown();
                if (nav) nav.classList.remove('nav--open');
                if (burger) burger.classList.remove('burger--active');
            }
        });
    });

    /* ===== Переключение темы ===== */
    const themeToggle = document.getElementById('themeToggle');

    if (themeToggle) {
        const root = document.documentElement;

        const applyTheme = (theme) => {
            root.setAttribute('data-theme', theme);
            themeToggle.setAttribute(
                'aria-label',
                theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'
            );
            try {
                localStorage.setItem('studio-theme', theme);
            } catch (e) { /* localStorage может быть недоступен */ }
        };

        themeToggle.addEventListener('click', () => {
            const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            applyTheme(current === 'dark' ? 'light' : 'dark');
        });

        if (window.matchMedia) {
            const mq = window.matchMedia('(prefers-color-scheme: dark)');
            const onChange = (e) => {
                let saved = null;
                try { saved = localStorage.getItem('studio-theme'); } catch (err) { }
                if (!saved) applyTheme(e.matches ? 'dark' : 'light');
            };
            if (mq.addEventListener) mq.addEventListener('change', onChange);
            else if (mq.addListener) mq.addListener(onChange);
        }
    }

    /* ===== Анимация при скролле (reveal) ===== */
    (function initReveal() {
        const items = document.querySelectorAll('.reveal');
        if (!items.length) return;

        const reduceMotion = window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduceMotion || !('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        items.forEach((el) => observer.observe(el));
    })();

    /* ===== Выбор тарифа → передача в форму ===== */
    const planButtons = document.querySelectorAll('[data-plan]');

    // Ищем любое поле для тарифа (на главной это #plan, на внутренних — #pagePlan)
    const planInput = document.getElementById('plan') || document.getElementById('pagePlan');

    // Ищем форму, в которой находится это поле, чтобы сбросить в ней ошибки
    const planForm = planInput ? planInput.closest('form') : null;
    const planStatus = planForm ? planForm.querySelector('.form__status') : null;

    if (planButtons.length && planInput) {
        planButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const plan = btn.getAttribute('data-plan');
                if (!plan) return;
                planInput.value = plan;

                // Если форма была с ошибкой, убираем её при выборе тарифа
                if (planStatus) {
                    planStatus.textContent = '';
                    planStatus.className = 'form__status';
                }

                const target = document.getElementById('contact') || document.getElementById('contact-cta');
                if (target) {
                    setTimeout(() => {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 50);
                }
            });
        });
    }

})();