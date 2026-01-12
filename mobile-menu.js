// ============================================
// MOBILE SIDEBAR MENU
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileSidebar = document.querySelector('.mobile-sidebar');
    const mobileOverlay = document.querySelector('.mobile-sidebar-overlay');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileSidebarLinks = document.querySelectorAll('.mobile-sidebar-links a');
    const body = document.body;
    
    // Function to open menu
    function openMenu() {
        mobileMenuToggle.classList.add('active');
        mobileSidebar.classList.add('active');
        mobileOverlay.classList.add('active');
        body.classList.add('menu-open');
    }
    
    // Function to close menu
    function closeMenu() {
        mobileMenuToggle.classList.remove('active');
        mobileSidebar.classList.remove('active');
        mobileOverlay.classList.remove('active');
        body.classList.remove('menu-open');
    }
    
    // Toggle menu on hamburger click
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            if (mobileSidebar.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }
    
    // Close menu on overlay click
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMenu);
    }
    
    // Close menu on X button click
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMenu);
    }
    
    // Close menu when clicking a link
    mobileSidebarLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMenu();
        });
    });
    
    // Close menu on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileSidebar.classList.contains('active')) {
            closeMenu();
        }
    });
});