/* ============================================
   GRAPHICS ENGINE - SVG RENDERING & SHAPES
   ============================================ */

/**
 * Shape Base Class
 */
class Shape {
    constructor(vertices, color = '#244855', label = 'Shape') {
        this.originalVertices = vertices.map(v => [...v]); // Deep copy
        this.vertices = vertices.map(v => [...v]);
        this.color = color;
        this.label = label;
        this.shearX = 0;
        this.shearY = 0;
    }

    /**
     * Apply shear transformation to a point
     */
    static shearPoint(x, y, shearX, shearY) {
        return [
            x + shearX * y,
            y + shearY * x
        ];
    }

    /**
     * Set shear factors and update vertices
     */
    setShearFactors(shearX, shearY) {
        this.shearX = shearX;
        this.shearY = shearY;
        this.updateVertices();
    }

    /**
     * Update transformed vertices based on shear factors
     */
    updateVertices() {
        this.vertices = this.originalVertices.map(([x, y]) => {
            return Shape.shearPoint(x, y, this.shearX, this.shearY);
        });
    }

    /**
     * Get bounding box of vertices
     */
    getBounds() {
        let minX = Infinity, maxX = -Infinity;
        let minY = Infinity, maxY = -Infinity;

        this.vertices.forEach(([x, y]) => {
            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y);
        });

        return { minX, maxX, minY, maxY };
    }

    /**
     * Normalize vertices to fit within a viewBox
     */
    getNormalizedVertices(targetSize = 150) {
        const bounds = this.getBounds();
        const width = bounds.maxX - bounds.minX;
        const height = bounds.maxY - bounds.minY;
        const maxDim = Math.max(width, height);
        
        if (maxDim === 0) return this.vertices;

        const scale = targetSize / maxDim;
        const centerX = (bounds.minX + bounds.maxX) / 2;
        const centerY = (bounds.minY + bounds.maxY) / 2;

        return this.vertices.map(([x, y]) => [
            (x - centerX) * scale,
            (y - centerY) * scale
        ]);
    }

    /**
     * Get polygon points string for SVG
     */
    getPolygonPoints(normalize = true) {
        const verts = normalize ? this.getNormalizedVertices() : this.vertices;
        return verts.map(([x, y]) => `${x},${y}`).join(' ');
    }
}

/**
 * Rectangle Shape
 */
class Rectangle extends Shape {
    constructor(width = 80, height = 50, color = '#244855') {
        const vertices = [
            [-width / 2, -height / 2],
            [width / 2, -height / 2],
            [width / 2, height / 2],
            [-width / 2, height / 2]
        ];
        super(vertices, color, 'Rectangle');
    }
}

/**
 * Square Shape
 */
class Square extends Shape {
    constructor(size = 80, color = '#E64833') {
        const vertices = [
            [-size / 2, -size / 2],
            [size / 2, -size / 2],
            [size / 2, size / 2],
            [-size / 2, size / 2]
        ];
        super(vertices, color, 'Square');
    }
}

/**
 * Triangle Shape
 */
class Triangle extends Shape {
    constructor(size = 80, color = '#874F41') {
        const h = (size * Math.sqrt(3)) / 2;
        const vertices = [
            [0, -h / 2],
            [size / 2, h / 2],
            [-size / 2, h / 2]
        ];
        super(vertices, color, 'Triangle');
    }
}

/**
 * Parallelogram Shape
 */
class Parallelogram extends Shape {
    constructor(width = 80, height = 50, skew = 0.3, color = '#90AEAD') {
        const vertices = [
            [-width / 2, -height / 2],
            [width / 2 + skew * height / 2, -height / 2],
            [width / 2 + skew * height / 2, height / 2],
            [-width / 2, height / 2]
        ];
        super(vertices, color, 'Parallelogram');
    }
}

/**
 * SVG Rendering Engine
 */
class SVGRenderer {
    constructor(svgElement) {
        this.svg = svgElement;
        this.clear();
    }

    /**
     * Clear SVG content
     */
    clear() {
        while (this.svg.firstChild) {
            this.svg.removeChild(this.svg.firstChild);
        }
    }

    /**
     * Draw background grid
     */
    drawGrid(viewBox = 300, gridSize = 20, gridColor = '#90AEAD', gridOpacity = 0.15) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const pattern = document.createElementNS('http://www.w3.org/2000/svg', 'pattern');
        
        pattern.setAttribute('id', 'grid');
        pattern.setAttribute('width', gridSize);
        pattern.setAttribute('height', gridSize);
        pattern.setAttribute('patternUnits', 'userSpaceOnUse');

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', `M ${gridSize} 0 L 0 0 0 ${gridSize}`);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', gridColor);
        path.setAttribute('stroke-width', '0.5');
        path.setAttribute('opacity', gridOpacity);

        pattern.appendChild(path);
        defs.appendChild(pattern);
        this.svg.appendChild(defs);

        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('width', viewBox * 2);
        rect.setAttribute('height', viewBox * 2);
        rect.setAttribute('x', -viewBox);
        rect.setAttribute('y', -viewBox);
        rect.setAttribute('fill', 'url(#grid)');
        this.svg.appendChild(rect);
    }

    /**
     * Draw axes
     */
    drawAxes(length = 200, axisColor = '#244855', axisWidth = 2, opacity = 0.4) {
        // X-axis
        const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        xAxis.setAttribute('x1', -length);
        xAxis.setAttribute('y1', 0);
        xAxis.setAttribute('x2', length);
        xAxis.setAttribute('y2', 0);
        xAxis.setAttribute('stroke', axisColor);
        xAxis.setAttribute('stroke-width', axisWidth);
        xAxis.setAttribute('opacity', opacity);
        this.svg.appendChild(xAxis);

        // Y-axis
        const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        yAxis.setAttribute('x1', 0);
        yAxis.setAttribute('y1', -length);
        yAxis.setAttribute('x2', 0);
        yAxis.setAttribute('y2', length);
        yAxis.setAttribute('stroke', axisColor);
        yAxis.setAttribute('stroke-width', axisWidth);
        yAxis.setAttribute('opacity', opacity);
        this.svg.appendChild(yAxis);

        // Origin marker
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', 0);
        circle.setAttribute('cy', 0);
        circle.setAttribute('r', 3);
        circle.setAttribute('fill', axisColor);
        circle.setAttribute('opacity', opacity);
        this.svg.appendChild(circle);
    }

    /**
     * Draw a shape (polygon)
     */
    drawShape(shape, strokeColor = null, strokeWidth = 2, fill = true) {
        const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        polygon.setAttribute('points', shape.getPolygonPoints(true));
        
        if (fill) {
            polygon.setAttribute('fill', shape.color);
            polygon.setAttribute('fill-opacity', 0.6);
        } else {
            polygon.setAttribute('fill', 'none');
        }
        
        polygon.setAttribute('stroke', strokeColor || shape.color);
        polygon.setAttribute('stroke-width', strokeWidth);
        polygon.setAttribute('stroke-linejoin', 'round');
        
        this.svg.appendChild(polygon);
    }

    /**
     * Draw multiple shapes in a grid
     */
    drawShapeGrid(shapes, columns = 2) {
        // Calculate positions
        const rows = Math.ceil(shapes.length / columns);
        const spacing = 250;

        shapes.forEach((shape, index) => {
            const col = index % columns;
            const row = Math.floor(index / columns);
            
            const x = (col - (columns - 1) / 2) * spacing;
            const y = (row - (rows - 1) / 2) * spacing;

            // Create group
            const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            group.setAttribute('transform', `translate(${x}, ${y})`);

            // Draw local grid
            const localSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            localSvg.setAttribute('viewBox', '-150 -150 300 300');
            localSvg.setAttribute('width', '100');
            localSvg.setAttribute('height', '100');

            // Add grid to local SVG
            const gridDefs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
            const gridPattern = document.createElementNS('http://www.w3.org/2000/svg', `pattern`);
            gridPattern.setAttribute('id', `grid-${index}`);
            gridPattern.setAttribute('width', 20);
            gridPattern.setAttribute('height', 20);
            gridPattern.setAttribute('patternUnits', 'userSpaceOnUse');

            const gridPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            gridPath.setAttribute('d', 'M 20 0 L 0 0 0 20');
            gridPath.setAttribute('fill', 'none');
            gridPath.setAttribute('stroke', '#90AEAD');
            gridPath.setAttribute('stroke-width', '0.5');
            gridPath.setAttribute('opacity', 0.15);

            gridPattern.appendChild(gridPath);
            gridDefs.appendChild(gridPattern);
            localSvg.appendChild(gridDefs);

            const bgRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            bgRect.setAttribute('width', 300);
            bgRect.setAttribute('height', 300);
            bgRect.setAttribute('x', -150);
            bgRect.setAttribute('y', -150);
            bgRect.setAttribute('fill', `url(#grid-${index})`);
            localSvg.appendChild(bgRect);

            // Draw axes
            const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            xAxis.setAttribute('x1', -150);
            xAxis.setAttribute('y1', 0);
            xAxis.setAttribute('x2', 150);
            xAxis.setAttribute('y2', 0);
            xAxis.setAttribute('stroke', '#244855');
            xAxis.setAttribute('stroke-width', 1.5);
            xAxis.setAttribute('opacity', 0.3);
            localSvg.appendChild(xAxis);

            const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            yAxis.setAttribute('x1', 0);
            yAxis.setAttribute('y1', -150);
            yAxis.setAttribute('x2', 0);
            yAxis.setAttribute('y2', 150);
            yAxis.setAttribute('stroke', '#244855');
            yAxis.setAttribute('stroke-width', 1.5);
            yAxis.setAttribute('opacity', 0.3);
            localSvg.appendChild(yAxis);

            // Draw shape
            const shapeGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
            polygon.setAttribute('points', shape.getPolygonPoints(true));
            polygon.setAttribute('fill', shape.color);
            polygon.setAttribute('fill-opacity', 0.7);
            polygon.setAttribute('stroke', shape.color);
            polygon.setAttribute('stroke-width', 2);
            shapeGroup.appendChild(polygon);
            localSvg.appendChild(shapeGroup);

            group.appendChild(localSvg);
            this.svg.appendChild(group);
        });
    }

    /**
     * Update shape rendering
     */
    updateShape(shape) {
        const polygons = this.svg.querySelectorAll('polygon');
        if (polygons.length > 0) {
            polygons[polygons.length - 1].setAttribute('points', shape.getPolygonPoints(true));
        }
    }

    /**
     * Draw coordinate grid with labels
     */
    drawLabeledGrid(size = 150, labels = true) {
        this.drawGrid(size, 20, '#90AEAD', 0.15);
        this.drawAxes(size, '#244855', 2, 0.4);

        if (labels) {
            // X-axis label
            const xLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            xLabel.setAttribute('x', size + 10);
            xLabel.setAttribute('y', 15);
            xLabel.setAttribute('font-size', 14);
            xLabel.setAttribute('font-weight', 'bold');
            xLabel.setAttribute('fill', '#244855');
            xLabel.setAttribute('opacity', 0.6);
            xLabel.textContent = 'X';
            this.svg.appendChild(xLabel);

            // Y-axis label
            const yLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            yLabel.setAttribute('x', -10);
            yLabel.setAttribute('y', -size - 5);
            yLabel.setAttribute('font-size', 14);
            yLabel.setAttribute('font-weight', 'bold');
            yLabel.setAttribute('fill', '#244855');
            yLabel.setAttribute('opacity', 0.6);
            yLabel.textContent = 'Y';
            this.svg.appendChild(yLabel);
        }
    }
}

/**
 * Helper function to create multiple shapes
 */
function createShapeSet(color1, color2, color3, color4) {
    return [
        new Rectangle(80, 50, color1),
        new Square(70, color2),
        new Triangle(80, color3),
        new Parallelogram(80, 50, 0.3, color4)
    ];
}

/**
 * Utility: Throttle function for performance
 */
function throttle(func, delay) {
    let lastCall = 0;
    return function(...args) {
        const now = Date.now();
        if (now - lastCall >= delay) {
            lastCall = now;
            return func(...args);
        }
    };
}

/**
 * Utility: Debounce function
 */
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}
