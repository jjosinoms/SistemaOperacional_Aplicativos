/**
 * Windows 7 Web Simulator - Main Entry Point
 * Initializes the OS simulation
 */

class Win7Desktop {
    constructor() {
        this.init();
    }

    async init() {
        try {
            // Show boot screen
            await this.showBootScreen();
            
            // Initialize system
            this.initializeSystem();
            
            // Setup desktop
            this.setupDesktop();
            
            // Setup context menu
            this.setupContextMenu();
            
            // Setup desktop icons
            this.setupDesktopIcons();
            
            console.log('Desktop initialization complete');
        } catch (error) {
            console.error('Error during initialization:', error);
        }
    }

    showBootScreen() {
        return new Promise(resolve => {
            const bootScreen = document.getElementById('bootScreen');
            const desktop = document.getElementById('desktop');

            // Simulate boot time
            setTimeout(() => {
                bootScreen.style.opacity = '0';
                bootScreen.style.transition = 'opacity 0.5s';
                
                setTimeout(() => {
                    bootScreen.style.display = 'none';
                    desktop.style.display = 'block';
                    desktop.style.opacity = '0';
                    desktop.style.transition = 'opacity 0.5s';
                    
                    setTimeout(() => {
                        desktop.style.opacity = '1';
                        resolve();
                    }, 50);
                }, 500);
            }, 2500);
        });
    }

    initializeSystem() {
        // Initialize OS core
        Win7.initSystemProcesses();
        
        // Apply saved wallpaper
        Win7.applyWallpaper();
        
        // Initialize window manager
        if (window.windowManager) {
            window.windowManager.init();
        }
        
        // Initialize taskbar after desktop is visible
        if (window.taskbar) {
            window.taskbar.init();
        }
        
        console.log('Windows 7 Web Simulator initialized');
        console.log('System processes:', Win7.getProcesses().length);
    }

    setupDesktop() {
        const desktop = document.getElementById('desktop');

        // Desktop click to deselect icons
        desktop.addEventListener('click', (e) => {
            if (e.target === desktop || e.target.classList.contains('desktop-icons')) {
                document.querySelectorAll('.desktop-icon.selected').forEach(icon => {
                    icon.classList.remove('selected');
                });
            }
        });

        // Prevent text selection on desktop
        desktop.addEventListener('selectstart', (e) => {
            if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                e.preventDefault();
            }
        });
    }

    setupContextMenu() {
        const desktop = document.getElementById('desktop');
        const contextMenu = document.getElementById('contextMenu');

        // Show context menu on right click
        desktop.addEventListener('contextmenu', (e) => {
            // Don't show on windows or taskbar
            if (e.target.closest('.window') || e.target.closest('.taskbar') || 
                e.target.closest('.start-menu')) {
                return;
            }

            e.preventDefault();

            contextMenu.style.left = `${e.clientX}px`;
            contextMenu.style.top = `${e.clientY}px`;
            contextMenu.classList.add('open');

            // Ensure menu stays within viewport
            const rect = contextMenu.getBoundingClientRect();
            if (rect.right > window.innerWidth) {
                contextMenu.style.left = `${e.clientX - rect.width}px`;
            }
            if (rect.bottom > window.innerHeight - 48) {
                contextMenu.style.top = `${e.clientY - rect.height}px`;
            }
        });

        // Hide context menu on click
        document.addEventListener('click', (e) => {
            if (!contextMenu.contains(e.target)) {
                contextMenu.classList.remove('open');
            }
        });

        // Context menu actions
        contextMenu.querySelectorAll('.context-menu-item').forEach(item => {
            item.addEventListener('click', () => {
                const action = item.getAttribute('data-action');
                this.handleContextAction(action);
                contextMenu.classList.remove('open');
            });
        });
    }

    handleContextAction(action) {
        switch (action) {
            case 'refresh':
                location.reload();
                break;
            case 'view':
                Win7Dialog.alert('View', 'View options not available in this simulation.');
                break;
            case 'sort':
                Win7Dialog.alert('Sort', 'Sort options not available in this simulation.');
                break;
            case 'new-folder':
                Win7Dialog.prompt('New Folder', 'Enter folder name:', 'New Folder', (name) => {
                    if (name) {
                        Win7.createFolder('C:/Users/User/Desktop', name);
                    }
                });
                break;
            case 'personalize':
                new Settings('appearance');
                break;
        }
    }

    setupDesktopIcons() {
        const icons = document.querySelectorAll('.desktop-icon');
        
        console.log('Setting up desktop icons:', icons.length);

        icons.forEach(icon => {
            // Make icon clickable
            icon.style.cursor = 'pointer';
            
            // Single click - select
            icon.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();

                if (!e.ctrlKey) {
                    document.querySelectorAll('.desktop-icon.selected').forEach(i => {
                        i.classList.remove('selected');
                    });
                }

                icon.classList.toggle('selected');
            });

            // Double click - open
            icon.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const app = icon.getAttribute('data-app');
                console.log('Launching app:', app);
                this.launchApp(app);
            });
        });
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
                    console.log(`Application "${appName}" not found.`);
            }
        } catch (error) {
            console.error(`Error launching ${appName}:`, error);
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.desktop = new Win7Desktop();
});

// Handle keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+Alt+Del - Task Manager
    if (e.ctrlKey && e.altKey && e.key === 'Delete') {
        e.preventDefault();
        new TaskManager();
    }

    // Win+E - File Explorer
    if (e.metaKey && e.key === 'e') {
        e.preventDefault();
        new FileExplorer();
    }

    // Win+R - Run (we'll open terminal)
    if (e.metaKey && e.key === 'r') {
        e.preventDefault();
        new Terminal();
    }

    // F11 - Fullscreen
    if (e.key === 'F11') {
        e.preventDefault();
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            document.documentElement.requestFullscreen();
        }
    }
});

// Prevent context menu on specific elements
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.window-content') || 
        e.target.closest('.notepad-textarea') ||
        e.target.closest('.terminal-input') ||
        e.target.closest('input') ||
        e.target.closest('textarea')) {
        return; // Allow default context menu
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    // Ensure maximized windows fill the new viewport
    document.querySelectorAll('.window.maximized').forEach(win => {
        win.style.width = '100%';
        win.style.height = `calc(100vh - 48px)`;
    });
});

console.log(`
╔════════════════════════════════════════════╗
║     Windows 7 Web Simulator                ║
║     A faithful recreation of Windows 7     ║
║     running 100% in your browser           ║
╚════════════════════════════════════════════╝

Keyboard Shortcuts:
- Ctrl+Alt+Delete: Task Manager
- Win+E: File Explorer  
- Win+R: Command Prompt
- F11: Toggle Fullscreen
`);
