/**
 * Windows 7 Web Simulator - Internet Browser
 */

class Browser {
    constructor(url = '') {
        this.currentUrl = url;
        this.history = [];
        this.historyIndex = -1;
        this.bookmarks = [
            { name: 'Google', url: 'https://www.google.com', icon: 'bi-google' },
            { name: 'YouTube', url: 'https://www.youtube.com', icon: 'bi-youtube' },
            { name: 'Wikipedia', url: 'https://www.wikipedia.org', icon: 'bi-book' },
            { name: 'GitHub', url: 'https://www.github.com', icon: 'bi-github' }
        ];

        // First create window with empty content
        this.windowId = window.windowManager.createWindow({
            title: 'Internet Explorer',
            icon: 'bi-globe',
            width: 1000,
            height: 700,
            app: 'browser',
            content: '' // Empty initially
        });

        // Check if window was created successfully
        if (!this.windowId) {
            console.error('Failed to create Browser window');
            return;
        }

        // Now set content after windowId is assigned
        const windowContent = window.windowManager.getWindowContent(this.windowId);
        if (windowContent) {
            windowContent.innerHTML = this.render();
            
            // Use setTimeout to ensure DOM is fully updated
            setTimeout(() => {
                this.attachEvents();
                
                if (url) {
                    this.navigateTo(url);
                }
            }, 0);
        } else {
            console.error('Browser window content not found');
        }
    }

    render() {
        return `
            <div class="browser">
                <div class="browser-toolbar">
                    <button class="browser-nav-btn" id="browser-back-${this.windowId}" title="Back" disabled>
                        <i class="bi bi-arrow-left"></i>
                    </button>
                    <button class="browser-nav-btn" id="browser-forward-${this.windowId}" title="Forward" disabled>
                        <i class="bi bi-arrow-right"></i>
                    </button>
                    <button class="browser-nav-btn" id="browser-refresh-${this.windowId}" title="Refresh">
                        <i class="bi bi-arrow-clockwise"></i>
                    </button>
                    <button class="browser-nav-btn" id="browser-home-${this.windowId}" title="Home">
                        <i class="bi bi-house"></i>
                    </button>
                    <div class="browser-address">
                        <i class="bi bi-globe" style="color: #4a90d9;"></i>
                        <input type="text" id="browser-url-${this.windowId}" placeholder="Enter URL or search...">
                        <button class="browser-nav-btn" id="browser-go-${this.windowId}" title="Go">
                            <i class="bi bi-arrow-right-circle"></i>
                        </button>
                    </div>
                </div>
                <div class="browser-content" id="browser-content-${this.windowId}">
                    ${this.renderHomepage()}
                </div>
            </div>
        `;
    }

    renderHomepage() {
        return `
            <div class="browser-homepage">
                <h2><i class="bi bi-globe" style="margin-right: 10px;"></i>Internet Explorer</h2>
                <div class="browser-search-box">
                    <input type="text" id="browser-search-${this.windowId}" placeholder="Search the web...">
                    <button id="browser-search-btn-${this.windowId}">Search</button>
                </div>
                <h4 style="margin-bottom: 15px; color: #666;">Quick Links</h4>
                <div class="quick-links">
                    ${this.bookmarks.map(b => `
                        <div class="quick-link" data-url="${b.url}">
                            <i class="bi ${b.icon}"></i>
                            <span>${b.name}</span>
                        </div>
                    `).join('')}
                </div>
                <div style="margin-top: 40px; padding: 20px; background: #fff8e1; border-radius: 8px; border: 1px solid #ffe082;">
                    <p style="color: #f57c00; font-size: 12px;">
                        <i class="bi bi-info-circle" style="margin-right: 8px;"></i>
                        <strong>Note:</strong> Due to browser security restrictions (CORS), external websites cannot be loaded directly in this simulation. 
                        You can still use the address bar to simulate navigation.
                    </p>
                </div>
            </div>
        `;
    }

    renderPage(url) {
        // Try to load in iframe (most sites will block this due to X-Frame-Options)
        return `
            <div style="width: 100%; height: 100%; display: flex; flex-direction: column;">
                <div style="padding: 10px; background: #f5f5f5; border-bottom: 1px solid #ddd; font-size: 12px; color: #666;">
                    <i class="bi bi-lock-fill" style="color: #4caf50; margin-right: 5px;"></i>
                    ${url}
                </div>
                <iframe src="${url}" style="flex: 1; border: none;" 
                    sandbox="allow-scripts allow-same-origin allow-forms"
                    onload="this.contentDocument && console.log('Page loaded')"
                    onerror="this.parentElement.innerHTML = '<div style=\\'padding: 40px; text-align: center;\\'><p>Could not load this page.</p></div>'">
                </iframe>
            </div>
        `;
    }

    renderBlockedPage(url) {
        return `
            <div style="padding: 40px; text-align: center;">
                <i class="bi bi-shield-x" style="font-size: 64px; color: #f44336; margin-bottom: 20px; display: block;"></i>
                <h3 style="margin-bottom: 10px;">Page Cannot Be Displayed</h3>
                <p style="color: #666; margin-bottom: 20px;">
                    The website <strong>${url}</strong> cannot be loaded due to browser security restrictions.
                </p>
                <p style="color: #999; font-size: 12px;">
                    In a real browser, this page would load normally. This is a limitation of the web simulation.
                </p>
                <button class="btn" style="margin-top: 20px;" onclick="window.open('${url}', '_blank')">
                    <i class="bi bi-box-arrow-up-right"></i> Open in New Tab
                </button>
            </div>
        `;
    }

    attachEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('Browser content not found');
            return;
        }

        // Helper function for safe event binding
        const addEvent = (selector, event, handler) => {
            const el = content.querySelector(selector);
            if (el) el.addEventListener(event, handler);
        };

        // Navigation buttons
        addEvent(`#browser-back-${this.windowId}`, 'click', () => this.goBack());
        addEvent(`#browser-forward-${this.windowId}`, 'click', () => this.goForward());
        addEvent(`#browser-refresh-${this.windowId}`, 'click', () => this.refresh());
        addEvent(`#browser-home-${this.windowId}`, 'click', () => this.goHome());
        addEvent(`#browser-go-${this.windowId}`, 'click', () => this.go());

        // URL bar
        addEvent(`#browser-url-${this.windowId}`, 'keypress', (e) => {
            if (e.key === 'Enter') {
                this.go();
            }
        });

        // Homepage search
        this.attachHomepageEvents();
    }

    attachHomepageEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        // Search box
        const searchInput = content.querySelector(`#browser-search-${this.windowId}`);
        const searchBtn = content.querySelector(`#browser-search-btn-${this.windowId}`);

        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.search(searchInput.value);
                }
            });
        }

        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const searchInput = content.querySelector(`#browser-search-${this.windowId}`);
                if (searchInput) {
                    this.search(searchInput.value);
                }
            });
        }

        // Quick links
        content.querySelectorAll('.quick-link[data-url]').forEach(link => {
            link.addEventListener('click', () => {
                const url = link.getAttribute('data-url');
                this.navigateTo(url);
            });
        });
    }

    go() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const urlInput = content.querySelector(`#browser-url-${this.windowId}`);
        let url = urlInput.value.trim();

        if (!url) return;

        // Add protocol if missing
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            // Check if it looks like a URL
            if (url.includes('.') && !url.includes(' ')) {
                url = 'https://' + url;
            } else {
                // Treat as search query
                this.search(url);
                return;
            }
        }

        this.navigateTo(url);
    }

    navigateTo(url) {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        this.currentUrl = url;

        // Update history
        if (this.historyIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.historyIndex + 1);
        }
        this.history.push(url);
        this.historyIndex = this.history.length - 1;

        // Update URL bar
        content.querySelector(`#browser-url-${this.windowId}`).value = url;

        // Update navigation buttons
        this.updateNavButtons();

        // Update window title
        const domain = this.getDomain(url);
        window.windowManager.setWindowTitle(this.windowId, `${domain} - Internet Explorer`);

        // Load page
        const browserContent = content.querySelector(`#browser-content-${this.windowId}`);
        
        // Show loading state
        browserContent.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%;">
                <div style="text-align: center;">
                    <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p style="margin-top: 15px; color: #666;">Loading ${domain}...</p>
                </div>
            </div>
        `;

        // Simulate loading delay then show blocked message
        setTimeout(() => {
            browserContent.innerHTML = this.renderBlockedPage(url);
        }, 1000);
    }

    search(query) {
        if (!query.trim()) return;
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        this.navigateTo(searchUrl);
    }

    goBack() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.loadHistoryEntry();
        }
    }

    goForward() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.loadHistoryEntry();
        }
    }

    loadHistoryEntry() {
        const url = this.history[this.historyIndex];
        this.currentUrl = url;

        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        content.querySelector(`#browser-url-${this.windowId}`).value = url;
        this.updateNavButtons();

        const browserContent = content.querySelector(`#browser-content-${this.windowId}`);
        browserContent.innerHTML = this.renderBlockedPage(url);

        const domain = this.getDomain(url);
        window.windowManager.setWindowTitle(this.windowId, `${domain} - Internet Explorer`);
    }

    refresh() {
        if (this.currentUrl) {
            const content = window.windowManager.getWindowContent(this.windowId);
            if (!content) return;

            const browserContent = content.querySelector(`#browser-content-${this.windowId}`);
            browserContent.innerHTML = this.renderBlockedPage(this.currentUrl);
        }
    }

    goHome() {
        this.currentUrl = '';
        this.history = [];
        this.historyIndex = -1;

        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        content.querySelector(`#browser-url-${this.windowId}`).value = '';
        
        const browserContent = content.querySelector(`#browser-content-${this.windowId}`);
        browserContent.innerHTML = this.renderHomepage();
        
        this.attachHomepageEvents();
        this.updateNavButtons();

        window.windowManager.setWindowTitle(this.windowId, 'Internet Explorer');
    }

    updateNavButtons() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const backBtn = content.querySelector(`#browser-back-${this.windowId}`);
        const forwardBtn = content.querySelector(`#browser-forward-${this.windowId}`);

        backBtn.disabled = this.historyIndex <= 0;
        forwardBtn.disabled = this.historyIndex >= this.history.length - 1;
    }

    getDomain(url) {
        try {
            const urlObj = new URL(url);
            return urlObj.hostname;
        } catch {
            return url;
        }
    }
}

window.Browser = Browser;
