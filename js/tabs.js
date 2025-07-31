// Accessible Tab Functionality
class AccessibleTabs {
    constructor() {
        this.tabList = document.querySelector('.tab-nav');
        this.tabs = document.querySelectorAll('.tab-button');
        this.panels = document.querySelectorAll('.tab-panel');
        this.activeTab = null;
        
        this.init();
    }
    
    init() {
        // Set up event listeners for each tab
        this.tabs.forEach((tab, index) => {
            tab.addEventListener('click', (e) => this.handleTabClick(e, index));
            tab.addEventListener('keydown', (e) => this.handleTabKeydown(e, index));
        });
        
        // Set initial active tab
        this.setActiveTab(0);
        
        // Add focus management
        this.setupFocusManagement();
    }
    
    handleTabClick(event, index) {
        event.preventDefault();
        this.setActiveTab(index);
    }
    
    handleTabKeydown(event, index) {
        let newIndex = index;
        
        switch (event.key) {
            case 'ArrowLeft':
            case 'ArrowUp':
                event.preventDefault();
                newIndex = index > 0 ? index - 1 : this.tabs.length - 1;
                break;
                
            case 'ArrowRight':
            case 'ArrowDown':
                event.preventDefault();
                newIndex = index < this.tabs.length - 1 ? index + 1 : 0;
                break;
                
            case 'Home':
                event.preventDefault();
                newIndex = 0;
                break;
                
            case 'End':
                event.preventDefault();
                newIndex = this.tabs.length - 1;
                break;
                
            case 'Enter':
            case ' ':
                event.preventDefault();
                this.setActiveTab(index);
                return;
        }
        
        if (newIndex !== index) {
            this.tabs[newIndex].focus();
        }
    }
    
    setActiveTab(index) {
        // Remove active state from all tabs and panels
        this.tabs.forEach(tab => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        });
        
        this.panels.forEach(panel => {
            panel.classList.remove('active');
        });
        
        // Set active state on selected tab and panel
        this.tabs[index].classList.add('active');
        this.tabs[index].setAttribute('aria-selected', 'true');
        this.panels[index].classList.add('active');
        
        this.activeTab = index;
        
        // Announce tab change to screen readers
        this.announceTabChange(this.tabs[index].textContent.trim());
    }
    
    setupFocusManagement() {
        // When a tab panel becomes active, focus the first focusable element
        this.panels.forEach(panel => {
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                        if (panel.classList.contains('active')) {
                            // Find first focusable element in the panel
                            const firstFocusable = panel.querySelector(
                                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                            );
                            if (firstFocusable) {
                                // Small delay to ensure the panel is visible
                                setTimeout(() => {
                                    firstFocusable.focus();
                                }, 100);
                            }
                        }
                    }
                });
            });
            
            observer.observe(panel, {
                attributes: true,
                attributeFilter: ['class']
            });
        });
    }
    
    announceTabChange(tabName) {
        // Create a live region to announce tab changes
        let liveRegion = document.getElementById('tab-announcement');
        if (!liveRegion) {
            liveRegion = document.createElement('div');
            liveRegion.id = 'tab-announcement';
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.className = 'sr-only';
            document.body.appendChild(liveRegion);
        }
        
        liveRegion.textContent = `Tab ${tabName} selected`;
        
        // Clear the announcement after a short delay
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    }
}

// Video Player Enhancement
class VideoPlayer {
    constructor() {
        this.videoContainers = document.querySelectorAll('.video-container');
        this.init();
    }
    
    init() {
        this.videoContainers.forEach(container => {
            container.addEventListener('click', () => this.handleVideoClick(container));
            container.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleVideoClick(container);
                }
            });
            
            // Make video container focusable
            container.setAttribute('tabindex', '0');
            container.setAttribute('role', 'button');
            container.setAttribute('aria-label', 'Play video');
        });
    }
    
    handleVideoClick(container) {
        // Add visual feedback
        container.style.transform = 'scale(0.98)';
        setTimeout(() => {
            container.style.transform = 'scale(1)';
        }, 150);
        
        // Here you would typically load and play the actual video
        console.log('Video player clicked - would load video here');
        
        // For demo purposes, show a message
        this.showVideoMessage(container);
    }
    
    showVideoMessage(container) {
        const placeholder = container.querySelector('.video-placeholder');
        if (placeholder) {
            const originalContent = placeholder.innerHTML;
            placeholder.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Loading video...</span>';
            
            setTimeout(() => {
                placeholder.innerHTML = '<i class="fas fa-play"></i><span>Video loaded successfully!</span>';
                setTimeout(() => {
                    placeholder.innerHTML = originalContent;
                }, 2000);
            }, 1000);
        }
    }
}

// CTA Button Enhancement
class CTAButton {
    constructor() {
        this.buttons = document.querySelectorAll('.cta-button');
        this.init();
    }
    
    init() {
        this.buttons.forEach(button => {
            button.addEventListener('click', (e) => this.handleButtonClick(e, button));
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleButtonClick(e, button);
                }
            });
        });
    }
    
    handleButtonClick(event, button) {
        // Add loading state
        const originalContent = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Loading...</span>';
        button.disabled = true;
        
        // Simulate action (replace with actual functionality)
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i><span>Success!</span>';
            setTimeout(() => {
                button.innerHTML = originalContent;
                button.disabled = false;
            }, 1500);
        }, 1000);
        
        console.log('CTA button clicked - would navigate to:', button.querySelector('span').textContent);
    }
}

// Smooth Scrolling for Navigation
class SmoothScrolling {
    constructor() {
        this.init();
    }
    
    init() {
        // Add smooth scrolling to all internal links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Accessibility Enhancements
class AccessibilityEnhancements {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupSkipLinks();
        this.setupFocusIndicators();
        this.setupReducedMotion();
    }
    
    setupSkipLinks() {
        // Add skip link for keyboard users
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: #107ba0;
            color: white;
            padding: 8px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 1000;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
        
        // Add id to main content
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.id = 'main-content';
        }
    }
    
    setupFocusIndicators() {
        // Enhanced focus indicators for keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });
        
        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
    }
    
    setupReducedMotion() {
        // Respect user's motion preferences
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--transition-duration', '0s');
        }
    }
}

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AccessibleTabs();
    new VideoPlayer();
    new CTAButton();
    new SmoothScrolling();
    new AccessibilityEnhancements();
    
    // Add keyboard navigation styles
    const style = document.createElement('style');
    style.textContent = `
        .keyboard-navigation .tab-button:focus,
        .keyboard-navigation .cta-button:focus,
        .keyboard-navigation .video-container:focus {
            outline: 3px solid #107ba0 !important;
            outline-offset: 2px !important;
        }
        
        .skip-link:focus {
            top: 6px !important;
        }
        
        :root {
            --transition-duration: 0.2s;
        }
        
        .tab-button,
        .cta-button,
        .content-card,
        .insight-card,
        .tool-card {
            transition-duration: var(--transition-duration);
        }
    `;
    document.head.appendChild(style);
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AccessibleTabs,
        VideoPlayer,
        CTAButton,
        SmoothScrolling,
        AccessibilityEnhancements
    };
} 