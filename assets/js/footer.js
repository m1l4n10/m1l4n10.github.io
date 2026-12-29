const footer = document.querySelector('#site-footer');

if (!footer) {
    console.error('Footer container "#site-footer" was not found.');
} else {
    footer.classList.add('site-footer');
    footer.innerHTML = `
        <nav class="site-footer__links" aria-label="Footer">
            <a href="/">Home</a>
            <a href="/legal/">Legal</a>
        </nav>
        <div class="site-footer__details">
            <p class="site-footer__copyright">&copy; ${new Date().getFullYear()} m1l4n10.is-a.dev | all rights reserved!</p>
            <p class="site-footer__note">Made with <span aria-hidden="true">❤️</span> in Germany</p>
        </div>
    `;
}

if (!document.querySelector('link[data-site-footer-styles]')) {
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = new URL('../css/footer.css', import.meta.url).href;
    stylesheet.dataset.siteFooterStyles = '';
    document.head.append(stylesheet);
}

