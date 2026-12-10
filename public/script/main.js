function showPage(pageId) {
    const sections = document.querySelectorAll('main[role="main"] section[role="region"]');
    sections.forEach(section => {
        if (section.id === pageId) {
            section.classList.add('active');
            section.setAttribute('aria-hidden', 'false');
        } else {
            section.classList.remove('active');
            section.setAttribute('aria-hidden', 'true');
        }
    });
}
function handleHashChange() {
    let hash = window.location.hash || '#home';
    showPage(hash.substring(1));
}

document.addEventListener('DOMContentLoaded', () => {
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);

    // Android user agents also contain "Linux".
    if (/Linux/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent)) {
        document.getElementById('installerLink').href = 'https://patcher.sp-tushonka.com/SPTInstaller';
    }

    const navLinks = document.querySelectorAll('header a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', event => {
            const targetHash = event.target.getAttribute('href');
            if (targetHash === (window.location.hash || '#home')) {
                event.preventDefault();
            }
        });
    });
});
