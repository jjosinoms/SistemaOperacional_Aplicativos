/**
 * Windows 7 Web Simulator - Command Prompt (Terminal)
 */

class Terminal {
    constructor() {
        this.currentPath = 'C:\\Users\\User';
        this.commandHistory = [];
        this.historyIndex = -1;
        this.commands = this.getCommands();

        // First create window with empty content
        this.windowId = window.windowManager.createWindow({
            title: 'Command Prompt',
            icon: 'bi-terminal-fill',
            width: 800,
            height: 500,
            app: 'terminal',
            content: '' // Empty initially
        });

        // Check if window was created successfully
        if (!this.windowId) {
            console.error('Failed to create Terminal window');
            return;
        }

        // Now set content after windowId is assigned
        const windowContent = window.windowManager.getWindowContent(this.windowId);
        if (windowContent) {
            windowContent.innerHTML = this.render();
            
            // Use setTimeout to ensure DOM is fully updated
            setTimeout(() => {
                this.attachEvents();
                this.printWelcome();
            }, 0);
        } else {
            console.error('Terminal window content not found');
        }
    }

    render() {
        return `
            <div class="terminal">
                <div class="terminal-content" id="terminal-output-${this.windowId}"></div>
                <div class="terminal-input-line" style="padding: 0 10px 10px;">
                    <span class="terminal-prompt" id="terminal-prompt-${this.windowId}">${this.currentPath}></span>
                    <input type="text" class="terminal-input" id="terminal-input-${this.windowId}" autofocus>
                </div>
            </div>
        `;
    }

    getCommands() {
        return {
            'help': {
                description: 'Displays list of commands',
                execute: () => this.cmdHelp()
            },
            'cls': {
                description: 'Clears the screen',
                execute: () => this.cmdCls()
            },
            'clear': {
                description: 'Clears the screen',
                execute: () => this.cmdCls()
            },
            'dir': {
                description: 'Displays a list of files and subdirectories',
                execute: (args) => this.cmdDir(args)
            },
            'cd': {
                description: 'Changes the current directory',
                execute: (args) => this.cmdCd(args)
            },
            'mkdir': {
                description: 'Creates a directory',
                execute: (args) => this.cmdMkdir(args)
            },
            'echo': {
                description: 'Displays messages',
                execute: (args) => this.cmdEcho(args)
            },
            'type': {
                description: 'Displays the contents of a text file',
                execute: (args) => this.cmdType(args)
            },
            'date': {
                description: 'Displays or sets the date',
                execute: () => this.cmdDate()
            },
            'time': {
                description: 'Displays or sets the system time',
                execute: () => this.cmdTime()
            },
            'ver': {
                description: 'Displays the Windows version',
                execute: () => this.cmdVer()
            },
            'systeminfo': {
                description: 'Displays detailed configuration information',
                execute: () => this.cmdSysteminfo()
            },
            'tasklist': {
                description: 'Displays all currently running tasks',
                execute: () => this.cmdTasklist()
            },
            'taskkill': {
                description: 'Kill or stop a running process',
                execute: (args) => this.cmdTaskkill(args)
            },
            'ipconfig': {
                description: 'Displays IP configuration',
                execute: () => this.cmdIpconfig()
            },
            'ping': {
                description: 'Sends ICMP packets to network host',
                execute: (args) => this.cmdPing(args)
            },
            'calc': {
                description: 'Opens Calculator',
                execute: () => { new Calculator(); return 'Opening Calculator...'; }
            },
            'notepad': {
                description: 'Opens Notepad',
                execute: () => { new Notepad(); return 'Opening Notepad...'; }
            },
            'explorer': {
                description: 'Opens File Explorer',
                execute: () => { new FileExplorer(); return 'Opening Windows Explorer...'; }
            },
            'exit': {
                description: 'Closes the command prompt',
                execute: () => { window.windowManager.closeWindow(this.windowId); return ''; }
            },
            'color': {
                description: 'Sets the console colors',
                execute: (args) => this.cmdColor(args)
            },
            'title': {
                description: 'Sets the window title',
                execute: (args) => this.cmdTitle(args)
            },
            // Linux commands
            'ls': {
                description: 'List directory contents',
                execute: (args) => this.cmdLs(args)
            },
            'cat': {
                description: 'Display file contents',
                execute: (args) => this.cmdCat(args)
            },
            'pwd': {
                description: 'Print working directory',
                execute: () => this.cmdPwd()
            },
            'touch': {
                description: 'Create empty file',
                execute: (args) => this.cmdTouch(args)
            },
            'rm': {
                description: 'Remove files or directories',
                execute: (args) => this.cmdRm(args)
            },
            'cp': {
                description: 'Copy files',
                execute: (args) => this.cmdCp(args)
            },
            'mv': {
                description: 'Move or rename files',
                execute: (args) => this.cmdMv(args)
            },
            'nano': {
                description: 'Edit file in text editor',
                execute: (args) => this.cmdNano(args)
            },
            'whoami': {
                description: 'Display current user',
                execute: () => this.cmdWhoami()
            },
            'uname': {
                description: 'Display system information',
                execute: (args) => this.cmdUname(args)
            },
            'head': {
                description: 'Output first part of file',
                execute: (args) => this.cmdHead(args)
            },
            'tail': {
                description: 'Output last part of file',
                execute: (args) => this.cmdTail(args)
            },
            'grep': {
                description: 'Search for pattern in file',
                execute: (args) => this.cmdGrep(args)
            },
            'wc': {
                description: 'Word, line, character count',
                execute: (args) => this.cmdWc(args)
            },
            'man': {
                description: 'Display manual for command',
                execute: (args) => this.cmdMan(args)
            },
            'history': {
                description: 'Display command history',
                execute: () => this.cmdHistory()
            },
            'hostname': {
                description: 'Display hostname',
                execute: () => 'WEB-SIMULATOR'
            },
            'uptime': {
                description: 'Display system uptime',
                execute: () => this.cmdUptime()
            },
            'df': {
                description: 'Display disk space',
                execute: () => this.cmdDf()
            },
            'free': {
                description: 'Display memory usage',
                execute: () => this.cmdFree()
            },
            'ps': {
                description: 'Display processes',
                execute: () => this.cmdPs()
            },
            'kill': {
                description: 'Kill process by PID',
                execute: (args) => this.cmdKill(args)
            },
            'tree': {
                description: 'Display directory tree',
                execute: (args) => this.cmdTree(args)
            }
        };
    }

    attachEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('Terminal content not found');
            return;
        }

        const input = content.querySelector(`#terminal-input-${this.windowId}`);
        const output = content.querySelector(`#terminal-output-${this.windowId}`);

        if (!input || !output) {
            console.error('Terminal input/output not found');
            return;
        }

        // Focus input when clicking anywhere in terminal
        content.addEventListener('click', () => {
            input.focus();
        });

        // Command input
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = input.value;
                this.executeCommand(command);
                input.value = '';
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                this.navigateHistory(-1, input);
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.navigateHistory(1, input);
            } else if (e.key === 'Tab') {
                e.preventDefault();
                this.autocomplete(input);
            }
        });
    }

    printWelcome() {
        this.print('Microsoft Windows [Version 7.1.7601]', 'output');
        this.print('(c) 2024 Web Simulator. All rights reserved.', 'output');
        this.print('', 'output');
        this.print('Type "help" for a list of commands.', 'output');
        this.print('', 'output');
    }

    print(text, type = 'output') {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const output = content.querySelector(`#terminal-output-${this.windowId}`);
        const line = document.createElement('div');
        line.className = `terminal-line ${type}`;
        line.textContent = text;
        output.appendChild(line);

        // Scroll to bottom
        output.scrollTop = output.scrollHeight;
    }

    printHTML(html) {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const output = content.querySelector(`#terminal-output-${this.windowId}`);
        const line = document.createElement('div');
        line.className = 'terminal-line output';
        line.innerHTML = html;
        output.appendChild(line);

        output.scrollTop = output.scrollHeight;
    }

    executeCommand(commandLine) {
        // Print command with prompt
        this.print(`${this.currentPath}>${commandLine}`, 'command');

        if (!commandLine.trim()) {
            return;
        }

        // Add to history
        this.commandHistory.push(commandLine);
        this.historyIndex = this.commandHistory.length;

        // Parse command
        const parts = commandLine.trim().split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        // Execute command
        if (this.commands[cmd]) {
            try {
                const result = this.commands[cmd].execute(args);
                if (result) {
                    this.print(result, 'output');
                }
            } catch (error) {
                this.print(`Error: ${error.message}`, 'error');
            }
        } else {
            this.print(`'${cmd}' is not recognized as an internal or external command,`, 'error');
            this.print('operable program or batch file.', 'error');
        }

        this.print('', 'output');
    }

    navigateHistory(direction, input) {
        if (this.commandHistory.length === 0) return;

        this.historyIndex += direction;
        
        if (this.historyIndex < 0) {
            this.historyIndex = 0;
        } else if (this.historyIndex >= this.commandHistory.length) {
            this.historyIndex = this.commandHistory.length;
            input.value = '';
            return;
        }

        input.value = this.commandHistory[this.historyIndex] || '';
    }

    autocomplete(input) {
        const value = input.value.toLowerCase();
        const matches = Object.keys(this.commands).filter(cmd => cmd.startsWith(value));
        
        if (matches.length === 1) {
            input.value = matches[0];
        } else if (matches.length > 1) {
            this.print(`${this.currentPath}>${input.value}`, 'command');
            this.print(matches.join('  '), 'output');
        }
    }

    updatePrompt() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const prompt = content.querySelector(`#terminal-prompt-${this.windowId}`);
        if (prompt) {
            prompt.textContent = `${this.currentPath}>`;
        }
    }

    // Command implementations
    cmdHelp() {
        let output = 'Available commands:\n\n';
        for (const [cmd, info] of Object.entries(this.commands)) {
            output += `  ${cmd.padEnd(15)} ${info.description}\n`;
        }
        return output;
    }

    cmdCls() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const output = content.querySelector(`#terminal-output-${this.windowId}`);
        output.innerHTML = '';
        return '';
    }

    cmdDir(args) {
        const path = args[0] || this.currentPath.replace(/\\/g, '/');
        const items = Win7.listDirectory(path);

        if (!items || items.length === 0) {
            return 'File Not Found';
        }

        let output = ` Directory of ${this.currentPath}\n\n`;
        
        items.forEach(item => {
            const date = new Date().toLocaleDateString();
            const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const type = item.type === 'folder' ? '<DIR>' : '     ';
            const size = item.type === 'folder' ? '' : '          0';
            output += `${date}  ${time}    ${type} ${size} ${item.name}\n`;
        });

        output += `               ${items.length} File(s)`;
        return output;
    }

    cmdCd(args) {
        if (!args[0]) {
            return this.currentPath;
        }

        let newPath = args[0];

        if (newPath === '..') {
            const parts = this.currentPath.split('\\');
            if (parts.length > 1) {
                parts.pop();
                this.currentPath = parts.join('\\') || 'C:';
            }
        } else if (newPath === '\\' || newPath === '/') {
            this.currentPath = 'C:';
        } else {
            // Convert to file system path format
            const fsPath = (this.currentPath + '\\' + newPath).replace(/\\/g, '/');
            const dir = Win7.getPath(fsPath);
            
            if (dir && (dir.type === 'folder' || dir.type === 'drive' || dir.children)) {
                this.currentPath = this.currentPath + '\\' + newPath;
            } else {
                return `The system cannot find the path specified.`;
            }
        }

        this.updatePrompt();
        return '';
    }

    cmdMkdir(args) {
        if (!args[0]) {
            return 'The syntax of the command is incorrect.';
        }

        const path = this.currentPath.replace(/\\/g, '/');
        if (Win7.createFolder(path, args[0])) {
            return '';
        }
        return 'A subdirectory or file already exists.';
    }

    cmdEcho(args) {
        return args.join(' ');
    }

    cmdType(args) {
        if (!args[0]) {
            return 'The syntax of the command is incorrect.';
        }

        const filePath = this.currentPath.replace(/\\/g, '/') + '/' + args[0];
        const content = Win7.readFile(filePath);

        if (content !== null) {
            return content;
        }
        return 'The system cannot find the file specified.';
    }

    cmdDate() {
        return `The current date is: ${new Date().toLocaleDateString()}`;
    }

    cmdTime() {
        return `The current time is: ${new Date().toLocaleTimeString()}`;
    }

    cmdVer() {
        return 'Microsoft Windows [Version 7.1.7601]';
    }

    cmdSysteminfo() {
        const stats = Win7.getSystemStats();
        return `
Host Name:                 WEB-SIMULATOR
OS Name:                   Windows 7 Web Simulator
OS Version:                7.1.7601 Build 7601
System Type:               Web-based Simulation
Total Physical Memory:     ${stats.memory.total} MB
Available Physical Memory: ${(stats.memory.total - stats.memory.used).toFixed(0)} MB
Processor(s):              1 Processor(s) Installed.
                           Virtual CPU @ 2.4GHz
System Up Time:            ${Win7.formatUptime(stats.uptime)}
`;
    }

    cmdTasklist() {
        const processes = Win7.getProcesses();
        let output = '\nImage Name                     PID Session Name        Mem Usage\n';
        output += '========================= ======== ================ ============\n';

        processes.forEach(p => {
            const name = p.name.padEnd(25);
            const pid = p.pid.toString().padStart(8);
            const session = 'Console'.padEnd(16);
            const mem = `${p.memory.toFixed(0)} K`.padStart(12);
            output += `${name} ${pid} ${session} ${mem}\n`;
        });

        return output;
    }

    cmdTaskkill(args) {
        if (!args[0] || args[0].toLowerCase() !== '/pid' || !args[1]) {
            return 'ERROR: Invalid syntax. Usage: taskkill /PID <pid>';
        }

        const pid = parseInt(args[1]);
        const process = Win7.getProcesses().find(p => p.pid === pid);

        if (!process) {
            return `ERROR: The process "${pid}" not found.`;
        }

        if (process.type === 'system') {
            return 'ERROR: The process cannot be terminated.';
        }

        Win7.killProcess(pid);
        return `SUCCESS: The process with PID ${pid} has been terminated.`;
    }

    cmdIpconfig() {
        return `
Windows IP Configuration

Ethernet adapter Local Area Connection:

   Connection-specific DNS Suffix  . : localdomain
   IPv4 Address. . . . . . . . . . . : 192.168.1.100
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1
`;
    }

    cmdPing(args) {
        if (!args[0]) {
            return 'Usage: ping <hostname>';
        }

        const host = args[0];
        return `
Pinging ${host} with 32 bytes of data:
Reply from ${host}: bytes=32 time<1ms TTL=128
Reply from ${host}: bytes=32 time<1ms TTL=128
Reply from ${host}: bytes=32 time<1ms TTL=128
Reply from ${host}: bytes=32 time<1ms TTL=128

Ping statistics for ${host}:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 0ms, Maximum = 0ms, Average = 0ms
`;
    }

    cmdColor(args) {
        // In a real implementation, this would change terminal colors
        return 'Color scheme updated (simulation only).';
    }

    cmdTitle(args) {
        const title = args.join(' ') || 'Command Prompt';
        window.windowManager.setWindowTitle(this.windowId, title);
        return '';
    }

    // Linux command implementations
    cmdLs(args) {
        const showAll = args.includes('-a') || args.includes('-la') || args.includes('-al');
        const longFormat = args.includes('-l') || args.includes('-la') || args.includes('-al');
        
        const path = args.filter(a => !a.startsWith('-'))[0] || this.currentPath.replace(/\\/g, '/');
        const items = Win7.listDirectory(path);

        if (!items || items.length === 0) {
            return '';
        }

        if (longFormat) {
            let output = `total ${items.length}\n`;
            items.forEach(item => {
                const type = item.type === 'folder' || item.type === 'drive' ? 'd' : '-';
                const perms = type + 'rwxr-xr-x';
                const size = item.type === 'file' ? (item.content?.length || 0).toString().padStart(8) : '    4096';
                const date = 'Feb  5 12:00';
                const color = item.type === 'folder' || item.type === 'drive' ? '\x1b[34m' : '';
                output += `${perms}  1 user user ${size} ${date} ${item.name}\n`;
            });
            return output;
        } else {
            return items.map(item => item.name).join('  ');
        }
    }

    cmdCat(args) {
        if (!args[0]) {
            return 'cat: missing operand';
        }

        const filePath = this.currentPath.replace(/\\/g, '/') + '/' + args[0];
        const content = Win7.readFile(filePath);

        if (content !== null) {
            return content;
        }
        return `cat: ${args[0]}: No such file or directory`;
    }

    cmdPwd() {
        return this.currentPath.replace(/\\/g, '/');
    }

    cmdTouch(args) {
        if (!args[0]) {
            return 'touch: missing file operand';
        }

        const path = this.currentPath.replace(/\\/g, '/');
        if (Win7.createFile(path, args[0], '')) {
            return '';
        }
        return `touch: cannot create '${args[0]}'`;
    }

    cmdRm(args) {
        const recursive = args.includes('-r') || args.includes('-rf') || args.includes('-R');
        const force = args.includes('-f') || args.includes('-rf');
        const target = args.filter(a => !a.startsWith('-'))[0];

        if (!target) {
            return 'rm: missing operand';
        }

        const path = this.currentPath.replace(/\\/g, '/');
        if (Win7.deleteItem(path, target)) {
            return '';
        }
        return `rm: cannot remove '${target}': No such file or directory`;
    }

    cmdCp(args) {
        if (args.length < 2) {
            return 'cp: missing destination file operand';
        }

        const source = args[0];
        const dest = args[1];
        const path = this.currentPath.replace(/\\/g, '/');

        if (Win7.copyItem(path, path, source)) {
            Win7.renameItem(path, source, dest);
            return '';
        }
        return `cp: cannot copy '${source}'`;
    }

    cmdMv(args) {
        if (args.length < 2) {
            return 'mv: missing destination file operand';
        }

        const source = args[0];
        const dest = args[1];
        const path = this.currentPath.replace(/\\/g, '/');

        if (Win7.renameItem(path, source, dest)) {
            return '';
        }
        return `mv: cannot move '${source}' to '${dest}'`;
    }

    cmdNano(args) {
        const filename = args[0] || 'untitled.txt';
        const filePath = this.currentPath.replace(/\\/g, '/') + '/' + filename;
        let content = Win7.readFile(filePath) || '';
        
        new Notepad(filename, content);
        return `Opening ${filename} in editor...`;
    }

    cmdWhoami() {
        return Win7.username || 'user';
    }

    cmdUname(args) {
        if (args.includes('-a')) {
            return 'Windows7-Web 7.1.7601 WEB-SIMULATOR x86_64 JavaScript/Browser';
        }
        if (args.includes('-r')) {
            return '7.1.7601';
        }
        if (args.includes('-n')) {
            return 'WEB-SIMULATOR';
        }
        return 'Windows7-Web';
    }

    cmdHead(args) {
        let lines = 10;
        let filename = null;

        for (let i = 0; i < args.length; i++) {
            if (args[i] === '-n' && args[i + 1]) {
                lines = parseInt(args[i + 1]);
                i++;
            } else if (!args[i].startsWith('-')) {
                filename = args[i];
            }
        }

        if (!filename) {
            return 'head: missing file operand';
        }

        const filePath = this.currentPath.replace(/\\/g, '/') + '/' + filename;
        const content = Win7.readFile(filePath);

        if (content !== null) {
            return content.split('\n').slice(0, lines).join('\n');
        }
        return `head: cannot open '${filename}': No such file or directory`;
    }

    cmdTail(args) {
        let lines = 10;
        let filename = null;

        for (let i = 0; i < args.length; i++) {
            if (args[i] === '-n' && args[i + 1]) {
                lines = parseInt(args[i + 1]);
                i++;
            } else if (!args[i].startsWith('-')) {
                filename = args[i];
            }
        }

        if (!filename) {
            return 'tail: missing file operand';
        }

        const filePath = this.currentPath.replace(/\\/g, '/') + '/' + filename;
        const content = Win7.readFile(filePath);

        if (content !== null) {
            const allLines = content.split('\n');
            return allLines.slice(-lines).join('\n');
        }
        return `tail: cannot open '${filename}': No such file or directory`;
    }

    cmdGrep(args) {
        if (args.length < 2) {
            return 'Usage: grep <pattern> <filename>';
        }

        const pattern = args[0];
        const filename = args[1];
        const filePath = this.currentPath.replace(/\\/g, '/') + '/' + filename;
        const content = Win7.readFile(filePath);

        if (content !== null) {
            const regex = new RegExp(pattern, 'gi');
            const matches = content.split('\n').filter(line => regex.test(line));
            return matches.length > 0 ? matches.join('\n') : '';
        }
        return `grep: ${filename}: No such file or directory`;
    }

    cmdWc(args) {
        const filename = args.filter(a => !a.startsWith('-'))[0];

        if (!filename) {
            return 'wc: missing file operand';
        }

        const filePath = this.currentPath.replace(/\\/g, '/') + '/' + filename;
        const content = Win7.readFile(filePath);

        if (content !== null) {
            const lines = content.split('\n').length;
            const words = content.split(/\s+/).filter(w => w).length;
            const chars = content.length;
            return `  ${lines}  ${words} ${chars} ${filename}`;
        }
        return `wc: ${filename}: No such file or directory`;
    }

    cmdMan(args) {
        if (!args[0]) {
            return 'What manual page do you want?';
        }

        const cmd = args[0].toLowerCase();
        const manPages = {
            'ls': 'ls - list directory contents\n\nUsage: ls [-la] [directory]\n\nOptions:\n  -l  long listing format\n  -a  show hidden files',
            'cat': 'cat - concatenate and print files\n\nUsage: cat <filename>\n\nDisplay contents of file.',
            'cd': 'cd - change directory\n\nUsage: cd <directory>\n\nChange the current working directory.',
            'pwd': 'pwd - print working directory\n\nUsage: pwd\n\nPrint the full pathname of the current working directory.',
            'rm': 'rm - remove files or directories\n\nUsage: rm [-rf] <file>\n\nOptions:\n  -r  recursive\n  -f  force',
            'cp': 'cp - copy files\n\nUsage: cp <source> <dest>\n\nCopy source file to destination.',
            'mv': 'mv - move (rename) files\n\nUsage: mv <source> <dest>\n\nMove or rename source to destination.',
            'touch': 'touch - create empty file\n\nUsage: touch <filename>\n\nCreate an empty file.',
            'nano': 'nano - text editor\n\nUsage: nano <filename>\n\nOpen file in graphical text editor.',
            'grep': 'grep - search for pattern\n\nUsage: grep <pattern> <filename>\n\nSearch for pattern in file.',
            'head': 'head - output first part of file\n\nUsage: head [-n lines] <filename>\n\nOutput the first N lines.',
            'tail': 'tail - output last part of file\n\nUsage: tail [-n lines] <filename>\n\nOutput the last N lines.',
            'mkdir': 'mkdir - make directories\n\nUsage: mkdir <directory>\n\nCreate a new directory.',
            'clear': 'clear - clear terminal screen\n\nUsage: clear\n\nClear all output from terminal.',
            'echo': 'echo - display text\n\nUsage: echo <text>\n\nDisplay the text to terminal.',
            'whoami': 'whoami - print effective user name\n\nUsage: whoami\n\nPrint the current user name.',
            'uname': 'uname - print system information\n\nUsage: uname [-a|-r|-n]\n\nOptions:\n  -a  all information\n  -r  kernel release\n  -n  hostname'
        };

        return manPages[cmd] || `No manual entry for ${cmd}`;
    }

    cmdHistory() {
        return this.commandHistory.map((cmd, i) => `  ${(i + 1).toString().padStart(3)}  ${cmd}`).join('\n');
    }

    cmdUptime() {
        const stats = Win7.getSystemStats();
        const uptime = Win7.formatUptime(stats.uptime);
        return ` ${new Date().toLocaleTimeString()} up ${uptime}, 1 user`;
    }

    cmdDf() {
        return `Filesystem      Size  Used Avail Use% Mounted on
C:              100G   25G   75G  25% /
D:               50G   10G   40G  20% /mnt/d`;
    }

    cmdFree() {
        const stats = Win7.getSystemStats();
        return `              total        used        free
Mem:          ${stats.memory.total}         ${stats.memory.used}         ${stats.memory.total - stats.memory.used}
Swap:         2048          0         2048`;
    }

    cmdPs() {
        const processes = Win7.getProcesses();
        let output = '  PID TTY          TIME CMD\n';
        processes.forEach(p => {
            output += `${p.pid.toString().padStart(5)} pts/0    00:00:00 ${p.name}\n`;
        });
        return output;
    }

    cmdKill(args) {
        if (!args[0]) {
            return 'kill: usage: kill <pid>';
        }

        const pid = parseInt(args[0]);
        const process = Win7.getProcesses().find(p => p.pid === pid);

        if (!process) {
            return `kill: (${pid}) - No such process`;
        }

        if (process.type === 'system') {
            return `kill: (${pid}) - Operation not permitted`;
        }

        Win7.killProcess(pid);
        return '';
    }

    cmdTree(args) {
        const path = args[0] || this.currentPath.replace(/\\/g, '/');
        return this.buildTree(path, '', true);
    }

    buildTree(path, prefix, isLast) {
        const items = Win7.listDirectory(path);
        if (!items) return path.split('/').pop() || path;

        let output = (path.split('/').pop() || path) + '\n';
        
        items.forEach((item, index) => {
            const isLastItem = index === items.length - 1;
            const connector = isLastItem ? '└── ' : '├── ';
            const newPrefix = prefix + (isLastItem ? '    ' : '│   ');
            
            output += prefix + connector + item.name;
            
            if (item.type === 'folder') {
                const subItems = Win7.listDirectory(path + '/' + item.name);
                if (subItems && subItems.length > 0) {
                    output += '\n';
                    subItems.forEach((subItem, subIndex) => {
                        const subIsLast = subIndex === subItems.length - 1;
                        const subConnector = subIsLast ? '└── ' : '├── ';
                        output += newPrefix + subConnector + subItem.name + '\n';
                    });
                } else {
                    output += '\n';
                }
            } else {
                output += '\n';
            }
        });
        
        return output.trimEnd();
    }
}

window.Terminal = Terminal;
