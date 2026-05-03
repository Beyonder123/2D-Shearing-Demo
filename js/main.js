/* ============================================
   LEARNING PAGE - MAIN APPLICATION LOGIC
   ============================================ */

// Application state
const appState = {
    xShear: {
        factor: 0,
        shapes: []
    },
    yShear: {
        factor: 0,
        shapes: []
    },
    combined: {
        factorX: 0,
        factorY: 0,
        shape: null
    },
    sandbox: {
        shapeType: 'rectangle',
        factorX: 0,
        factorY: 0,
        shape: null
    }
};

/**
 * Initialize application on DOM load
 */
document.addEventListener('DOMContentLoaded', () => {
    initXShearDemo();
    initYShearDemo();
    initComparisonDemo();
    initCombinedDemo();
    initSandbox();
});

/**
 * ========== X-SHEAR INTERACTIVE DEMO ==========
 */
function initXShearDemo() {
    const slider = document.getElementById('xShearSlider');
    const input = document.getElementById('xShearInput');
    const valueDisplay = document.getElementById('xShearValue');
    const canvas = document.getElementById('xShearCanvas');

    if (!slider || !canvas) return;

    // Initialize shapes
    appState.xShear.shapes = createShapeSet('#244855', '#E64833', '#874F41', '#90AEAD');
    
    // Initial render
    renderXShearDemo();

    // Slider event
    const handleXShearChange = throttle((value) => {
        appState.xShear.factor = parseFloat(value);
        valueDisplay.textContent = appState.xShear.factor.toFixed(1);
        input.value = appState.xShear.factor;
        renderXShearDemo();
    }, 50);

    slider.addEventListener('input', (e) => handleXShearChange(e.target.value));

    // Input event
    input.addEventListener('change', (e) => {
        let value = parseFloat(e.target.value);
        value = Math.max(-2, Math.min(2, value)); // Clamp value
        appState.xShear.factor = value;
        slider.value = value;
        valueDisplay.textContent = value.toFixed(1);
        renderXShearDemo();
    });

    input.addEventListener('input', (e) => {
        valueDisplay.textContent = (parseFloat(e.target.value) || 0).toFixed(1);
    });
}

/**
 * Render X-Shear demo
 */
function renderXShearDemo() {
    const canvas = document.getElementById('xShearCanvas');
    if (!canvas) return;

    // Update all shapes with current shear factor
    appState.xShear.shapes.forEach(shape => {
        shape.setShearFactors(appState.xShear.factor, 0);
    });

    // Render
    const renderer = new SVGRenderer(canvas);
    renderer.drawLabeledGrid(300, false);
    
    // Draw shapes in a grid
    const spacing = 350;
    const positions = [
        [-spacing / 2, -spacing / 2],
        [spacing / 2, -spacing / 2],
        [-spacing / 2, spacing / 2],
        [spacing / 2, spacing / 2]
    ];

    appState.xShear.shapes.forEach((shape, i) => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('transform', `translate(${positions[i][0]}, ${positions[i][1]})`);

        // Local grid
        const gridDefs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gridPattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
        gridPattern.setAttribute('id', `xgrid-${i}`);
        gridPattern.setAttribute('width', 20);
        gridPattern.setAttribute('height', 20);
        gridPattern.setAttribute('patternUnits', 'userSpaceOnUse');

        const gridPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        gridPath.setAttribute('d', 'M 20 0 L 0 0 0 20');
        gridPath.setAttribute('fill', 'none');
        gridPath.setAttribute('stroke', '#90AEAD');
        gridPath.setAttribute('stroke-width', 0.5);
        gridPath.setAttribute('opacity', 0.15);

        gridPattern.appendChild(gridPath);
        gridDefs.appendChild(gridPattern);
        group.appendChild(gridDefs);

        const bgRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        bgRect.setAttribute('width', 300);
        bgRect.setAttribute('height', 300);
        bgRect.setAttribute('x', -150);
        bgRect.setAttribute('y', -150);
        bgRect.setAttribute('fill', `url(#xgrid-${i})`);
        group.appendChild(bgRect);

        // Draw shape
        const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        poly.setAttribute('points', shape.getPolygonPoints(true));
        poly.setAttribute('fill', shape.color);
        poly.setAttribute('fill-opacity', 0.7);
        poly.setAttribute('stroke', shape.color);
        poly.setAttribute('stroke-width', 2);
        group.appendChild(poly);

        canvas.appendChild(group);
    });
}

/**
 * ========== Y-SHEAR INTERACTIVE DEMO ==========
 */
function initYShearDemo() {
    const slider = document.getElementById('yShearSlider');
    const input = document.getElementById('yShearInput');
    const valueDisplay = document.getElementById('yShearValue');
    const canvas = document.getElementById('yShearCanvas');

    if (!slider || !canvas) return;

    appState.yShear.shapes = createShapeSet('#244855', '#E64833', '#874F41', '#90AEAD');
    renderYShearDemo();

    const handleYShearChange = throttle((value) => {
        appState.yShear.factor = parseFloat(value);
        valueDisplay.textContent = appState.yShear.factor.toFixed(1);
        input.value = appState.yShear.factor;
        renderYShearDemo();
    }, 50);

    slider.addEventListener('input', (e) => handleYShearChange(e.target.value));

    input.addEventListener('change', (e) => {
        let value = parseFloat(e.target.value);
        value = Math.max(-2, Math.min(2, value));
        appState.yShear.factor = value;
        slider.value = value;
        valueDisplay.textContent = value.toFixed(1);
        renderYShearDemo();
    });

    input.addEventListener('input', (e) => {
        valueDisplay.textContent = (parseFloat(e.target.value) || 0).toFixed(1);
    });
}

/**
 * Render Y-Shear demo
 */
function renderYShearDemo() {
    const canvas = document.getElementById('yShearCanvas');
    if (!canvas) return;

    appState.yShear.shapes.forEach(shape => {
        shape.setShearFactors(0, appState.yShear.factor);
    });

    const renderer = new SVGRenderer(canvas);
    renderer.drawLabeledGrid(300, false);

    const spacing = 350;
    const positions = [
        [-spacing / 2, -spacing / 2],
        [spacing / 2, -spacing / 2],
        [-spacing / 2, spacing / 2],
        [spacing / 2, spacing / 2]
    ];

    appState.yShear.shapes.forEach((shape, i) => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('transform', `translate(${positions[i][0]}, ${positions[i][1]})`);

        const gridDefs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const gridPattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
        gridPattern.setAttribute('id', `ygrid-${i}`);
        gridPattern.setAttribute('width', 20);
        gridPattern.setAttribute('height', 20);
        gridPattern.setAttribute('patternUnits', 'userSpaceOnUse');

        const gridPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        gridPath.setAttribute('d', 'M 20 0 L 0 0 0 20');
        gridPath.setAttribute('fill', 'none');
        gridPath.setAttribute('stroke', '#90AEAD');
        gridPath.setAttribute('stroke-width', 0.5);
        gridPath.setAttribute('opacity', 0.15);

        gridPattern.appendChild(gridPath);
        gridDefs.appendChild(gridPattern);
        group.appendChild(gridDefs);

        const bgRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        bgRect.setAttribute('width', 300);
        bgRect.setAttribute('height', 300);
        bgRect.setAttribute('x', -150);
        bgRect.setAttribute('y', -150);
        bgRect.setAttribute('fill', `url(#ygrid-${i})`);
        group.appendChild(bgRect);

        const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        poly.setAttribute('points', shape.getPolygonPoints(true));
        poly.setAttribute('fill', shape.color);
        poly.setAttribute('fill-opacity', 0.7);
        poly.setAttribute('stroke', shape.color);
        poly.setAttribute('stroke-width', 2);
        group.appendChild(poly);

        canvas.appendChild(group);
    });
}

/**
 * ========== COMPARISON DEMO ==========
 */
function initComparisonDemo() {
    const grid = document.getElementById('comparisonGrid');
    if (!grid) return;

    const conditions = [
        { label: 'No Shear', shx: 0, shy: 0 },
        { label: 'Positive Shear (+0.5)', shx: 0.5, shy: 0 },
        { label: 'Negative Shear (-0.5)', shx: -0.5, shy: 0 }
    ];

    const shapeTypes = ['Rectangle', 'Square', 'Triangle', 'Parallelogram'];

    conditions.forEach(condition => {
        shapeTypes.forEach((type, shapeIndex) => {
            const item = document.createElement('div');
            item.className = 'comparison-item';

            const label = document.createElement('div');
            label.className = 'comparison-label';
            label.textContent = condition.label;
            item.appendChild(label);

            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('viewBox', '-150 -150 300 300');
            svg.setAttribute('class', 'svg-canvas');
            svg.style.minHeight = '150px';

            // Draw grid
            const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
            const pattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
            pattern.setAttribute('id', `cmp-grid-${condition.shx}-${shapeIndex}`);
            pattern.setAttribute('width', 20);
            pattern.setAttribute('height', 20);
            pattern.setAttribute('patternUnits', 'userSpaceOnUse');

            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            path.setAttribute('d', 'M 20 0 L 0 0 0 20');
            path.setAttribute('fill', 'none');
            path.setAttribute('stroke', '#90AEAD');
            path.setAttribute('stroke-width', 0.5);
            path.setAttribute('opacity', 0.1);
            pattern.appendChild(path);
            defs.appendChild(pattern);
            svg.appendChild(defs);

            const bgRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            bgRect.setAttribute('width', 300);
            bgRect.setAttribute('height', 300);
            bgRect.setAttribute('x', -150);
            bgRect.setAttribute('y', -150);
            bgRect.setAttribute('fill', `url(#cmp-grid-${condition.shx}-${shapeIndex})`);
            svg.appendChild(bgRect);

            // Create shape
            let shape;
            const colors = ['#244855', '#E64833', '#874F41', '#90AEAD'];
            switch (shapeIndex) {
                case 0: shape = new Rectangle(80, 50, colors[0]); break;
                case 1: shape = new Square(70, colors[1]); break;
                case 2: shape = new Triangle(80, colors[2]); break;
                case 3: shape = new Parallelogram(80, 50, 0.3, colors[3]); break;
            }

            shape.setShearFactors(condition.shx, condition.shy);

            const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            poly.setAttribute('points', shape.getPolygonPoints(true));
            poly.setAttribute('fill', shape.color);
            poly.setAttribute('fill-opacity', 0.7);
            poly.setAttribute('stroke', shape.color);
            poly.setAttribute('stroke-width', 2);
            svg.appendChild(poly);

            item.appendChild(svg);
            grid.appendChild(item);
        });
    });
}

/**
 * ========== COMBINED DEMO ==========
 */
function initCombinedDemo() {
    const sliderX = document.getElementById('combinedXShear');
    const sliderY = document.getElementById('combinedYShear');
    const valueX = document.getElementById('combinedXValue');
    const valueY = document.getElementById('combinedYValue');
    const canvas = document.getElementById('combinedCanvas');
    const matrixDisplay = document.getElementById('combinedMatrix');

    if (!sliderX || !canvas) return;

    appState.combined.shape = new Rectangle(80, 50, '#E64833');
    renderCombinedDemo();

    const handleCombinedChange = throttle(() => {
        appState.combined.factorX = parseFloat(sliderX.value);
        appState.combined.factorY = parseFloat(sliderY.value);
        valueX.textContent = appState.combined.factorX.toFixed(1);
        valueY.textContent = appState.combined.factorY.toFixed(1);
        renderCombinedDemo();
        updateCombinedMatrix();
    }, 50);

    sliderX.addEventListener('input', handleCombinedChange);
    sliderY.addEventListener('input', handleCombinedChange);
}

/**
 * Render combined demo
 */
function renderCombinedDemo() {
    const canvas = document.getElementById('combinedCanvas');
    if (!canvas) return;

    appState.combined.shape.setShearFactors(appState.combined.factorX, appState.combined.factorY);

    const renderer = new SVGRenderer(canvas);
    renderer.drawLabeledGrid(300, false);

    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', appState.combined.shape.getPolygonPoints(true));
    poly.setAttribute('fill', appState.combined.shape.color);
    poly.setAttribute('fill-opacity', 0.7);
    poly.setAttribute('stroke', appState.combined.shape.color);
    poly.setAttribute('stroke-width', 2);
    canvas.appendChild(poly);
}

/**
 * Update combined matrix display
 */
function updateCombinedMatrix() {
    const matrixDisplay = document.getElementById('combinedMatrix');
    if (!matrixDisplay) return;

    const sx = appState.combined.factorX.toFixed(2);
    const sy = appState.combined.factorY.toFixed(2);

    matrixDisplay.innerHTML = `
        <strong>Combined Shear Matrix:</strong><br/><br/>
        [1    ${sx}   0]<br/>
        [${sy} 1      0]<br/>
        [0    0      1]<br/><br/>
        <strong>Transformation:</strong><br/>
        x' = x + ${sx} × y<br/>
        y' = ${sy} × x + y
    `;
}

/**
 * ========== SANDBOX DEMO ==========
 */
function initSandbox() {
    const shapeSelect = document.getElementById('sandboxShape');
    const sliderX = document.getElementById('sandboxXShear');
    const sliderY = document.getElementById('sandboxYShear');
    const resetBtn = document.getElementById('sandboxReset');
    const randomizeBtn = document.getElementById('sandboxRandomize');
    const canvas = document.getElementById('sandboxCanvas');

    if (!shapeSelect || !canvas) return;

    appState.sandbox.shape = new Rectangle(80, 50, '#244855');
    renderSandbox();

    const handleSandboxChange = throttle(() => {
        appState.sandbox.factorX = parseFloat(sliderX.value);
        appState.sandbox.factorY = parseFloat(sliderY.value);
        renderSandbox();
    }, 50);

    shapeSelect.addEventListener('change', (e) => {
        appState.sandbox.shapeType = e.target.value;
        createSandboxShape();
        renderSandbox();
    });

    sliderX.addEventListener('input', handleSandboxChange);
    sliderY.addEventListener('input', handleSandboxChange);

    resetBtn.addEventListener('click', () => {
        sliderX.value = 0;
        sliderY.value = 0;
        appState.sandbox.factorX = 0;
        appState.sandbox.factorY = 0;
        renderSandbox();
    });

    randomizeBtn.addEventListener('click', () => {
        const randomX = (Math.random() * 2 - 1).toFixed(1);
        const randomY = (Math.random() * 2 - 1).toFixed(1);
        sliderX.value = randomX;
        sliderY.value = randomY;
        appState.sandbox.factorX = parseFloat(randomX);
        appState.sandbox.factorY = parseFloat(randomY);
        renderSandbox();
    });
}

/**
 * Create sandbox shape
 */
function createSandboxShape() {
    const colors = ['#244855', '#E64833', '#874F41', '#90AEAD'];
    const colorIndex = ['rectangle', 'square', 'triangle', 'parallelogram'].indexOf(appState.sandbox.shapeType);

    switch (appState.sandbox.shapeType) {
        case 'rectangle':
            appState.sandbox.shape = new Rectangle(80, 50, colors[colorIndex]);
            break;
        case 'square':
            appState.sandbox.shape = new Square(70, colors[colorIndex]);
            break;
        case 'triangle':
            appState.sandbox.shape = new Triangle(80, colors[colorIndex]);
            break;
        case 'parallelogram':
            appState.sandbox.shape = new Parallelogram(80, 50, 0.3, colors[colorIndex]);
            break;
    }
}

/**
 * Render sandbox
 */
function renderSandbox() {
    const canvas = document.getElementById('sandboxCanvas');
    if (!canvas) return;

    appState.sandbox.shape.setShearFactors(appState.sandbox.factorX, appState.sandbox.factorY);

    const renderer = new SVGRenderer(canvas);
    renderer.drawLabeledGrid(300, false);

    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', appState.sandbox.shape.getPolygonPoints(true));
    poly.setAttribute('fill', appState.sandbox.shape.color);
    poly.setAttribute('fill-opacity', 0.7);
    poly.setAttribute('stroke', appState.sandbox.shape.color);
    poly.setAttribute('stroke-width', 2);
    canvas.appendChild(poly);
}
