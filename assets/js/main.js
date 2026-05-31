/* ============================================
   Skateman.ca - Main JavaScript
   Modern features: scroll effects, animations,
   IntersectionObserver, lightbox
   ============================================ */

(function() {
    'use strict';

    // ===== UTILITY =====
    function debounce(fn, delay) {
        let timer;
        return function(...args) {
            clearTimeout(timer);
            timer = setTimeout(() => fn.apply(this, args), delay);
        };
    }

    // ===== HEADER SCROLL EFFECT =====
    function initHeaderScroll() {
        const header = document.querySelector('header.main_header');
        if (!header) return;

        const checkScroll = () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', debounce(checkScroll, 10), { passive: true });
        checkScroll(); // initial check
    }

    // ===== MOBILE MENU TOGGLE =====
    function initMobileMenu() {
        const toggle = document.getElementById('mobile-toggle');
        const nav = document.getElementById('main-nav');
        if (!toggle || !nav) return;

        toggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            const spans = toggle.querySelectorAll('span');
            if (nav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close on link click
        nav.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                const spans = toggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });

        // Close on outside click
        document.addEventListener('click', function(e) {
            if (!header.contains(e.target) && nav.classList.contains('active')) {
                nav.classList.remove('active');
                const spans = toggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // ===== INTERSECTION OBSERVER - SCROLL REVEAL =====
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children');

        if (revealElements.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // only animate once
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    }

    // ===== YOUTUBE VIDEO BACKGROUND =====
    var player;

    window.onYouTubeIframeAPIReady = function() {
        var heroSection = document.getElementById('home-hero');
        if (!heroSection) return;

        var playerDiv = document.getElementById('youtube-player');
        if (!playerDiv) return;

        // Show fallback if no YouTube API
        var fallback = heroSection.querySelector('.video-fallback');
        if (fallback) fallback.style.display = 'none';

        try {
            player = new YT.Player('youtube-player', {
                videoId: '4VlSknF23qE',
                playerVars: {
                    autoplay: 1,
                    controls: 0,
                    showinfo: 0,
                    modestbranding: 1,
                    loop: 1,
                    playlist: '4VlSknF23qE',
                    fs: 0,
                    cc_load_policy: 0,
                    iv_load_policy: 3,
                    autohide: 1,
                    mute: 1,
                    playsinline: 1,
                    rel: 0,
                    enablejsapi: 1,
                    start: 116
                },
                events: {
                    'onReady': function(event) {
                        event.target.playVideo();
                        event.target.mute();
                    },
                    'onStateChange': function(event) {
                        if (event.data === YT.PlayerState.ENDED) {
                            event.target.playVideo();
                        }
                    },
                    'onError': function() {
                        // Show fallback image if video fails
                        if (fallback) fallback.style.display = 'block';
                        if (playerDiv) playerDiv.style.display = 'none';
                    }
                }
            });
        } catch(e) {
            if (fallback) fallback.style.display = 'block';
            if (playerDiv) playerDiv.style.display = 'none';
        }
    };

    // ===== LIGHTBOX =====
    var lightboxImages = [];
    var lightboxCurrent = 0;

    // Initialize lightbox for a gallery page
    window.initLightbox = function(images) {
        lightboxImages = images;
    };

    window.openLightbox = function(index) {
        if (!lightboxImages || lightboxImages.length === 0) return;
        lightboxCurrent = index;
        var lb = document.getElementById('lightbox');
        var img = document.getElementById('lb-image');
        var counter = document.getElementById('lb-counter');
        if (!lb || !img) return;

        img.src = lightboxImages[lightboxCurrent];
        if (counter) counter.textContent = (lightboxCurrent + 1) + ' / ' + lightboxImages.length;
        lb.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = function() {
        var lb = document.getElementById('lightbox');
        if (!lb) return;
        lb.classList.remove('active');
        document.body.style.overflow = '';
    };

    window.prevImage = function() {
        if (!lightboxImages || lightboxImages.length === 0) return;
        lightboxCurrent = (lightboxCurrent - 1 + lightboxImages.length) % lightboxImages.length;
        var img = document.getElementById('lb-image');
        var counter = document.getElementById('lb-counter');
        if (img) img.src = lightboxImages[lightboxCurrent];
        if (counter) counter.textContent = (lightboxCurrent + 1) + ' / ' + lightboxImages.length;
    };

    window.nextImage = function() {
        if (!lightboxImages || lightboxImages.length === 0) return;
        lightboxCurrent = (lightboxCurrent + 1) % lightboxImages.length;
        var img = document.getElementById('lb-image');
        var counter = document.getElementById('lb-counter');
        if (img) img.src = lightboxImages[lightboxCurrent];
        if (counter) counter.textContent = (lightboxCurrent + 1) + ' / ' + lightboxImages.length;
    };

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', function(e) {
        var lb = document.getElementById('lightbox');
        if (!lb || !lb.classList.contains('active')) return;
        if (e.key === 'Escape') window.closeLightbox();
        if (e.key === 'ArrowLeft') window.prevImage();
        if (e.key === 'ArrowRight') window.nextImage();
    });

    // Click outside image to close
    document.addEventListener('click', function(e) {
        var lb = document.getElementById('lightbox');
        if (!lb || !lb.classList.contains('active')) return;
        var imgWrap = lb.querySelector('.lb-image-wrap');
        if (imgWrap && !imgWrap.contains(e.target) && !e.target.closest('.lb-nav')) {
            // Only close if clicking the dark background
            if (e.target === lb || e.target.classList.contains('active')) {
                window.closeLightbox();
            }
        }
    });

    // ===== INIT =====
    document.addEventListener('DOMContentLoaded', function() {
        initHeaderScroll();
        initMobileMenu();

        // Give images a moment to load, then check for reveal
        setTimeout(initScrollReveal, 100);

        // Also re-check on scroll (as backup)
        window.addEventListener('scroll', debounce(initScrollReveal, 200), { passive: true });
    });

})();
