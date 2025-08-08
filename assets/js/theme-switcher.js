// assets/js/theme-switcher.js

document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body; // Reference to the body element

    // Check for saved theme preference in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode'); // Add dark-mode class if preference is dark
    } else {
        // Default to light if no preference or explicitly light
        body.classList.remove('dark-mode'); // Ensure dark-mode class is not present
    }

    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            // Currently in dark mode, switch to light
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        } else {
            // Currently in light mode, switch to dark
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        }
    });
});