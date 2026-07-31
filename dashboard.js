document.addEventListener('DOMContentLoaded', () => {
    // Basic Toggles (RTL / Theme) - Reusing logic
    const dirToggle = document.getElementById('dirToggle');
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    if(dirToggle) updateDirToggleText(htmlElement.getAttribute('dir'));
    if(themeToggle) updateThemeIcon(htmlElement.getAttribute('data-theme'));

    if(themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            htmlElement.setAttribute('data-theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    if(dirToggle) {
        dirToggle.addEventListener('click', () => {
            const currentDir = htmlElement.getAttribute('dir');
            const newDir = currentDir === 'ltr' ? 'rtl' : 'ltr';
            htmlElement.setAttribute('dir', newDir);
            updateDirToggleText(newDir);
        });
    }

    function updateDirToggleText(dir) {
        if (!dirToggle) return;
        if (dir === 'ltr') dirToggle.textContent = 'LTR';
        else dirToggle.textContent = 'RTL';
    }

    function updateThemeIcon(theme) {
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // Dashboard Specific Logic

    // 1. Sidebar Toggle
    const sidebar = document.getElementById('dashboardSidebar');
    const toggleSidebarBtns = document.querySelectorAll('.toggle-sidebar-btn');
    let dashOverlay = document.querySelector('.mobile-overlay');

    if (!dashOverlay && sidebar) {
        dashOverlay = document.createElement('div');
        dashOverlay.classList.add('mobile-overlay');
        document.body.appendChild(dashOverlay);
    }

    function toggleDashSidebar() {
        if (!sidebar) return;
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle('open');
            if (dashOverlay) dashOverlay.classList.toggle('active');
        } else {
            sidebar.classList.toggle('collapsed');
        }
    }

    if (sidebar && toggleSidebarBtns.length > 0) {
        toggleSidebarBtns.forEach(btn => btn.addEventListener('click', toggleDashSidebar));
        if (dashOverlay) dashOverlay.addEventListener('click', toggleDashSidebar);
    }

    // 2. ScrollSpy Logic using Intersection Observer
    const sections = document.querySelectorAll('.dashboard-section');
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    const contentArea = document.getElementById('contentArea');

    if (sections.length > 0 && navItems.length > 0) {
        const observerOptions = {
            root: contentArea,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Remove active from all
                    navItems.forEach(item => item.classList.remove('active'));
                    
                    // Add active to current
                    const activeId = entry.target.getAttribute('id');
                    const activeLink = document.querySelector(`.sidebar-nav .nav-item[href="#${activeId}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                        // Auto scroll sidebar to keep active item in view
                        activeLink.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });
    }

    // 3. Smooth Scrolling for sidebar links
    navItems.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // If on mobile, close sidebar after clicking
                if (window.innerWidth <= 768 && sidebar) {
                    sidebar.classList.remove('open');
                    if (dashOverlay) dashOverlay.classList.remove('active');
                }
                
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Back to top button
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn && contentArea) {
        contentArea.addEventListener('scroll', () => {
            if (contentArea.scrollTop > 500) {
                backToTopBtn.style.display = 'flex';
                backToTopBtn.style.opacity = '1';
            } else {
                backToTopBtn.style.opacity = '0';
                setTimeout(() => {
                    if (contentArea.scrollTop <= 500) backToTopBtn.style.display = 'none';
                }, 300);
            }
        });

        backToTopBtn.addEventListener('click', () => {
            contentArea.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
