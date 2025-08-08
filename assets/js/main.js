// assets/js/main.js

// This file is for general JavaScript functionalities
// that are not specifically related to theme switching.

document.addEventListener('DOMContentLoaded', () => {
    // Example: Simple console log to confirm main.js is loaded
    console.log('Jaz Print Shop: main.js loaded successfully!');

    // Add any other general scripts here.
    // For instance, form validation, dynamic content loading, animations, etc.

    // Example: Smooth scrolling for nav links (if you implement anchor links)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});