// The Steel Lab Website - Main JavaScript

// ==========================================
// Mobile Menu Toggle
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnToggle = mobileMenuToggle.contains(event.target);

            if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
});

// ==========================================
// Smooth Scroll for Anchor Links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==========================================
// Scroll Animations
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ==========================================
// Publications Search and Filter
// ==========================================
if (document.querySelector('.publications-list')) {
    const searchInput = document.getElementById('pub-search');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const yearSections = document.querySelectorAll('.year-section');
    const noResults = document.querySelector('.no-results');

    let currentFilter = 'all';

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            filterPublications(searchTerm, currentFilter);
        });
    }

    // Filter by year
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Update current filter
            currentFilter = this.dataset.year;

            // Apply filter
            const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
            filterPublications(searchTerm, currentFilter);
        });
    });

    function filterPublications(searchTerm, year) {
        let visibleCount = 0;

        yearSections.forEach(section => {
            const sectionYear = section.dataset.year;
            const pubItems = section.querySelectorAll('.pub-item');
            let sectionHasVisible = false;

            pubItems.forEach(item => {
                const title = item.querySelector('.pub-title').textContent.toLowerCase();
                const authors = item.querySelector('.pub-authors').textContent.toLowerCase();
                const journal = item.querySelector('.pub-journal').textContent.toLowerCase();

                const matchesSearch = title.includes(searchTerm) ||
                                    authors.includes(searchTerm) ||
                                    journal.includes(searchTerm);
                const matchesYear = year === 'all' || sectionYear === year;

                if (matchesSearch && matchesYear) {
                    item.style.display = 'block';
                    sectionHasVisible = true;
                    visibleCount++;
                } else {
                    item.style.display = 'none';
                }
            });

            // Show/hide year header
            if (sectionHasVisible) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });

        // Show/hide no results message
        if (noResults) {
            if (visibleCount === 0) {
                noResults.style.display = 'block';
            } else {
                noResults.style.display = 'none';
            }
        }
    }
}

// ==========================================
// Header Scroll Effect
// ==========================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 50) {
        header.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// ==========================================
// External Links - Open in New Tab
// ==========================================
document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (!link.hostname.includes(window.location.hostname)) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    }
});

// ==========================================
// Form Validation (if forms are added later)
// ==========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ==========================================
// Lazy Loading Images
// ==========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==========================================
// Back to Top Button (Optional Enhancement)
// ==========================================
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'back-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: var(--primary-color);
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Uncomment to enable back to top button
// createBackToTopButton();

// ==========================================
// Performance: Preload Critical Resources
// ==========================================
function preloadCriticalResources() {
    const criticalImages = document.querySelectorAll('img[loading="lazy"]');
    const preloadLinks = [];

    criticalImages.forEach((img, index) => {
        if (index < 2) { // Preload first 2 images
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = img.src;
            preloadLinks.push(link);
        }
    });

    preloadLinks.forEach(link => document.head.appendChild(link));
}

// Run on load
window.addEventListener('load', preloadCriticalResources);

// ==========================================
// Console Message (Easter Egg)
// ==========================================
console.log('%c👋 Welcome to The Steel Lab Website!', 'color: #4682b4; font-size: 20px; font-weight: bold;');
console.log('%cInterested in neuroscience research? Check out our Join Us page!', 'color: #2c5aa0; font-size: 14px;');
console.log('%cWebsite designed for The Steel Lab at UIUC', 'color: #666; font-size: 12px;');
