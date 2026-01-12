// ============================================
// SCROLL SPY NAVIGATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    // Get all sections
    const sections = document.querySelectorAll('section[id]');
    
    // Function to remove all active classes
    function removeActiveClasses() {
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
    }
    
    // Function to add active class to current section link
    function addActiveClass(id) {
        removeActiveClasses();
        const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    // Scroll spy function
    function scrollSpy() {
        const scrollPosition = window.scrollY + 100; // Offset for better accuracy
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            // Check if scroll position is within this section
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                addActiveClass(sectionId);
            }
        });
        
        // Special case: if at the very top, highlight first link
        if (window.scrollY < 100) {
            removeActiveClasses();
        }
    }
    
    // Run on scroll
    window.addEventListener('scroll', scrollSpy);
    
    // Run on page load
    scrollSpy();
    
    // Smooth scroll when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal links
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const headerOffset = 80; // Height of fixed header
                    const elementPosition = targetSection.offsetTop;
                    const offsetPosition = elementPosition - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update active state immediately
                    addActiveClass(targetId);
                }
            }
        });
    });
});

