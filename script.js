// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background Change on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for Animations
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.basic-card, .safety-card, .equipment-item, .technique-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Interactive Technique Demonstrations
document.addEventListener('DOMContentLoaded', () => {
    const techniqueVisuals = document.querySelectorAll('.technique-visual');
    
    techniqueVisuals.forEach(visual => {
        visual.addEventListener('mouseenter', () => {
            const climbingMove = visual.querySelector('.climbing-move');
            if (climbingMove) {
                climbingMove.style.transform = 'scale(1.1)';
                climbingMove.style.transition = 'transform 0.3s ease';
            }
        });
        
        visual.addEventListener('mouseleave', () => {
            const climbingMove = visual.querySelector('.climbing-move');
            if (climbingMove) {
                climbingMove.style.transform = 'scale(1)';
            }
        });
    });
});

// Safety Checklist Interaction
document.addEventListener('DOMContentLoaded', () => {
    const checklistItems = document.querySelectorAll('.checklist-item');
    
    checklistItems.forEach(item => {
        item.addEventListener('click', () => {
            const icon = item.querySelector('i');
            if (icon.classList.contains('fa-check')) {
                icon.style.color = '#10b981';
                item.style.background = '#ecfdf5';
            }
        });
    });
});

// Equipment Feature Tags Animation
document.addEventListener('DOMContentLoaded', () => {
    const equipmentFeatures = document.querySelectorAll('.equipment-features span');
    
    equipmentFeatures.forEach(feature => {
        feature.addEventListener('mouseenter', () => {
            feature.style.transform = 'scale(1.05)';
            feature.style.transition = 'transform 0.2s ease';
        });
        
        feature.addEventListener('mouseleave', () => {
            feature.style.transform = 'scale(1)';
        });
    });
});

// CTA Button Interactions
document.addEventListener('DOMContentLoaded', () => {
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (button.textContent.includes('Find a Gym')) {
                e.preventDefault();
                // Simulate finding a gym
                button.textContent = 'Searching...';
                setTimeout(() => {
                    button.textContent = 'Gym Found!';
                    button.style.background = '#10b981';
                }, 1500);
            } else if (button.textContent.includes('Learn More')) {
                e.preventDefault();
                // Scroll to basics section
                const basicsSection = document.querySelector('#basics');
                if (basicsSection) {
                    basicsSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const climbingWall = document.querySelector('.climbing-wall');
    
    if (hero && climbingWall) {
        const rate = scrolled * -0.5;
        climbingWall.style.transform = `translateY(${rate}px)`;
    }
});

// Progress Indicator
document.addEventListener('DOMContentLoaded', () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #2563eb, #3b82f6);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
});

// Tooltip for Technique Diagrams
document.addEventListener('DOMContentLoaded', () => {
    const techniqueVisuals = document.querySelectorAll('.technique-visual');
    
    techniqueVisuals.forEach(visual => {
        const tooltip = document.createElement('div');
        tooltip.style.cssText = `
            position: absolute;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 14px;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 10;
        `;
        tooltip.textContent = 'Hover to see technique in action';
        visual.appendChild(tooltip);
        
        visual.addEventListener('mouseenter', () => {
            tooltip.style.opacity = '1';
        });
        
        visual.addEventListener('mouseleave', () => {
            tooltip.style.opacity = '0';
        });
    });
});

// Keyboard Navigation Support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Accessibility Improvements
document.addEventListener('DOMContentLoaded', () => {
    // Add focus indicators
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', () => {
            element.style.outline = '2px solid #2563eb';
            element.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', () => {
            element.style.outline = 'none';
        });
    });
    
    // Add skip link for accessibility
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #2563eb;
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 1002;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content id
    const main = document.querySelector('main');
    if (main) {
        main.id = 'main';
    }
});

// Performance Optimization
document.addEventListener('DOMContentLoaded', () => {
    // Lazy load images if any are added later
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Console Welcome Message
console.log(`
🏔️ Welcome to ClimbSmart! 🧗‍♀️
Your guide to indoor rock climbing for beginners.

Key features:
- Interactive technique demonstrations
- Safety checklists
- Equipment guides
- Responsive design

Happy climbing! 🎯
`);
