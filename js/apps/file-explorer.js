/**
 * Windows 7 Web Simulator - File Explorer
 */

class FileExplorer {
    constructor(startPath = 'C:/Users/User') {
        this.currentPath = startPath;
        this.history = [startPath];
        this.historyIndex = 0;
        this.selectedItems = [];
        this.clipboard = null; // { action: 'copy'|'cut', items: [], sourcePath: '' }
        this.contextTarget = null; // Current right-clicked item

        // First create window with empty content
        this.windowId = window.windowManager.createWindow({
            title: 'Computer',
            icon: 'bi-folder-fill',
            width: 900,
            height: 600,
            app: 'file-explorer',
            content: '' // Empty initially
        });

        // Check if window was created successfully
        if (!this.windowId) {
            console.error('Failed to create File Explorer window');
            return;
        }

        // Now set content after windowId is assigned
        const windowContent = window.windowManager.getWindowContent(this.windowId);
        if (windowContent) {
            windowContent.innerHTML = this.render();
            
            // Use setTimeout to ensure DOM is fully updated
            setTimeout(() => {
                this.attachEvents();
                this.navigateTo(startPath);
            }, 0);
        } else {
            console.error('File Explorer window content not found');
        }
    }

    render() {
        return `
            <div class="file-explorer">
                <div class="explorer-toolbar">
                    <button class="explorer-nav-btn" id="exp-back-${this.windowId}" title="Back">
                        <i class="bi bi-arrow-left"></i>
                    </button>
                    <button class="explorer-nav-btn" id="exp-forward-${this.windowId}" title="Forward">
                        <i class="bi bi-arrow-right"></i>
                    </button>
                    <button class="explorer-nav-btn" id="exp-up-${this.windowId}" title="Up">
                        <i class="bi bi-arrow-up"></i>
                    </button>
                    <div class="explorer-address-bar">
                        <i class="bi bi-folder-fill"></i>
                        <input type="text" id="exp-address-${this.windowId}" value="${this.currentPath}">
                    </div>
                    <div class="explorer-search">
                        <input type="text" placeholder="Search" id="exp-search-${this.windowId}">
                        <i class="bi bi-search"></i>
                    </div>
                </div>
                <div class="explorer-body">
                    <div class="explorer-sidebar">
                        <div class="sidebar-section">
                            <div class="sidebar-section-title">Favorites</div>
                            <div class="sidebar-item" data-path="C:/Users/User/Desktop">
                                <i class="bi bi-display"></i>
                                <span>Desktop</span>
                            </div>
                            <div class="sidebar-item" data-path="C:/Users/User/Downloads">
                                <i class="bi bi-download"></i>
                                <span>Downloads</span>
                            </div>
                            <div class="sidebar-item" data-path="C:/Users/User/Documents">
                                <i class="bi bi-file-earmark"></i>
                                <span>Documents</span>
                            </div>
                        </div>
                        <div class="sidebar-section">
                            <div class="sidebar-section-title">Libraries</div>
                            <div class="sidebar-item" data-path="C:/Users/User/Documents">
                                <i class="bi bi-file-earmark"></i>
                                <span>Documents</span>
                            </div>
                            <div class="sidebar-item" data-path="C:/Users/User/Music">
                                <i class="bi bi-music-note-beamed"></i>
                                <span>Music</span>
                            </div>
                            <div class="sidebar-item" data-path="C:/Users/User/Pictures">
                                <i class="bi bi-image"></i>
                                <span>Pictures</span>
                            </div>
                            <div class="sidebar-item" data-path="C:/Users/User/Videos">
                                <i class="bi bi-film"></i>
                                <span>Videos</span>
                            </div>
                        </div>
                        <div class="sidebar-section">
                            <div class="sidebar-section-title">Computer</div>
                            <div class="sidebar-item" data-path="C:">
                                <i class="bi bi-hdd"></i>
                                <span>Local Disk (C:)</span>
                            </div>
                            <div class="sidebar-item" data-path="D:">
                                <i class="bi bi-hdd"></i>
                                <span>Data (D:)</span>
                            </div>
                        </div>
                    </div>
                    <div class="explorer-content" id="exp-content-${this.windowId}">
                        <div class="file-grid" id="exp-files-${this.windowId}"></div>
                    </div>
                </div>
                <div class="explorer-statusbar">
                    <span id="exp-status-${this.windowId}">0 items</span>
                    <span id="exp-selected-${this.windowId}"></span>
                </div>
            </div>
        `;
    }

    attachEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('File Explorer content not found');
            return;
        }

        // Helper function for safe event binding
        const addEvent = (selector, event, handler) => {
            const el = content.querySelector(selector);
            if (el) el.addEventListener(event, handler);
        };

        // Navigation buttons
        addEvent(`#exp-back-${this.windowId}`, 'click', () => this.goBack());
        addEvent(`#exp-forward-${this.windowId}`, 'click', () => this.goForward());
        addEvent(`#exp-up-${this.windowId}`, 'click', () => this.goUp());

        // Address bar
        addEvent(`#exp-address-${this.windowId}`, 'keypress', (e) => {
            if (e.key === 'Enter') {
                this.navigateTo(e.target.value);
            }
        });

        // Sidebar items
        content.querySelectorAll('.sidebar-item').forEach(item => {
            item.addEventListener('click', () => {
                const path = item.getAttribute('data-path');
                this.navigateTo(path);
            });
        });

        // Search
        addEvent(`#exp-search-${this.windowId}`, 'input', (e) => {
            this.filterFiles(e.target.value);
        });
    }

    navigateTo(path) {
        this.currentPath = path;
        
        // Update history
        if (this.history[this.historyIndex] !== path) {
            this.history = this.history.slice(0, this.historyIndex + 1);
            this.history.push(path);
            this.historyIndex = this.history.length - 1;
        }

        this.renderFiles();
        this.updateUI();
    }

    goBack() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.currentPath = this.history[this.historyIndex];
            this.renderFiles();
            this.updateUI();
        }
    }

    goForward() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.currentPath = this.history[this.historyIndex];
            this.renderFiles();
            this.updateUI();
        }
    }

    goUp() {
        const parts = this.currentPath.split('/').filter(p => p);
        if (parts.length > 1) {
            parts.pop();
            this.navigateTo(parts.join('/'));
        }
    }

    renderFiles() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const filesContainer = content.querySelector(`#exp-files-${this.windowId}`);
        const items = Win7.listDirectory(this.currentPath);

        if (!items || items.length === 0) {
            filesContainer.innerHTML = '<div style="padding: 20px; color: #666; text-align: center;">This folder is empty</div>';
            return;
        }

        filesContainer.innerHTML = items.map(item => {
            const iconClass = this.getIconClass(item);
            return `
                <div class="file-item ${item.type}" data-name="${item.name}" data-type="${item.type}">
                    <i class="bi ${iconClass}"></i>
                    <span>${item.name}</span>
                </div>
            `;
        }).join('');

        // Attach click events
        filesContainer.querySelectorAll('.file-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (!e.ctrlKey) {
                    filesContainer.querySelectorAll('.file-item').forEach(i => i.classList.remove('selected'));
                }
                item.classList.toggle('selected');
                this.updateSelectedStatus();
            });

            item.addEventListener('dblclick', () => {
                const name = item.getAttribute('data-name');
                const type = item.getAttribute('data-type');
                this.openItem(name, type);
            });

            // Right-click context menu for files/folders
            item.addEventListener('contextmenu', (e) => {
                // Select the item
                filesContainer.querySelectorAll('.file-item').forEach(i => i.classList.remove('selected'));
                item.classList.add('selected');
                this.showFileContextMenu(e, item);
            });
        });

        // Right-click on empty area of files container
        filesContainer.addEventListener('contextmenu', (e) => {
            if (e.target === filesContainer || e.target.closest('.file-item') === null) {
                this.showFolderContextMenu(e);
            }
        });

        // Update status
        content.querySelector(`#exp-status-${this.windowId}`).textContent = `${items.length} items`;
    }

    getIconClass(item) {
        switch (item.type) {
            case 'drive': return 'bi-hdd-fill';
            case 'folder': return 'bi-folder-fill';
            case 'file': return 'bi-file-earmark-text-fill';
            case 'image': return 'bi-file-image-fill';
            case 'music': return 'bi-file-music-fill';
            case 'video': return 'bi-file-play-fill';
            default: return 'bi-file-earmark-fill';
        }
    }

    updateUI() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        // Update address bar
        content.querySelector(`#exp-address-${this.windowId}`).value = this.currentPath;

        // Update nav buttons
        content.querySelector(`#exp-back-${this.windowId}`).disabled = this.historyIndex <= 0;
        content.querySelector(`#exp-forward-${this.windowId}`).disabled = this.historyIndex >= this.history.length - 1;

        // Update window title
        const pathParts = this.currentPath.split('/');
        const title = pathParts[pathParts.length - 1] || 'Computer';
        window.windowManager.setWindowTitle(this.windowId, title);

        // Update sidebar active state
        content.querySelectorAll('.sidebar-item').forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-path') === this.currentPath);
        });
    }

    updateSelectedStatus() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const selected = content.querySelectorAll('.file-item.selected').length;
        const statusEl = content.querySelector(`#exp-selected-${this.windowId}`);
        statusEl.textContent = selected > 0 ? `${selected} item(s) selected` : '';
    }

    filterFiles(query) {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        query = query.toLowerCase();
        content.querySelectorAll('.file-item').forEach(item => {
            const name = item.getAttribute('data-name').toLowerCase();
            item.style.display = name.includes(query) ? 'flex' : 'none';
        });
    }

    // Context menu methods
    showFileContextMenu(e, item) {
        e.preventDefault();
        e.stopPropagation();
        
        this.contextTarget = {
            name: item.getAttribute('data-name'),
            type: item.getAttribute('data-type'),
            element: item
        };

        const menu = document.getElementById('fileContextMenu');
        this.positionContextMenu(menu, e.clientX, e.clientY);
        
        // Update paste availability
        const pasteItem = menu.querySelector('[data-action="paste"]');
        if (pasteItem) {
            pasteItem.style.opacity = this.clipboard ? '1' : '0.5';
            pasteItem.style.pointerEvents = this.clipboard ? 'auto' : 'none';
        }

        this.attachContextMenuEvents(menu);
    }

    showFolderContextMenu(e) {
        e.preventDefault();
        e.stopPropagation();
        
        this.contextTarget = null;

        const menu = document.getElementById('folderContextMenu');
        this.positionContextMenu(menu, e.clientX, e.clientY);
        
        // Update paste availability
        const pasteItem = menu.querySelector('[data-action="paste"]');
        if (pasteItem) {
            pasteItem.style.opacity = this.clipboard ? '1' : '0.5';
            pasteItem.style.pointerEvents = this.clipboard ? 'auto' : 'none';
        }

        this.attachContextMenuEvents(menu);
    }

    positionContextMenu(menu, x, y) {
        // Hide all context menus first
        document.querySelectorAll('.context-menu').forEach(m => m.classList.remove('open'));
        
        menu.style.left = `${x}px`;
        menu.style.top = `${y}px`;
        menu.classList.add('open');

        // Ensure menu stays within viewport
        const rect = menu.getBoundingClientRect();
        if (rect.right > window.innerWidth) {
            menu.style.left = `${x - rect.width}px`;
        }
        if (rect.bottom > window.innerHeight - 48) {
            menu.style.top = `${y - rect.height}px`;
        }
    }

    attachContextMenuEvents(menu) {
        // Remove old listeners by cloning
        const newMenu = menu.cloneNode(true);
        menu.parentNode.replaceChild(newMenu, menu);

        newMenu.querySelectorAll('.context-menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const action = item.getAttribute('data-action');
                this.handleContextAction(action);
                newMenu.classList.remove('open');
            });
        });

        // Close on click outside
        const closeHandler = (e) => {
            if (!newMenu.contains(e.target)) {
                newMenu.classList.remove('open');
                document.removeEventListener('click', closeHandler);
            }
        };
        setTimeout(() => document.addEventListener('click', closeHandler), 0);
    }

    handleContextAction(action) {
        switch (action) {
            case 'open':
                if (this.contextTarget) {
                    this.openItem(this.contextTarget.name, this.contextTarget.type);
                }
                break;
            case 'cut':
                if (this.contextTarget) {
                    this.clipboard = {
                        action: 'cut',
                        items: [this.contextTarget.name],
                        sourcePath: this.currentPath
                    };
                    this.contextTarget.element.style.opacity = '0.5';
                }
                break;
            case 'copy':
                if (this.contextTarget) {
                    this.clipboard = {
                        action: 'copy',
                        items: [this.contextTarget.name],
                        sourcePath: this.currentPath
                    };
                }
                break;
            case 'paste':
                this.pasteItems();
                break;
            case 'rename':
                if (this.contextTarget) {
                    this.renameItem(this.contextTarget.name);
                }
                break;
            case 'delete':
                if (this.contextTarget) {
                    this.deleteItem(this.contextTarget.name);
                }
                break;
            case 'new-folder':
                this.createNewFolder();
                break;
            case 'new-file':
                this.createNewFile();
                break;
            case 'refresh':
                this.renderFiles();
                break;
            case 'properties':
                this.showProperties();
                break;
        }
    }

    openItem(name, type) {
        if (type === 'folder' || type === 'drive') {
            const newPath = `${this.currentPath}/${name}`;
            this.navigateTo(newPath);
        } else if (type === 'file') {
            const filePath = `${this.currentPath}/${name}`;
            const fileContent = Win7.readFile(filePath);
            new Notepad(name, fileContent || '');
        }
    }

    renameItem(oldName) {
        Win7Dialog.prompt('Rename', `Enter new name for "${oldName}":`, oldName, (newName) => {
            if (newName && newName !== oldName) {
                Win7.renameItem(this.currentPath, oldName, newName);
                this.renderFiles();
            }
        });
    }

    deleteItem(name) {
        Win7Dialog.confirm('Delete', `Are you sure you want to delete "${name}"?`, () => {
            Win7.deleteItem(this.currentPath, name);
            this.renderFiles();
        });
    }

    createNewFolder() {
        Win7Dialog.prompt('New Folder', 'Enter folder name:', 'New Folder', (name) => {
            if (name) {
                Win7.createFolder(this.currentPath, name);
                this.renderFiles();
            }
        });
    }

    createNewFile() {
        Win7Dialog.prompt('New File', 'Enter file name:', 'New Text Document.txt', (name) => {
            if (name) {
                Win7.createFile(this.currentPath, name, '');
                this.renderFiles();
            }
        });
    }

    pasteItems() {
        if (!this.clipboard) return;
        
        this.clipboard.items.forEach(itemName => {
            if (this.clipboard.action === 'copy') {
                Win7.copyItem(this.clipboard.sourcePath, this.currentPath, itemName);
            } else if (this.clipboard.action === 'cut') {
                Win7.moveItem(this.clipboard.sourcePath, this.currentPath, itemName);
            }
        });

        if (this.clipboard.action === 'cut') {
            this.clipboard = null;
        }
        
        this.renderFiles();
    }

    showProperties() {
        const name = this.contextTarget ? this.contextTarget.name : this.currentPath.split('/').pop();
        const type = this.contextTarget ? this.contextTarget.type : 'folder';
        
        Win7Dialog.alert('Properties', `
            <strong>Name:</strong> ${name}<br>
            <strong>Type:</strong> ${type}<br>
            <strong>Location:</strong> ${this.currentPath}<br>
            <strong>Size:</strong> --
        `);
    }
}

// Win7 Dialog utility class
class Win7Dialog {
    static prompt(title, message, defaultValue, callback) {
        const overlay = document.getElementById('dialogOverlay');
        const titleEl = document.getElementById('dialogTitle');
        const messageEl = document.getElementById('dialogMessage');
        const input = document.getElementById('dialogInput');
        const okBtn = document.getElementById('dialogOk');
        const cancelBtn = document.getElementById('dialogCancel');
        const closeBtn = document.getElementById('dialogClose');

        titleEl.textContent = title;
        messageEl.textContent = message;
        input.value = defaultValue || '';
        input.style.display = 'block';
        overlay.style.display = 'flex';
        input.focus();
        input.select();

        const cleanup = () => {
            overlay.style.display = 'none';
            okBtn.onclick = null;
            cancelBtn.onclick = null;
            closeBtn.onclick = null;
            input.onkeydown = null;
        };

        okBtn.onclick = () => {
            cleanup();
            callback(input.value);
        };

        cancelBtn.onclick = closeBtn.onclick = () => {
            cleanup();
        };

        input.onkeydown = (e) => {
            if (e.key === 'Enter') {
                cleanup();
                callback(input.value);
            } else if (e.key === 'Escape') {
                cleanup();
            }
        };
    }

    static confirm(title, message, callback) {
        const overlay = document.getElementById('dialogOverlay');
        const titleEl = document.getElementById('dialogTitle');
        const messageEl = document.getElementById('dialogMessage');
        const input = document.getElementById('dialogInput');
        const okBtn = document.getElementById('dialogOk');
        const cancelBtn = document.getElementById('dialogCancel');
        const closeBtn = document.getElementById('dialogClose');

        titleEl.textContent = title;
        messageEl.innerHTML = message;
        input.style.display = 'none';
        overlay.style.display = 'flex';

        const cleanup = () => {
            overlay.style.display = 'none';
            okBtn.onclick = null;
            cancelBtn.onclick = null;
            closeBtn.onclick = null;
        };

        okBtn.onclick = () => {
            cleanup();
            callback();
        };

        cancelBtn.onclick = closeBtn.onclick = cleanup;
    }

    static alert(title, message) {
        const overlay = document.getElementById('dialogOverlay');
        const titleEl = document.getElementById('dialogTitle');
        const messageEl = document.getElementById('dialogMessage');
        const input = document.getElementById('dialogInput');
        const okBtn = document.getElementById('dialogOk');
        const cancelBtn = document.getElementById('dialogCancel');
        const closeBtn = document.getElementById('dialogClose');

        titleEl.textContent = title;
        messageEl.innerHTML = message;
        input.style.display = 'none';
        cancelBtn.style.display = 'none';
        overlay.style.display = 'flex';

        const cleanup = () => {
            overlay.style.display = 'none';
            cancelBtn.style.display = 'inline-block';
            okBtn.onclick = null;
            closeBtn.onclick = null;
        };

        okBtn.onclick = closeBtn.onclick = cleanup;
    }
}

window.FileExplorer = FileExplorer;
window.Win7Dialog = Win7Dialog;
