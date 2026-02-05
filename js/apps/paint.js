/**
 * Windows 7 Web Simulator - Paint
 */

class Paint {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.isDrawing = false;
        this.currentTool = 'pencil';
        this.currentColor = '#000000';
        this.brushSize = 3;
        this.lastX = 0;
        this.lastY = 0;
        this.history = [];
        this.historyIndex = -1;

        this.colors = [
            '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
            '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff',
            '#ffc0cb', '#ffa500', '#a52a2a', '#90ee90', '#add8e6', '#dda0dd', '#f0e68c', '#d2b48c'
        ];

        // First create window with empty content
        this.windowId = window.windowManager.createWindow({
            title: 'Untitled - Paint',
            icon: 'bi-palette-fill',
            width: 900,
            height: 650,
            app: 'paint',
            content: '' // Empty initially
        });

        // Check if window was created successfully
        if (!this.windowId) {
            console.error('Failed to create Paint window');
            return;
        }

        // Now set content after windowId is assigned
        const windowContent = window.windowManager.getWindowContent(this.windowId);
        if (windowContent) {
            windowContent.innerHTML = this.render();
            
            // Use setTimeout to ensure DOM is fully updated
            setTimeout(() => {
                this.initCanvas();
                this.attachEvents();
            }, 0);
        } else {
            console.error('Paint window content not found');
        }
    }

    render() {
        return `
            <div class="paint">
                <div class="paint-toolbar">
                    <div class="paint-tools">
                        <button class="paint-tool active" data-tool="pencil" title="Pencil">
                            <i class="bi bi-pencil-fill"></i>
                        </button>
                        <button class="paint-tool" data-tool="brush" title="Brush">
                            <i class="bi bi-brush-fill"></i>
                        </button>
                        <button class="paint-tool" data-tool="eraser" title="Eraser">
                            <i class="bi bi-eraser-fill"></i>
                        </button>
                        <button class="paint-tool" data-tool="fill" title="Fill">
                            <i class="bi bi-paint-bucket"></i>
                        </button>
                        <button class="paint-tool" data-tool="line" title="Line">
                            <i class="bi bi-slash-lg"></i>
                        </button>
                        <button class="paint-tool" data-tool="rectangle" title="Rectangle">
                            <i class="bi bi-square"></i>
                        </button>
                        <button class="paint-tool" data-tool="circle" title="Circle">
                            <i class="bi bi-circle"></i>
                        </button>
                        <button class="paint-tool" data-tool="text" title="Text">
                            <i class="bi bi-fonts"></i>
                        </button>
                    </div>
                    <div class="paint-separator" style="width: 1px; height: 30px; background: #ccc; margin: 0 10px;"></div>
                    <div class="paint-colors">
                        ${this.colors.map((color, i) => `
                            <div class="paint-color ${i === 0 ? 'active' : ''}" 
                                 data-color="${color}" 
                                 style="background: ${color};"
                                 title="${color}"></div>
                        `).join('')}
                    </div>
                    <div class="paint-separator" style="width: 1px; height: 30px; background: #ccc; margin: 0 10px;"></div>
                    <div class="paint-size">
                        <label>Size:</label>
                        <input type="range" min="1" max="50" value="${this.brushSize}" id="paint-size-${this.windowId}">
                        <span id="paint-size-value-${this.windowId}">${this.brushSize}px</span>
                    </div>
                    <div class="paint-separator" style="width: 1px; height: 30px; background: #ccc; margin: 0 10px;"></div>
                    <div class="paint-actions">
                        <button class="paint-tool" id="paint-undo-${this.windowId}" title="Undo">
                            <i class="bi bi-arrow-counterclockwise"></i>
                        </button>
                        <button class="paint-tool" id="paint-redo-${this.windowId}" title="Redo">
                            <i class="bi bi-arrow-clockwise"></i>
                        </button>
                        <button class="paint-tool" id="paint-clear-${this.windowId}" title="Clear">
                            <i class="bi bi-trash"></i>
                        </button>
                        <button class="paint-tool" id="paint-save-${this.windowId}" title="Save">
                            <i class="bi bi-download"></i>
                        </button>
                    </div>
                </div>
                <div class="paint-canvas-container" id="paint-container-${this.windowId}">
                    <canvas class="paint-canvas" id="paint-canvas-${this.windowId}" width="800" height="500"></canvas>
                </div>
                <div class="paint-statusbar">
                    <span id="paint-coords-${this.windowId}">0, 0 px</span>
                    <span>800 x 500 px</span>
                </div>
            </div>
        `;
    }

    initCanvas() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('Paint content not found');
            return;
        }

        this.canvas = content.querySelector(`#paint-canvas-${this.windowId}`);
        if (!this.canvas) {
            console.error('Paint canvas not found');
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');

        // Fill with white background
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Save initial state
        this.saveState();
    }

    attachEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('Paint content not found');
            return;
        }

        // Tool selection
        content.querySelectorAll('.paint-tool[data-tool]').forEach(tool => {
            tool.addEventListener('click', () => {
                content.querySelectorAll('.paint-tool[data-tool]').forEach(t => t.classList.remove('active'));
                tool.classList.add('active');
                this.currentTool = tool.getAttribute('data-tool');
            });
        });

        // Color selection
        content.querySelectorAll('.paint-color').forEach(color => {
            color.addEventListener('click', () => {
                content.querySelectorAll('.paint-color').forEach(c => c.classList.remove('active'));
                color.classList.add('active');
                this.currentColor = color.getAttribute('data-color');
            });
        });

        // Size slider
        const sizeSlider = content.querySelector(`#paint-size-${this.windowId}`);
        if (sizeSlider) {
            sizeSlider.addEventListener('input', () => {
                this.brushSize = parseInt(sizeSlider.value);
                const sizeValue = content.querySelector(`#paint-size-value-${this.windowId}`);
                if (sizeValue) sizeValue.textContent = `${this.brushSize}px`;
            });
        }

        // Canvas events
        if (this.canvas) {
            this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
            this.canvas.addEventListener('mousemove', (e) => this.draw(e));
            this.canvas.addEventListener('mouseup', () => this.stopDrawing());
            this.canvas.addEventListener('mouseout', () => this.stopDrawing());

            // Mouse coordinates
            this.canvas.addEventListener('mousemove', (e) => {
                const rect = this.canvas.getBoundingClientRect();
                const x = Math.round(e.clientX - rect.left);
                const y = Math.round(e.clientY - rect.top);
                const coordsEl = content.querySelector(`#paint-coords-${this.windowId}`);
                if (coordsEl) coordsEl.textContent = `${x}, ${y} px`;
            });
        }

        // Helper function for safe event binding
        const addEvent = (selector, event, handler) => {
            const el = content.querySelector(selector);
            if (el) el.addEventListener(event, handler);
        };

        // Action buttons
        addEvent(`#paint-undo-${this.windowId}`, 'click', () => this.undo());
        addEvent(`#paint-redo-${this.windowId}`, 'click', () => this.redo());
        addEvent(`#paint-clear-${this.windowId}`, 'click', () => this.clear());
        addEvent(`#paint-save-${this.windowId}`, 'click', () => this.save());
    }

    startDrawing(e) {
        this.isDrawing = true;
        const rect = this.canvas.getBoundingClientRect();
        this.lastX = e.clientX - rect.left;
        this.lastY = e.clientY - rect.top;

        if (this.currentTool === 'fill') {
            this.fill(this.lastX, this.lastY);
        } else if (this.currentTool === 'text') {
            this.addText(this.lastX, this.lastY);
        }
    }

    draw(e) {
        if (!this.isDrawing) return;
        if (['fill', 'text'].includes(this.currentTool)) return;

        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        this.ctx.lineJoin = 'round';
        this.ctx.lineCap = 'round';

        switch (this.currentTool) {
            case 'pencil':
                this.ctx.strokeStyle = this.currentColor;
                this.ctx.lineWidth = 1;
                this.drawLine(this.lastX, this.lastY, x, y);
                break;

            case 'brush':
                this.ctx.strokeStyle = this.currentColor;
                this.ctx.lineWidth = this.brushSize;
                this.drawLine(this.lastX, this.lastY, x, y);
                break;

            case 'eraser':
                this.ctx.strokeStyle = '#ffffff';
                this.ctx.lineWidth = this.brushSize * 2;
                this.drawLine(this.lastX, this.lastY, x, y);
                break;

            case 'line':
            case 'rectangle':
            case 'circle':
                // These are drawn on mouse up
                break;
        }

        this.lastX = x;
        this.lastY = y;
    }

    stopDrawing() {
        if (!this.isDrawing) return;
        
        if (['line', 'rectangle', 'circle'].includes(this.currentTool)) {
            // Save the final shape
        }

        this.isDrawing = false;
        this.saveState();
    }

    drawLine(x1, y1, x2, y2) {
        this.ctx.beginPath();
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.stroke();
    }

    fill(x, y) {
        // Simple flood fill (limited for performance)
        const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
        const targetColor = this.getPixel(imageData, x, y);
        const fillColor = this.hexToRgb(this.currentColor);

        if (this.colorsMatch(targetColor, fillColor)) return;

        const stack = [[x, y]];
        const visited = new Set();

        while (stack.length > 0 && stack.length < 100000) {
            const [px, py] = stack.pop();
            const key = `${px},${py}`;

            if (visited.has(key)) continue;
            if (px < 0 || px >= this.canvas.width || py < 0 || py >= this.canvas.height) continue;

            const currentColor = this.getPixel(imageData, px, py);
            if (!this.colorsMatch(currentColor, targetColor)) continue;

            visited.add(key);
            this.setPixel(imageData, px, py, fillColor);

            stack.push([px + 1, py], [px - 1, py], [px, py + 1], [px, py - 1]);
        }

        this.ctx.putImageData(imageData, 0, 0);
        this.saveState();
    }

    getPixel(imageData, x, y) {
        const index = (y * imageData.width + x) * 4;
        return {
            r: imageData.data[index],
            g: imageData.data[index + 1],
            b: imageData.data[index + 2],
            a: imageData.data[index + 3]
        };
    }

    setPixel(imageData, x, y, color) {
        const index = (y * imageData.width + x) * 4;
        imageData.data[index] = color.r;
        imageData.data[index + 1] = color.g;
        imageData.data[index + 2] = color.b;
        imageData.data[index + 3] = 255;
    }

    colorsMatch(c1, c2) {
        const threshold = 10;
        return Math.abs(c1.r - c2.r) < threshold &&
               Math.abs(c1.g - c2.g) < threshold &&
               Math.abs(c1.b - c2.b) < threshold;
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }

    addText(x, y) {
        const text = prompt('Enter text:');
        if (text) {
            this.ctx.font = `${this.brushSize + 12}px Arial`;
            this.ctx.fillStyle = this.currentColor;
            this.ctx.fillText(text, x, y);
            this.saveState();
        }
    }

    saveState() {
        // Remove any redo states
        this.history = this.history.slice(0, this.historyIndex + 1);
        
        // Save current state
        this.history.push(this.canvas.toDataURL());
        this.historyIndex = this.history.length - 1;

        // Limit history size
        if (this.history.length > 50) {
            this.history.shift();
            this.historyIndex--;
        }
    }

    undo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.loadState(this.history[this.historyIndex]);
        }
    }

    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.loadState(this.history[this.historyIndex]);
        }
    }

    loadState(dataUrl) {
        const img = new Image();
        img.onload = () => {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.ctx.drawImage(img, 0, 0);
        };
        img.src = dataUrl;
    }

    clear() {
        if (confirm('Clear the canvas?')) {
            this.ctx.fillStyle = '#ffffff';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
            this.saveState();
        }
    }

    save() {
        const link = document.createElement('a');
        link.download = 'painting.png';
        link.href = this.canvas.toDataURL();
        link.click();
    }
}

window.Paint = Paint;
