/**
 * Windows 7 Web Simulator - Taskbar
 * Handles taskbar items, start menu, system tray, and clock
 */

class Taskbar {
    constructor() {
        this.items = new Map();
        this.startMenuOpen = false;
        this.volumePopupOpen = false;
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        
        this.taskbarItemsContainer = document.getElementById('taskbarItems');
        this.startMenu = document.getElementById('startMenu');
        this.startButton = document.getElementById('startButton');
        this.clock = document.getElementById('clock');
        this.showDesktopBtn = document.getElementById('showDesktop');
        this.volumeIcon = document.getElementById('volumeIcon');
        this.volumePopup = document.getElementById('volumePopup');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.volumeValue = document.getElementById('volumeValue');

        if (!this.startButton || !this.startMenu) {
            console.error('Taskbar elements not found');
            return;
        }

        this.attachEvents();
        this.startClock();
        this.initialized = true;
    }

    attachEvents() {
        // Start button
        if (!this.startButton) return;
        
        this.startButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleStartMenu();
        });

        // Close start menu on click outside
        document.addEventListener('click', (e) => {
            if (this.startMenuOpen && !this.startMenu.contains(e.target) && !this.startButton.contains(e.target)) {
                this.closeStartMenu();
            }
            if (this.volumePopupOpen && !this.volumePopup.contains(e.target) && !this.volumeIcon.contains(e.target)) {
                this.closeVolumePopup();
            }
        });

        // Start menu items
        this.startMenu.querySelectorAll('.start-menu-item[data-app]').forEach(item => {
            item.addEventListener('click', () => {
                const app = item.getAttribute('data-app');
                this.launchApp(app);
                this.closeStartMenu();
            });
        });

        // Shutdown button
        document.getElementById('shutdownBtn').addEventListener('click', () => {
            this.shutdown();
        });

        // Quick launch pins
        document.querySelectorAll('.taskbar-pin[data-app]').forEach(pin => {
            pin.addEventListener('click', () => {
                const app = pin.getAttribute('data-app');
                this.launchApp(app);
            });
        });

        // Show desktop button
        this.showDesktopBtn.addEventListener('click', () => {
            this.toggleShowDesktop();
        });

        // Volume control
        this.volumeIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleVolumePopup();
        });

        this.volumeSlider.addEventListener('input', () => {
            const value = this.volumeSlider.value;
            Win7.setVolume(value);
            this.volumeValue.textContent = `${value}%`;
            this.updateVolumeIcon(value);
        });

        // Start search
        document.getElementById('startSearch').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Win key (Meta) opens start menu
            if (e.key === 'Meta' || (e.ctrlKey && e.key === 'Escape')) {
                e.preventDefault();
                this.toggleStartMenu();
            }
        });
    }

    startClock() {
        const updateClock = () => {
            const now = new Date();
            this.clock.querySelector('.time').textContent = Win7.formatTime(now);
            this.clock.querySelector('.date').textContent = Win7.formatDate(now);
        };

        updateClock();
        setInterval(updateClock, 1000);
    }

    toggleStartMenu() {
        if (this.startMenuOpen) {
            this.closeStartMenu();
        } else {
            this.openStartMenu();
        }
    }

    openStartMenu() {
        this.startMenu.classList.add('open');
        this.startMenuOpen = true;
        document.getElementById('startSearch').focus();
    }

    closeStartMenu() {
        this.startMenu.classList.remove('open');
        this.startMenuOpen = false;
    }

    toggleVolumePopup() {
        if (this.volumePopupOpen) {
            this.closeVolumePopup();
        } else {
            this.openVolumePopup();
        }
    }

    openVolumePopup() {
        this.volumePopup.style.display = 'block';
        this.volumePopupOpen = true;
        this.volumeSlider.value = Win7.getVolume();
        this.volumeValue.textContent = `${Win7.getVolume()}%`;
    }

    closeVolumePopup() {
        this.volumePopup.style.display = 'none';
        this.volumePopupOpen = false;
    }

    updateVolumeIcon(value) {
        const icon = this.volumeIcon;
        icon.className = value == 0 ? 'bi bi-volume-mute-fill' : 
                        value < 50 ? 'bi bi-volume-down-fill' : 
                        'bi bi-volume-up-fill';
    }

    launchApp(appName) {
        try {
            switch (appName) {
                case 'file-explorer':
                    new FileExplorer();
                    break;
                case 'task-manager':
                    new TaskManager();
                    break;
                case 'calculator':
                    new Calculator();
                    break;
                case 'notepad':
                    new Notepad();
                    break;
                case 'settings':
                    new Settings();
                    break;
                case 'browser':
                    new Browser();
                    break;
                case 'terminal':
                    new Terminal();
                    break;
                case 'paint':
                    new Paint();
                    break;
                case 'app-launcher':
                    new AppLauncher();
                    break;
                default:
                    console.log('App not found:', appName);
            }
        } catch (error) {
            console.error(`Error launching ${appName}:`, error);
        }
    }

    addTaskbarItem(windowId, title, icon) {
        const item = document.createElement('div');
        item.className = 'taskbar-item';
        item.dataset.windowId = windowId;
        item.innerHTML = `
            <i class="bi ${icon}"></i>
            <span>${title}</span>
        `;

        item.addEventListener('click', () => {
            const windowData = window.windowManager.getWindow(windowId);
            if (windowData) {
                if (windowData.state === 'minimized') {
                    window.windowManager.restoreWindow(windowId);
                } else if (window.windowManager.activeWindowId === windowId) {
                    window.windowManager.minimizeWindow(windowId);
                } else {
                    window.windowManager.focusWindow(windowId);
                }
            }
        });

        this.taskbarItemsContainer.appendChild(item);
        this.items.set(windowId, item);
    }

    removeTaskbarItem(windowId) {
        const item = this.items.get(windowId);
        if (item) {
            item.remove();
            this.items.delete(windowId);
        }
    }

    updateTaskbarItem(windowId, title) {
        const item = this.items.get(windowId);
        if (item) {
            item.querySelector('span').textContent = title;
        }
    }

    setActiveItem(windowId) {
        this.items.forEach((item, id) => {
            item.classList.toggle('active', id === windowId);
        });
    }

    setMinimized(windowId, minimized) {
        const item = this.items.get(windowId);
        if (item) {
            item.classList.toggle('minimized', minimized);
            item.classList.toggle('active', !minimized);
        }
    }

    toggleShowDesktop() {
        const windows = window.windowManager.windows;
        let allMinimized = true;

        windows.forEach(w => {
            if (w.state !== 'minimized') {
                allMinimized = false;
            }
        });

        if (allMinimized) {
            window.windowManager.showAll();
        } else {
            window.windowManager.minimizeAll();
        }
    }

    handleSearch(query) {
        // Simple search implementation
        const items = this.startMenu.querySelectorAll('.start-menu-item[data-app]');
        query = query.toLowerCase();

        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(query) ? 'flex' : 'none';
        });
    }

    shutdown() {
        this.closeStartMenu();
        
        const desktop = document.getElementById('desktop');
        const shutdownScreen = document.getElementById('shutdownScreen');
        
        desktop.style.display = 'none';
        shutdownScreen.style.display = 'flex';

        setTimeout(() => {
            shutdownScreen.querySelector('.shutdown-text').textContent = 'Windows is shutting down...';
        }, 1000);

        setTimeout(() => {
            shutdownScreen.innerHTML = '<div style="color: #fff; font-size: 14px;">It is now safe to close your browser.</div>';
        }, 3000);
    }
}

// Global taskbar instance - será inicializado pelo main.js
window.taskbar = new Taskbar();
window.Taskbar = Taskbar;
