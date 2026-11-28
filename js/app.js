
// =========================
// NGN845 APP
// =========================

// SIDEBAR: OPEN / CLOSE

console.log('SIDEBAR JS LOADED');

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const toggle = document.getElementById('menuToggle');

    if (!sidebar || !overlay || !toggle) {
        console.error('Sidebar elements not found!');
        return;
    }

    const isOpen = sidebar.classList.toggle('open');

    overlay.classList.toggle('show', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const toggle = document.getElementById('menuToggle');

    if (!sidebar || !overlay || !toggle) return;

    sidebar.classList.remove('open');
    overlay.classList.remove('show');

    toggle.setAttribute('aria-expanded', 'false');
}

// CLOSE SIDEBAR WITH ESCAPE KEY

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeSidebar();
    }
});

// INITIALIZE WEBSITE

window.addEventListener('load', () => {

    const page = location.hash.replace('#', '');

    const validPages = [
        'home',
        'projects',
        'services',
        'vpn',
        'contact'
    ];

    if (validPages.includes(page)) {
        showPage(page);
    }

    console.log('NGN845 | By Nima is ready!');
});
