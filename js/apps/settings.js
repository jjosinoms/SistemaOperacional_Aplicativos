/**
 * Windows 7 Web Simulator - Control Panel / Settings
 */

class Settings {
    constructor(section = 'main') {
        this.currentSection = section;

        // First create window with empty content
        this.windowId = window.windowManager.createWindow({
            title: 'Control Panel',
            icon: 'bi-gear-fill',
            width: 800,
            height: 550,
            app: 'settings',
            content: '' // Empty initially
        });

        // Check if window was created successfully
        if (!this.windowId) {
            console.error('Failed to create Settings window');
            return;
        }

        // Now set content after windowId is assigned
        const windowContent = window.windowManager.getWindowContent(this.windowId);
        if (windowContent) {
            windowContent.innerHTML = this.render();
            
            // Use setTimeout to ensure DOM is fully updated
            setTimeout(() => this.attachEvents(), 0);
        } else {
            console.error('Settings window content not found');
        }
    }

    render() {
        return `
            <div class="control-panel">
                <div class="control-panel-header">
                    <h2>Control Panel</h2>
                    <p>Adjust your computer's settings</p>
                </div>
                <div class="control-panel-content" id="settings-content-${this.windowId}">
                    ${this.renderMainView()}
                </div>
            </div>
        `;
    }

    renderMainView() {
        return `
            <div class="settings-grid">
                <div class="settings-item" data-section="appearance">
                    <i class="bi bi-palette-fill"></i>
                    <div class="settings-item-info">
                        <h4>Appearance and Personalization</h4>
                        <p>Change desktop background, colors, sounds</p>
                    </div>
                </div>
                <div class="settings-item" data-section="system">
                    <i class="bi bi-pc-display"></i>
                    <div class="settings-item-info">
                        <h4>System and Security</h4>
                        <p>View computer status, backup</p>
                    </div>
                </div>
                <div class="settings-item" data-section="user">
                    <i class="bi bi-person-fill"></i>
                    <div class="settings-item-info">
                        <h4>User Accounts</h4>
                        <p>Change user account settings</p>
                    </div>
                </div>
                <div class="settings-item" data-section="network">
                    <i class="bi bi-wifi"></i>
                    <div class="settings-item-info">
                        <h4>Network and Internet</h4>
                        <p>Network status, sharing options</p>
                    </div>
                </div>
                <div class="settings-item" data-section="hardware">
                    <i class="bi bi-cpu-fill"></i>
                    <div class="settings-item-info">
                        <h4>Hardware and Sound</h4>
                        <p>Devices, printers, sound settings</p>
                    </div>
                </div>
                <div class="settings-item" data-section="programs">
                    <i class="bi bi-box-fill"></i>
                    <div class="settings-item-info">
                        <h4>Programs</h4>
                        <p>Uninstall programs, default apps</p>
                    </div>
                </div>
                <div class="settings-item" data-section="datetime">
                    <i class="bi bi-clock-fill"></i>
                    <div class="settings-item-info">
                        <h4>Clock and Region</h4>
                        <p>Date, time, language settings</p>
                    </div>
                </div>
                <div class="settings-item" data-section="accessibility">
                    <i class="bi bi-universal-access"></i>
                    <div class="settings-item-info">
                        <h4>Ease of Access</h4>
                        <p>Accessibility settings</p>
                    </div>
                </div>
            </div>
        `;
    }

    renderAppearanceSection() {
        const wallpapers = [
            { id: 'default', name: 'Default', color: 'linear-gradient(135deg, #1e5799, #2989d8)' },
            { id: 'blue', name: 'Ocean Blue', color: 'linear-gradient(135deg, #0052D4, #6FB1FC)' },
            { id: 'green', name: 'Forest Green', color: 'linear-gradient(135deg, #11998e, #38ef7d)' },
            { id: 'purple', name: 'Purple Dream', color: 'linear-gradient(135deg, #667eea, #764ba2)' },
            { id: 'dark', name: 'Dark Mode', color: 'linear-gradient(135deg, #232526, #414345)' },
            { id: 'sunset', name: 'Sunset', color: 'linear-gradient(135deg, #f093fb, #f5576c)' }
        ];

        return `
            <div style="margin-bottom: 20px;">
                <button class="btn" onclick="settings${this.windowId}.goBack()">
                    <i class="bi bi-arrow-left"></i> Back
                </button>
            </div>
            <div class="settings-section">
                <h3>Desktop Background</h3>
                <p style="margin-bottom: 15px; color: #666; font-size: 12px;">Click to change your desktop wallpaper</p>
                <div class="wallpaper-grid">
                    ${wallpapers.map(w => `
                        <div class="wallpaper-item ${Win7.wallpaper === w.id ? 'active' : ''}" 
                             data-wallpaper="${w.id}"
                             style="background: ${w.color};"
                             title="${w.name}">
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="settings-section">
                <h3>Window Color</h3>
                <p style="color: #666; font-size: 12px;">Window color customization is not available in this simulation.</p>
            </div>
            <div class="settings-section">
                <h3>Sounds</h3>
                <div class="setting-row">
                    <label>System Volume</label>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <input type="range" min="0" max="100" value="${Win7.volume}" 
                               id="settings-volume-${this.windowId}" style="width: 150px;">
                        <span id="settings-volume-value-${this.windowId}">${Win7.volume}%</span>
                    </div>
                </div>
            </div>
        `;
    }

    renderSystemSection() {
        const stats = Win7.getSystemStats();
        return `
            <div style="margin-bottom: 20px;">
                <button class="btn" onclick="settings${this.windowId}.goBack()">
                    <i class="bi bi-arrow-left"></i> Back
                </button>
            </div>
            <div class="settings-section">
                <h3>System Information</h3>
                <div style="background: #f8f8f8; padding: 20px; border-radius: 4px; border: 1px solid #e0e0e0;">
                    <p style="margin-bottom: 10px;"><strong>Operating System:</strong> Windows 7 Web Simulator</p>
                    <p style="margin-bottom: 10px;"><strong>Processor:</strong> Virtual CPU @ 2.4GHz</p>
                    <p style="margin-bottom: 10px;"><strong>Installed Memory (RAM):</strong> ${stats.memory.total} MB</p>
                    <p style="margin-bottom: 10px;"><strong>System Type:</strong> Web-based Simulation</p>
                    <p><strong>System Uptime:</strong> ${Win7.formatUptime(stats.uptime)}</p>
                </div>
            </div>
            <div class="settings-section">
                <h3>Performance</h3>
                <div class="setting-row">
                    <label>CPU Usage</label>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="width: 150px; height: 20px; background: #e0e0e0; border-radius: 3px; overflow: hidden;">
                            <div style="width: ${stats.cpu}%; height: 100%; background: #4a90d9;"></div>
                        </div>
                        <span>${stats.cpu.toFixed(1)}%</span>
                    </div>
                </div>
                <div class="setting-row">
                    <label>Memory Usage</label>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="width: 150px; height: 20px; background: #e0e0e0; border-radius: 3px; overflow: hidden;">
                            <div style="width: ${stats.memory.percentage}%; height: 100%; background: #4a90d9;"></div>
                        </div>
                        <span>${stats.memory.percentage.toFixed(1)}%</span>
                    </div>
                </div>
                <div class="setting-row">
                    <label>Active Processes</label>
                    <span>${stats.processCount}</span>
                </div>
            </div>
        `;
    }

    renderUserSection() {
        return `
            <div style="margin-bottom: 20px;">
                <button class="btn" onclick="settings${this.windowId}.goBack()">
                    <i class="bi bi-arrow-left"></i> Back
                </button>
            </div>
            <div class="settings-section">
                <h3>Current User</h3>
                <div style="display: flex; align-items: center; gap: 20px; padding: 20px; background: #f8f8f8; border-radius: 4px;">
                    <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #4a90d9, #1a5a9c); border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                        <i class="bi bi-person-fill" style="font-size: 48px; color: white;"></i>
                    </div>
                    <div>
                        <h4 style="margin-bottom: 5px;">${Win7.username}</h4>
                        <p style="color: #666; font-size: 12px;">Administrator</p>
                        <button class="btn" style="margin-top: 10px;" onclick="settings${this.windowId}.changeUsername()">
                            Change username
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    renderDateTimeSection() {
        const now = new Date();
        return `
            <div style="margin-bottom: 20px;">
                <button class="btn" onclick="settings${this.windowId}.goBack()">
                    <i class="bi bi-arrow-left"></i> Back
                </button>
            </div>
            <div class="settings-section">
                <h3>Date and Time</h3>
                <div style="text-align: center; padding: 30px; background: #f8f8f8; border-radius: 4px;">
                    <div style="font-size: 48px; font-weight: 300; color: #333; margin-bottom: 10px;" id="settings-clock-${this.windowId}">
                        ${now.toLocaleTimeString()}
                    </div>
                    <div style="font-size: 18px; color: #666;">
                        ${now.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </div>
            </div>
            <div class="settings-section">
                <h3>Time Zone</h3>
                <div class="setting-row">
                    <label>Current Time Zone</label>
                    <span>${Intl.DateTimeFormat().resolvedOptions().timeZone}</span>
                </div>
            </div>
        `;
    }

    attachEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('Settings content not found');
            return;
        }

        // Make instance globally accessible for inline handlers
        window[`settings${this.windowId}`] = this;

        this.attachSectionEvents();
    }

    attachSectionEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('Settings section content not found');
            return;
        }

        // Section items
        content.querySelectorAll('.settings-item[data-section]').forEach(item => {
            item.addEventListener('click', () => {
                const section = item.getAttribute('data-section');
                this.navigateToSection(section);
            });
        });

        // Wallpaper items
        content.querySelectorAll('.wallpaper-item[data-wallpaper]').forEach(item => {
            item.addEventListener('click', () => {
                const wallpaper = item.getAttribute('data-wallpaper');
                Win7.setWallpaper(wallpaper);
                
                // Update active state
                content.querySelectorAll('.wallpaper-item').forEach(w => w.classList.remove('active'));
                item.classList.add('active');
            });
        });

        // Volume slider
        const volumeSlider = content.querySelector(`#settings-volume-${this.windowId}`);
        if (volumeSlider) {
            volumeSlider.addEventListener('input', () => {
                const value = volumeSlider.value;
                Win7.setVolume(value);
                const volumeValue = content.querySelector(`#settings-volume-value-${this.windowId}`);
                if (volumeValue) volumeValue.textContent = `${value}%`;
            });
        }

        // Date/time clock update
        if (this.currentSection === 'datetime') {
            this.startClockUpdate();
        }
    }

    navigateToSection(section) {
        this.currentSection = section;
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const sectionContent = content.querySelector(`#settings-content-${this.windowId}`);
        
        switch (section) {
            case 'appearance':
                sectionContent.innerHTML = this.renderAppearanceSection();
                window.windowManager.setWindowTitle(this.windowId, 'Appearance and Personalization');
                break;
            case 'system':
                sectionContent.innerHTML = this.renderSystemSection();
                window.windowManager.setWindowTitle(this.windowId, 'System and Security');
                break;
            case 'user':
                sectionContent.innerHTML = this.renderUserSection();
                window.windowManager.setWindowTitle(this.windowId, 'User Accounts');
                break;
            case 'datetime':
                sectionContent.innerHTML = this.renderDateTimeSection();
                window.windowManager.setWindowTitle(this.windowId, 'Clock and Region');
                break;
            default:
                alert('This section is not available in the simulation.');
                return;
        }

        this.attachSectionEvents();
    }

    goBack() {
        this.currentSection = 'main';
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const sectionContent = content.querySelector(`#settings-content-${this.windowId}`);
        sectionContent.innerHTML = this.renderMainView();
        window.windowManager.setWindowTitle(this.windowId, 'Control Panel');
        
        this.attachSectionEvents();
    }

    changeUsername() {
        const newName = prompt('Enter new username:', Win7.username);
        if (newName && newName.trim()) {
            Win7.username = newName.trim();
            this.navigateToSection('user');
        }
    }

    startClockUpdate() {
        const updateClock = () => {
            const content = window.windowManager.getWindowContent(this.windowId);
            if (!content) return;

            const clockEl = content.querySelector(`#settings-clock-${this.windowId}`);
            if (clockEl) {
                clockEl.textContent = new Date().toLocaleTimeString();
            }
        };

        this.clockInterval = setInterval(updateClock, 1000);
    }
}

window.Settings = Settings;
