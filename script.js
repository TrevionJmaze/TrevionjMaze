// script.js

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simple animations using CSS classes
const elements = document.querySelectorAll('.animate');
elements.forEach(element => {
    element.classList.add('fade-in'); // Assuming 'fade-in' is a CSS class for animation
});