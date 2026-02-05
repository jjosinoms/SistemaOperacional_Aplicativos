/**
 * Windows 7 Web Simulator - Operating System Core
 * Main OS functionality and state management
 */

class Win7OS {
    constructor() {
        this.processes = [];
        this.processIdCounter = 1000;
        this.systemStartTime = Date.now();
        this.volume = 75;
        this.wallpaper = 'default';
        this.username = 'User';
        
        // File System Simulation
        this.fileSystem = {
            'C:': {
                type: 'drive',
                name: 'Local Disk (C:)',
                children: {
                    'Users': {
                        type: 'folder',
                        children: {
                            'User': {
                                type: 'folder',
                                children: {
                                    'Desktop': { type: 'folder', children: {} },
                                    'Documents': { 
                                        type: 'folder', 
                                        children: {
                                            'readme.txt': { type: 'file', content: 'Welcome to Windows 7 Web Simulator!' },
                                            'notes.txt': { type: 'file', content: 'My notes...' }
                                        }
                                    },
                                    'Downloads': { type: 'folder', children: {} },
                                    'Music': { 
                                        type: 'folder', 
                                        children: {
                                            'song1.mp3': { type: 'music' },
                                            'song2.mp3': { type: 'music' }
                                        }
                                    },
                                    'Pictures': { 
                                        type: 'folder', 
                                        children: {
                                            'wallpaper.jpg': { type: 'image' },
                                            'photo.png': { type: 'image' }
                                        }
                                    },
                                    'Videos': { 
                                        type: 'folder', 
                                        children: {
                                            'video1.mp4': { type: 'video' }
                                        }
                                    }
                                }
                            }
                        }
                    },
                    'Windows': {
                        type: 'folder',
                        children: {
                            'System32': { type: 'folder', children: {} }
                        }
                    },
                    'Program Files': {
                        type: 'folder',
                        children: {
                            'Internet Explorer': { type: 'folder', children: {} },
                            'Windows Media Player': { type: 'folder', children: {} }
                        }
                    }
                }
            },
            'D:': {
                type: 'drive',
                name: 'Data (D:)',
                children: {
                    'Backup': { type: 'folder', children: {} },
                    'Games': { type: 'folder', children: {} }
                }
            }
        };
    }

    // Process Management
    createProcess(name, type) {
        const process = {
            pid: this.processIdCounter++,
            name: name,
            type: type,
            status: 'running',
            cpu: Math.random() * 5,
            memory: Math.random() * 100 + 10,
            startTime: Date.now()
        };
        this.processes.push(process);
        return process;
    }

    killProcess(pid) {
        const index = this.processes.findIndex(p => p.pid === pid);
        if (index !== -1) {
            this.processes.splice(index, 1);
            return true;
        }
        return false;
    }

    getProcesses() {
        // Update random CPU/Memory usage for simulation
        this.processes.forEach(p => {
            if (p.status === 'running') {
                p.cpu = Math.max(0, Math.min(100, p.cpu + (Math.random() - 0.5) * 2));
                p.memory = Math.max(10, Math.min(500, p.memory + (Math.random() - 0.5) * 5));
            }
        });
        return this.processes;
    }

    getSystemStats() {
        const totalCpu = this.processes.reduce((sum, p) => sum + p.cpu, 0);
        const totalMemory = this.processes.reduce((sum, p) => sum + p.memory, 0);
        
        return {
            cpu: Math.min(100, totalCpu),
            memory: {
                used: totalMemory,
                total: 4096,
                percentage: (totalMemory / 4096) * 100
            },
            uptime: Date.now() - this.systemStartTime,
            processCount: this.processes.length
        };
    }

    // File System Methods
    getPath(pathString) {
        const parts = pathString.split(/[/\\]/).filter(p => p);
        let current = this.fileSystem;
        
        for (const part of parts) {
            if (current[part]) {
                current = current[part];
            } else if (current.children && current.children[part]) {
                current = current.children[part];
            } else {
                return null;
            }
        }
        
        return current;
    }

    listDirectory(pathString) {
        const dir = this.getPath(pathString);
        if (!dir) return [];
        
        const items = dir.children || dir;
        return Object.entries(items).map(([name, item]) => ({
            name,
            type: item.type,
            ...item
        }));
    }

    createFolder(path, name) {
        const dir = this.getPath(path);
        if (dir && dir.children) {
            dir.children[name] = { type: 'folder', children: {} };
            return true;
        }
        return false;
    }

    createFile(path, name, content = '') {
        const dir = this.getPath(path);
        if (dir && dir.children) {
            dir.children[name] = { type: 'file', content };
            return true;
        }
        return false;
    }

    readFile(path) {
        const file = this.getPath(path);
        if (file && file.type === 'file') {
            return file.content;
        }
        return null;
    }

    writeFile(path, content) {
        const file = this.getPath(path);
        if (file && file.type === 'file') {
            file.content = content;
            return true;
        }
        return false;
    }

    deleteItem(path, name = null) {
        // Support both deleteItem('C:/folder/file') and deleteItem('C:/folder', 'file')
        if (name === null) {
            const parts = path.split(/[/\\]/).filter(p => p);
            name = parts.pop();
            path = parts.join('/');
        }
        
        const parent = this.getPath(path);
        
        if (parent && parent.children && parent.children[name]) {
            delete parent.children[name];
            return true;
        }
        return false;
    }

    renameItem(path, oldName, newName) {
        const parent = this.getPath(path);
        
        if (parent && parent.children && parent.children[oldName]) {
            parent.children[newName] = parent.children[oldName];
            delete parent.children[oldName];
            return true;
        }
        return false;
    }

    copyItem(sourcePath, destPath, name) {
        const sourceParent = this.getPath(sourcePath);
        const destParent = this.getPath(destPath);
        
        if (sourceParent && sourceParent.children && sourceParent.children[name] &&
            destParent && destParent.children) {
            // Deep clone the item
            destParent.children[name] = JSON.parse(JSON.stringify(sourceParent.children[name]));
            return true;
        }
        return false;
    }

    moveItem(sourcePath, destPath, name) {
        if (this.copyItem(sourcePath, destPath, name)) {
            return this.deleteItem(sourcePath, name);
        }
        return false;
    }

    // System Settings
    setVolume(value) {
        this.volume = Math.max(0, Math.min(100, value));
        return this.volume;
    }

    getVolume() {
        return this.volume;
    }

    setWallpaper(wallpaper) {
        this.wallpaper = wallpaper;
        this.applyWallpaper();
    }

    applyWallpaper() {
        const desktop = document.querySelector('.desktop');
        if (!desktop) return;

        const wallpapers = {
            'default': 'linear-gradient(135deg, #1e5799 0%, #207cca 30%, #2989d8 50%, #207cca 70%, #1e5799 100%)',
            'blue': 'linear-gradient(135deg, #0052D4 0%, #4364F7 50%, #6FB1FC 100%)',
            'green': 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
            'purple': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'dark': 'linear-gradient(135deg, #232526 0%, #414345 100%)',
            'sunset': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
        };

        desktop.style.background = wallpapers[this.wallpaper] || wallpapers['default'];
    }

    // Time formatting
    formatTime(date = new Date()) {
        return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }

    formatDate(date = new Date()) {
        return date.toLocaleDateString('pt-BR');
    }

    formatUptime(ms) {
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) return `${days}d ${hours % 24}h`;
        if (hours > 0) return `${hours}h ${minutes % 60}m`;
        return `${minutes}m ${seconds % 60}s`;
    }

    // Initialize system processes
    initSystemProcesses() {
        const systemProcesses = [
            { name: 'System', type: 'system' },
            { name: 'csrss.exe', type: 'system' },
            { name: 'winlogon.exe', type: 'system' },
            { name: 'services.exe', type: 'system' },
            { name: 'lsass.exe', type: 'system' },
            { name: 'svchost.exe', type: 'system' },
            { name: 'explorer.exe', type: 'system' },
            { name: 'dwm.exe', type: 'system' }
        ];

        systemProcesses.forEach(p => {
            const proc = this.createProcess(p.name, p.type);
            proc.cpu = Math.random() * 2;
            proc.memory = 20 + Math.random() * 50;
        });
    }
}

// Global OS instance
window.Win7 = new Win7OS();
