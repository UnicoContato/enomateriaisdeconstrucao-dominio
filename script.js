// Header Show/Hide on Scroll
let lastScrollTop = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scroll Down
        header.style.top = "-100px";
    } else {
        // Scroll Up
        header.style.top = "0";
    }
    lastScrollTop = scrollTop;
});

// Mobile Menu Toggle
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});

// Close mobile menu when clicking a link
const mobileLinks = menu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.add('hidden');
    });
});

// Modal Logic
const modal = document.getElementById('modal');

function toggleModal() {
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    } else {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// Close modal if clicking outside content
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        toggleModal();
    }
});