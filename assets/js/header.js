const header = document.querySelector('#site-header');

if (!header) {
    console.error('Header container "#site-header" was not found.');
} else {
    header.classList.add('site-header');
    const sectionHref = (id) => document.getElementById(id) ? `#${id}` : `../#${id}`;
    header.innerHTML = `
        <a class="site-header__brand" href="/" aria-label="m1l4n10.is-a.dev home">
            <strong>m1l4n10</strong><span>.is-a.dev</span>
        </a>
        <button class="site-header__menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="site-header-navigation">
            <span></span><span></span><span></span>
        </button>
        <nav class="site-header__nav" id="site-header-navigation" aria-label="Main navigation">
            <a href="${sectionHref('about')}">About</a>
            <a href="${sectionHref('experience')}">Experience</a>
            <a href="https://www.instagram.com/milan_.1410/">Contact</a>
            <a href="https://linktree.m1l4n10.is-a.dev">Socials</a>
            <a class="site-header__github" href="https://github.com/m1l4n10" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>
                </svg>
                GitHub
            </a>
        </nav>
    `;

    const menuButton = header.querySelector('.site-header__menu-toggle');
    const navigation = header.querySelector('.site-header__nav');
    const closeMenu = () => {
        header.classList.remove('is-menu-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation menu');
    };

    menuButton.addEventListener('click', () => {
        const isOpen = menuButton.getAttribute('aria-expanded') !== 'true';
        header.classList.toggle('is-menu-open', isOpen);
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });

    navigation.addEventListener('click', (event) => {
        if (event.target instanceof Element && event.target.closest('a')) {
            closeMenu();
        }
    });

    document.addEventListener('click', (event) => {
        if (header.classList.contains('is-menu-open') && event.target instanceof Node && !header.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && header.classList.contains('is-menu-open')) {
            closeMenu();
            menuButton.focus();
        }
    });

    const desktopQuery = window.matchMedia('(min-width: 641px)');
    const closeMenuOnDesktop = (event) => {
        if (event.matches) {
            closeMenu();
        }
    };

    if (desktopQuery.addEventListener) {
        desktopQuery.addEventListener('change', closeMenuOnDesktop);
    } else {
        desktopQuery.addListener(closeMenuOnDesktop);
    }
}
    
if (!document.querySelector('link[data-site-header-styles]')) {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = new URL('../css/header.css', import.meta.url).href;
    stylesheet.dataset.siteHeaderStyles = '';
    document.head.append(stylesheet);
}

