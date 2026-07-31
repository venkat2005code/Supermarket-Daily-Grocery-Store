document.addEventListener('DOMContentLoaded', () => {
    const dirToggles = document.querySelectorAll('#dirToggle, .dir-toggle');
    const themeToggles = document.querySelectorAll('#themeToggle, .theme-toggle');
    const htmlElement = document.documentElement;

    // Set initial toggle states based on HTML attributes
    updateDirToggleText(htmlElement.getAttribute('dir'));
    updateThemeIcon(htmlElement.getAttribute('data-theme'));

    // Theme Toggle Logic
    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlElement.setAttribute('data-theme', newTheme);
            updateThemeIcon(newTheme);
        });
    });

    // RTL/LTR Toggle Logic
    dirToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const currentDir = htmlElement.getAttribute('dir');
            const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';
            
            htmlElement.setAttribute('dir', newDir);
            updateDirToggleText(newDir);
        });
    });

    // Helper to update Dir button text
    function updateDirToggleText(dir) {
        dirToggles.forEach(toggle => {
            if (dir === 'ltr') {
                toggle.textContent = 'LTR';
            } else {
                toggle.textContent = 'RTL';
            }
        });
    }

    // Helper to update Theme icon
    function updateThemeIcon(theme) {
        themeToggles.forEach(toggle => {
            const icon = toggle.querySelector('i');
            if(icon) {
                if (theme === 'dark') {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                }
            }
        });
    }

    // Mobile Menu Logic
    const hamburgers = document.querySelectorAll('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    let overlay = document.querySelector('.mobile-overlay');

    // Create overlay dynamically if it doesn't exist
    if (!overlay && navMenu) {
        overlay = document.createElement('div');
        overlay.classList.add('mobile-overlay');
        document.body.appendChild(overlay);
    }

    function toggleMobileMenu() {
        if (!navMenu) return;
        navMenu.classList.toggle('open');
        overlay.classList.toggle('active');
        if (navMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    hamburgers.forEach(btn => btn.addEventListener('click', toggleMobileMenu));
    if (overlay) overlay.addEventListener('click', toggleMobileMenu);

    // Dropdown toggle on mobile
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.nav-link');
        if (link) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 1024) {
                    e.preventDefault(); // Prevent navigating if it's just a toggle
                    dropdown.classList.toggle('active');
                }
            });
        }
    });

    // Close menu when clicking a standard nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            // Don't close if it's a dropdown toggle
            if (link.parentElement.classList.contains('dropdown')) {
                return; 
            }
            if (navMenu && navMenu.classList.contains('open')) {
                toggleMobileMenu();
            }
        });
    });
});

