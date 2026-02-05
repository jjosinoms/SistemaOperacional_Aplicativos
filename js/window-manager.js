/**
 * Windows 7 Web Simulator - Window Manager
 * Handles window creation, dragging, resizing, and state management
 */

class WindowManager {
    constructor() {
        this.windows = new Map();
        this.windowIdCounter = 1;
        this.activeWindowId = null;
        this.zIndexCounter = 100;
        this.container = null;
        
        this.dragState = null;
        this.resizeState = null;
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        
        this.container = document.getElementById('windowsContainer');
        
        if (!this.container) {
            console.error('Windows container not found');
            return;
        }
        
        // Global mouse events for dragging and resizing
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        document.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        
        this.initialized = true;
    }

    ensureInit() {
        if (!this.initialized || !this.container) {
            this.container = document.getElementById('windowsContainer');
            if (this.container && !this.initialized) {
                this.init();
            }
        }
    }

    createWindow(options) {
        this.ensureInit();
        
        // Ensure container exists
        if (!this.container) {
            console.error('Window container not available. Trying to find it...');
            this.container = document.getElementById('windowsContainer');
            if (!this.container) {
                console.error('Could not find windowsContainer element!');
                return null;
            }
        }
        
        const id = this.windowIdCounter++;
        const defaults = {
            title: 'Window',
            icon: 'bi-window',
            width: 800,
            height: 500,
            minWidth: 300,
            minHeight: 200,
            x: 50 + (this.windows.size * 30) % 200,
            y: 50 + (this.windows.size * 30) % 150,
            resizable: true,
            content: '',
            app: null,
            onClose: null,
            onMinimize: null,
            onMaximize: null
        };

        const config = { ...defaults, ...options };
        
        // Create window element
        const windowEl = document.createElement('div');
        windowEl.className = 'window active';
        windowEl.id = `window-${id}`;
        windowEl.style.cssText = `
            left: ${config.x}px;
            top: ${config.y}px;
            width: ${config.width}px;
            height: ${config.height}px;
            z-index: ${++this.zIndexCounter};
        `;

        windowEl.innerHTML = `
            <div class="window-titlebar">
                <div class="window-icon">
                    <i class="bi ${config.icon}"></i>
                </div>
                <div class="window-title">${config.title}</div>
                <div class="window-controls">
                    <button class="window-control minimize" title="Minimize">
                        <i class="bi bi-dash"></i>
                    </button>
                    <button class="window-control maximize" title="Maximize">
                        <i class="bi bi-square"></i>
                    </button>
                    <button class="window-control close" title="Close">
                        <i class="bi bi-x-lg"></i>
                    </button>
                </div>
            </div>
            <div class="window-content">${config.content}</div>
            ${config.resizable ? `
                <div class="window-resize n"></div>
                <div class="window-resize s"></div>
                <div class="window-resize e"></div>
                <div class="window-resize w"></div>
                <div class="window-resize ne"></div>
                <div class="window-resize nw"></div>
                <div class="window-resize se"></div>
                <div class="window-resize sw"></div>
            ` : ''}
        `;

        this.container.appendChild(windowEl);

        // Store window data
        const windowData = {
            id,
            element: windowEl,
            config,
            state: 'normal', // normal, minimized, maximized
            prevBounds: null
        };
        this.windows.set(id, windowData);

        // Attach events
        this.attachWindowEvents(windowData);

        // Focus this window
        this.focusWindow(id);

        // Create process
        if (config.app) {
            Win7.createProcess(config.title, 'app');
        }

        // Update taskbar
        if (window.taskbar) {
            window.taskbar.addTaskbarItem(id, config.title, config.icon);
        }

        return id;
    }

    attachWindowEvents(windowData) {
        const { id, element, config } = windowData;
        const titlebar = element.querySelector('.window-titlebar');
        const minimizeBtn = element.querySelector('.window-control.minimize');
        const maximizeBtn = element.querySelector('.window-control.maximize');
        const closeBtn = element.querySelector('.window-control.close');

        // Focus on click
        element.addEventListener('mousedown', (e) => {
            this.focusWindow(id);
        });

        // Titlebar drag
        titlebar.addEventListener('mousedown', (e) => {
            if (e.target.closest('.window-controls')) return;
            
            if (windowData.state === 'maximized') {
                // Restore on drag from maximized
                const rect = element.getBoundingClientRect();
                const percentX = e.clientX / rect.width;
                this.restoreWindow(id);
                
                // Reposition to follow mouse
                const newRect = element.getBoundingClientRect();
                element.style.left = `${e.clientX - newRect.width * percentX}px`;
                element.style.top = `${e.clientY - 15}px`;
            }
            
            this.dragState = {
                windowId: id,
                startX: e.clientX,
                startY: e.clientY,
                startLeft: parseInt(element.style.left),
                startTop: parseInt(element.style.top)
            };
            
            e.preventDefault();
        });

        // Double click to maximize
        titlebar.addEventListener('dblclick', (e) => {
            if (e.target.closest('.window-controls')) return;
            this.toggleMaximize(id);
        });

        // Window controls
        minimizeBtn.addEventListener('click', () => this.minimizeWindow(id));
        maximizeBtn.addEventListener('click', () => this.toggleMaximize(id));
        closeBtn.addEventListener('click', () => this.closeWindow(id));

        // Resize handles
        if (config.resizable) {
            element.querySelectorAll('.window-resize').forEach(handle => {
                handle.addEventListener('mousedown', (e) => {
                    if (windowData.state === 'maximized') return;
                    
                    const direction = handle.className.split(' ').pop();
                    const rect = element.getBoundingClientRect();
                    
                    this.resizeState = {
                        windowId: id,
                        direction,
                        startX: e.clientX,
                        startY: e.clientY,
                        startWidth: rect.width,
                        startHeight: rect.height,
                        startLeft: rect.left,
                        startTop: rect.top
                    };
                    
                    e.preventDefault();
                    e.stopPropagation();
                });
            });
        }
    }

    handleMouseMove(e) {
        // Handle dragging
        if (this.dragState) {
            const { windowId, startX, startY, startLeft, startTop } = this.dragState;
            const windowData = this.windows.get(windowId);
            if (!windowData) return;

            const dx = e.clientX - startX;
            const dy = e.clientY - startY;

            let newLeft = startLeft + dx;
            let newTop = startTop + dy;

            // Keep window in bounds
            const maxHeight = window.innerHeight - 48; // Taskbar height
            newTop = Math.max(0, Math.min(newTop, maxHeight - 30));

            windowData.element.style.left = `${newLeft}px`;
            windowData.element.style.top = `${newTop}px`;
        }

        // Handle resizing
        if (this.resizeState) {
            const { windowId, direction, startX, startY, startWidth, startHeight, startLeft, startTop } = this.resizeState;
            const windowData = this.windows.get(windowId);
            if (!windowData) return;

            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            const { minWidth, minHeight } = windowData.config;

            let newWidth = startWidth;
            let newHeight = startHeight;
            let newLeft = startLeft;
            let newTop = startTop;

            if (direction.includes('e')) {
                newWidth = Math.max(minWidth, startWidth + dx);
            }
            if (direction.includes('w')) {
                newWidth = Math.max(minWidth, startWidth - dx);
                if (newWidth > minWidth) {
                    newLeft = startLeft + dx;
                }
            }
            if (direction.includes('s')) {
                newHeight = Math.max(minHeight, startHeight + dy);
            }
            if (direction.includes('n')) {
                newHeight = Math.max(minHeight, startHeight - dy);
                if (newHeight > minHeight) {
                    newTop = startTop + dy;
                }
            }

            windowData.element.style.width = `${newWidth}px`;
            windowData.element.style.height = `${newHeight}px`;
            windowData.element.style.left = `${newLeft}px`;
            windowData.element.style.top = `${newTop}px`;
        }
    }

    handleMouseUp(e) {
        this.dragState = null;
        this.resizeState = null;
    }

    focusWindow(id) {
        // Deactivate all windows
        this.windows.forEach((w, wId) => {
            w.element.classList.remove('active');
            w.element.classList.add('inactive');
        });

        // Activate target window
        const windowData = this.windows.get(id);
        if (windowData) {
            windowData.element.classList.remove('inactive');
            windowData.element.classList.add('active');
            windowData.element.style.zIndex = ++this.zIndexCounter;
            this.activeWindowId = id;

            // Update taskbar
            if (window.taskbar) {
                window.taskbar.setActiveItem(id);
            }
        }
    }

    minimizeWindow(id) {
        const windowData = this.windows.get(id);
        if (!windowData) return;

        windowData.state = 'minimized';
        windowData.element.classList.add('minimized');
        
        // Update taskbar
        if (window.taskbar) {
            window.taskbar.setMinimized(id, true);
        }

        // Focus next window
        this.focusNextWindow(id);

        if (windowData.config.onMinimize) {
            windowData.config.onMinimize();
        }
    }

    restoreWindow(id) {
        const windowData = this.windows.get(id);
        if (!windowData) return;

        if (windowData.state === 'minimized') {
            windowData.element.classList.remove('minimized');
            windowData.state = 'normal';
            
            if (window.taskbar) {
                window.taskbar.setMinimized(id, false);
            }
        } else if (windowData.state === 'maximized') {
            windowData.element.classList.remove('maximized');
            windowData.state = 'normal';
            
            if (windowData.prevBounds) {
                const { left, top, width, height } = windowData.prevBounds;
                windowData.element.style.left = `${left}px`;
                windowData.element.style.top = `${top}px`;
                windowData.element.style.width = `${width}px`;
                windowData.element.style.height = `${height}px`;
            }
            
            // Update maximize button icon
            const maxBtn = windowData.element.querySelector('.window-control.maximize i');
            if (maxBtn) maxBtn.className = 'bi bi-square';
        }

        this.focusWindow(id);
    }

    maximizeWindow(id) {
        const windowData = this.windows.get(id);
        if (!windowData || windowData.state === 'maximized') return;

        // Save current bounds
        const rect = windowData.element.getBoundingClientRect();
        windowData.prevBounds = {
            left: parseInt(windowData.element.style.left),
            top: parseInt(windowData.element.style.top),
            width: rect.width,
            height: rect.height
        };

        windowData.state = 'maximized';
        windowData.element.classList.add('maximized');
        
        // Update maximize button icon
        const maxBtn = windowData.element.querySelector('.window-control.maximize i');
        if (maxBtn) maxBtn.className = 'bi bi-back';

        if (windowData.config.onMaximize) {
            windowData.config.onMaximize();
        }
    }

    toggleMaximize(id) {
        const windowData = this.windows.get(id);
        if (!windowData) return;

        if (windowData.state === 'maximized') {
            this.restoreWindow(id);
        } else {
            this.maximizeWindow(id);
        }
    }

    closeWindow(id) {
        const windowData = this.windows.get(id);
        if (!windowData) return;

        // Call onClose callback
        if (windowData.config.onClose) {
            windowData.config.onClose();
        }

        // Remove from DOM
        windowData.element.remove();

        // Remove from map
        this.windows.delete(id);

        // Remove from taskbar
        if (window.taskbar) {
            window.taskbar.removeTaskbarItem(id);
        }

        // Kill process
        const processes = Win7.getProcesses();
        const proc = processes.find(p => p.name === windowData.config.title);
        if (proc) {
            Win7.killProcess(proc.pid);
        }

        // Focus next window
        this.focusNextWindow(id);
    }

    focusNextWindow(excludeId) {
        let maxZ = 0;
        let topWindow = null;

        this.windows.forEach((w, wId) => {
            if (wId !== excludeId && w.state !== 'minimized') {
                const z = parseInt(w.element.style.zIndex) || 0;
                if (z > maxZ) {
                    maxZ = z;
                    topWindow = wId;
                }
            }
        });

        if (topWindow) {
            this.focusWindow(topWindow);
        } else {
            this.activeWindowId = null;
        }
    }

    getWindow(id) {
        return this.windows.get(id);
    }

    getWindowContent(id) {
        const windowData = this.windows.get(id);
        return windowData ? windowData.element.querySelector('.window-content') : null;
    }

    setWindowTitle(id, title) {
        const windowData = this.windows.get(id);
        if (windowData) {
            windowData.config.title = title;
            windowData.element.querySelector('.window-title').textContent = title;
            
            if (window.taskbar) {
                window.taskbar.updateTaskbarItem(id, title);
            }
        }
    }

    minimizeAll() {
        this.windows.forEach((w, id) => {
            if (w.state !== 'minimized') {
                this.minimizeWindow(id);
            }
        });
    }

    showAll() {
        this.windows.forEach((w, id) => {
            if (w.state === 'minimized') {
                this.restoreWindow(id);
            }
        });
    }
}

// Global window manager instance
window.windowManager = new WindowManager();
