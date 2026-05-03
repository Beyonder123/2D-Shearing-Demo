/* ============================================
   GSAP ANIMATIONS & SEQUENCES
   ============================================ */

gsap.registerPlugin(ScrollTrigger);

/**
 * Initialize scroll animations for learning page sections
 */
function initScrollAnimations() {
    // Animate all sections on scroll into view
    gsap.utils.toArray('.section').forEach((section, index) => {
        gsap.to(section, {
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'top 50%',
                scrub: false,
                markers: false
            }
        });
    });

    // Stagger card animations
    gsap.utils.toArray('.card').forEach((card, index) => {
        gsap.from(card, {
            opacity: 0,
            y: 30,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%'
            }
        });
    });
}

/**
 * Animate intro demo (before/after shearing)
 */
function animateIntroDemo(svgElement) {
    const renderer = new SVGRenderer(svgElement);
    svgElement.setAttribute('viewBox', '0 0 800 300');

    // Original rectangle on left
    const origRect = new Rectangle(80, 50, '#244855');
    
    // Sheared rectangle on right
    const shearedRect = new Rectangle(80, 50, '#E64833');
    shearedRect.setShearFactors(0.5, 0);

    // Draw with labels
    renderer.clear();

    // Left side - original
    const g1 = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g1.setAttribute('transform', 'translate(150, 150)');

    const poly1 = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly1.setAttribute('points', origRect.getPolygonPoints(true));
    poly1.setAttribute('fill', '#244855');
    poly1.setAttribute('fill-opacity', 0.6);
    poly1.setAttribute('stroke', '#244855');
    poly1.setAttribute('stroke-width', 2);
    g1.appendChild(poly1);

    const label1 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label1.setAttribute('x', 0);
    label1.setAttribute('y', 120);
    label1.setAttribute('text-anchor', 'middle');
    label1.setAttribute('font-size', 14);
    label1.setAttribute('font-weight', 'bold');
    label1.setAttribute('fill', '#244855');
    label1.textContent = 'Original';
    g1.appendChild(label1);

    svgElement.appendChild(g1);

    // Arrow
    const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    arrow.setAttribute('x1', 300);
    arrow.setAttribute('y1', 150);
    arrow.setAttribute('x2', 450);
    arrow.setAttribute('y2', 150);
    arrow.setAttribute('stroke', '#90AEAD');
    arrow.setAttribute('stroke-width', 2);
    arrow.setAttribute('marker-end', 'url(#arrowhead)');
    svgElement.appendChild(arrow);

    // Marker for arrow
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
    marker.setAttribute('id', 'arrowhead');
    marker.setAttribute('markerWidth', 10);
    marker.setAttribute('markerHeight', 10);
    marker.setAttribute('refX', 9);
    marker.setAttribute('refY', 3);
    marker.setAttribute('orient', 'auto');
    
    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    polygon.setAttribute('points', '0 0, 10 3, 0 6');
    polygon.setAttribute('fill', '#90AEAD');
    marker.appendChild(polygon);
    defs.appendChild(marker);
    svgElement.appendChild(defs);

    // Right side - sheared
    const g2 = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g2.setAttribute('transform', 'translate(650, 150)');

    const poly2 = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly2.setAttribute('points', shearedRect.getPolygonPoints(true));
    poly2.setAttribute('fill', '#E64833');
    poly2.setAttribute('fill-opacity', 0.6);
    poly2.setAttribute('stroke', '#E64833');
    poly2.setAttribute('stroke-width', 2);
    g2.appendChild(poly2);

    const label2 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label2.setAttribute('x', 0);
    label2.setAttribute('y', 120);
    label2.setAttribute('text-anchor', 'middle');
    label2.setAttribute('font-size', 14);
    label2.setAttribute('font-weight', 'bold');
    label2.setAttribute('fill', '#E64833');
    label2.textContent = 'After X-Shear (0.5)';
    g2.appendChild(label2);

    svgElement.appendChild(g2);

    // Animate arrow
    gsap.fromTo(arrow,
        { x: -50, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            duration: 1,
            delay: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: svgElement,
                start: 'top 80%'
            }
        }
    );
}

/**
 * Animate "How It Works" step 1: Original shape
 */
function animateStep1(svgElement) {
    const renderer = new SVGRenderer(svgElement);
    renderer.drawLabeledGrid(150, true);

    const shape = new Rectangle(80, 50, '#244855');
    renderer.drawShape(shape, '#244855', 2);

    // Add vertex labels
    const normalized = shape.getNormalizedVertices();
    const roundedVertices = [
        [-40, -25], [40, -25], [40, 25], [-40, 25]
    ];

    normalized.forEach((vertex, i) => {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', vertex[0] + 15);
        text.setAttribute('y', vertex[1] - 10);
        text.setAttribute('font-size', 12);
        text.setAttribute('fill', '#244855');
        text.setAttribute('font-weight', 'bold');
        text.textContent = `(${roundedVertices[i][0]}, ${roundedVertices[i][1]})`;
        text.setAttribute('opacity', 0);
        
        gsap.to(text, {
            opacity: 1,
            duration: 0.5,
            delay: 0.3 + i * 0.1
        });
        
        svgElement.appendChild(text);
    });
}

/**
 * Animate "How It Works" step 2: Apply shear factor
 */
function animateStep2(svgElement) {
    const renderer = new SVGRenderer(svgElement);
    renderer.drawLabeledGrid(150, true);

    const shape = new Rectangle(80, 50, '#244855');
    renderer.drawShape(shape, '#244855', 2);

    // Highlight Y-axis
    const yAxis = svgElement.querySelector('line:nth-of-type(2)');
    if (yAxis) {
        gsap.to(yAxis, {
            strokeWidth: 3,
            stroke: '#E64833',
            opacity: 0.8,
            duration: 0.5,
            delay: 0.5
        });
    }

    // Add formula text
    const formula = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    formula.setAttribute('x', -140);
    formula.setAttribute('y', -130);
    formula.setAttribute('font-size', 14);
    formula.setAttribute('font-weight', 'bold');
    formula.setAttribute('fill', '#E64833');
    formula.setAttribute('opacity', 0);
    formula.textContent = "newX = x + 0.5 × y";
    
    gsap.to(formula, {
        opacity: 1,
        duration: 0.5,
        delay: 0.8
    });

    svgElement.appendChild(formula);
}

/**
 * Animate "How It Works" step 3: Transformation
 */
function animateStep3(svgElement) {
    const renderer = new SVGRenderer(svgElement);
    renderer.drawLabeledGrid(150, true);

    const shape = new Rectangle(80, 50, '#244855');
    const shearedShape = new Rectangle(80, 50, '#E64833');
    shearedShape.setShearFactors(0.5, 0);

    // Draw original shape
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', shape.getPolygonPoints(true));
    poly.setAttribute('fill', 'none');
    poly.setAttribute('stroke', '#244855');
    poly.setAttribute('stroke-width', 2);
    poly.setAttribute('stroke-dasharray', '5,5');
    poly.setAttribute('opacity', 0.5);
    group.appendChild(poly);

    // Draw sheared shape (animated)
    const shearedPoly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    shearedPoly.setAttribute('points', shape.getPolygonPoints(true));
    shearedPoly.setAttribute('fill', '#E64833');
    shearedPoly.setAttribute('fill-opacity', 0.6);
    shearedPoly.setAttribute('stroke', '#E64833');
    shearedPoly.setAttribute('stroke-width', 2);
    group.appendChild(shearedPoly);

    svgElement.appendChild(group);

    // Animate shape transformation
    gsap.to(shearedPoly, {
        duration: 1,
        delay: 0.5,
        onUpdate: function() {
            const progress = this.progress();
            const currentShear = 0.5 * progress;
            const tempShape = new Rectangle(80, 50, '#E64833');
            tempShape.setShearFactors(currentShear, 0);
            shearedPoly.setAttribute('points', tempShape.getPolygonPoints(true));
        }
    });
}

/**
 * Animate "How It Works" step 4: Final result
 */
function animateStep4(svgElement) {
    const renderer = new SVGRenderer(svgElement);
    renderer.drawLabeledGrid(150, true);

    const shape = new Rectangle(80, 50, '#E64833');
    shape.setShearFactors(0.5, 0);
    renderer.drawShape(shape, '#E64833', 2);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', 0);
    text.setAttribute('y', 140);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-size', 14);
    text.setAttribute('font-weight', 'bold');
    text.setAttribute('fill', '#E64833');
    text.setAttribute('opacity', 0);
    text.textContent = 'Transformation Complete!';
    
    gsap.to(text, {
        opacity: 1,
        duration: 0.5,
        delay: 0.5
    });

    svgElement.appendChild(text);
}

/**
 * Initialize all animations on page load
 */
function initAllAnimations() {
    // Scroll animations
    initScrollAnimations();

    // Intro demo
    const introDemoSvg = document.getElementById('intro-demo');
    if (introDemoSvg) {
        animateIntroDemo(introDemoSvg);
    }

    // How It Works animations
    const step1Svg = document.getElementById('step1-svg');
    const step2Svg = document.getElementById('step2-svg');
    const step3Svg = document.getElementById('step3-svg');
    const step4Svg = document.getElementById('step4-svg');

    if (step1Svg) animateStep1(step1Svg);
    if (step2Svg) animateStep2(step2Svg);
    if (step3Svg) animateStep3(step3Svg);
    if (step4Svg) animateStep4(step4Svg);

    // Collapsible animation
    const collapsibles = document.querySelectorAll('.collapsible');
    collapsibles.forEach(collapsible => {
        collapsible.addEventListener('click', () => {
            const content = collapsible.nextElementSibling;
            collapsible.classList.toggle('active');

            if (content.classList.contains('active')) {
                content.classList.remove('active');
                gsap.to(content, {
                    maxHeight: 0,
                    paddingTop: 0,
                    paddingBottom: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            } else {
                content.classList.add('active');
                gsap.to(content, {
                    maxHeight: 1000,
                    paddingTop: 'var(--spacing-lg)',
                    paddingBottom: 'var(--spacing-md)',
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
        });
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', initAllAnimations);
