document.addEventListener('DOMContentLoaded', () => {
    // ---- Navigation & Scroll ----
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Sticky header shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle (if added later)
    // For now, simple smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ---- Internationalization (i18n) ----
    const langToggleBtn = document.getElementById('langToggle');
    let currentLang = localStorage.getItem('mn_lang') || 'pt'; // Default to PT
    const translations = window.i18nTranslations;

    function applyTranslations(lang) {
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en-US';
        const elements = document.querySelectorAll('[data-i18n]');

        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                // If it's an input placeholder
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[lang][key];
                } else if (el.tagName === 'OPTION') {
                    el.textContent = translations[lang][key];
                } else {
                    el.innerHTML = translations[lang][key];
                }
            }
        });

        // Update WhatsApp Link message
        const waBtns = document.querySelectorAll('.whatsapp-btn, .wa-link');
        waBtns.forEach(btn => {
            const isFloating = btn.classList.contains('floating-wa');
            let phone = '5521981931107'; // WhatsApp Phone
            let msg = encodeURIComponent(translations[lang]['whatsapp_msg']);
            btn.href = `https://wa.me/${phone}?text=${msg}`;
        });

        // Update Toggle Button text to counter-language
        langToggleBtn.textContent = lang === 'pt' ? 'EN' : 'PT';

        // Save preference
        localStorage.setItem('mn_lang', lang);
    }

    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'pt' ? 'en' : 'pt';
        applyTranslations(currentLang);
    });

    // Apply init language
    applyTranslations(currentLang);


    // ---- Intersection Observer for Scroll Animations ----
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        scrollObserver.observe(el);
    });
});
