/**
 * Windows 7 Web Simulator - Task Manager
 */

class TaskManager {
    constructor() {
        this.currentTab = 'processes';
        this.sortColumn = 'name';
        this.sortAsc = true;
        this.selectedProcess = null;
        this.updateInterval = null;

        // First create window with empty content
        this.windowId = window.windowManager.createWindow({
            title: 'Windows Task Manager',
            icon: 'bi-activity',
            width: 700,
            height: 500,
            app: 'task-manager',
            content: '', // Empty initially
            onClose: () => this.cleanup()
        });

        // Check if window was created successfully
        if (!this.windowId) {
            console.error('Failed to create Task Manager window');
            return;
        }

        // Now set content after windowId is assigned
        const windowContent = window.windowManager.getWindowContent(this.windowId);
        if (windowContent) {
            windowContent.innerHTML = this.render();
            
            // Use setTimeout to ensure DOM is fully updated
            setTimeout(() => {
                this.attachEvents();
                this.startUpdates();
            }, 0);
        } else {
            console.error('Task Manager window content not found');
        }
    }

    render() {
        return `
            <div class="task-manager">
                <div class="task-manager-tabs">
                    <button class="task-tab active" data-tab="processes">Processes</button>
                    <button class="task-tab" data-tab="performance">Performance</button>
                    <button class="task-tab" data-tab="services">Services</button>
                </div>
                <div class="task-manager-content" id="tm-content-${this.windowId}">
                    ${this.renderProcessesTab()}
                </div>
                <div class="task-manager-footer">
                    <div class="system-stats">
                        <div class="stat-item">
                            <span>CPU:</span>
                            <div class="stat-bar">
                                <div class="stat-bar-fill" id="tm-cpu-bar-${this.windowId}" style="width: 0%"></div>
                            </div>
                            <span id="tm-cpu-value-${this.windowId}">0%</span>
                        </div>
                        <div class="stat-item">
                            <span>Memory:</span>
                            <div class="stat-bar">
                                <div class="stat-bar-fill" id="tm-mem-bar-${this.windowId}" style="width: 0%"></div>
                            </div>
                            <span id="tm-mem-value-${this.windowId}">0%</span>
                        </div>
                        <div class="stat-item">
                            <span>Processes:</span>
                            <span id="tm-proc-count-${this.windowId}">0</span>
                        </div>
                    </div>
                    <div>
                        <button class="btn danger" id="tm-end-task-${this.windowId}">End Task</button>
                    </div>
                </div>
            </div>
        `;
    }

    renderProcessesTab() {
        return `
            <table class="process-list">
                <thead>
                    <tr>
                        <th data-sort="name" style="width: 40%">Name</th>
                        <th data-sort="pid" style="width: 15%">PID</th>
                        <th data-sort="cpu" style="width: 15%">CPU</th>
                        <th data-sort="memory" style="width: 20%">Memory</th>
                        <th data-sort="status" style="width: 10%">Status</th>
                    </tr>
                </thead>
                <tbody id="tm-processes-${this.windowId}">
                </tbody>
            </table>
        `;
    }

    renderPerformanceTab() {
        const stats = Win7.getSystemStats();
        return `
            <div class="performance-view">
                <div class="performance-chart">
                    <h4>CPU Usage</h4>
                    <div class="chart-area">
                        <div class="chart-grid"></div>
                        <canvas id="tm-cpu-chart-${this.windowId}" width="300" height="100"></canvas>
                    </div>
                    <div class="chart-value" id="tm-cpu-perf-${this.windowId}">${stats.cpu.toFixed(1)}%</div>
                </div>
                <div class="performance-chart">
                    <h4>Memory Usage</h4>
                    <div class="chart-area">
                        <div class="chart-grid"></div>
                        <canvas id="tm-mem-chart-${this.windowId}" width="300" height="100"></canvas>
                    </div>
                    <div class="chart-value" id="tm-mem-perf-${this.windowId}">${stats.memory.percentage.toFixed(1)}%</div>
                </div>
                <div class="performance-chart" style="grid-column: span 2;">
                    <h4>System Information</h4>
                    <div style="padding: 10px;">
                        <p><strong>Processes:</strong> <span id="tm-proc-perf-${this.windowId}">${stats.processCount}</span></p>
                        <p><strong>Uptime:</strong> <span id="tm-uptime-${this.windowId}">${Win7.formatUptime(stats.uptime)}</span></p>
                        <p><strong>Physical Memory:</strong> ${stats.memory.used.toFixed(0)} MB / ${stats.memory.total} MB</p>
                    </div>
                </div>
            </div>
        `;
    }

    renderServicesTab() {
        return `
            <div style="padding: 20px; text-align: center; color: #666;">
                <i class="bi bi-gear" style="font-size: 48px; margin-bottom: 15px; display: block;"></i>
                <p>Services management is not available in this simulation.</p>
            </div>
        `;
    }

    attachEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('Task Manager content not found');
            return;
        }

        // Tab switching
        content.querySelectorAll('.task-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                content.querySelectorAll('.task-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.currentTab = tab.getAttribute('data-tab');
                this.renderTab();
            });
        });

        // End task button
        const endTaskBtn = content.querySelector(`#tm-end-task-${this.windowId}`);
        if (endTaskBtn) {
            endTaskBtn.addEventListener('click', () => {
                this.endSelectedTask();
            });
        }

        // Initial table events
        this.attachTableEvents();
    }

    attachTableEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        // Sort headers
        content.querySelectorAll('.process-list th[data-sort]').forEach(th => {
            th.addEventListener('click', () => {
                const column = th.getAttribute('data-sort');
                if (this.sortColumn === column) {
                    this.sortAsc = !this.sortAsc;
                } else {
                    this.sortColumn = column;
                    this.sortAsc = true;
                }
                this.updateProcessList();
            });
        });
    }

    renderTab() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const tabContent = content.querySelector(`#tm-content-${this.windowId}`);

        switch (this.currentTab) {
            case 'processes':
                tabContent.innerHTML = this.renderProcessesTab();
                this.attachTableEvents();
                this.updateProcessList();
                break;
            case 'performance':
                tabContent.innerHTML = this.renderPerformanceTab();
                this.initCharts();
                break;
            case 'services':
                tabContent.innerHTML = this.renderServicesTab();
                break;
        }
    }

    startUpdates() {
        this.updateInterval = setInterval(() => {
            this.update();
        }, 1000);
    }

    update() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const stats = Win7.getSystemStats();

        // Update footer stats
        const cpuBar = content.querySelector(`#tm-cpu-bar-${this.windowId}`);
        const memBar = content.querySelector(`#tm-mem-bar-${this.windowId}`);
        const cpuValue = content.querySelector(`#tm-cpu-value-${this.windowId}`);
        const memValue = content.querySelector(`#tm-mem-value-${this.windowId}`);
        const procCount = content.querySelector(`#tm-proc-count-${this.windowId}`);

        if (cpuBar) {
            cpuBar.style.width = `${stats.cpu}%`;
            cpuBar.className = `stat-bar-fill ${stats.cpu > 80 ? 'danger' : stats.cpu > 50 ? 'warning' : ''}`;
        }
        if (memBar) {
            memBar.style.width = `${stats.memory.percentage}%`;
            memBar.className = `stat-bar-fill ${stats.memory.percentage > 80 ? 'danger' : stats.memory.percentage > 50 ? 'warning' : ''}`;
        }
        if (cpuValue) cpuValue.textContent = `${stats.cpu.toFixed(0)}%`;
        if (memValue) memValue.textContent = `${stats.memory.percentage.toFixed(0)}%`;
        if (procCount) procCount.textContent = stats.processCount;

        // Update current tab
        if (this.currentTab === 'processes') {
            this.updateProcessList();
        } else if (this.currentTab === 'performance') {
            this.updatePerformance();
        }
    }

    updateProcessList() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const tbody = content.querySelector(`#tm-processes-${this.windowId}`);
        if (!tbody) return;

        let processes = Win7.getProcesses();

        // Sort
        processes.sort((a, b) => {
            let valA = a[this.sortColumn];
            let valB = b[this.sortColumn];

            if (typeof valA === 'string') {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
            }

            if (valA < valB) return this.sortAsc ? -1 : 1;
            if (valA > valB) return this.sortAsc ? 1 : -1;
            return 0;
        });

        tbody.innerHTML = processes.map(p => `
            <tr data-pid="${p.pid}" class="${this.selectedProcess === p.pid ? 'selected' : ''}">
                <td>${p.name}</td>
                <td>${p.pid}</td>
                <td>${p.cpu.toFixed(1)}%</td>
                <td>${p.memory.toFixed(1)} MB</td>
                <td>${p.status}</td>
            </tr>
        `).join('');

        // Attach row click events
        tbody.querySelectorAll('tr').forEach(row => {
            row.addEventListener('click', () => {
                tbody.querySelectorAll('tr').forEach(r => r.classList.remove('selected'));
                row.classList.add('selected');
                this.selectedProcess = parseInt(row.getAttribute('data-pid'));
            });
        });
    }

    updatePerformance() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const stats = Win7.getSystemStats();

        const cpuPerf = content.querySelector(`#tm-cpu-perf-${this.windowId}`);
        const memPerf = content.querySelector(`#tm-mem-perf-${this.windowId}`);
        const procPerf = content.querySelector(`#tm-proc-perf-${this.windowId}`);
        const uptimeEl = content.querySelector(`#tm-uptime-${this.windowId}`);

        if (cpuPerf) cpuPerf.textContent = `${stats.cpu.toFixed(1)}%`;
        if (memPerf) memPerf.textContent = `${stats.memory.percentage.toFixed(1)}%`;
        if (procPerf) procPerf.textContent = stats.processCount;
        if (uptimeEl) uptimeEl.textContent = Win7.formatUptime(stats.uptime);
    }

    initCharts() {
        // Simple chart initialization (could be enhanced with actual charting)
        this.cpuHistory = [];
        this.memHistory = [];
    }

    endSelectedTask() {
        if (!this.selectedProcess) {
            alert('Please select a process to end.');
            return;
        }

        const processes = Win7.getProcesses();
        const process = processes.find(p => p.pid === this.selectedProcess);

        if (process && process.type === 'system') {
            alert('Cannot end system process.');
            return;
        }

        if (confirm(`Are you sure you want to end "${process?.name}"?`)) {
            Win7.killProcess(this.selectedProcess);
            this.selectedProcess = null;
            this.updateProcessList();
        }
    }

    cleanup() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
    }
}

window.TaskManager = TaskManager;
