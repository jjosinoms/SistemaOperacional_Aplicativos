/**
 * Windows 7 Web Simulator - Notepad
 */

class Notepad {
    constructor(filename = 'Untitled', content = '') {
        this.filename = filename;
        this.content = content;
        this.modified = false;
        this.wordWrap = true;

        // First create window with empty content
        this.windowId = window.windowManager.createWindow({
            title: `${this.filename} - Notepad`,
            icon: 'bi-file-earmark-text-fill',
            width: 700,
            height: 500,
            app: 'notepad',
            content: '', // Empty initially
            onClose: () => this.handleClose()
        });

        // Check if window was created successfully
        if (!this.windowId) {
            console.error('Failed to create Notepad window');
            return;
        }

        // Now set content after windowId is assigned
        const windowContent = window.windowManager.getWindowContent(this.windowId);
        if (windowContent) {
            windowContent.innerHTML = this.render();
            
            // Use setTimeout to ensure DOM is fully updated
            setTimeout(() => {
                this.attachEvents();
                if (content) {
                    this.setContent(content);
                }
            }, 0);
        } else {
            console.error('Notepad window content not found');
        }
    }

    render() {
        return `
            <div class="notepad">
                <div class="notepad-menu">
                    <div class="notepad-menu-item" data-action="new">File</div>
                    <div class="notepad-menu-item" data-action="edit">Edit</div>
                    <div class="notepad-menu-item" data-action="format">Format</div>
                    <div class="notepad-menu-item" data-action="view">View</div>
                    <div class="notepad-menu-item" data-action="help">Help</div>
                </div>
                <textarea class="notepad-textarea" id="notepad-text-${this.windowId}" 
                    placeholder="Start typing..." spellcheck="false"></textarea>
                <div class="notepad-statusbar">
                    <span id="notepad-cursor-${this.windowId}">Ln 1, Col 1</span>
                    <span id="notepad-chars-${this.windowId}">0 characters</span>
                </div>
            </div>
        `;
    }

    attachEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('Notepad content not found');
            return;
        }

        const textarea = content.querySelector(`#notepad-text-${this.windowId}`);
        if (!textarea) {
            console.error('Notepad textarea not found');
            return;
        }

        // Text change
        textarea.addEventListener('input', () => {
            this.modified = true;
            this.updateTitle();
            this.updateStatus();
        });

        // Cursor position
        textarea.addEventListener('click', () => this.updateStatus());
        textarea.addEventListener('keyup', () => this.updateStatus());

        // Menu items
        content.querySelectorAll('.notepad-menu-item').forEach(item => {
            item.addEventListener('click', () => {
                const action = item.getAttribute('data-action');
                this.handleMenu(action);
            });
        });

        // Keyboard shortcuts
        textarea.addEventListener('keydown', (e) => {
            if (e.ctrlKey) {
                switch (e.key.toLowerCase()) {
                    case 'n':
                        e.preventDefault();
                        this.newFile();
                        break;
                    case 's':
                        e.preventDefault();
                        this.saveFile();
                        break;
                    case 'o':
                        e.preventDefault();
                        this.openFile();
                        break;
                    case 'a':
                        // Default select all
                        break;
                }
            }
        });
    }

    setContent(text) {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const textarea = content.querySelector(`#notepad-text-${this.windowId}`);
        if (textarea) {
            textarea.value = text;
            this.content = text;
            this.updateStatus();
        }
    }

    getContent() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return '';

        const textarea = content.querySelector(`#notepad-text-${this.windowId}`);
        return textarea ? textarea.value : '';
    }

    updateTitle() {
        const title = this.modified ? `*${this.filename} - Notepad` : `${this.filename} - Notepad`;
        window.windowManager.setWindowTitle(this.windowId, title);
    }

    updateStatus() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const textarea = content.querySelector(`#notepad-text-${this.windowId}`);
        const cursorEl = content.querySelector(`#notepad-cursor-${this.windowId}`);
        const charsEl = content.querySelector(`#notepad-chars-${this.windowId}`);

        if (textarea && cursorEl) {
            const text = textarea.value;
            const pos = textarea.selectionStart;
            
            // Calculate line and column
            const lines = text.substring(0, pos).split('\n');
            const line = lines.length;
            const col = lines[lines.length - 1].length + 1;
            
            cursorEl.textContent = `Ln ${line}, Col ${col}`;
        }

        if (textarea && charsEl) {
            const text = textarea.value;
            const chars = text.length;
            const words = text.trim() ? text.trim().split(/\s+/).length : 0;
            charsEl.textContent = `${chars} characters, ${words} words`;
        }
    }

    handleMenu(action) {
        switch (action) {
            case 'new':
                this.showFileMenu();
                break;
            case 'edit':
                this.showEditMenu();
                break;
            case 'format':
                this.showFormatMenu();
                break;
            case 'view':
                this.showViewMenu();
                break;
            case 'help':
                this.showHelp();
                break;
        }
    }

    showFileMenu() {
        const menu = [
            { label: 'New', action: () => this.newFile(), shortcut: 'Ctrl+N' },
            { label: 'Open...', action: () => this.openFile(), shortcut: 'Ctrl+O' },
            { label: 'Save', action: () => this.saveFile(), shortcut: 'Ctrl+S' },
            { label: 'Save As...', action: () => this.saveAsFile() },
            { divider: true },
            { label: 'Exit', action: () => window.windowManager.closeWindow(this.windowId) }
        ];
        this.showDropdownMenu(menu);
    }

    showEditMenu() {
        const content = window.windowManager.getWindowContent(this.windowId);
        const textarea = content?.querySelector(`#notepad-text-${this.windowId}`);
        
        const menu = [
            { label: 'Undo', action: () => document.execCommand('undo'), shortcut: 'Ctrl+Z' },
            { divider: true },
            { label: 'Cut', action: () => this.cut(), shortcut: 'Ctrl+X' },
            { label: 'Copy', action: () => this.copy(), shortcut: 'Ctrl+C' },
            { label: 'Paste', action: () => this.paste(), shortcut: 'Ctrl+V' },
            { label: 'Delete', action: () => this.deleteSelection() },
            { divider: true },
            { label: 'Select All', action: () => textarea?.select(), shortcut: 'Ctrl+A' },
            { label: 'Time/Date', action: () => this.insertDateTime(), shortcut: 'F5' }
        ];
        this.showDropdownMenu(menu);
    }

    showFormatMenu() {
        const menu = [
            { 
                label: 'Word Wrap', 
                action: () => this.toggleWordWrap(),
                checked: this.wordWrap
            },
            { label: 'Font...', action: () => alert('Font selection not available in this simulation.') }
        ];
        this.showDropdownMenu(menu);
    }

    showViewMenu() {
        const menu = [
            { label: 'Status Bar', action: () => this.toggleStatusBar(), checked: true }
        ];
        this.showDropdownMenu(menu);
    }

    showDropdownMenu(items) {
        // Simple alert-based menu for simulation
        const menuText = items
            .filter(item => !item.divider)
            .map(item => `${item.checked ? '✓ ' : ''}${item.label}${item.shortcut ? ` (${item.shortcut})` : ''}`)
            .join('\n');
        
        const choice = prompt(`Menu:\n${menuText}\n\nEnter option name:`);
        if (choice) {
            const item = items.find(i => i.label?.toLowerCase() === choice.toLowerCase());
            if (item && item.action) {
                item.action();
            }
        }
    }

    newFile() {
        if (this.modified) {
            if (!confirm('Do you want to save changes?')) {
                return;
            }
        }
        this.filename = 'Untitled';
        this.modified = false;
        this.setContent('');
        this.updateTitle();
    }

    openFile() {
        const filename = prompt('Enter file path:', 'C:/Users/User/Documents/readme.txt');
        if (filename) {
            const content = Win7.readFile(filename);
            if (content !== null) {
                this.filename = filename.split('/').pop();
                this.setContent(content);
                this.modified = false;
                this.updateTitle();
            } else {
                alert('File not found.');
            }
        }
    }

    saveFile() {
        if (this.filename === 'Untitled') {
            this.saveAsFile();
        } else {
            const content = this.getContent();
            const path = `C:/Users/User/Documents/${this.filename}`;
            
            if (Win7.writeFile(path, content)) {
                this.modified = false;
                this.updateTitle();
                console.log('File saved:', path);
            } else {
                // Create new file if doesn't exist
                const dirPath = 'C:/Users/User/Documents';
                Win7.createFile(dirPath, this.filename, content);
                this.modified = false;
                this.updateTitle();
            }
        }
    }

    saveAsFile() {
        const filename = prompt('Enter filename:', this.filename);
        if (filename) {
            this.filename = filename;
            this.saveFile();
        }
    }

    cut() {
        document.execCommand('cut');
    }

    copy() {
        document.execCommand('copy');
    }

    async paste() {
        try {
            const text = await navigator.clipboard.readText();
            document.execCommand('insertText', false, text);
        } catch (e) {
            console.log('Paste not available');
        }
    }

    deleteSelection() {
        document.execCommand('delete');
    }

    insertDateTime() {
        const now = new Date();
        const datetime = `${now.toLocaleTimeString()} ${now.toLocaleDateString()}`;
        document.execCommand('insertText', false, datetime);
    }

    toggleWordWrap() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const textarea = content.querySelector(`#notepad-text-${this.windowId}`);
        this.wordWrap = !this.wordWrap;
        
        if (textarea) {
            textarea.style.whiteSpace = this.wordWrap ? 'pre-wrap' : 'pre';
            textarea.style.overflowX = this.wordWrap ? 'hidden' : 'auto';
        }
    }

    toggleStatusBar() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const statusbar = content.querySelector('.notepad-statusbar');
        if (statusbar) {
            statusbar.style.display = statusbar.style.display === 'none' ? 'flex' : 'none';
        }
    }

    showHelp() {
        alert('Notepad - Windows 7 Web Simulator\n\nKeyboard shortcuts:\nCtrl+N: New file\nCtrl+O: Open file\nCtrl+S: Save file\nCtrl+A: Select all\nF5: Insert time/date');
    }

    handleClose() {
        if (this.modified) {
            return confirm('Do you want to save changes before closing?');
        }
        return true;
    }
}

window.Notepad = Notepad;
