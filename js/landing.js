/* ============================================
   LANDING PAGE ANIMATIONS & INTERACTIONS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize landing page animations
    initLandingAnimations();
    initGeometryAnimation();
});

/**
 * Initialize entrance animations on landing page load
 */
function initLandingAnimations() {
    // GSAP animations are already set in CSS with animation-delay
    // but we can enhance with GSAP ScrollTrigger if needed
    
    // Animate CTA button on hover
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', () => {
            gsap.to(ctaButton, {
                duration: 0.3,
                scale: 1.05,
                ease: 'power2.out'
            });
        });

        ctaButton.addEventListener('mouseleave', () => {
            gsap.to(ctaButton, {
                duration: 0.3,
                scale: 1,
                ease: 'power2.out'
            });
        });

        // Add click animation
        ctaButton.addEventListener('click', (e) => {
            gsap.to(ctaButton, {
                duration: 0.15,
                scale: 0.98,
                ease: 'power2.in'
            });
            setTimeout(() => {
                gsap.to(ctaButton, {
                    duration: 0.15,
                    scale: 1.05,
                    ease: 'power2.out'
                });
            }, 150);
        });
    }

    // Animate team cards
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach((member, index) => {
        member.addEventListener('mouseenter', () => {
            gsap.to(member, {
                duration: 0.3,
                y: -8,
                boxShadow: '0 8px 24px rgba(36, 72, 85, 0.15)',
                ease: 'power2.out'
            });
        });

        member.addEventListener('mouseleave', () => {
            gsap.to(member, {
                duration: 0.3,
                y: 0,
                boxShadow: '0 2px 8px rgba(36, 72, 85, 0.08)',
                ease: 'power2.out'
            });
        });
    });
}

/**
 * Animate geometric shapes in the background
 */
function initGeometryAnimation() {
    const geometrySvg = document.querySelector('.landing-geometry');
    if (!geometrySvg) return;

    // Get all stroke elements
    const shapes = geometrySvg.querySelectorAll('polygon, circle');
    
    shapes.forEach((shape, index) => {
        // Rotate shapes with staggered timing
        gsap.to(shape, {
            rotation: 360,
            duration: 8 + (index * 2), // Stagger by 2 seconds each
            repeat: -1,
            ease: 'none',
            transformOrigin: '500px 500px' // Center of SVG
        });

        // Optional: subtle opacity pulse
        gsap.to(shape, {
            opacity: 0.4,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });
}

/**
 * Handle smooth scroll behavior (optional enhancement)
 */
window.addEventListener('wheel', (e) => {
    // Can add custom scroll behavior if needed
    // For now, let CSS handle it with scroll-behavior: smooth
}, { passive: true });
