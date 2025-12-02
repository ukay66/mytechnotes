// ========================
// Site Configuration & State
// ========================
const siteConfig = {
    theme: localStorage.getItem('theme') || 'light',
    content: JSON.parse(localStorage.getItem('siteContent')) || {},
    styles: JSON.parse(localStorage.getItem('siteStyles')) || {}
};

// ========================
// Theme Management
// ========================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    siteConfig.theme = theme;
    
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

// ========================
// Navigation
// ========================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-container') && navMenu.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Active link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// ========================
// Content Management (Admin)
// ========================
function saveContent(key, value) {
    siteConfig.content[key] = value;
    localStorage.setItem('siteContent', JSON.stringify(siteConfig.content));
}

function loadContent() {
    const savedContent = JSON.parse(localStorage.getItem('siteContent')) || {};
    
    // Apply saved content to editable elements
    document.querySelectorAll('[data-editable]').forEach(element => {
        const key = element.getAttribute('data-editable');
        if (savedContent[key]) {
            element.textContent = savedContent[key];
        }
    });

    // Apply saved links
    document.querySelectorAll('[data-editable-link]').forEach(element => {
        const key = element.getAttribute('data-editable-link');
        if (savedContent[key]) {
            element.href = savedContent[key];
        }
    });
}

function saveStyles(property, value) {
    if (!siteConfig.styles.customCSS) {
        siteConfig.styles.customCSS = {};
    }
    siteConfig.styles.customCSS[property] = value;
    localStorage.setItem('siteStyles', JSON.stringify(siteConfig.styles));
    applyCustomStyles();
}

function applyCustomStyles() {
    const savedStyles = JSON.parse(localStorage.getItem('siteStyles')) || {};
    
    if (savedStyles.customCSS) {
        let styleTag = document.getElementById('custom-styles');
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.id = 'custom-styles';
            document.head.appendChild(styleTag);
        }

        let cssText = ':root {';
        Object.keys(savedStyles.customCSS).forEach(property => {
            cssText += `${property}: ${savedStyles.customCSS[property]};`;
        });
        cssText += '}';

        styleTag.textContent = cssText;
    }
}

// ========================
// Animations on Scroll
// ========================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const animatedElements = document.querySelectorAll(
        '.project-card, .blog-card, .section-header'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ========================
// Smooth Scrolling
// ========================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================
// Form Handling
// ========================
function initForms() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input[type="email"]').value;
            
            // Simulate newsletter subscription
            alert(`Thank you for subscribing with ${email}! This is a demo - implement your newsletter service.`);
            form.reset();
        });
    });
}

// ========================
// Project Filtering (for projects page)
// ========================
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ========================
// Search Functionality (for blog page)
// ========================
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const blogCards = document.querySelectorAll('.blog-card');

    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();

        blogCards.forEach(card => {
            const title = card.querySelector('.blog-title').textContent.toLowerCase();
            const excerpt = card.querySelector('.blog-excerpt').textContent.toLowerCase();

            if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// ========================
// Contact Form (for contact page)
// ========================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: contactForm.querySelector('#name').value,
            email: contactForm.querySelector('#email').value,
            subject: contactForm.querySelector('#subject').value,
            message: contactForm.querySelector('#message').value
        };

        // Simulate form submission
        console.log('Form submitted:', formData);
        alert('Thank you for your message! This is a demo - implement your form handler.');
        contactForm.reset();
    });
}

// ========================
// Admin Dashboard Functions
// ========================
function initAdminDashboard() {
    if (!window.location.pathname.includes('admin.html')) return;

    loadAdminSettings();
    initColorPickers();
    initContentEditors();
    initStyleEditors();
    initExportImport();
}

function loadAdminSettings() {
    const savedContent = JSON.parse(localStorage.getItem('siteContent')) || {};
    const savedStyles = JSON.parse(localStorage.getItem('siteStyles')) || {};

    // Populate content inputs
    Object.keys(savedContent).forEach(key => {
        const input = document.querySelector(`[data-admin-key="${key}"]`);
        if (input) {
            input.value = savedContent[key];
        }
    });

    // Populate style inputs
    if (savedStyles.customCSS) {
        Object.keys(savedStyles.customCSS).forEach(property => {
            const input = document.querySelector(`[data-style-property="${property}"]`);
            if (input) {
                input.value = savedStyles.customCSS[property];
            }
        });
    }
}

function initColorPickers() {
    const colorInputs = document.querySelectorAll('input[type="color"]');
    
    colorInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            const property = e.target.getAttribute('data-style-property');
            saveStyles(property, e.target.value);
        });
    });
}

function initContentEditors() {
    const contentInputs = document.querySelectorAll('[data-admin-key]');
    
    contentInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            const key = e.target.getAttribute('data-admin-key');
            saveContent(key, e.target.value);
        });
    });
}

function initStyleEditors() {
    const styleInputs = document.querySelectorAll('[data-style-property]');
    
    styleInputs.forEach(input => {
        if (input.type !== 'color') {
            input.addEventListener('change', (e) => {
                const property = e.target.getAttribute('data-style-property');
                saveStyles(property, e.target.value);
            });
        }
    });
}

function initExportImport() {
    const exportBtn = document.getElementById('exportSettings');
    const importBtn = document.getElementById('importSettings');
    const importFile = document.getElementById('importFile');
    const resetBtn = document.getElementById('resetSettings');

    if (exportBtn) {
        exportBtn.addEventListener('click', exportSettings);
    }

    if (importBtn && importFile) {
        importBtn.addEventListener('click', () => importFile.click());
        importFile.addEventListener('change', importSettings);
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', resetSettings);
    }
}

function exportSettings() {
    const settings = {
        content: JSON.parse(localStorage.getItem('siteContent')) || {},
        styles: JSON.parse(localStorage.getItem('siteStyles')) || {},
        theme: localStorage.getItem('theme') || 'light'
    };

    const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'website-settings.json';
    a.click();
    URL.revokeObjectURL(url);
}

function importSettings(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const settings = JSON.parse(event.target.result);
            
            if (settings.content) {
                localStorage.setItem('siteContent', JSON.stringify(settings.content));
            }
            if (settings.styles) {
                localStorage.setItem('siteStyles', JSON.stringify(settings.styles));
            }
            if (settings.theme) {
                localStorage.setItem('theme', settings.theme);
            }

            alert('Settings imported successfully! Refreshing page...');
            window.location.reload();
        } catch (error) {
            alert('Error importing settings. Please check the file format.');
            console.error(error);
        }
    };
    reader.readAsText(file);
}

function resetSettings() {
    if (confirm('Are you sure you want to reset all settings to default? This cannot be undone.')) {
        localStorage.removeItem('siteContent');
        localStorage.removeItem('siteStyles');
        localStorage.removeItem('theme');
        alert('Settings reset successfully! Refreshing page...');
        window.location.reload();
    }
}

// ========================
// Live Preview in Admin
// ========================
function updateLivePreview(key, value) {
    const previewElements = document.querySelectorAll(`[data-editable="${key}"]`);
    previewElements.forEach(el => {
        el.textContent = value;
    });
}

// ========================
// Analytics & Performance
// ========================
function initAnalytics() {
    // Track page views
    const pageView = {
        page: window.location.pathname,
        timestamp: new Date().toISOString(),
        referrer: document.referrer
    };
    console.log('Page view:', pageView);
    
    // Add your analytics service here (Google Analytics, Plausible, etc.)
}

function initPerformanceMonitoring() {
    // Monitor page load time
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    });
}

// ========================
// SEO & Meta Tags
// ========================
function updateMetaTags() {
    const savedContent = JSON.parse(localStorage.getItem('siteContent')) || {};
    
    // Update title
    if (savedContent['site-title']) {
        document.title = savedContent['site-title'];
    }
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && savedContent['meta-description']) {
        metaDescription.setAttribute('content', savedContent['meta-description']);
    }
}

// ========================
// Accessibility
// ========================
function initAccessibility() {
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const mobileMenu = document.getElementById('navMenu');
            const mobileMenuToggle = document.getElementById('mobileMenuToggle');
            
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        }
    });

    // Focus visible styles
    document.addEventListener('mousedown', () => {
        document.body.classList.add('using-mouse');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.remove('using-mouse');
        }
    });
}

// ========================
// Loading Animation
// ========================
function initLoadingAnimation() {
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
}

// ========================
// Initialization
// ========================
document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    initTheme();
    initNavigation();
    loadContent();
    applyCustomStyles();
    
    // Event listeners
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Page-specific initialization
    initScrollAnimations();
    initSmoothScroll();
    initForms();
    initProjectFilters();
    initSearch();
    initContactForm();
    initAdminDashboard();
    
    // Utilities
    initAccessibility();
    initAnalytics();
    initPerformanceMonitoring();
    updateMetaTags();
    initLoadingAnimation();
});

// ========================
// Export for admin use
// ========================
if (typeof window !== 'undefined') {
    window.siteManager = {
        saveContent,
        saveStyles,
        exportSettings,
        resetSettings,
        updateLivePreview
    };
}
