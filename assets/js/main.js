/* ============================================
   SKATEMAN - Site JavaScript
   Lightbox, YouTube Video, Scroll Reveal, Mobile Menu
   ============================================ */
(function() {
    'use strict';

    // ===== MOBILE MENU (Soho Theme) =====
    function initMobileMenu() {
        var toggler = document.querySelector('.menu_toggler');
        var header = document.querySelector('.main_header');
        if (!toggler || !header) return;

        toggler.addEventListener('click', function(e) {
            e.preventDefault();
            toggler.classList.toggle('active');
            header.classList.toggle('mobile-open');
        });

        // Close when clicking a link
        header.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                toggler.classList.remove('active');
                header.classList.remove('mobile-open');
            });
        });
    }

    // ===== SCROLL REVEAL =====
    function initScrollReveal() {
        var elements = document.querySelectorAll('.reveal, .stagger-children');
        if (!elements.length) return;

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

            elements.forEach(function(el) { observer.observe(el); });
        } else {
            elements.forEach(function(el) { el.classList.add('visible'); });
        }
    }

    // ===== LIGHTBOX =====
    var lightboxImages = [];

    window.initLightbox = function(images) {
        lightboxImages = images;
        var lightbox = document.getElementById('lightbox');
        if (!lightbox) return;

        // Click on gallery items to open lightbox
        document.querySelectorAll('.gallery-dense .gallery-item').forEach(function(item, idx) {
            item.addEventListener('click', function() {
                window.openLightbox(idx);
            });
        });

        // Close on overlay click
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                window.closeLightbox();
            }
        });

        // Close button
        var closeBtn = document.getElementById('lb-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', window.closeLightbox);
        }

        // Prev/Next buttons
        var prevBtn = document.getElementById('lb-prev');
        var nextBtn = document.getElementById('lb-next');
        if (prevBtn) prevBtn.addEventListener('click', function(e) { e.stopPropagation(); window.prevImage(); });
        if (nextBtn) nextBtn.addEventListener('click', function(e) { e.stopPropagation(); window.nextImage(); });
    };

    window.openLightbox = function(index) {
        var lightbox = document.getElementById('lightbox');
        var img = document.getElementById('lb-img');
        if (!lightbox || !img || !lightboxImages.length) return;
        window.currentIndex = index;
        img.src = lightboxImages[index];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = function() {
        var lightbox = document.getElementById('lightbox');
        if (!lightbox) return;
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    window.nextImage = function() {
        if (!lightboxImages.length) return;
        window.currentIndex = (window.currentIndex + 1) % lightboxImages.length;
        document.getElementById('lb-img').src = lightboxImages[window.currentIndex];
    };

    window.prevImage = function() {
        if (!lightboxImages.length) return;
        window.currentIndex = (window.currentIndex - 1 + lightboxImages.length) % lightboxImages.length;
        document.getElementById('lb-img').src = lightboxImages[window.currentIndex];
    };

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        var lightbox = document.getElementById('lightbox');
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') { window.closeLightbox(); }
        else if (e.key === 'ArrowRight') { window.nextImage(); }
        else if (e.key === 'ArrowLeft') { window.prevImage(); }
    });

    // ===== INIT =====
    function init() {
        initMobileMenu();
        initScrollReveal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
