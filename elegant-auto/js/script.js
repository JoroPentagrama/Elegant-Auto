// Elegant Auto - navigation + brands menu
(function () {
    'use strict';

    /* ---------- Sticky nav bar + mobile "Меню" burger ---------- */
    const bar = document.querySelector('.top');
    const menu = document.querySelector('.menu');
    const burger = document.querySelector('.burger');

    // Frosted-glass background once the bar sticks to the top of the screen
    const onScroll = () => {
        if (!bar) return;
        bar.classList.toggle('is-stuck', bar.getBoundingClientRect().top <= 0 && window.scrollY > 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const setMenu = (open) => {
        if (!burger || !menu) return;
        burger.setAttribute('aria-expanded', String(open));
        menu.classList.toggle('is-open', open);
    };

    if (burger && menu && bar) {
        burger.addEventListener('click', () => {
            setMenu(burger.getAttribute('aria-expanded') !== 'true');
        });
        menu.addEventListener('click', (e) => {
            if (e.target.closest('a, button')) setMenu(false);
        });
        document.addEventListener('click', (e) => {
            if (!bar.contains(e.target)) setMenu(false);
        });
    }

    /* ---------- Brands drawer (button top-left) ---------- */
    const html = document.documentElement;
    const btn = document.querySelector('.brands-btn');
    const drawer = document.getElementById('brandMenu');
    const overlay = document.getElementById('brandOverlay');

    if (btn && drawer && overlay) {
        const closeBtn = drawer.querySelector('.drawer__close');
        const focusable = () => drawer.querySelectorAll('a[href], button');

        const setBrands = (open) => {
            html.classList.toggle('brands-open', open);
            btn.setAttribute('aria-expanded', String(open));
            drawer.setAttribute('aria-hidden', String(!open));
            if (open) {
                setMenu(false);
                requestAnimationFrame(() => closeBtn && closeBtn.focus());
            } else {
                btn.focus({ preventScroll: true });
            }
        };

        btn.addEventListener('click', () => setBrands(!html.classList.contains('brands-open')));
        overlay.addEventListener('click', () => setBrands(false));
        if (closeBtn) closeBtn.addEventListener('click', () => setBrands(false));

        document.addEventListener('keydown', (e) => {
            if (!html.classList.contains('brands-open')) {
                if (e.key === 'Escape') setMenu(false);
                return;
            }
            if (e.key === 'Escape') {
                setBrands(false);
                return;
            }
            // keep Tab inside the open drawer
            if (e.key === 'Tab') {
                const items = focusable();
                if (!items.length) return;
                const first = items[0];
                const last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }

    /* ---------- Filters toggle (cars page, phones) ---------- */
    const filtersToggle = document.querySelector('.filters-toggle');
    const filtersPanel = document.getElementById('filters');
    if (filtersToggle && filtersPanel) {
        filtersToggle.addEventListener('click', () => {
            const open = filtersToggle.getAttribute('aria-expanded') !== 'true';
            filtersToggle.setAttribute('aria-expanded', String(open));
            filtersPanel.classList.toggle('is-open', open);
        });
    }

    /* ---------- Scroll reveal ---------- */
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length) {
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
            reveals.forEach((el) => io.observe(el));
        } else {
            reveals.forEach((el) => el.classList.add('is-visible'));
        }
    }
})();