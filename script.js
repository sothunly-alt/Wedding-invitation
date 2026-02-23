/**
 * KHMER ROYAL WEDDING INVITATION
 * Minimal JavaScript for interactions & dynamic content
 * 
 * Features:
 * - Smooth page transition (Intro → Main Invitation)
 * - Dynamic guest name from URL parameter (?guest=Name)
 * - Subtle scroll animations (optional enhancement)
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ========================================
    // 1. DYNAMIC GUEST NAME FROM URL
    // ========================================
    
    /**
     * Loads guest name from URL query parameter
     * Example: index.html?guest=Mr.%20Sokha → "Dear, Mr. Sokha"
     */
    function loadGuestName() {
        const urlParams = new URLSearchParams(window.location.search);
        const guestParam = urlParams.get('guest');
        const guestElement = document.getElementById('guest-name');
        
        if (guestElement) {
            if (guestParam) {
                // Decode URI component and sanitize
                const guestName = decodeURIComponent(guestParam).trim();
                // Basic XSS prevention: escape HTML special chars
                const safeName = guestName
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#039;');
                
                guestElement.textContent = safeName;
            } else {
                // Default placeholder if no parameter provided
                guestElement.textContent = 'Our Beloved Guest';
            }
        }
    }
    
    // Initialize guest name
    loadGuestName();
    
    
    // ========================================
    // 2. PAGE TRANSITION LOGIC
    // ========================================
    
    const introPage = document.getElementById('intro-page');
    const mainInvite = document.getElementById('main-invite');
    const enterBtn = document.getElementById('enter-btn');
    
    /**
     * Handles smooth transition from intro to main invitation
     * Uses CSS classes for animation, JS for state management
     */
    function transitionToInvitation() {
        // Prevent multiple clicks
        if (introPage.classList.contains('transitioning')) return;
        
        // Mark as transitioning to prevent re-entry
        introPage.classList.add('transitioning');
        
        // Add fade-out animation to intro page
        introPage.classList.add('page-transition');
        
        // After intro fades out, switch pages
        setTimeout(() => {
            // Hide intro page
            introPage.classList.remove('active', 'page-transition');
            introPage.classList.add('transitioned');
            
            // Show main invitation with staggered animation
            mainInvite.classList.add('active');
            
            // Optional: Trigger subtle animations on invite content
            triggerContentAnimations();
            
        }, 800); // Match CSS transition duration (0.8s)
    }
    
    /**
     * Triggers subtle staggered animations on invite content elements
     * Enhances perceived elegance without being distracting
     */
    function triggerContentAnimations() {
        const animatedElements = document.querySelectorAll(
            '.invite-header, .guest-section, .details-card, .romantic-quote, .invite-footer'
        );
        
        animatedElements.forEach((el, index) => {
            // Stagger animation start by 100ms increments
            setTimeout(() => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(15px)';
                el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                
                // Force reflow to enable transition
                void el.offsetWidth;
                
                // Animate in
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 120);
        });
    }
    
    // Event listener for Enter button
    if (enterBtn) {
        enterBtn.addEventListener('click', transitionToInvitation);
        
        // Also support keyboard accessibility (Enter/Space)
        enterBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                transitionToInvitation();
            }
        });
    }
    
    // ========================================
    // 3. ENHANCEMENTS & UTILITIES
    // ========================================
    
    /**
     * Add subtle parallax effect to corner ornaments on mouse move
     * Only enabled on desktop for performance
     */
    function initParallaxEffect() {
        if (window.innerWidth < 1024) return; // Disable on mobile
        
        const ornaments = document.querySelectorAll('.corner-ornament, .frame-corner');
        
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            ornaments.forEach(ornament => {
                ornament.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            });
        });
        
        // Reset on mouse leave
        document.addEventListener('mouseleave', () => {
            ornaments.forEach(ornament => {
                ornament.style.transform = 'rotateY(0deg) rotateX(0deg)';
            });
        });
    }
    
    // Initialize parallax (non-essential enhancement)
    initParallaxEffect();
    
    /**
     * Handle window resize for responsive adjustments
     */
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Re-initialize parallax if viewport crosses desktop threshold
            if (window.innerWidth >= 1024) {
                initParallaxEffect();
            }
        }, 250);
    });
    
    /**
     * Console info for developers (removed in production)
     */
    console.log(
        '%c✨ Khmer Royal Wedding Invitation %c\nLoaded successfully!\n\nTo personalize: add ?guest=Name to URL',
        'background: #D4AF37; color: #1a0202; font-weight: bold; padding: 4px 8px; border-radius: 4px;',
        'color: #f9f9f9;'
    );
    
});