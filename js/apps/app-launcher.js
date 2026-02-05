/**
 * Windows 7 Web Simulator - App Launcher (TudoEmUm Integration)
 * Centro de Aplicativos com apps do TudoEmUm
 */

class AppLauncher {
    constructor() {
        this.apps = this.getApps();
        this.currentCategory = 'all';

        this.windowId = window.windowManager.createWindow({
            title: 'Centro de Aplicativos',
            icon: 'bi-grid-3x3-gap-fill',
            width: 900,
            height: 650,
            app: 'app-launcher',
            content: ''
        });

        if (!this.windowId) {
            console.error('Failed to create App Launcher window');
            return;
        }

        const windowContent = window.windowManager.getWindowContent(this.windowId);
        if (windowContent) {
            windowContent.innerHTML = this.render();
            setTimeout(() => this.attachEvents(), 0);
        }
    }

    getApps() {
        return {
            productivity: {
                name: 'Produtividade',
                icon: 'bi-briefcase-fill',
                color: '#4a90d9',
                apps: [
                    { id: 'todo', name: 'To-Do List', icon: 'bi-check2-square', desc: 'Gerencie suas tarefas' },
                    { id: 'planner', name: 'Planner', icon: 'bi-calendar3', desc: 'Planejamento semanal' },
                    { id: 'pomodoro', name: 'Pomodoro', icon: 'bi-clock-fill', desc: 'Timer de produtividade' },
                    { id: 'notes', name: 'Notas', icon: 'bi-sticky-fill', desc: 'Anotações rápidas' },
                    { id: 'habits', name: 'Hábitos', icon: 'bi-graph-up', desc: 'Rastreie seus hábitos' },
                    { id: 'checklist', name: 'Checklist', icon: 'bi-list-check', desc: 'Listas de verificação' }
                ]
            },
            finance: {
                name: 'Finanças',
                icon: 'bi-currency-dollar',
                color: '#4caf50',
                apps: [
                    { id: 'expenses', name: 'Despesas', icon: 'bi-cash-stack', desc: 'Controle de gastos' },
                    { id: 'budget', name: 'Orçamento', icon: 'bi-piggy-bank-fill', desc: 'Planejamento financeiro' },
                    { id: 'investments', name: 'Investimentos', icon: 'bi-graph-up-arrow', desc: 'Carteira de investimentos' },
                    { id: 'loan', name: 'Empréstimos', icon: 'bi-bank2', desc: 'Simulador de empréstimos' },
                    { id: 'goals', name: 'Metas', icon: 'bi-bullseye', desc: 'Metas financeiras' }
                ]
            },
            health: {
                name: 'Saúde',
                icon: 'bi-heart-pulse-fill',
                color: '#e91e63',
                apps: [
                    { id: 'water', name: 'Água', icon: 'bi-droplet-fill', desc: 'Lembrete de hidratação' },
                    { id: 'calories', name: 'Calorias', icon: 'bi-fire', desc: 'Contador de calorias' },
                    { id: 'bmi', name: 'IMC', icon: 'bi-person-fill', desc: 'Calculadora de IMC' },
                    { id: 'workout', name: 'Treinos', icon: 'bi-lightning-fill', desc: 'Rotinas de exercícios' },
                    { id: 'meditation', name: 'Meditação', icon: 'bi-peace-fill', desc: 'Guia de meditação' }
                ]
            },
            study: {
                name: 'Estudos',
                icon: 'bi-book-fill',
                color: '#ff9800',
                apps: [
                    { id: 'flashcards', name: 'Flashcards', icon: 'bi-card-text', desc: 'Cartões de estudo' },
                    { id: 'reading', name: 'Leitura', icon: 'bi-book-half', desc: 'Lista de leituras' },
                    { id: 'exam', name: 'Provas', icon: 'bi-pencil-fill', desc: 'Timer para provas' },
                    { id: 'dictionary', name: 'Dicionário', icon: 'bi-journal-bookmark-fill', desc: 'Consulta de palavras' }
                ]
            },
            tools: {
                name: 'Ferramentas',
                icon: 'bi-tools',
                color: '#9c27b0',
                apps: [
                    { id: 'calculator-adv', name: 'Calculadora+', icon: 'bi-calculator-fill', desc: 'Calculadora avançada' },
                    { id: 'converter', name: 'Conversor', icon: 'bi-arrow-left-right', desc: 'Conversor de unidades' },
                    { id: 'password', name: 'Senhas', icon: 'bi-shield-lock-fill', desc: 'Gerador de senhas' },
                    { id: 'qrcode', name: 'QR Code', icon: 'bi-qr-code', desc: 'Gerador de QR Code' },
                    { id: 'color-picker', name: 'Cores', icon: 'bi-palette-fill', desc: 'Seletor de cores' },
                    { id: 'gradient', name: 'Gradiente', icon: 'bi-rainbow', desc: 'Gerador de gradientes' }
                ]
            },
            travel: {
                name: 'Viagem',
                icon: 'bi-airplane-fill',
                color: '#00bcd4',
                apps: [
                    { id: 'trip-planner', name: 'Viagens', icon: 'bi-geo-alt-fill', desc: 'Planejador de viagens' },
                    { id: 'timezone', name: 'Fuso Horário', icon: 'bi-globe', desc: 'Conversor de fuso' },
                    { id: 'distance', name: 'Distância', icon: 'bi-signpost-2-fill', desc: 'Calculadora de distância' },
                    { id: 'translator', name: 'Tradutor', icon: 'bi-translate', desc: 'Tradutor de textos' }
                ]
            },
            games: {
                name: 'Jogos',
                icon: 'bi-controller',
                color: '#f44336',
                apps: [
                    { id: 'memory-game', name: 'Memória', icon: 'bi-grid-3x3', desc: 'Jogo da memória' },
                    { id: 'dice', name: 'Dados', icon: 'bi-dice-5-fill', desc: 'Rolador de dados' },
                    { id: 'name-generator', name: 'Nomes', icon: 'bi-person-badge-fill', desc: 'Gerador de nomes' }
                ]
            }
        };
    }

    render() {
        const categories = Object.entries(this.apps);
        
        return `
            <div class="app-launcher">
                <div class="app-launcher-sidebar">
                    <div class="app-launcher-search">
                        <i class="bi bi-search"></i>
                        <input type="text" id="app-search" placeholder="Buscar aplicativos...">
                    </div>
                    <div class="app-launcher-categories">
                        <div class="app-category-item active" data-category="all">
                            <i class="bi bi-grid-3x3-gap"></i>
                            <span>Todos</span>
                        </div>
                        ${categories.map(([key, cat]) => `
                            <div class="app-category-item" data-category="${key}" style="--cat-color: ${cat.color}">
                                <i class="bi ${cat.icon}"></i>
                                <span>${cat.name}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="app-launcher-content">
                    <div class="app-launcher-header">
                        <h2 id="category-title">Todos os Aplicativos</h2>
                        <span id="app-count">${this.getTotalApps()} apps</span>
                    </div>
                    <div class="app-launcher-grid" id="apps-grid">
                        ${this.renderApps('all')}
                    </div>
                </div>
            </div>
        `;
    }

    renderApps(category) {
        let apps = [];
        
        if (category === 'all') {
            Object.values(this.apps).forEach(cat => {
                apps = apps.concat(cat.apps.map(app => ({ ...app, catColor: cat.color })));
            });
        } else {
            const cat = this.apps[category];
            apps = cat.apps.map(app => ({ ...app, catColor: cat.color }));
        }

        return apps.map(app => `
            <div class="app-launcher-item" data-app="${app.id}" title="${app.desc}">
                <div class="app-icon" style="background: ${app.catColor}20; color: ${app.catColor}">
                    <i class="bi ${app.icon}"></i>
                </div>
                <div class="app-info">
                    <span class="app-name">${app.name}</span>
                    <span class="app-desc">${app.desc}</span>
                </div>
            </div>
        `).join('');
    }

    getTotalApps() {
        return Object.values(this.apps).reduce((sum, cat) => sum + cat.apps.length, 0);
    }

    attachEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        // Category selection
        content.querySelectorAll('.app-category-item').forEach(item => {
            item.addEventListener('click', () => {
                content.querySelectorAll('.app-category-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                
                const category = item.getAttribute('data-category');
                this.currentCategory = category;
                
                const title = category === 'all' ? 'Todos os Aplicativos' : this.apps[category].name;
                content.querySelector('#category-title').textContent = title;
                content.querySelector('#apps-grid').innerHTML = this.renderApps(category);
                
                const count = category === 'all' ? this.getTotalApps() : this.apps[category].apps.length;
                content.querySelector('#app-count').textContent = `${count} apps`;
                
                this.attachAppEvents();
            });
        });

        // Search
        const searchInput = content.querySelector('#app-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterApps(e.target.value);
            });
        }

        this.attachAppEvents();
    }

    attachAppEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        content.querySelectorAll('.app-launcher-item').forEach(item => {
            item.addEventListener('click', () => {
                const appId = item.getAttribute('data-app');
                this.launchApp(appId);
            });

            item.addEventListener('dblclick', () => {
                const appId = item.getAttribute('data-app');
                this.launchApp(appId);
            });
        });
    }

    filterApps(query) {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        query = query.toLowerCase();
        content.querySelectorAll('.app-launcher-item').forEach(item => {
            const name = item.querySelector('.app-name').textContent.toLowerCase();
            const desc = item.querySelector('.app-desc').textContent.toLowerCase();
            item.style.display = (name.includes(query) || desc.includes(query)) ? 'flex' : 'none';
        });
    }

    launchApp(appId) {
        // Launch TudoEmUm app in a window
        if (window.TudoEmUmBridge) {
            window.TudoEmUmBridge.launchApp(appId);
        } else {
            console.log('Launching app:', appId);
            Win7Dialog.alert('Em breve', `O aplicativo "${appId}" será integrado em breve!`);
        }
    }
}

window.AppLauncher = AppLauncher;
