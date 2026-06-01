var SHARED = {
    renderHeader: function(pageId) {
        var pages = [
            {id: 'index', label: 'Home', url: '/'},
            {id: 'gallery', label: 'Gallery', url: '/gallery.html'},
            {id: 'stories', label: 'Stories', url: '/stories.html'},
            {id: 'about', label: 'About', url: '/about.html'},
        ];

        var navHtml = pages.map(function(p) {
            var active = p.id === pageId ? ' class="active"' : '';
            return '<li><a href="' + p.url + '"' + active + '>' + p.label + '</a></li>';
        }).join('');

        var html = [
            '<header id="page-header">',
            '<div class="header-inner">',
            '<a href="/" class="logo"><img src="/assets/images/LOGO.png" alt="SKATEMAN"><span>SKATEMAN</span></a>',
            '<nav><ul>' + navHtml + '</ul></nav>',
            '<button class="menu-toggle" id="menuTogglePage" aria-label="Menu"><span></span><span></span><span></span></button>',
            '</div>',
            '</header>',
            '<div class="nav-overlay" id="navOverlayPage"></div>'
        ].join('\n');

        var container = document.getElementById('shared-header');
        if (container) {
            container.innerHTML = html;
            container.style.display = 'block';

            var toggle = document.getElementById('menuTogglePage');
            var overlay = document.getElementById('navOverlayPage');
            var menu = container.querySelector('nav ul');
            if (toggle && menu && overlay) {
                function toggleMenu() {
                    toggle.classList.toggle('active');
                    menu.classList.toggle('open');
                    overlay.classList.toggle('open');
                    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
                }
                toggle.addEventListener('click', toggleMenu);
                overlay.addEventListener('click', toggleMenu);
                menu.querySelectorAll('a').forEach(function(a) {
                    a.addEventListener('click', function() {
                        if (menu.classList.contains('open')) toggleMenu();
                    });
                });
            }
        }
    },

    renderFooter: function() {
        var html = [
            '<footer id="page-footer">',
            '<div class="footer-inner">',
            '<div class="footer-brand">',
            '<p>Travel and lifestyle photography by Kevin Ebra.<br>Based in Vancouver, BC.</p>',
            '</div>',
            '<div class="footer-col">',
            '<h4>Pages</h4>',
            '<a href="/">Home</a>',
            '<a href="/gallery.html">Gallery</a>',
            '<a href="/stories.html">Stories</a>',
            '<a href="/about.html">About</a>',
            '</div>',
            '<div class="footer-col">',
            '<h4>Galleries</h4>',
            '<a href="/gallery/canada.html">Canada</a>',
            '<a href="/gallery/turkey.html">Turkey</a>',
            '<a href="/gallery/iran.html">Iran</a>',
            '</div>',
            '</div>',
            '<p class="footer-copy">&copy; 2010-2026 SKATEMAN. All rights reserved.</p>',
            '</footer>'
        ].join('\n');

        var container = document.getElementById('shared-footer');
        if (container) {
            container.innerHTML = html;
            container.style.display = 'block';
        }
    }
};
