// main.js - Community Wellbeing Hub

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.getElementById('menuIcon');
    
    if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', function() {
            mobileNav.classList.toggle('open');
            // Update icon (optional)
            if (menuIcon) {
                if (mobileNav.classList.contains('open')) {
                    menuIcon.textContent = 'close';
                } else {
                    menuIcon.textContent = 'menu';
                }
            }
        });
    }
    
    // Close mobile nav when clicking a link
    const mobileLinks = document.querySelectorAll('#mobileNav a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            if (menuIcon) menuIcon.textContent = 'menu';
        });
    });
});

// Helper function to get URL parameters
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Set event in booking form if pre-selected
function setEventInBookingForm() {
    const event = getUrlParam('event');
    if (event && document.getElementById('eventSelect')) {
        const select = document.getElementById('eventSelect');
        for (let i = 0; i < select.options.length; i++) {
            if (select.options[i].value === event || 
                select.options[i].text.includes(event)) {
                select.value = select.options[i].value;
                break;
            }
        }
    }
}

// Highlight current page in navigation
function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('text-primary', 'font-bold');
            link.classList.remove('text-on-surface-variant');
        }
    });
}

// Run on page load
document.addEventListener('DOMContentLoaded', () => {
    setEventInBookingForm();
    highlightCurrentPage();
});