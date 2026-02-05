/**
 * TudoEmUm Bridge - Integração com Windows 7 Web Simulator
 * Carrega módulos TudoEmUm dentro de janelas Windows 7
 */

class TudoEmUmBridge {
    constructor() {
        this.openApps = {};
        this.storagePrefix = 'win7_';
    }

    // Storage helpers
    storage = {
        get: (key, defaultValue = null) => {
            try {
                const item = localStorage.getItem(this.storagePrefix + key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (e) {
                return defaultValue;
            }
        },
        set: (key, value) => {
            try {
                localStorage.setItem(this.storagePrefix + key, JSON.stringify(value));
                return true;
            } catch (e) {
                return false;
            }
        }
    };

    launchApp(appId) {
        const appConfigs = {
            // Produtividade
            'pomodoro': { title: 'Pomodoro Timer', icon: 'bi-clock-fill', width: 450, height: 550 },
            'todo': { title: 'To-Do List', icon: 'bi-check2-square', width: 700, height: 600 },
            'notes': { title: 'Notas Rápidas', icon: 'bi-sticky-fill', width: 600, height: 500 },
            'habits': { title: 'Rastreador de Hábitos', icon: 'bi-graph-up', width: 700, height: 600 },
            'checklist': { title: 'Checklist', icon: 'bi-list-check', width: 500, height: 550 },
            'planner': { title: 'Planner Semanal', icon: 'bi-calendar3', width: 850, height: 600 },
            // Finanças
            'expenses': { title: 'Controle de Despesas', icon: 'bi-cash-stack', width: 750, height: 600 },
            'budget': { title: 'Orçamento Mensal', icon: 'bi-piggy-bank-fill', width: 700, height: 550 },
            'investments': { title: 'Carteira de Investimentos', icon: 'bi-graph-up-arrow', width: 800, height: 600 },
            'loan': { title: 'Simulador de Empréstimo', icon: 'bi-bank2', width: 500, height: 550 },
            'goals': { title: 'Metas Financeiras', icon: 'bi-bullseye', width: 650, height: 550 },
            // Saúde
            'water': { title: 'Lembrete de Água', icon: 'bi-droplet-fill', width: 400, height: 500 },
            'calories': { title: 'Contador de Calorias', icon: 'bi-fire', width: 600, height: 600 },
            'bmi': { title: 'Calculadora de IMC', icon: 'bi-person-fill', width: 400, height: 500 },
            'workout': { title: 'Treinos', icon: 'bi-lightning-fill', width: 700, height: 600 },
            'meditation': { title: 'Meditação', icon: 'bi-peace-fill', width: 500, height: 500 },
            // Estudos
            'flashcards': { title: 'Flashcards', icon: 'bi-card-text', width: 600, height: 500 },
            'reading': { title: 'Lista de Leitura', icon: 'bi-book-half', width: 650, height: 550 },
            'exam': { title: 'Timer de Prova', icon: 'bi-pencil-fill', width: 450, height: 500 },
            'dictionary': { title: 'Dicionário', icon: 'bi-journal-bookmark-fill', width: 550, height: 500 },
            // Ferramentas
            'calculator-adv': { title: 'Calculadora Científica', icon: 'bi-calculator-fill', width: 400, height: 520 },
            'converter': { title: 'Conversor de Unidades', icon: 'bi-arrow-left-right', width: 450, height: 550 },
            'password': { title: 'Gerador de Senhas', icon: 'bi-shield-lock-fill', width: 450, height: 450 },
            'qrcode': { title: 'Gerador de QR Code', icon: 'bi-qr-code', width: 450, height: 550 },
            'color-picker': { title: 'Seletor de Cores', icon: 'bi-palette-fill', width: 500, height: 500 },
            'gradient': { title: 'Gerador de Gradiente', icon: 'bi-rainbow', width: 550, height: 550 },
            // Viagem
            'trip-planner': { title: 'Planejador de Viagem', icon: 'bi-geo-alt-fill', width: 700, height: 600 },
            'timezone': { title: 'Conversor de Fuso Horário', icon: 'bi-globe', width: 500, height: 450 },
            'distance': { title: 'Calculadora de Distância', icon: 'bi-signpost-2-fill', width: 500, height: 500 },
            'translator': { title: 'Tradutor', icon: 'bi-translate', width: 600, height: 500 },
            // Jogos
            'memory-game': { title: 'Jogo da Memória', icon: 'bi-grid-3x3', width: 550, height: 600 },
            'dice': { title: 'Rolador de Dados', icon: 'bi-dice-5-fill', width: 400, height: 450 },
            'name-generator': { title: 'Gerador de Nomes', icon: 'bi-person-badge-fill', width: 500, height: 500 }
        };

        const config = appConfigs[appId];
        if (!config) {
            Win7Dialog.alert('Em breve', `O aplicativo será integrado em breve!`);
            return;
        }

        const windowId = window.windowManager.createWindow({
            title: config.title,
            icon: config.icon,
            width: config.width,
            height: config.height,
            app: `tudoemum-${appId}`,
            content: ''
        });

        if (!windowId) return;

        const content = window.windowManager.getWindowContent(windowId);
        if (!content) return;

        this.openApps[windowId] = appId;

        // Render app content
        switch (appId) {
            case 'pomodoro':
                this.renderPomodoro(content, windowId);
                break;
            case 'todo':
                this.renderTodo(content, windowId);
                break;
            case 'notes':
                this.renderNotes(content, windowId);
                break;
            case 'calculator-adv':
                this.renderScientificCalc(content, windowId);
                break;
            case 'water':
                this.renderWater(content, windowId);
                break;
            case 'password':
                this.renderPassword(content, windowId);
                break;
            case 'converter':
                this.renderConverter(content, windowId);
                break;
            case 'color-picker':
                this.renderColorPicker(content, windowId);
                break;
            case 'qrcode':
                this.renderQRCode(content, windowId);
                break;
            case 'checklist':
                this.renderChecklist(content, windowId);
                break;
            case 'dice':
                this.renderDice(content, windowId);
                break;
            case 'memory-game':
                this.renderMemoryGame(content, windowId);
                break;
            case 'bmi':
                this.renderBMI(content, windowId);
                break;
            case 'habits':
                this.renderHabits(content, windowId);
                break;
            case 'timezone':
                this.renderTimezone(content, windowId);
                break;
            // Novos apps
            case 'planner':
                this.renderPlanner(content, windowId);
                break;
            case 'expenses':
                this.renderExpenses(content, windowId);
                break;
            case 'budget':
                this.renderBudget(content, windowId);
                break;
            case 'investments':
                this.renderInvestments(content, windowId);
                break;
            case 'loan':
                this.renderLoan(content, windowId);
                break;
            case 'goals':
                this.renderGoals(content, windowId);
                break;
            case 'calories':
                this.renderCalories(content, windowId);
                break;
            case 'workout':
                this.renderWorkout(content, windowId);
                break;
            case 'meditation':
                this.renderMeditation(content, windowId);
                break;
            case 'flashcards':
                this.renderFlashcards(content, windowId);
                break;
            case 'reading':
                this.renderReading(content, windowId);
                break;
            case 'exam':
                this.renderExam(content, windowId);
                break;
            case 'dictionary':
                this.renderDictionary(content, windowId);
                break;
            case 'gradient':
                this.renderGradient(content, windowId);
                break;
            case 'trip-planner':
                this.renderTripPlanner(content, windowId);
                break;
            case 'distance':
                this.renderDistance(content, windowId);
                break;
            case 'translator':
                this.renderTranslator(content, windowId);
                break;
            case 'name-generator':
                this.renderNameGenerator(content, windowId);
                break;
            default:
                content.innerHTML = `<div style="padding: 20px;">App em desenvolvimento...</div>`;
        }
    }

    // ================== POMODORO TIMER ==================
    renderPomodoro(container, windowId) {
        const state = this.storage.get('pomodoro_state', {
            workTime: 25,
            breakTime: 5,
            longBreakTime: 15,
            sessions: 0
        });

        container.innerHTML = `
            <div class="tudoemum-app pomodoro-app">
                <div class="pomodoro-display">
                    <div class="pomodoro-mode" id="pom-mode-${windowId}">FOCO</div>
                    <div class="pomodoro-timer" id="pom-timer-${windowId}">25:00</div>
                    <div class="pomodoro-sessions">
                        <span id="pom-sessions-${windowId}">${state.sessions}</span> sessões hoje
                    </div>
                </div>
                <div class="pomodoro-controls">
                    <button class="pom-btn pom-start" id="pom-start-${windowId}">
                        <i class="bi bi-play-fill"></i> Iniciar
                    </button>
                    <button class="pom-btn pom-pause" id="pom-pause-${windowId}" style="display:none;">
                        <i class="bi bi-pause-fill"></i> Pausar
                    </button>
                    <button class="pom-btn pom-reset" id="pom-reset-${windowId}">
                        <i class="bi bi-arrow-counterclockwise"></i> Resetar
                    </button>
                </div>
                <div class="pomodoro-settings">
                    <div class="pom-setting">
                        <label>Foco (min)</label>
                        <input type="number" id="pom-work-${windowId}" value="${state.workTime}" min="1" max="60">
                    </div>
                    <div class="pom-setting">
                        <label>Pausa (min)</label>
                        <input type="number" id="pom-break-${windowId}" value="${state.breakTime}" min="1" max="30">
                    </div>
                    <div class="pom-setting">
                        <label>Pausa longa (min)</label>
                        <input type="number" id="pom-long-${windowId}" value="${state.longBreakTime}" min="1" max="60">
                    </div>
                </div>
            </div>
        `;

        this.attachPomodoroEvents(container, windowId, state);
    }

    attachPomodoroEvents(container, windowId, state) {
        let timer = null;
        let timeLeft = state.workTime * 60;
        let isRunning = false;
        let mode = 'work'; // work, break, longBreak

        const timerEl = container.querySelector(`#pom-timer-${windowId}`);
        const modeEl = container.querySelector(`#pom-mode-${windowId}`);
        const sessionsEl = container.querySelector(`#pom-sessions-${windowId}`);
        const startBtn = container.querySelector(`#pom-start-${windowId}`);
        const pauseBtn = container.querySelector(`#pom-pause-${windowId}`);
        const resetBtn = container.querySelector(`#pom-reset-${windowId}`);
        const workInput = container.querySelector(`#pom-work-${windowId}`);
        const breakInput = container.querySelector(`#pom-break-${windowId}`);
        const longInput = container.querySelector(`#pom-long-${windowId}`);

        const updateDisplay = () => {
            const mins = Math.floor(timeLeft / 60);
            const secs = timeLeft % 60;
            timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        };

        const tick = () => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timer);
                isRunning = false;
                
                if (mode === 'work') {
                    state.sessions++;
                    sessionsEl.textContent = state.sessions;
                    this.storage.set('pomodoro_state', state);
                    
                    if (state.sessions % 4 === 0) {
                        mode = 'longBreak';
                        modeEl.textContent = 'PAUSA LONGA';
                        timeLeft = parseInt(longInput.value) * 60;
                    } else {
                        mode = 'break';
                        modeEl.textContent = 'PAUSA';
                        timeLeft = parseInt(breakInput.value) * 60;
                    }
                } else {
                    mode = 'work';
                    modeEl.textContent = 'FOCO';
                    timeLeft = parseInt(workInput.value) * 60;
                }
                
                updateDisplay();
                startBtn.style.display = '';
                pauseBtn.style.display = 'none';
                
                // Play notification sound (optional)
                try {
                    new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU').play();
                } catch (e) {}
            }
        };

        startBtn.onclick = () => {
            if (!isRunning) {
                isRunning = true;
                timer = setInterval(tick, 1000);
                startBtn.style.display = 'none';
                pauseBtn.style.display = '';
            }
        };

        pauseBtn.onclick = () => {
            isRunning = false;
            clearInterval(timer);
            startBtn.style.display = '';
            pauseBtn.style.display = 'none';
        };

        resetBtn.onclick = () => {
            clearInterval(timer);
            isRunning = false;
            mode = 'work';
            modeEl.textContent = 'FOCO';
            timeLeft = parseInt(workInput.value) * 60;
            updateDisplay();
            startBtn.style.display = '';
            pauseBtn.style.display = 'none';
        };

        [workInput, breakInput, longInput].forEach(input => {
            input.onchange = () => {
                if (!isRunning && mode === 'work') {
                    timeLeft = parseInt(workInput.value) * 60;
                    updateDisplay();
                }
                state.workTime = parseInt(workInput.value);
                state.breakTime = parseInt(breakInput.value);
                state.longBreakTime = parseInt(longInput.value);
                this.storage.set('pomodoro_state', state);
            };
        });

        updateDisplay();
    }

    // ================== TO-DO LIST ==================
    renderTodo(container, windowId) {
        const tasks = this.storage.get('todo_tasks', []);

        container.innerHTML = `
            <div class="tudoemum-app todo-app">
                <div class="todo-header">
                    <input type="text" id="todo-input-${windowId}" placeholder="Adicionar nova tarefa...">
                    <select id="todo-priority-${windowId}">
                        <option value="low">🟢 Baixa</option>
                        <option value="medium" selected>🟡 Média</option>
                        <option value="high">🔴 Alta</option>
                    </select>
                    <button id="todo-add-${windowId}"><i class="bi bi-plus-lg"></i></button>
                </div>
                <div class="todo-filters">
                    <button class="filter-btn active" data-filter="all">Todas</button>
                    <button class="filter-btn" data-filter="pending">Pendentes</button>
                    <button class="filter-btn" data-filter="completed">Concluídas</button>
                </div>
                <div class="todo-list" id="todo-list-${windowId}">
                    ${this.renderTodoList(tasks)}
                </div>
                <div class="todo-footer">
                    <span id="todo-count-${windowId}">${tasks.filter(t => !t.completed).length} pendentes</span>
                    <button id="todo-clear-${windowId}">Limpar concluídas</button>
                </div>
            </div>
        `;

        this.attachTodoEvents(container, windowId, tasks);
    }

    renderTodoList(tasks, filter = 'all') {
        let filtered = tasks;
        if (filter === 'pending') filtered = tasks.filter(t => !t.completed);
        if (filter === 'completed') filtered = tasks.filter(t => t.completed);

        if (filtered.length === 0) {
            return '<div class="todo-empty">Nenhuma tarefa encontrada</div>';
        }

        const priorityIcons = { low: '🟢', medium: '🟡', high: '🔴' };

        return filtered.map((task, i) => `
            <div class="todo-item ${task.completed ? 'completed' : ''}" data-index="${tasks.indexOf(task)}">
                <input type="checkbox" ${task.completed ? 'checked' : ''}>
                <span class="priority">${priorityIcons[task.priority] || '🟡'}</span>
                <span class="text">${task.text}</span>
                <button class="delete-btn"><i class="bi bi-trash"></i></button>
            </div>
        `).join('');
    }

    attachTodoEvents(container, windowId, tasks) {
        const input = container.querySelector(`#todo-input-${windowId}`);
        const priority = container.querySelector(`#todo-priority-${windowId}`);
        const addBtn = container.querySelector(`#todo-add-${windowId}`);
        const list = container.querySelector(`#todo-list-${windowId}`);
        const countEl = container.querySelector(`#todo-count-${windowId}`);
        const clearBtn = container.querySelector(`#todo-clear-${windowId}`);
        const filterBtns = container.querySelectorAll('.filter-btn');

        let currentFilter = 'all';

        const updateList = () => {
            list.innerHTML = this.renderTodoList(tasks, currentFilter);
            countEl.textContent = `${tasks.filter(t => !t.completed).length} pendentes`;
            this.storage.set('todo_tasks', tasks);
            attachListEvents();
        };

        const attachListEvents = () => {
            list.querySelectorAll('.todo-item').forEach(item => {
                const idx = parseInt(item.getAttribute('data-index'));
                item.querySelector('input[type="checkbox"]').onchange = () => {
                    tasks[idx].completed = !tasks[idx].completed;
                    updateList();
                };
                item.querySelector('.delete-btn').onclick = () => {
                    tasks.splice(idx, 1);
                    updateList();
                };
            });
        };

        addBtn.onclick = () => {
            const text = input.value.trim();
            if (text) {
                tasks.unshift({ text, priority: priority.value, completed: false, date: Date.now() });
                input.value = '';
                updateList();
            }
        };

        input.onkeypress = (e) => {
            if (e.key === 'Enter') addBtn.click();
        };

        clearBtn.onclick = () => {
            for (let i = tasks.length - 1; i >= 0; i--) {
                if (tasks[i].completed) tasks.splice(i, 1);
            }
            updateList();
        };

        filterBtns.forEach(btn => {
            btn.onclick = () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentFilter = btn.getAttribute('data-filter');
                updateList();
            };
        });

        attachListEvents();
    }

    // ================== NOTES ==================
    renderNotes(container, windowId) {
        const notes = this.storage.get('quick_notes', []);

        container.innerHTML = `
            <div class="tudoemum-app notes-app">
                <div class="notes-sidebar">
                    <button id="notes-new-${windowId}"><i class="bi bi-plus-lg"></i> Nova</button>
                    <div class="notes-list" id="notes-list-${windowId}">
                        ${this.renderNotesList(notes)}
                    </div>
                </div>
                <div class="notes-editor">
                    <input type="text" id="notes-title-${windowId}" placeholder="Título da nota...">
                    <textarea id="notes-content-${windowId}" placeholder="Escreva sua nota aqui..."></textarea>
                    <div class="notes-actions">
                        <button id="notes-save-${windowId}"><i class="bi bi-check-lg"></i> Salvar</button>
                        <button id="notes-delete-${windowId}"><i class="bi bi-trash"></i> Excluir</button>
                    </div>
                </div>
            </div>
        `;

        this.attachNotesEvents(container, windowId, notes);
    }

    renderNotesList(notes) {
        if (notes.length === 0) {
            return '<div class="no-notes">Sem notas</div>';
        }
        return notes.map((note, i) => `
            <div class="note-item" data-index="${i}">
                <strong>${note.title || 'Sem título'}</strong>
                <small>${new Date(note.date).toLocaleDateString()}</small>
            </div>
        `).join('');
    }

    attachNotesEvents(container, windowId, notes) {
        const list = container.querySelector(`#notes-list-${windowId}`);
        const titleInput = container.querySelector(`#notes-title-${windowId}`);
        const contentInput = container.querySelector(`#notes-content-${windowId}`);
        const newBtn = container.querySelector(`#notes-new-${windowId}`);
        const saveBtn = container.querySelector(`#notes-save-${windowId}`);
        const deleteBtn = container.querySelector(`#notes-delete-${windowId}`);

        let selectedIndex = -1;

        const updateList = () => {
            list.innerHTML = this.renderNotesList(notes);
            this.storage.set('quick_notes', notes);
            attachListEvents();
        };

        const attachListEvents = () => {
            list.querySelectorAll('.note-item').forEach(item => {
                item.onclick = () => {
                    selectedIndex = parseInt(item.getAttribute('data-index'));
                    const note = notes[selectedIndex];
                    titleInput.value = note.title;
                    contentInput.value = note.content;
                    list.querySelectorAll('.note-item').forEach(i => i.classList.remove('active'));
                    item.classList.add('active');
                };
            });
        };

        newBtn.onclick = () => {
            selectedIndex = -1;
            titleInput.value = '';
            contentInput.value = '';
            list.querySelectorAll('.note-item').forEach(i => i.classList.remove('active'));
        };

        saveBtn.onclick = () => {
            const title = titleInput.value.trim();
            const content = contentInput.value.trim();
            if (!title && !content) return;

            if (selectedIndex >= 0) {
                notes[selectedIndex] = { title, content, date: Date.now() };
            } else {
                notes.unshift({ title, content, date: Date.now() });
                selectedIndex = 0;
            }
            updateList();
        };

        deleteBtn.onclick = () => {
            if (selectedIndex >= 0) {
                notes.splice(selectedIndex, 1);
                selectedIndex = -1;
                titleInput.value = '';
                contentInput.value = '';
                updateList();
            }
        };

        attachListEvents();
    }

    // ================== SCIENTIFIC CALCULATOR ==================
    renderScientificCalc(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app calc-adv-app">
                <div class="calc-display">
                    <div class="calc-history" id="calc-history-${windowId}"></div>
                    <input type="text" class="calc-input" id="calc-input-${windowId}" value="0" readonly>
                </div>
                <div class="calc-buttons">
                    <div class="calc-row">
                        <button data-action="sin">sin</button>
                        <button data-action="cos">cos</button>
                        <button data-action="tan">tan</button>
                        <button data-action="clear">C</button>
                        <button data-action="backspace">⌫</button>
                    </div>
                    <div class="calc-row">
                        <button data-action="sqrt">√</button>
                        <button data-action="pow2">x²</button>
                        <button data-action="pow">xʸ</button>
                        <button data-action="(">(</button>
                        <button data-action=")">)</button>
                    </div>
                    <div class="calc-row">
                        <button data-action="7">7</button>
                        <button data-action="8">8</button>
                        <button data-action="9">9</button>
                        <button data-action="/" class="op">÷</button>
                        <button data-action="pi">π</button>
                    </div>
                    <div class="calc-row">
                        <button data-action="4">4</button>
                        <button data-action="5">5</button>
                        <button data-action="6">6</button>
                        <button data-action="*" class="op">×</button>
                        <button data-action="e">e</button>
                    </div>
                    <div class="calc-row">
                        <button data-action="1">1</button>
                        <button data-action="2">2</button>
                        <button data-action="3">3</button>
                        <button data-action="-" class="op">−</button>
                        <button data-action="log">log</button>
                    </div>
                    <div class="calc-row">
                        <button data-action="0">0</button>
                        <button data-action=".">.</button>
                        <button data-action="%" class="op">%</button>
                        <button data-action="+" class="op">+</button>
                        <button data-action="=" class="equals">=</button>
                    </div>
                </div>
            </div>
        `;

        this.attachScientificCalcEvents(container, windowId);
    }

    attachScientificCalcEvents(container, windowId) {
        const input = container.querySelector(`#calc-input-${windowId}`);
        const history = container.querySelector(`#calc-history-${windowId}`);
        let expression = '';
        let lastResult = '';

        const updateDisplay = (val) => {
            input.value = val || '0';
        };

        container.querySelectorAll('.calc-buttons button').forEach(btn => {
            btn.onclick = () => {
                const action = btn.getAttribute('data-action');

                switch (action) {
                    case 'clear':
                        expression = '';
                        lastResult = '';
                        history.textContent = '';
                        updateDisplay('0');
                        break;
                    case 'backspace':
                        expression = expression.slice(0, -1);
                        updateDisplay(expression);
                        break;
                    case '=':
                        try {
                            let evalExp = expression
                                .replace(/sin\(/g, 'Math.sin(')
                                .replace(/cos\(/g, 'Math.cos(')
                                .replace(/tan\(/g, 'Math.tan(')
                                .replace(/sqrt\(/g, 'Math.sqrt(')
                                .replace(/log\(/g, 'Math.log10(')
                                .replace(/π/g, 'Math.PI')
                                .replace(/e(?![x])/g, 'Math.E');
                            
                            const result = eval(evalExp);
                            history.textContent = expression + ' =';
                            lastResult = result.toString();
                            expression = lastResult;
                            updateDisplay(result);
                        } catch (e) {
                            updateDisplay('Erro');
                            expression = '';
                        }
                        break;
                    case 'sin':
                    case 'cos':
                    case 'tan':
                    case 'log':
                        expression += action + '(';
                        updateDisplay(expression);
                        break;
                    case 'sqrt':
                        expression += 'sqrt(';
                        updateDisplay(expression);
                        break;
                    case 'pow2':
                        expression += '**2';
                        updateDisplay(expression);
                        break;
                    case 'pow':
                        expression += '**';
                        updateDisplay(expression);
                        break;
                    case 'pi':
                        expression += 'π';
                        updateDisplay(expression);
                        break;
                    case 'e':
                        expression += 'e';
                        updateDisplay(expression);
                        break;
                    default:
                        expression += action;
                        updateDisplay(expression);
                }
            };
        });
    }

    // ================== WATER TRACKER ==================
    renderWater(container, windowId) {
        const today = new Date().toDateString();
        const state = this.storage.get('water_tracker', { date: today, cups: 0, goal: 8 });
        if (state.date !== today) {
            state.date = today;
            state.cups = 0;
            this.storage.set('water_tracker', state);
        }

        container.innerHTML = `
            <div class="tudoemum-app water-app">
                <div class="water-display">
                    <div class="water-icon">💧</div>
                    <div class="water-progress">
                        <div class="water-fill" id="water-fill-${windowId}" style="height: ${(state.cups / state.goal) * 100}%"></div>
                    </div>
                    <div class="water-count">
                        <span id="water-cups-${windowId}">${state.cups}</span> / ${state.goal} copos
                    </div>
                </div>
                <div class="water-controls">
                    <button id="water-add-${windowId}">+ 1 Copo (250ml)</button>
                    <button id="water-remove-${windowId}">- 1 Copo</button>
                </div>
                <div class="water-settings">
                    <label>Meta diária:</label>
                    <input type="number" id="water-goal-${windowId}" value="${state.goal}" min="1" max="20">
                    <span>copos</span>
                </div>
            </div>
        `;

        this.attachWaterEvents(container, windowId, state);
    }

    attachWaterEvents(container, windowId, state) {
        const cupsEl = container.querySelector(`#water-cups-${windowId}`);
        const fillEl = container.querySelector(`#water-fill-${windowId}`);
        const addBtn = container.querySelector(`#water-add-${windowId}`);
        const removeBtn = container.querySelector(`#water-remove-${windowId}`);
        const goalInput = container.querySelector(`#water-goal-${windowId}`);

        const update = () => {
            cupsEl.textContent = state.cups;
            fillEl.style.height = `${Math.min((state.cups / state.goal) * 100, 100)}%`;
            this.storage.set('water_tracker', state);
        };

        addBtn.onclick = () => {
            state.cups++;
            update();
            if (state.cups === state.goal) {
                Win7Dialog.alert('Parabéns! 🎉', 'Você atingiu sua meta de hidratação!');
            }
        };

        removeBtn.onclick = () => {
            if (state.cups > 0) {
                state.cups--;
                update();
            }
        };

        goalInput.onchange = () => {
            state.goal = parseInt(goalInput.value) || 8;
            update();
        };
    }

    // ================== PASSWORD GENERATOR ==================
    renderPassword(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app password-app">
                <div class="password-output">
                    <input type="text" id="pass-result-${windowId}" readonly value="Clique em Gerar">
                    <button id="pass-copy-${windowId}"><i class="bi bi-clipboard"></i></button>
                </div>
                <div class="password-strength" id="pass-strength-${windowId}"></div>
                <div class="password-options">
                    <div class="pass-option">
                        <label>Comprimento: <span id="pass-len-val-${windowId}">16</span></label>
                        <input type="range" id="pass-length-${windowId}" min="8" max="64" value="16">
                    </div>
                    <label><input type="checkbox" id="pass-upper-${windowId}" checked> Maiúsculas (A-Z)</label>
                    <label><input type="checkbox" id="pass-lower-${windowId}" checked> Minúsculas (a-z)</label>
                    <label><input type="checkbox" id="pass-numbers-${windowId}" checked> Números (0-9)</label>
                    <label><input type="checkbox" id="pass-symbols-${windowId}" checked> Símbolos (!@#$%)</label>
                </div>
                <button class="pass-generate" id="pass-gen-${windowId}">🔐 Gerar Senha</button>
            </div>
        `;

        this.attachPasswordEvents(container, windowId);
    }

    attachPasswordEvents(container, windowId) {
        const result = container.querySelector(`#pass-result-${windowId}`);
        const copyBtn = container.querySelector(`#pass-copy-${windowId}`);
        const strength = container.querySelector(`#pass-strength-${windowId}`);
        const lengthInput = container.querySelector(`#pass-length-${windowId}`);
        const lengthVal = container.querySelector(`#pass-len-val-${windowId}`);
        const genBtn = container.querySelector(`#pass-gen-${windowId}`);

        const upper = container.querySelector(`#pass-upper-${windowId}`);
        const lower = container.querySelector(`#pass-lower-${windowId}`);
        const numbers = container.querySelector(`#pass-numbers-${windowId}`);
        const symbols = container.querySelector(`#pass-symbols-${windowId}`);

        lengthInput.oninput = () => lengthVal.textContent = lengthInput.value;

        const generate = () => {
            let chars = '';
            if (upper.checked) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            if (lower.checked) chars += 'abcdefghijklmnopqrstuvwxyz';
            if (numbers.checked) chars += '0123456789';
            if (symbols.checked) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

            if (!chars) {
                result.value = 'Selecione opções';
                return;
            }

            const len = parseInt(lengthInput.value);
            let pass = '';
            for (let i = 0; i < len; i++) {
                pass += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            result.value = pass;

            // Strength indicator
            let score = 0;
            if (len >= 12) score++;
            if (len >= 16) score++;
            if (upper.checked && lower.checked) score++;
            if (numbers.checked) score++;
            if (symbols.checked) score++;

            const levels = ['Muito Fraca', 'Fraca', 'Média', 'Forte', 'Muito Forte'];
            const colors = ['#ff4444', '#ff8800', '#ffcc00', '#88cc00', '#00cc44'];
            strength.textContent = levels[Math.min(score, 4)];
            strength.style.color = colors[Math.min(score, 4)];
        };

        genBtn.onclick = generate;
        copyBtn.onclick = () => {
            navigator.clipboard.writeText(result.value);
            Win7Dialog.alert('Copiado!', 'Senha copiada para a área de transferência.');
        };

        generate();
    }

    // ================== UNIT CONVERTER ==================
    renderConverter(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app converter-app">
                <div class="converter-type">
                    <select id="conv-type-${windowId}">
                        <option value="length">Comprimento</option>
                        <option value="weight">Peso</option>
                        <option value="temperature">Temperatura</option>
                        <option value="area">Área</option>
                        <option value="volume">Volume</option>
                        <option value="speed">Velocidade</option>
                        <option value="data">Dados</option>
                    </select>
                </div>
                <div class="converter-inputs">
                    <div class="conv-group">
                        <input type="number" id="conv-from-${windowId}" value="1">
                        <select id="conv-from-unit-${windowId}"></select>
                    </div>
                    <div class="conv-arrow">⇄</div>
                    <div class="conv-group">
                        <input type="number" id="conv-to-${windowId}" readonly>
                        <select id="conv-to-unit-${windowId}"></select>
                    </div>
                </div>
                <button id="conv-swap-${windowId}">🔄 Inverter</button>
            </div>
        `;

        this.attachConverterEvents(container, windowId);
    }

    attachConverterEvents(container, windowId) {
        const typeSelect = container.querySelector(`#conv-type-${windowId}`);
        const fromInput = container.querySelector(`#conv-from-${windowId}`);
        const toInput = container.querySelector(`#conv-to-${windowId}`);
        const fromUnit = container.querySelector(`#conv-from-unit-${windowId}`);
        const toUnit = container.querySelector(`#conv-to-unit-${windowId}`);
        const swapBtn = container.querySelector(`#conv-swap-${windowId}`);

        const units = {
            length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.34, ft: 0.3048, in: 0.0254 },
            weight: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.453592, oz: 0.0283495, ton: 1000 },
            temperature: { C: 'C', F: 'F', K: 'K' },
            area: { 'm²': 1, 'km²': 1000000, 'ha': 10000, 'ft²': 0.092903, 'acre': 4046.86 },
            volume: { L: 1, mL: 0.001, 'm³': 1000, gal: 3.78541, qt: 0.946353 },
            speed: { 'km/h': 1, 'm/s': 3.6, 'mph': 1.60934, 'knot': 1.852 },
            data: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 }
        };

        const updateUnits = () => {
            const type = typeSelect.value;
            const opts = Object.keys(units[type]).map(u => `<option value="${u}">${u}</option>`).join('');
            fromUnit.innerHTML = opts;
            toUnit.innerHTML = opts;
            if (toUnit.options.length > 1) toUnit.selectedIndex = 1;
            convert();
        };

        const convert = () => {
            const type = typeSelect.value;
            const val = parseFloat(fromInput.value) || 0;
            const from = fromUnit.value;
            const to = toUnit.value;

            let result;
            if (type === 'temperature') {
                if (from === to) result = val;
                else if (from === 'C' && to === 'F') result = (val * 9/5) + 32;
                else if (from === 'F' && to === 'C') result = (val - 32) * 5/9;
                else if (from === 'C' && to === 'K') result = val + 273.15;
                else if (from === 'K' && to === 'C') result = val - 273.15;
                else if (from === 'F' && to === 'K') result = (val - 32) * 5/9 + 273.15;
                else if (from === 'K' && to === 'F') result = (val - 273.15) * 9/5 + 32;
            } else {
                const baseVal = val * units[type][from];
                result = baseVal / units[type][to];
            }
            toInput.value = result.toFixed(6).replace(/\.?0+$/, '');
        };

        typeSelect.onchange = updateUnits;
        fromInput.oninput = convert;
        fromUnit.onchange = convert;
        toUnit.onchange = convert;

        swapBtn.onclick = () => {
            const tempUnit = fromUnit.value;
            fromUnit.value = toUnit.value;
            toUnit.value = tempUnit;
            convert();
        };

        updateUnits();
    }

    // ================== COLOR PICKER ==================
    renderColorPicker(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app color-picker-app">
                <div class="color-preview" id="color-preview-${windowId}" style="background: #4a90d9;"></div>
                <div class="color-inputs">
                    <input type="color" id="color-input-${windowId}" value="#4a90d9">
                    <div class="color-values">
                        <div><label>HEX</label><input type="text" id="color-hex-${windowId}" value="#4a90d9"></div>
                        <div><label>RGB</label><input type="text" id="color-rgb-${windowId}" value="rgb(74, 144, 217)" readonly></div>
                        <div><label>HSL</label><input type="text" id="color-hsl-${windowId}" value="hsl(211, 67%, 57%)" readonly></div>
                    </div>
                </div>
                <div class="color-palette" id="color-palette-${windowId}"></div>
                <button id="color-copy-${windowId}">📋 Copiar HEX</button>
            </div>
        `;

        this.attachColorPickerEvents(container, windowId);
    }

    attachColorPickerEvents(container, windowId) {
        const preview = container.querySelector(`#color-preview-${windowId}`);
        const input = container.querySelector(`#color-input-${windowId}`);
        const hexInput = container.querySelector(`#color-hex-${windowId}`);
        const rgbInput = container.querySelector(`#color-rgb-${windowId}`);
        const hslInput = container.querySelector(`#color-hsl-${windowId}`);
        const palette = container.querySelector(`#color-palette-${windowId}`);
        const copyBtn = container.querySelector(`#color-copy-${windowId}`);

        const hexToRgb = (hex) => {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            return { r, g, b };
        };

        const rgbToHsl = (r, g, b) => {
            r /= 255; g /= 255; b /= 255;
            const max = Math.max(r, g, b), min = Math.min(r, g, b);
            let h, s, l = (max + min) / 2;
            if (max === min) { h = s = 0; }
            else {
                const d = max - min;
                s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                switch (max) {
                    case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                    case g: h = ((b - r) / d + 2) / 6; break;
                    case b: h = ((r - g) / d + 4) / 6; break;
                }
            }
            return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
        };

        const update = (hex) => {
            preview.style.background = hex;
            input.value = hex;
            hexInput.value = hex;
            const rgb = hexToRgb(hex);
            rgbInput.value = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
            const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
            hslInput.value = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
        };

        input.oninput = () => update(input.value);
        hexInput.onchange = () => {
            if (/^#[0-9A-Fa-f]{6}$/.test(hexInput.value)) {
                update(hexInput.value);
            }
        };

        copyBtn.onclick = () => {
            navigator.clipboard.writeText(hexInput.value);
            Win7Dialog.alert('Copiado!', `Cor ${hexInput.value} copiada!`);
        };

        // Generate palette
        const colors = ['#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#1abc9c', '#3498db', '#9b59b6', '#34495e'];
        palette.innerHTML = colors.map(c => `<div class="palette-color" style="background:${c}" data-color="${c}"></div>`).join('');
        palette.querySelectorAll('.palette-color').forEach(el => {
            el.onclick = () => update(el.getAttribute('data-color'));
        });
    }

    // ================== QR CODE GENERATOR ==================
    renderQRCode(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app qrcode-app">
                <div class="qr-preview" id="qr-preview-${windowId}">
                    <canvas id="qr-canvas-${windowId}" width="200" height="200"></canvas>
                </div>
                <div class="qr-inputs">
                    <textarea id="qr-text-${windowId}" placeholder="Digite o texto ou URL para gerar o QR Code..."></textarea>
                    <button id="qr-generate-${windowId}">Gerar QR Code</button>
                    <button id="qr-download-${windowId}">📥 Baixar</button>
                </div>
            </div>
        `;

        this.attachQRCodeEvents(container, windowId);
    }

    attachQRCodeEvents(container, windowId) {
        const canvas = container.querySelector(`#qr-canvas-${windowId}`);
        const textInput = container.querySelector(`#qr-text-${windowId}`);
        const genBtn = container.querySelector(`#qr-generate-${windowId}`);
        const downloadBtn = container.querySelector(`#qr-download-${windowId}`);

        // Simple QR Code generator (basic implementation)
        const generateQR = (text) => {
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, 200, 200);
            
            if (!text) return;

            // This is a placeholder - for a real QR, you'd need a library like qrcode.js
            // Drawing a stylized placeholder
            ctx.fillStyle = '#000';
            const size = 10;
            const pattern = text.split('').map(c => c.charCodeAt(0) % 2);
            
            for (let y = 0; y < 18; y++) {
                for (let x = 0; x < 18; x++) {
                    const idx = (y * 18 + x) % pattern.length;
                    if (pattern[idx] || (x < 7 && y < 7) || (x > 10 && y < 7) || (x < 7 && y > 10)) {
                        // Position patterns
                        if ((x < 7 && y < 7) || (x > 10 && y < 7) || (x < 7 && y > 10)) {
                            ctx.fillRect(x * size + 10, y * size + 10, size - 1, size - 1);
                        } else if (Math.random() > 0.3) {
                            ctx.fillRect(x * size + 10, y * size + 10, size - 1, size - 1);
                        }
                    }
                }
            }
            
            // Add text indicator
            ctx.font = '10px Arial';
            ctx.fillStyle = '#666';
            ctx.fillText('QR: ' + text.substring(0, 15) + (text.length > 15 ? '...' : ''), 10, 195);
        };

        genBtn.onclick = () => generateQR(textInput.value);
        downloadBtn.onclick = () => {
            const link = document.createElement('a');
            link.download = 'qrcode.png';
            link.href = canvas.toDataURL();
            link.click();
        };

        generateQR('Hello World');
    }

    // ================== CHECKLIST ==================
    renderChecklist(container, windowId) {
        const checklists = this.storage.get('checklists', []);

        container.innerHTML = `
            <div class="tudoemum-app checklist-app">
                <div class="checklist-header">
                    <input type="text" id="check-title-${windowId}" placeholder="Nome da lista...">
                    <button id="check-new-${windowId}"><i class="bi bi-plus-lg"></i> Nova Lista</button>
                </div>
                <div class="checklist-lists" id="check-lists-${windowId}">
                    ${this.renderChecklists(checklists)}
                </div>
            </div>
        `;

        this.attachChecklistEvents(container, windowId, checklists);
    }

    renderChecklists(lists) {
        if (!lists.length) return '<div class="empty-msg">Crie sua primeira checklist!</div>';
        
        return lists.map((list, li) => `
            <div class="checklist-item" data-index="${li}">
                <div class="checklist-title">
                    <span>${list.name}</span>
                    <button class="check-delete"><i class="bi bi-trash"></i></button>
                </div>
                <div class="checklist-items">
                    ${list.items.map((item, ii) => `
                        <label class="${item.done ? 'done' : ''}" data-item="${ii}">
                            <input type="checkbox" ${item.done ? 'checked' : ''}>
                            <span>${item.text}</span>
                        </label>
                    `).join('')}
                </div>
                <div class="checklist-add">
                    <input type="text" placeholder="Adicionar item..." class="item-input">
                    <button class="add-item-btn"><i class="bi bi-plus"></i></button>
                </div>
            </div>
        `).join('');
    }

    attachChecklistEvents(container, windowId, lists) {
        const titleInput = container.querySelector(`#check-title-${windowId}`);
        const newBtn = container.querySelector(`#check-new-${windowId}`);
        const listsContainer = container.querySelector(`#check-lists-${windowId}`);

        const update = () => {
            listsContainer.innerHTML = this.renderChecklists(lists);
            this.storage.set('checklists', lists);
            attachItemEvents();
        };

        const attachItemEvents = () => {
            listsContainer.querySelectorAll('.checklist-item').forEach(listEl => {
                const li = parseInt(listEl.getAttribute('data-index'));
                
                listEl.querySelector('.check-delete').onclick = () => {
                    lists.splice(li, 1);
                    update();
                };

                listEl.querySelectorAll('label').forEach(label => {
                    const ii = parseInt(label.getAttribute('data-item'));
                    label.querySelector('input').onchange = () => {
                        lists[li].items[ii].done = !lists[li].items[ii].done;
                        update();
                    };
                });

                const input = listEl.querySelector('.item-input');
                const addBtn = listEl.querySelector('.add-item-btn');
                addBtn.onclick = () => {
                    if (input.value.trim()) {
                        lists[li].items.push({ text: input.value.trim(), done: false });
                        update();
                    }
                };
                input.onkeypress = (e) => { if (e.key === 'Enter') addBtn.click(); };
            });
        };

        newBtn.onclick = () => {
            const name = titleInput.value.trim() || 'Nova Lista';
            lists.push({ name, items: [] });
            titleInput.value = '';
            update();
        };

        attachItemEvents();
    }

    // ================== DICE ROLLER ==================
    renderDice(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app dice-app">
                <div class="dice-result" id="dice-result-${windowId}">🎲</div>
                <div class="dice-history" id="dice-history-${windowId}"></div>
                <div class="dice-options">
                    <button data-sides="4">D4</button>
                    <button data-sides="6" class="active">D6</button>
                    <button data-sides="8">D8</button>
                    <button data-sides="10">D10</button>
                    <button data-sides="12">D12</button>
                    <button data-sides="20">D20</button>
                    <button data-sides="100">D100</button>
                </div>
                <div class="dice-count">
                    <label>Quantidade:</label>
                    <input type="number" id="dice-count-${windowId}" value="1" min="1" max="10">
                </div>
                <button class="dice-roll" id="dice-roll-${windowId}">🎲 Rolar!</button>
            </div>
        `;

        this.attachDiceEvents(container, windowId);
    }

    attachDiceEvents(container, windowId) {
        const result = container.querySelector(`#dice-result-${windowId}`);
        const history = container.querySelector(`#dice-history-${windowId}`);
        const countInput = container.querySelector(`#dice-count-${windowId}`);
        const rollBtn = container.querySelector(`#dice-roll-${windowId}`);
        const options = container.querySelectorAll('.dice-options button');

        let sides = 6;
        const rolls = [];

        options.forEach(btn => {
            btn.onclick = () => {
                options.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                sides = parseInt(btn.getAttribute('data-sides'));
            };
        });

        rollBtn.onclick = () => {
            const count = parseInt(countInput.value) || 1;
            const results = [];
            for (let i = 0; i < count; i++) {
                results.push(Math.floor(Math.random() * sides) + 1);
            }
            
            result.textContent = results.join(' + ') + (count > 1 ? ` = ${results.reduce((a, b) => a + b, 0)}` : '');
            result.classList.add('rolling');
            setTimeout(() => result.classList.remove('rolling'), 300);

            rolls.unshift(`D${sides}: ${results.join(', ')}`);
            if (rolls.length > 10) rolls.pop();
            history.innerHTML = rolls.map(r => `<div>${r}</div>`).join('');
        };
    }

    // ================== MEMORY GAME ==================
    renderMemoryGame(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app memory-app">
                <div class="memory-stats">
                    <span>Tentativas: <strong id="mem-tries-${windowId}">0</strong></span>
                    <span>Pares: <strong id="mem-pairs-${windowId}">0</strong>/8</span>
                    <button id="mem-restart-${windowId}">🔄 Reiniciar</button>
                </div>
                <div class="memory-grid" id="mem-grid-${windowId}"></div>
            </div>
        `;

        this.attachMemoryGameEvents(container, windowId);
    }

    attachMemoryGameEvents(container, windowId) {
        const grid = container.querySelector(`#mem-grid-${windowId}`);
        const triesEl = container.querySelector(`#mem-tries-${windowId}`);
        const pairsEl = container.querySelector(`#mem-pairs-${windowId}`);
        const restartBtn = container.querySelector(`#mem-restart-${windowId}`);

        const emojis = ['🎮', '🎲', '🎯', '🎪', '🎭', '🎨', '🎬', '🎤'];
        let cards = [];
        let flipped = [];
        let matched = 0;
        let tries = 0;
        let locked = false;

        const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

        const init = () => {
            cards = shuffle([...emojis, ...emojis]);
            matched = 0;
            tries = 0;
            flipped = [];
            locked = false;
            triesEl.textContent = '0';
            pairsEl.textContent = '0';

            grid.innerHTML = cards.map((emoji, i) => `
                <div class="memory-card" data-index="${i}" data-emoji="${emoji}">
                    <div class="card-inner">
                        <div class="card-front">?</div>
                        <div class="card-back">${emoji}</div>
                    </div>
                </div>
            `).join('');

            grid.querySelectorAll('.memory-card').forEach(card => {
                card.onclick = () => flipCard(card);
            });
        };

        const flipCard = (card) => {
            if (locked || card.classList.contains('flipped') || card.classList.contains('matched')) return;

            card.classList.add('flipped');
            flipped.push(card);

            if (flipped.length === 2) {
                tries++;
                triesEl.textContent = tries;
                locked = true;

                const [c1, c2] = flipped;
                if (c1.getAttribute('data-emoji') === c2.getAttribute('data-emoji')) {
                    c1.classList.add('matched');
                    c2.classList.add('matched');
                    matched++;
                    pairsEl.textContent = matched;
                    flipped = [];
                    locked = false;

                    if (matched === 8) {
                        setTimeout(() => Win7Dialog.alert('Parabéns! 🎉', `Você completou em ${tries} tentativas!`), 300);
                    }
                } else {
                    setTimeout(() => {
                        c1.classList.remove('flipped');
                        c2.classList.remove('flipped');
                        flipped = [];
                        locked = false;
                    }, 1000);
                }
            }
        };

        restartBtn.onclick = init;
        init();
    }

    // ================== BMI CALCULATOR ==================
    renderBMI(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app bmi-app">
                <div class="bmi-inputs">
                    <div class="bmi-field">
                        <label>Peso (kg)</label>
                        <input type="number" id="bmi-weight-${windowId}" placeholder="70" min="1" max="500">
                    </div>
                    <div class="bmi-field">
                        <label>Altura (cm)</label>
                        <input type="number" id="bmi-height-${windowId}" placeholder="170" min="50" max="300">
                    </div>
                </div>
                <button id="bmi-calc-${windowId}">Calcular IMC</button>
                <div class="bmi-result" id="bmi-result-${windowId}"></div>
                <div class="bmi-scale">
                    <div class="scale-item" style="background:#3498db">< 18.5<br>Abaixo</div>
                    <div class="scale-item" style="background:#2ecc71">18.5-24.9<br>Normal</div>
                    <div class="scale-item" style="background:#f1c40f">25-29.9<br>Sobrepeso</div>
                    <div class="scale-item" style="background:#e74c3c">> 30<br>Obesidade</div>
                </div>
            </div>
        `;

        this.attachBMIEvents(container, windowId);
    }

    attachBMIEvents(container, windowId) {
        const weightInput = container.querySelector(`#bmi-weight-${windowId}`);
        const heightInput = container.querySelector(`#bmi-height-${windowId}`);
        const calcBtn = container.querySelector(`#bmi-calc-${windowId}`);
        const resultEl = container.querySelector(`#bmi-result-${windowId}`);

        calcBtn.onclick = () => {
            const weight = parseFloat(weightInput.value);
            const height = parseFloat(heightInput.value) / 100;

            if (!weight || !height) {
                resultEl.innerHTML = '<span class="error">Preencha todos os campos</span>';
                return;
            }

            const bmi = weight / (height * height);
            let category, color;

            if (bmi < 18.5) { category = 'Abaixo do peso'; color = '#3498db'; }
            else if (bmi < 25) { category = 'Peso normal'; color = '#2ecc71'; }
            else if (bmi < 30) { category = 'Sobrepeso'; color = '#f1c40f'; }
            else { category = 'Obesidade'; color = '#e74c3c'; }

            resultEl.innerHTML = `
                <div class="bmi-value" style="color:${color}">${bmi.toFixed(1)}</div>
                <div class="bmi-category" style="color:${color}">${category}</div>
            `;
        };
    }

    // ================== HABITS TRACKER ==================
    renderHabits(container, windowId) {
        const habits = this.storage.get('habits_list', []);
        const today = new Date().toISOString().split('T')[0];

        container.innerHTML = `
            <div class="tudoemum-app habits-app">
                <div class="habits-header">
                    <input type="text" id="habit-input-${windowId}" placeholder="Novo hábito...">
                    <button id="habit-add-${windowId}"><i class="bi bi-plus-lg"></i></button>
                </div>
                <div class="habits-list" id="habits-list-${windowId}">
                    ${this.renderHabitsList(habits, today)}
                </div>
            </div>
        `;

        this.attachHabitsEvents(container, windowId, habits);
    }

    renderHabitsList(habits, today) {
        if (!habits.length) return '<div class="empty-msg">Adicione seu primeiro hábito!</div>';

        return habits.map((habit, i) => {
            const done = habit.dates?.includes(today);
            const streak = this.calculateStreak(habit.dates || []);
            return `
                <div class="habit-item ${done ? 'done' : ''}" data-index="${i}">
                    <button class="habit-check ${done ? 'checked' : ''}">
                        <i class="bi ${done ? 'bi-check-circle-fill' : 'bi-circle'}"></i>
                    </button>
                    <span class="habit-name">${habit.name}</span>
                    <span class="habit-streak">🔥 ${streak}</span>
                    <button class="habit-delete"><i class="bi bi-trash"></i></button>
                </div>
            `;
        }).join('');
    }

    calculateStreak(dates) {
        if (!dates.length) return 0;
        const sorted = [...dates].sort().reverse();
        let streak = 0;
        let current = new Date();
        
        for (const date of sorted) {
            const d = new Date(date);
            const diff = Math.floor((current - d) / (1000 * 60 * 60 * 24));
            if (diff <= 1) {
                streak++;
                current = d;
            } else break;
        }
        return streak;
    }

    attachHabitsEvents(container, windowId, habits) {
        const input = container.querySelector(`#habit-input-${windowId}`);
        const addBtn = container.querySelector(`#habit-add-${windowId}`);
        const list = container.querySelector(`#habits-list-${windowId}`);
        const today = new Date().toISOString().split('T')[0];

        const update = () => {
            list.innerHTML = this.renderHabitsList(habits, today);
            this.storage.set('habits_list', habits);
            attachEvents();
        };

        const attachEvents = () => {
            list.querySelectorAll('.habit-item').forEach(item => {
                const idx = parseInt(item.getAttribute('data-index'));
                
                item.querySelector('.habit-check').onclick = () => {
                    if (!habits[idx].dates) habits[idx].dates = [];
                    const todayIdx = habits[idx].dates.indexOf(today);
                    if (todayIdx >= 0) {
                        habits[idx].dates.splice(todayIdx, 1);
                    } else {
                        habits[idx].dates.push(today);
                    }
                    update();
                };

                item.querySelector('.habit-delete').onclick = () => {
                    habits.splice(idx, 1);
                    update();
                };
            });
        };

        addBtn.onclick = () => {
            if (input.value.trim()) {
                habits.push({ name: input.value.trim(), dates: [] });
                input.value = '';
                update();
            }
        };

        input.onkeypress = (e) => { if (e.key === 'Enter') addBtn.click(); };
        attachEvents();
    }

    // ================== TIMEZONE CONVERTER ==================
    renderTimezone(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app timezone-app">
                <div class="tz-current">
                    <div class="tz-local-time" id="tz-local-${windowId}"></div>
                    <div class="tz-label">Hora Local</div>
                </div>
                <div class="tz-converter">
                    <select id="tz-from-${windowId}">
                        <option value="0">UTC+0 (Londres)</option>
                        <option value="-3" selected>UTC-3 (Brasília)</option>
                        <option value="-5">UTC-5 (Nova York)</option>
                        <option value="-8">UTC-8 (Los Angeles)</option>
                        <option value="1">UTC+1 (Paris)</option>
                        <option value="8">UTC+8 (Pequim)</option>
                        <option value="9">UTC+9 (Tóquio)</option>
                    </select>
                    <div class="tz-arrow">→</div>
                    <select id="tz-to-${windowId}">
                        <option value="0">UTC+0 (Londres)</option>
                        <option value="-3">UTC-3 (Brasília)</option>
                        <option value="-5" selected>UTC-5 (Nova York)</option>
                        <option value="-8">UTC-8 (Los Angeles)</option>
                        <option value="1">UTC+1 (Paris)</option>
                        <option value="8">UTC+8 (Pequim)</option>
                        <option value="9">UTC+9 (Tóquio)</option>
                    </select>
                </div>
                <div class="tz-input">
                    <input type="time" id="tz-time-${windowId}" value="12:00">
                </div>
                <div class="tz-result" id="tz-result-${windowId}">15:00</div>
            </div>
        `;

        this.attachTimezoneEvents(container, windowId);
    }

    attachTimezoneEvents(container, windowId) {
        const localEl = container.querySelector(`#tz-local-${windowId}`);
        const fromSelect = container.querySelector(`#tz-from-${windowId}`);
        const toSelect = container.querySelector(`#tz-to-${windowId}`);
        const timeInput = container.querySelector(`#tz-time-${windowId}`);
        const resultEl = container.querySelector(`#tz-result-${windowId}`);

        const updateLocal = () => {
            localEl.textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        };

        const convert = () => {
            const [hours, minutes] = timeInput.value.split(':').map(Number);
            const fromOffset = parseInt(fromSelect.value);
            const toOffset = parseInt(toSelect.value);
            const diff = toOffset - fromOffset;
            
            let newHours = hours + diff;
            if (newHours < 0) newHours += 24;
            if (newHours >= 24) newHours -= 24;

            resultEl.textContent = `${newHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        };

        updateLocal();
        setInterval(updateLocal, 1000);

        fromSelect.onchange = convert;
        toSelect.onchange = convert;
        timeInput.oninput = convert;
        convert();
    }

    // ================== PLANNER SEMANAL ==================
    renderPlanner(container, windowId) {
        const days = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
        const tasks = this.storage.get('planner_tasks', {});

        container.innerHTML = `
            <div class="tudoemum-app planner-app">
                <div class="planner-header">
                    <button id="planner-prev-${windowId}"><i class="bi bi-chevron-left"></i></button>
                    <h3 id="planner-week-${windowId}">Semana Atual</h3>
                    <button id="planner-next-${windowId}"><i class="bi bi-chevron-right"></i></button>
                </div>
                <div class="planner-grid">
                    ${days.map((day, i) => `
                        <div class="planner-day" data-day="${i}">
                            <div class="day-header">${day}</div>
                            <div class="day-tasks" id="planner-day-${windowId}-${i}">
                                ${(tasks[i] || []).map((task, ti) => `
                                    <div class="day-task" data-index="${ti}">
                                        <span>${task}</span>
                                        <button class="task-delete"><i class="bi bi-x"></i></button>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="day-add">
                                <input type="text" placeholder="+ Adicionar" class="day-input" data-day="${i}">
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        this.attachPlannerEvents(container, windowId, tasks, days);
    }

    attachPlannerEvents(container, windowId, tasks, days) {
        const update = () => {
            days.forEach((_, i) => {
                const dayEl = container.querySelector(`#planner-day-${windowId}-${i}`);
                dayEl.innerHTML = (tasks[i] || []).map((task, ti) => `
                    <div class="day-task" data-index="${ti}">
                        <span>${task}</span>
                        <button class="task-delete"><i class="bi bi-x"></i></button>
                    </div>
                `).join('');
            });
            this.storage.set('planner_tasks', tasks);
            attachTaskEvents();
        };

        const attachTaskEvents = () => {
            container.querySelectorAll('.day-task').forEach(task => {
                const dayEl = task.closest('.planner-day');
                const dayIdx = parseInt(dayEl.getAttribute('data-day'));
                const taskIdx = parseInt(task.getAttribute('data-index'));
                task.querySelector('.task-delete').onclick = () => {
                    tasks[dayIdx].splice(taskIdx, 1);
                    update();
                };
            });
        };

        container.querySelectorAll('.day-input').forEach(input => {
            input.onkeypress = (e) => {
                if (e.key === 'Enter' && input.value.trim()) {
                    const day = parseInt(input.getAttribute('data-day'));
                    if (!tasks[day]) tasks[day] = [];
                    tasks[day].push(input.value.trim());
                    input.value = '';
                    update();
                }
            };
        });

        attachTaskEvents();
    }

    // ================== CONTROLE DE DESPESAS ==================
    renderExpenses(container, windowId) {
        const expenses = this.storage.get('expenses_list', []);
        const categories = ['Alimentação', 'Transporte', 'Moradia', 'Lazer', 'Saúde', 'Educação', 'Outros'];

        container.innerHTML = `
            <div class="tudoemum-app expenses-app">
                <div class="expenses-summary">
                    <div class="expense-total">
                        <span>Total do Mês</span>
                        <strong id="exp-total-${windowId}">R$ ${this.calcExpenseTotal(expenses).toFixed(2)}</strong>
                    </div>
                </div>
                <div class="expenses-form">
                    <input type="text" id="exp-desc-${windowId}" placeholder="Descrição">
                    <input type="number" id="exp-value-${windowId}" placeholder="Valor" step="0.01">
                    <select id="exp-cat-${windowId}">
                        ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
                    </select>
                    <button id="exp-add-${windowId}"><i class="bi bi-plus-lg"></i></button>
                </div>
                <div class="expenses-list" id="exp-list-${windowId}">
                    ${this.renderExpensesList(expenses)}
                </div>
            </div>
        `;

        this.attachExpensesEvents(container, windowId, expenses);
    }

    calcExpenseTotal(expenses) {
        const now = new Date();
        return expenses
            .filter(e => new Date(e.date).getMonth() === now.getMonth())
            .reduce((sum, e) => sum + e.value, 0);
    }

    renderExpensesList(expenses) {
        if (!expenses.length) return '<div class="empty-msg">Nenhuma despesa registrada</div>';
        return expenses.slice(0, 20).map((e, i) => `
            <div class="expense-item" data-index="${i}">
                <div class="expense-info">
                    <span class="expense-desc">${e.desc}</span>
                    <span class="expense-cat">${e.category}</span>
                </div>
                <div class="expense-value">-R$ ${e.value.toFixed(2)}</div>
                <button class="expense-delete"><i class="bi bi-trash"></i></button>
            </div>
        `).join('');
    }

    attachExpensesEvents(container, windowId, expenses) {
        const descInput = container.querySelector(`#exp-desc-${windowId}`);
        const valueInput = container.querySelector(`#exp-value-${windowId}`);
        const catSelect = container.querySelector(`#exp-cat-${windowId}`);
        const addBtn = container.querySelector(`#exp-add-${windowId}`);
        const list = container.querySelector(`#exp-list-${windowId}`);
        const totalEl = container.querySelector(`#exp-total-${windowId}`);

        const update = () => {
            list.innerHTML = this.renderExpensesList(expenses);
            totalEl.textContent = `R$ ${this.calcExpenseTotal(expenses).toFixed(2)}`;
            this.storage.set('expenses_list', expenses);
            attachEvents();
        };

        const attachEvents = () => {
            list.querySelectorAll('.expense-item').forEach(item => {
                const idx = parseInt(item.getAttribute('data-index'));
                item.querySelector('.expense-delete').onclick = () => {
                    expenses.splice(idx, 1);
                    update();
                };
            });
        };

        addBtn.onclick = () => {
            const desc = descInput.value.trim();
            const value = parseFloat(valueInput.value);
            if (desc && value > 0) {
                expenses.unshift({ desc, value, category: catSelect.value, date: Date.now() });
                descInput.value = '';
                valueInput.value = '';
                update();
            }
        };

        attachEvents();
    }

    // ================== ORÇAMENTO MENSAL ==================
    renderBudget(container, windowId) {
        const budget = this.storage.get('monthly_budget', {
            income: 0,
            categories: [
                { name: 'Moradia', limit: 0, spent: 0 },
                { name: 'Alimentação', limit: 0, spent: 0 },
                { name: 'Transporte', limit: 0, spent: 0 },
                { name: 'Lazer', limit: 0, spent: 0 },
                { name: 'Outros', limit: 0, spent: 0 }
            ]
        });

        container.innerHTML = `
            <div class="tudoemum-app budget-app">
                <div class="budget-income">
                    <label>Renda Mensal</label>
                    <input type="number" id="budget-income-${windowId}" value="${budget.income}" placeholder="0.00">
                </div>
                <div class="budget-categories" id="budget-cats-${windowId}">
                    ${budget.categories.map((cat, i) => `
                        <div class="budget-category" data-index="${i}">
                            <div class="cat-header">
                                <span>${cat.name}</span>
                                <input type="number" class="cat-limit" value="${cat.limit}" placeholder="Limite">
                            </div>
                            <div class="cat-bar">
                                <div class="cat-fill" style="width: ${cat.limit ? (cat.spent / cat.limit * 100) : 0}%"></div>
                            </div>
                            <div class="cat-values">
                                <span>Gasto: R$ ${cat.spent.toFixed(2)}</span>
                                <span>Limite: R$ ${cat.limit.toFixed(2)}</span>
                            </div>
                            <input type="number" class="cat-spent" placeholder="Adicionar gasto" step="0.01">
                        </div>
                    `).join('')}
                </div>
                <div class="budget-summary">
                    <div>Disponível: <strong id="budget-avail-${windowId}">R$ ${(budget.income - budget.categories.reduce((s, c) => s + c.spent, 0)).toFixed(2)}</strong></div>
                </div>
            </div>
        `;

        this.attachBudgetEvents(container, windowId, budget);
    }

    attachBudgetEvents(container, windowId, budget) {
        const incomeInput = container.querySelector(`#budget-income-${windowId}`);
        const availEl = container.querySelector(`#budget-avail-${windowId}`);

        const update = () => {
            const totalSpent = budget.categories.reduce((s, c) => s + c.spent, 0);
            availEl.textContent = `R$ ${(budget.income - totalSpent).toFixed(2)}`;
            this.storage.set('monthly_budget', budget);
        };

        incomeInput.onchange = () => {
            budget.income = parseFloat(incomeInput.value) || 0;
            update();
        };

        container.querySelectorAll('.budget-category').forEach(catEl => {
            const idx = parseInt(catEl.getAttribute('data-index'));
            const limitInput = catEl.querySelector('.cat-limit');
            const spentInput = catEl.querySelector('.cat-spent');
            const fill = catEl.querySelector('.cat-fill');
            const values = catEl.querySelector('.cat-values');

            limitInput.onchange = () => {
                budget.categories[idx].limit = parseFloat(limitInput.value) || 0;
                fill.style.width = `${budget.categories[idx].limit ? (budget.categories[idx].spent / budget.categories[idx].limit * 100) : 0}%`;
                values.innerHTML = `<span>Gasto: R$ ${budget.categories[idx].spent.toFixed(2)}</span><span>Limite: R$ ${budget.categories[idx].limit.toFixed(2)}</span>`;
                update();
            };

            spentInput.onkeypress = (e) => {
                if (e.key === 'Enter') {
                    const val = parseFloat(spentInput.value) || 0;
                    budget.categories[idx].spent += val;
                    spentInput.value = '';
                    fill.style.width = `${budget.categories[idx].limit ? (budget.categories[idx].spent / budget.categories[idx].limit * 100) : 0}%`;
                    values.innerHTML = `<span>Gasto: R$ ${budget.categories[idx].spent.toFixed(2)}</span><span>Limite: R$ ${budget.categories[idx].limit.toFixed(2)}</span>`;
                    update();
                }
            };
        });
    }

    // ================== CARTEIRA DE INVESTIMENTOS ==================
    renderInvestments(container, windowId) {
        const portfolio = this.storage.get('investments', []);

        container.innerHTML = `
            <div class="tudoemum-app investments-app">
                <div class="invest-summary">
                    <div class="invest-total">
                        <span>Patrimônio Total</span>
                        <strong id="invest-total-${windowId}">R$ ${portfolio.reduce((s, i) => s + i.value, 0).toFixed(2)}</strong>
                    </div>
                </div>
                <div class="invest-form">
                    <input type="text" id="invest-name-${windowId}" placeholder="Nome do ativo">
                    <select id="invest-type-${windowId}">
                        <option value="Ações">Ações</option>
                        <option value="FIIs">FIIs</option>
                        <option value="Renda Fixa">Renda Fixa</option>
                        <option value="Cripto">Cripto</option>
                        <option value="Outros">Outros</option>
                    </select>
                    <input type="number" id="invest-value-${windowId}" placeholder="Valor" step="0.01">
                    <button id="invest-add-${windowId}"><i class="bi bi-plus-lg"></i></button>
                </div>
                <div class="invest-list" id="invest-list-${windowId}">
                    ${this.renderInvestmentsList(portfolio)}
                </div>
            </div>
        `;

        this.attachInvestmentsEvents(container, windowId, portfolio);
    }

    renderInvestmentsList(portfolio) {
        if (!portfolio.length) return '<div class="empty-msg">Nenhum investimento cadastrado</div>';
        const total = portfolio.reduce((s, i) => s + i.value, 0);
        return portfolio.map((inv, i) => `
            <div class="invest-item" data-index="${i}">
                <div class="invest-info">
                    <span class="invest-name">${inv.name}</span>
                    <span class="invest-type">${inv.type}</span>
                </div>
                <div class="invest-values">
                    <span class="invest-value">R$ ${inv.value.toFixed(2)}</span>
                    <span class="invest-percent">${(inv.value / total * 100).toFixed(1)}%</span>
                </div>
                <button class="invest-delete"><i class="bi bi-trash"></i></button>
            </div>
        `).join('');
    }

    attachInvestmentsEvents(container, windowId, portfolio) {
        const nameInput = container.querySelector(`#invest-name-${windowId}`);
        const typeSelect = container.querySelector(`#invest-type-${windowId}`);
        const valueInput = container.querySelector(`#invest-value-${windowId}`);
        const addBtn = container.querySelector(`#invest-add-${windowId}`);
        const list = container.querySelector(`#invest-list-${windowId}`);
        const totalEl = container.querySelector(`#invest-total-${windowId}`);

        const update = () => {
            list.innerHTML = this.renderInvestmentsList(portfolio);
            totalEl.textContent = `R$ ${portfolio.reduce((s, i) => s + i.value, 0).toFixed(2)}`;
            this.storage.set('investments', portfolio);
            attachEvents();
        };

        const attachEvents = () => {
            list.querySelectorAll('.invest-item').forEach(item => {
                const idx = parseInt(item.getAttribute('data-index'));
                item.querySelector('.invest-delete').onclick = () => {
                    portfolio.splice(idx, 1);
                    update();
                };
            });
        };

        addBtn.onclick = () => {
            const name = nameInput.value.trim();
            const value = parseFloat(valueInput.value);
            if (name && value > 0) {
                portfolio.push({ name, type: typeSelect.value, value });
                nameInput.value = '';
                valueInput.value = '';
                update();
            }
        };

        attachEvents();
    }

    // ================== SIMULADOR DE EMPRÉSTIMO ==================
    renderLoan(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app loan-app">
                <div class="loan-inputs">
                    <div class="loan-field">
                        <label>Valor do Empréstimo</label>
                        <input type="number" id="loan-amount-${windowId}" value="10000" step="100">
                    </div>
                    <div class="loan-field">
                        <label>Taxa de Juros (% a.m.)</label>
                        <input type="number" id="loan-rate-${windowId}" value="1.5" step="0.1">
                    </div>
                    <div class="loan-field">
                        <label>Prazo (meses)</label>
                        <input type="number" id="loan-months-${windowId}" value="12" min="1" max="360">
                    </div>
                </div>
                <button class="loan-calc-btn" id="loan-calc-${windowId}">Calcular</button>
                <div class="loan-result" id="loan-result-${windowId}">
                    <div class="loan-item">
                        <span>Parcela Mensal</span>
                        <strong id="loan-payment-${windowId}">R$ 0,00</strong>
                    </div>
                    <div class="loan-item">
                        <span>Total a Pagar</span>
                        <strong id="loan-total-${windowId}">R$ 0,00</strong>
                    </div>
                    <div class="loan-item">
                        <span>Total de Juros</span>
                        <strong id="loan-interest-${windowId}">R$ 0,00</strong>
                    </div>
                </div>
            </div>
        `;

        this.attachLoanEvents(container, windowId);
    }

    attachLoanEvents(container, windowId) {
        const amountInput = container.querySelector(`#loan-amount-${windowId}`);
        const rateInput = container.querySelector(`#loan-rate-${windowId}`);
        const monthsInput = container.querySelector(`#loan-months-${windowId}`);
        const calcBtn = container.querySelector(`#loan-calc-${windowId}`);
        const paymentEl = container.querySelector(`#loan-payment-${windowId}`);
        const totalEl = container.querySelector(`#loan-total-${windowId}`);
        const interestEl = container.querySelector(`#loan-interest-${windowId}`);

        const calculate = () => {
            const P = parseFloat(amountInput.value) || 0;
            const r = (parseFloat(rateInput.value) || 0) / 100;
            const n = parseInt(monthsInput.value) || 1;

            // Fórmula Price: PMT = P * [r(1+r)^n] / [(1+r)^n - 1]
            const payment = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const total = payment * n;
            const interest = total - P;

            paymentEl.textContent = `R$ ${payment.toFixed(2)}`;
            totalEl.textContent = `R$ ${total.toFixed(2)}`;
            interestEl.textContent = `R$ ${interest.toFixed(2)}`;
        };

        calcBtn.onclick = calculate;
        calculate();
    }

    // ================== METAS FINANCEIRAS ==================
    renderGoals(container, windowId) {
        const goals = this.storage.get('financial_goals', []);

        container.innerHTML = `
            <div class="tudoemum-app goals-app">
                <div class="goals-form">
                    <input type="text" id="goal-name-${windowId}" placeholder="Nome da meta">
                    <input type="number" id="goal-target-${windowId}" placeholder="Valor alvo">
                    <button id="goal-add-${windowId}"><i class="bi bi-plus-lg"></i> Criar</button>
                </div>
                <div class="goals-list" id="goals-list-${windowId}">
                    ${this.renderGoalsList(goals)}
                </div>
            </div>
        `;

        this.attachGoalsEvents(container, windowId, goals);
    }

    renderGoalsList(goals) {
        if (!goals.length) return '<div class="empty-msg">Crie sua primeira meta!</div>';
        return goals.map((g, i) => `
            <div class="goal-item" data-index="${i}">
                <div class="goal-header">
                    <span class="goal-name">${g.name}</span>
                    <button class="goal-delete"><i class="bi bi-trash"></i></button>
                </div>
                <div class="goal-progress">
                    <div class="goal-bar">
                        <div class="goal-fill" style="width: ${(g.current / g.target * 100)}%"></div>
                    </div>
                    <span>${(g.current / g.target * 100).toFixed(0)}%</span>
                </div>
                <div class="goal-values">
                    <span>R$ ${g.current.toFixed(2)} / R$ ${g.target.toFixed(2)}</span>
                </div>
                <div class="goal-add-funds">
                    <input type="number" placeholder="Adicionar valor" class="goal-deposit" step="0.01">
                    <button class="goal-deposit-btn"><i class="bi bi-plus"></i></button>
                </div>
            </div>
        `).join('');
    }

    attachGoalsEvents(container, windowId, goals) {
        const nameInput = container.querySelector(`#goal-name-${windowId}`);
        const targetInput = container.querySelector(`#goal-target-${windowId}`);
        const addBtn = container.querySelector(`#goal-add-${windowId}`);
        const list = container.querySelector(`#goals-list-${windowId}`);

        const update = () => {
            list.innerHTML = this.renderGoalsList(goals);
            this.storage.set('financial_goals', goals);
            attachEvents();
        };

        const attachEvents = () => {
            list.querySelectorAll('.goal-item').forEach(item => {
                const idx = parseInt(item.getAttribute('data-index'));
                
                item.querySelector('.goal-delete').onclick = () => {
                    goals.splice(idx, 1);
                    update();
                };

                const depositInput = item.querySelector('.goal-deposit');
                const depositBtn = item.querySelector('.goal-deposit-btn');
                depositBtn.onclick = () => {
                    const val = parseFloat(depositInput.value) || 0;
                    if (val > 0) {
                        goals[idx].current += val;
                        update();
                    }
                };
            });
        };

        addBtn.onclick = () => {
            const name = nameInput.value.trim();
            const target = parseFloat(targetInput.value);
            if (name && target > 0) {
                goals.push({ name, target, current: 0 });
                nameInput.value = '';
                targetInput.value = '';
                update();
            }
        };

        attachEvents();
    }

    // ================== CONTADOR DE CALORIAS ==================
    renderCalories(container, windowId) {
        const today = new Date().toDateString();
        const data = this.storage.get('calories_data', { date: today, meals: [], goal: 2000 });
        if (data.date !== today) {
            data.date = today;
            data.meals = [];
            this.storage.set('calories_data', data);
        }

        const foods = [
            { name: 'Arroz (100g)', cal: 130 },
            { name: 'Feijão (100g)', cal: 77 },
            { name: 'Frango (100g)', cal: 165 },
            { name: 'Ovo', cal: 78 },
            { name: 'Pão francês', cal: 135 },
            { name: 'Banana', cal: 89 },
            { name: 'Maçã', cal: 52 },
            { name: 'Leite (200ml)', cal: 120 }
        ];

        container.innerHTML = `
            <div class="tudoemum-app calories-app">
                <div class="cal-summary">
                    <div class="cal-progress">
                        <svg viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="#e0e0e0" stroke-width="8"/>
                            <circle cx="50" cy="50" r="45" fill="none" stroke="#4caf50" stroke-width="8" 
                                stroke-dasharray="${2 * Math.PI * 45}" 
                                stroke-dashoffset="${2 * Math.PI * 45 * (1 - Math.min(data.meals.reduce((s, m) => s + m.cal, 0) / data.goal, 1))}"
                                transform="rotate(-90 50 50)"/>
                        </svg>
                        <div class="cal-center">
                            <span id="cal-consumed-${windowId}">${data.meals.reduce((s, m) => s + m.cal, 0)}</span>
                            <small>/ ${data.goal} kcal</small>
                        </div>
                    </div>
                </div>
                <div class="cal-add">
                    <select id="cal-food-${windowId}">
                        ${foods.map(f => `<option value="${f.cal}">${f.name} (${f.cal} kcal)</option>`).join('')}
                        <option value="custom">Personalizado...</option>
                    </select>
                    <input type="number" id="cal-custom-${windowId}" placeholder="kcal" style="display:none">
                    <button id="cal-add-${windowId}"><i class="bi bi-plus-lg"></i></button>
                </div>
                <div class="cal-meals" id="cal-meals-${windowId}">
                    ${data.meals.map((m, i) => `
                        <div class="cal-meal" data-index="${i}">
                            <span>${m.name}</span>
                            <span>${m.cal} kcal</span>
                            <button class="meal-delete"><i class="bi bi-x"></i></button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        this.attachCaloriesEvents(container, windowId, data, foods);
    }

    attachCaloriesEvents(container, windowId, data, foods) {
        const foodSelect = container.querySelector(`#cal-food-${windowId}`);
        const customInput = container.querySelector(`#cal-custom-${windowId}`);
        const addBtn = container.querySelector(`#cal-add-${windowId}`);
        const mealsList = container.querySelector(`#cal-meals-${windowId}`);
        const consumedEl = container.querySelector(`#cal-consumed-${windowId}`);

        foodSelect.onchange = () => {
            customInput.style.display = foodSelect.value === 'custom' ? 'block' : 'none';
        };

        const update = () => {
            const total = data.meals.reduce((s, m) => s + m.cal, 0);
            consumedEl.textContent = total;
            mealsList.innerHTML = data.meals.map((m, i) => `
                <div class="cal-meal" data-index="${i}">
                    <span>${m.name}</span>
                    <span>${m.cal} kcal</span>
                    <button class="meal-delete"><i class="bi bi-x"></i></button>
                </div>
            `).join('');
            this.storage.set('calories_data', data);
            attachEvents();
        };

        const attachEvents = () => {
            mealsList.querySelectorAll('.cal-meal').forEach(meal => {
                const idx = parseInt(meal.getAttribute('data-index'));
                meal.querySelector('.meal-delete').onclick = () => {
                    data.meals.splice(idx, 1);
                    update();
                };
            });
        };

        addBtn.onclick = () => {
            let cal, name;
            if (foodSelect.value === 'custom') {
                cal = parseInt(customInput.value) || 0;
                name = 'Personalizado';
                customInput.value = '';
            } else {
                cal = parseInt(foodSelect.value);
                name = foodSelect.options[foodSelect.selectedIndex].text.split(' (')[0];
            }
            if (cal > 0) {
                data.meals.push({ name, cal });
                update();
            }
        };

        attachEvents();
    }

    // ================== TREINOS ==================
    renderWorkout(container, windowId) {
        const workouts = this.storage.get('workout_routines', [
            { name: 'Peito', exercises: ['Supino reto 4x12', 'Supino inclinado 3x12', 'Crucifixo 3x15'] },
            { name: 'Costas', exercises: ['Puxada frontal 4x12', 'Remada curvada 4x10', 'Pulldown 3x12'] },
            { name: 'Pernas', exercises: ['Agachamento 4x12', 'Leg press 4x15', 'Extensora 3x12'] }
        ]);

        container.innerHTML = `
            <div class="tudoemum-app workout-app">
                <div class="workout-header">
                    <input type="text" id="workout-name-${windowId}" placeholder="Nome do treino">
                    <button id="workout-add-${windowId}"><i class="bi bi-plus-lg"></i></button>
                </div>
                <div class="workout-list" id="workout-list-${windowId}">
                    ${this.renderWorkoutList(workouts)}
                </div>
            </div>
        `;

        this.attachWorkoutEvents(container, windowId, workouts);
    }

    renderWorkoutList(workouts) {
        return workouts.map((w, i) => `
            <div class="workout-routine" data-index="${i}">
                <div class="routine-header">
                    <h4>${w.name}</h4>
                    <button class="routine-delete"><i class="bi bi-trash"></i></button>
                </div>
                <div class="routine-exercises">
                    ${w.exercises.map((ex, ei) => `
                        <div class="exercise" data-ex="${ei}">
                            <input type="checkbox">
                            <span>${ex}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="routine-add-ex">
                    <input type="text" placeholder="Adicionar exercício" class="ex-input">
                    <button class="ex-add-btn"><i class="bi bi-plus"></i></button>
                </div>
            </div>
        `).join('');
    }

    attachWorkoutEvents(container, windowId, workouts) {
        const nameInput = container.querySelector(`#workout-name-${windowId}`);
        const addBtn = container.querySelector(`#workout-add-${windowId}`);
        const list = container.querySelector(`#workout-list-${windowId}`);

        const update = () => {
            list.innerHTML = this.renderWorkoutList(workouts);
            this.storage.set('workout_routines', workouts);
            attachEvents();
        };

        const attachEvents = () => {
            list.querySelectorAll('.workout-routine').forEach(routine => {
                const idx = parseInt(routine.getAttribute('data-index'));
                
                routine.querySelector('.routine-delete').onclick = () => {
                    workouts.splice(idx, 1);
                    update();
                };

                const exInput = routine.querySelector('.ex-input');
                const exAddBtn = routine.querySelector('.ex-add-btn');
                exAddBtn.onclick = () => {
                    if (exInput.value.trim()) {
                        workouts[idx].exercises.push(exInput.value.trim());
                        update();
                    }
                };
            });
        };

        addBtn.onclick = () => {
            if (nameInput.value.trim()) {
                workouts.push({ name: nameInput.value.trim(), exercises: [] });
                nameInput.value = '';
                update();
            }
        };

        attachEvents();
    }

    // ================== MEDITAÇÃO ==================
    renderMeditation(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app meditation-app">
                <div class="med-visual" id="med-visual-${windowId}">
                    <div class="med-circle"></div>
                </div>
                <div class="med-timer" id="med-timer-${windowId}">5:00</div>
                <div class="med-instruction" id="med-instruction-${windowId}">Respire...</div>
                <div class="med-controls">
                    <select id="med-duration-${windowId}">
                        <option value="1">1 minuto</option>
                        <option value="3">3 minutos</option>
                        <option value="5" selected>5 minutos</option>
                        <option value="10">10 minutos</option>
                        <option value="15">15 minutos</option>
                    </select>
                    <button id="med-start-${windowId}"><i class="bi bi-play-fill"></i> Iniciar</button>
                </div>
                <div class="med-stats">
                    <span>Sessões hoje: <strong id="med-sessions-${windowId}">${this.storage.get('meditation_sessions', 0)}</strong></span>
                </div>
            </div>
        `;

        this.attachMeditationEvents(container, windowId);
    }

    attachMeditationEvents(container, windowId) {
        const visual = container.querySelector(`#med-visual-${windowId}`);
        const circle = visual.querySelector('.med-circle');
        const timerEl = container.querySelector(`#med-timer-${windowId}`);
        const instructionEl = container.querySelector(`#med-instruction-${windowId}`);
        const durationSelect = container.querySelector(`#med-duration-${windowId}`);
        const startBtn = container.querySelector(`#med-start-${windowId}`);
        const sessionsEl = container.querySelector(`#med-sessions-${windowId}`);

        let timer = null;
        let breathing = null;

        startBtn.onclick = () => {
            if (timer) {
                clearInterval(timer);
                clearInterval(breathing);
                timer = null;
                startBtn.innerHTML = '<i class="bi bi-play-fill"></i> Iniciar';
                circle.style.animation = 'none';
                return;
            }

            let timeLeft = parseInt(durationSelect.value) * 60;
            startBtn.innerHTML = '<i class="bi bi-stop-fill"></i> Parar';
            circle.style.animation = 'breathe 8s ease-in-out infinite';

            const breathCycle = ['Inspire...', 'Segure...', 'Expire...', 'Segure...'];
            let breathIdx = 0;
            instructionEl.textContent = breathCycle[0];
            breathing = setInterval(() => {
                breathIdx = (breathIdx + 1) % 4;
                instructionEl.textContent = breathCycle[breathIdx];
            }, 2000);

            timer = setInterval(() => {
                timeLeft--;
                const mins = Math.floor(timeLeft / 60);
                const secs = timeLeft % 60;
                timerEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;

                if (timeLeft <= 0) {
                    clearInterval(timer);
                    clearInterval(breathing);
                    timer = null;
                    startBtn.innerHTML = '<i class="bi bi-play-fill"></i> Iniciar';
                    circle.style.animation = 'none';
                    instructionEl.textContent = 'Sessão completa!';
                    
                    const sessions = this.storage.get('meditation_sessions', 0) + 1;
                    this.storage.set('meditation_sessions', sessions);
                    sessionsEl.textContent = sessions;
                }
            }, 1000);
        };
    }

    // ================== FLASHCARDS ==================
    renderFlashcards(container, windowId) {
        const decks = this.storage.get('flashcard_decks', []);

        container.innerHTML = `
            <div class="tudoemum-app flashcards-app">
                <div class="flash-sidebar">
                    <button id="flash-new-deck-${windowId}"><i class="bi bi-plus-lg"></i> Novo Deck</button>
                    <div class="flash-decks" id="flash-decks-${windowId}">
                        ${decks.map((d, i) => `
                            <div class="flash-deck-item" data-index="${i}">
                                <span>${d.name}</span>
                                <small>${d.cards.length} cards</small>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="flash-main" id="flash-main-${windowId}">
                    <div class="flash-empty">Selecione ou crie um deck</div>
                </div>
            </div>
        `;

        this.attachFlashcardsEvents(container, windowId, decks);
    }

    attachFlashcardsEvents(container, windowId, decks) {
        const decksList = container.querySelector(`#flash-decks-${windowId}`);
        const mainArea = container.querySelector(`#flash-main-${windowId}`);
        const newDeckBtn = container.querySelector(`#flash-new-deck-${windowId}`);
        let currentDeck = -1;
        let currentCard = 0;
        let showingAnswer = false;

        const updateDecks = () => {
            decksList.innerHTML = decks.map((d, i) => `
                <div class="flash-deck-item ${currentDeck === i ? 'active' : ''}" data-index="${i}">
                    <span>${d.name}</span>
                    <small>${d.cards.length} cards</small>
                </div>
            `).join('');
            this.storage.set('flashcard_decks', decks);
            attachDeckEvents();
        };

        const showDeck = (idx) => {
            currentDeck = idx;
            currentCard = 0;
            showingAnswer = false;
            const deck = decks[idx];

            if (!deck.cards.length) {
                mainArea.innerHTML = `
                    <div class="flash-add-card">
                        <h4>${deck.name}</h4>
                        <input type="text" id="flash-front-${windowId}" placeholder="Frente (pergunta)">
                        <input type="text" id="flash-back-${windowId}" placeholder="Verso (resposta)">
                        <button id="flash-add-card-${windowId}">Adicionar Card</button>
                    </div>
                `;
                container.querySelector(`#flash-add-card-${windowId}`).onclick = () => {
                    const front = container.querySelector(`#flash-front-${windowId}`).value.trim();
                    const back = container.querySelector(`#flash-back-${windowId}`).value.trim();
                    if (front && back) {
                        deck.cards.push({ front, back });
                        updateDecks();
                        showDeck(idx);
                    }
                };
            } else {
                showCard();
            }
        };

        const showCard = () => {
            const deck = decks[currentDeck];
            const card = deck.cards[currentCard];
            mainArea.innerHTML = `
                <div class="flash-study">
                    <div class="flash-card ${showingAnswer ? 'flipped' : ''}" id="flash-card-${windowId}">
                        <div class="flash-front">${card.front}</div>
                        <div class="flash-back">${card.back}</div>
                    </div>
                    <div class="flash-nav">
                        <button id="flash-prev-${windowId}" ${currentCard === 0 ? 'disabled' : ''}><i class="bi bi-chevron-left"></i></button>
                        <span>${currentCard + 1} / ${deck.cards.length}</span>
                        <button id="flash-next-${windowId}" ${currentCard === deck.cards.length - 1 ? 'disabled' : ''}><i class="bi bi-chevron-right"></i></button>
                    </div>
                    <button id="flash-flip-${windowId}">Virar Card</button>
                    <button id="flash-add-more-${windowId}">+ Adicionar Card</button>
                </div>
            `;

            container.querySelector(`#flash-card-${windowId}`).onclick = () => {
                showingAnswer = !showingAnswer;
                showCard();
            };
            container.querySelector(`#flash-flip-${windowId}`).onclick = () => {
                showingAnswer = !showingAnswer;
                showCard();
            };
            container.querySelector(`#flash-prev-${windowId}`).onclick = () => {
                if (currentCard > 0) { currentCard--; showingAnswer = false; showCard(); }
            };
            container.querySelector(`#flash-next-${windowId}`).onclick = () => {
                if (currentCard < deck.cards.length - 1) { currentCard++; showingAnswer = false; showCard(); }
            };
            container.querySelector(`#flash-add-more-${windowId}`).onclick = () => {
                mainArea.innerHTML = `
                    <div class="flash-add-card">
                        <input type="text" id="flash-front-${windowId}" placeholder="Frente (pergunta)">
                        <input type="text" id="flash-back-${windowId}" placeholder="Verso (resposta)">
                        <button id="flash-add-card-${windowId}">Adicionar</button>
                    </div>
                `;
                container.querySelector(`#flash-add-card-${windowId}`).onclick = () => {
                    const front = container.querySelector(`#flash-front-${windowId}`).value.trim();
                    const back = container.querySelector(`#flash-back-${windowId}`).value.trim();
                    if (front && back) {
                        deck.cards.push({ front, back });
                        updateDecks();
                        showDeck(currentDeck);
                    }
                };
            };
        };

        const attachDeckEvents = () => {
            decksList.querySelectorAll('.flash-deck-item').forEach(item => {
                item.onclick = () => {
                    const idx = parseInt(item.getAttribute('data-index'));
                    showDeck(idx);
                    updateDecks();
                };
            });
        };

        newDeckBtn.onclick = () => {
            Win7Dialog.prompt('Novo Deck', 'Nome do deck:', (name) => {
                if (name) {
                    decks.push({ name, cards: [] });
                    updateDecks();
                }
            });
        };

        attachDeckEvents();
    }

    // ================== LISTA DE LEITURA ==================
    renderReading(container, windowId) {
        const books = this.storage.get('reading_list', []);

        container.innerHTML = `
            <div class="tudoemum-app reading-app">
                <div class="reading-form">
                    <input type="text" id="book-title-${windowId}" placeholder="Título do livro">
                    <input type="text" id="book-author-${windowId}" placeholder="Autor">
                    <button id="book-add-${windowId}"><i class="bi bi-plus-lg"></i></button>
                </div>
                <div class="reading-filters">
                    <button class="read-filter active" data-filter="all">Todos</button>
                    <button class="read-filter" data-filter="reading">Lendo</button>
                    <button class="read-filter" data-filter="completed">Lidos</button>
                    <button class="read-filter" data-filter="wishlist">Desejo</button>
                </div>
                <div class="reading-list" id="reading-list-${windowId}">
                    ${this.renderBooksList(books)}
                </div>
            </div>
        `;

        this.attachReadingEvents(container, windowId, books);
    }

    renderBooksList(books, filter = 'all') {
        let filtered = books;
        if (filter !== 'all') filtered = books.filter(b => b.status === filter);
        if (!filtered.length) return '<div class="empty-msg">Nenhum livro encontrado</div>';
        
        const statusLabels = { wishlist: '📚 Desejo', reading: '📖 Lendo', completed: '✅ Lido' };
        return filtered.map((b, i) => `
            <div class="book-item" data-index="${books.indexOf(b)}">
                <div class="book-info">
                    <span class="book-title">${b.title}</span>
                    <span class="book-author">${b.author}</span>
                </div>
                <select class="book-status" data-index="${books.indexOf(b)}">
                    <option value="wishlist" ${b.status === 'wishlist' ? 'selected' : ''}>📚 Desejo</option>
                    <option value="reading" ${b.status === 'reading' ? 'selected' : ''}>📖 Lendo</option>
                    <option value="completed" ${b.status === 'completed' ? 'selected' : ''}>✅ Lido</option>
                </select>
                <button class="book-delete"><i class="bi bi-trash"></i></button>
            </div>
        `).join('');
    }

    attachReadingEvents(container, windowId, books) {
        const titleInput = container.querySelector(`#book-title-${windowId}`);
        const authorInput = container.querySelector(`#book-author-${windowId}`);
        const addBtn = container.querySelector(`#book-add-${windowId}`);
        const list = container.querySelector(`#reading-list-${windowId}`);
        const filters = container.querySelectorAll('.read-filter');
        let currentFilter = 'all';

        const update = () => {
            list.innerHTML = this.renderBooksList(books, currentFilter);
            this.storage.set('reading_list', books);
            attachEvents();
        };

        const attachEvents = () => {
            list.querySelectorAll('.book-item').forEach(item => {
                const idx = parseInt(item.getAttribute('data-index'));
                item.querySelector('.book-delete').onclick = () => {
                    books.splice(idx, 1);
                    update();
                };
                item.querySelector('.book-status').onchange = (e) => {
                    books[idx].status = e.target.value;
                    update();
                };
            });
        };

        filters.forEach(f => {
            f.onclick = () => {
                filters.forEach(ff => ff.classList.remove('active'));
                f.classList.add('active');
                currentFilter = f.getAttribute('data-filter');
                update();
            };
        });

        addBtn.onclick = () => {
            const title = titleInput.value.trim();
            const author = authorInput.value.trim();
            if (title) {
                books.push({ title, author: author || 'Desconhecido', status: 'wishlist' });
                titleInput.value = '';
                authorInput.value = '';
                update();
            }
        };

        attachEvents();
    }

    // ================== TIMER DE PROVA ==================
    renderExam(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app exam-app">
                <div class="exam-timer" id="exam-timer-${windowId}">00:00:00</div>
                <div class="exam-setup">
                    <div class="exam-field">
                        <label>Duração (minutos)</label>
                        <input type="number" id="exam-duration-${windowId}" value="60" min="1" max="300">
                    </div>
                    <div class="exam-field">
                        <label>Questões</label>
                        <input type="number" id="exam-questions-${windowId}" value="30" min="1" max="200">
                    </div>
                </div>
                <div class="exam-info" id="exam-info-${windowId}">
                    Tempo por questão: <strong>2:00</strong>
                </div>
                <div class="exam-controls">
                    <button id="exam-start-${windowId}" class="exam-start"><i class="bi bi-play-fill"></i> Iniciar</button>
                    <button id="exam-reset-${windowId}"><i class="bi bi-arrow-counterclockwise"></i> Reset</button>
                </div>
                <div class="exam-progress">
                    <div class="exam-bar" id="exam-bar-${windowId}"></div>
                </div>
            </div>
        `;

        this.attachExamEvents(container, windowId);
    }

    attachExamEvents(container, windowId) {
        const timerEl = container.querySelector(`#exam-timer-${windowId}`);
        const durationInput = container.querySelector(`#exam-duration-${windowId}`);
        const questionsInput = container.querySelector(`#exam-questions-${windowId}`);
        const infoEl = container.querySelector(`#exam-info-${windowId}`);
        const startBtn = container.querySelector(`#exam-start-${windowId}`);
        const resetBtn = container.querySelector(`#exam-reset-${windowId}`);
        const barEl = container.querySelector(`#exam-bar-${windowId}`);

        let timer = null;
        let totalTime = 0;
        let timeLeft = 0;

        const updateInfo = () => {
            const duration = parseInt(durationInput.value) || 60;
            const questions = parseInt(questionsInput.value) || 30;
            const perQuestion = (duration * 60) / questions;
            const mins = Math.floor(perQuestion / 60);
            const secs = Math.floor(perQuestion % 60);
            infoEl.innerHTML = `Tempo por questão: <strong>${mins}:${secs.toString().padStart(2, '0')}</strong>`;
        };

        durationInput.onchange = updateInfo;
        questionsInput.onchange = updateInfo;

        startBtn.onclick = () => {
            if (timer) {
                clearInterval(timer);
                timer = null;
                startBtn.innerHTML = '<i class="bi bi-play-fill"></i> Continuar';
                return;
            }

            if (timeLeft === 0) {
                totalTime = parseInt(durationInput.value) * 60;
                timeLeft = totalTime;
            }

            startBtn.innerHTML = '<i class="bi bi-pause-fill"></i> Pausar';

            timer = setInterval(() => {
                timeLeft--;
                const h = Math.floor(timeLeft / 3600);
                const m = Math.floor((timeLeft % 3600) / 60);
                const s = timeLeft % 60;
                timerEl.textContent = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
                barEl.style.width = `${(1 - timeLeft / totalTime) * 100}%`;

                if (timeLeft <= 0) {
                    clearInterval(timer);
                    timer = null;
                    Win7Dialog.alert('Tempo Esgotado!', 'A prova acabou!');
                    startBtn.innerHTML = '<i class="bi bi-play-fill"></i> Iniciar';
                }
            }, 1000);
        };

        resetBtn.onclick = () => {
            clearInterval(timer);
            timer = null;
            timeLeft = 0;
            timerEl.textContent = '00:00:00';
            barEl.style.width = '0%';
            startBtn.innerHTML = '<i class="bi bi-play-fill"></i> Iniciar';
        };

        updateInfo();
    }

    // ================== DICIONÁRIO ==================
    renderDictionary(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app dictionary-app">
                <div class="dict-search">
                    <input type="text" id="dict-word-${windowId}" placeholder="Digite uma palavra...">
                    <button id="dict-search-${windowId}"><i class="bi bi-search"></i></button>
                </div>
                <div class="dict-result" id="dict-result-${windowId}">
                    <div class="dict-empty">Digite uma palavra para buscar</div>
                </div>
                <div class="dict-history">
                    <h4>Histórico</h4>
                    <div id="dict-history-${windowId}"></div>
                </div>
            </div>
        `;

        this.attachDictionaryEvents(container, windowId);
    }

    attachDictionaryEvents(container, windowId) {
        const wordInput = container.querySelector(`#dict-word-${windowId}`);
        const searchBtn = container.querySelector(`#dict-search-${windowId}`);
        const resultEl = container.querySelector(`#dict-result-${windowId}`);
        const historyEl = container.querySelector(`#dict-history-${windowId}`);
        const history = this.storage.get('dict_history', []);

        const updateHistory = () => {
            historyEl.innerHTML = history.slice(0, 10).map(w => `<span class="dict-hist-word">${w}</span>`).join('');
            historyEl.querySelectorAll('.dict-hist-word').forEach(el => {
                el.onclick = () => {
                    wordInput.value = el.textContent;
                    search();
                };
            });
        };

        const search = async () => {
            const word = wordInput.value.trim().toLowerCase();
            if (!word) return;

            resultEl.innerHTML = '<div class="dict-loading">Buscando...</div>';

            try {
                const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
                if (!response.ok) throw new Error('Palavra não encontrada');
                const data = await response.json();
                const entry = data[0];

                resultEl.innerHTML = `
                    <div class="dict-word-header">
                        <h3>${entry.word}</h3>
                        ${entry.phonetic ? `<span class="phonetic">${entry.phonetic}</span>` : ''}
                    </div>
                    ${entry.meanings.map(m => `
                        <div class="dict-meaning">
                            <span class="part-of-speech">${m.partOfSpeech}</span>
                            <ul>
                                ${m.definitions.slice(0, 3).map(d => `
                                    <li>${d.definition}${d.example ? `<br><em>"${d.example}"</em>` : ''}</li>
                                `).join('')}
                            </ul>
                        </div>
                    `).join('')}
                `;

                if (!history.includes(word)) {
                    history.unshift(word);
                    if (history.length > 20) history.pop();
                    this.storage.set('dict_history', history);
                    updateHistory();
                }
            } catch (e) {
                resultEl.innerHTML = `<div class="dict-error">Palavra não encontrada. Tente em inglês.</div>`;
            }
        };

        searchBtn.onclick = search;
        wordInput.onkeypress = (e) => { if (e.key === 'Enter') search(); };
        updateHistory();
    }

    // ================== GERADOR DE GRADIENTE ==================
    renderGradient(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app gradient-app">
                <div class="grad-preview" id="grad-preview-${windowId}" style="background: linear-gradient(90deg, #4a90d9, #9b59b6);"></div>
                <div class="grad-controls">
                    <div class="grad-colors">
                        <div class="grad-color">
                            <label>Cor 1</label>
                            <input type="color" id="grad-color1-${windowId}" value="#4a90d9">
                        </div>
                        <div class="grad-color">
                            <label>Cor 2</label>
                            <input type="color" id="grad-color2-${windowId}" value="#9b59b6">
                        </div>
                    </div>
                    <div class="grad-direction">
                        <label>Direção</label>
                        <select id="grad-dir-${windowId}">
                            <option value="90deg">→ Horizontal</option>
                            <option value="180deg">↓ Vertical</option>
                            <option value="45deg">↘ Diagonal</option>
                            <option value="135deg">↙ Diagonal Inv.</option>
                            <option value="circle">○ Radial</option>
                        </select>
                    </div>
                </div>
                <div class="grad-output">
                    <input type="text" id="grad-css-${windowId}" readonly value="linear-gradient(90deg, #4a90d9, #9b59b6)">
                    <button id="grad-copy-${windowId}"><i class="bi bi-clipboard"></i></button>
                </div>
                <div class="grad-presets">
                    <div class="preset" style="background: linear-gradient(90deg, #ff6b6b, #feca57);" data-colors="#ff6b6b,#feca57"></div>
                    <div class="preset" style="background: linear-gradient(90deg, #5f27cd, #341f97);" data-colors="#5f27cd,#341f97"></div>
                    <div class="preset" style="background: linear-gradient(90deg, #00d2d3, #54a0ff);" data-colors="#00d2d3,#54a0ff"></div>
                    <div class="preset" style="background: linear-gradient(90deg, #ff9ff3, #f368e0);" data-colors="#ff9ff3,#f368e0"></div>
                    <div class="preset" style="background: linear-gradient(90deg, #1dd1a1, #10ac84);" data-colors="#1dd1a1,#10ac84"></div>
                </div>
            </div>
        `;

        this.attachGradientEvents(container, windowId);
    }

    attachGradientEvents(container, windowId) {
        const preview = container.querySelector(`#grad-preview-${windowId}`);
        const color1 = container.querySelector(`#grad-color1-${windowId}`);
        const color2 = container.querySelector(`#grad-color2-${windowId}`);
        const direction = container.querySelector(`#grad-dir-${windowId}`);
        const cssOutput = container.querySelector(`#grad-css-${windowId}`);
        const copyBtn = container.querySelector(`#grad-copy-${windowId}`);
        const presets = container.querySelectorAll('.preset');

        const update = () => {
            const dir = direction.value;
            const gradient = dir === 'circle' 
                ? `radial-gradient(circle, ${color1.value}, ${color2.value})`
                : `linear-gradient(${dir}, ${color1.value}, ${color2.value})`;
            preview.style.background = gradient;
            cssOutput.value = gradient;
        };

        color1.oninput = update;
        color2.oninput = update;
        direction.onchange = update;

        copyBtn.onclick = () => {
            navigator.clipboard.writeText(cssOutput.value);
            Win7Dialog.alert('Copiado!', 'CSS do gradiente copiado!');
        };

        presets.forEach(preset => {
            preset.onclick = () => {
                const [c1, c2] = preset.getAttribute('data-colors').split(',');
                color1.value = c1;
                color2.value = c2;
                update();
            };
        });
    }

    // ================== PLANEJADOR DE VIAGEM ==================
    renderTripPlanner(container, windowId) {
        const trips = this.storage.get('trip_plans', []);

        container.innerHTML = `
            <div class="tudoemum-app trip-app">
                <div class="trip-form">
                    <input type="text" id="trip-dest-${windowId}" placeholder="Destino">
                    <input type="date" id="trip-start-${windowId}">
                    <input type="date" id="trip-end-${windowId}">
                    <button id="trip-add-${windowId}"><i class="bi bi-plus-lg"></i></button>
                </div>
                <div class="trip-list" id="trip-list-${windowId}">
                    ${this.renderTripsList(trips)}
                </div>
            </div>
        `;

        this.attachTripPlannerEvents(container, windowId, trips);
    }

    renderTripsList(trips) {
        if (!trips.length) return '<div class="empty-msg">Planeje sua próxima viagem!</div>';
        return trips.map((t, i) => {
            const start = new Date(t.start);
            const end = new Date(t.end);
            const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
            return `
                <div class="trip-item" data-index="${i}">
                    <div class="trip-header">
                        <h4>🌍 ${t.destination}</h4>
                        <button class="trip-delete"><i class="bi bi-trash"></i></button>
                    </div>
                    <div class="trip-dates">
                        <span>${start.toLocaleDateString()} - ${end.toLocaleDateString()}</span>
                        <span>${days} dias</span>
                    </div>
                    <div class="trip-checklist">
                        ${(t.checklist || []).map((item, ci) => `
                            <label data-check="${ci}">
                                <input type="checkbox" ${item.done ? 'checked' : ''}>
                                <span>${item.text}</span>
                            </label>
                        `).join('')}
                    </div>
                    <div class="trip-add-item">
                        <input type="text" placeholder="Adicionar item..." class="checklist-input">
                        <button class="checklist-add"><i class="bi bi-plus"></i></button>
                    </div>
                </div>
            `;
        }).join('');
    }

    attachTripPlannerEvents(container, windowId, trips) {
        const destInput = container.querySelector(`#trip-dest-${windowId}`);
        const startInput = container.querySelector(`#trip-start-${windowId}`);
        const endInput = container.querySelector(`#trip-end-${windowId}`);
        const addBtn = container.querySelector(`#trip-add-${windowId}`);
        const list = container.querySelector(`#trip-list-${windowId}`);

        const update = () => {
            list.innerHTML = this.renderTripsList(trips);
            this.storage.set('trip_plans', trips);
            attachEvents();
        };

        const attachEvents = () => {
            list.querySelectorAll('.trip-item').forEach(item => {
                const idx = parseInt(item.getAttribute('data-index'));
                
                item.querySelector('.trip-delete').onclick = () => {
                    trips.splice(idx, 1);
                    update();
                };

                item.querySelectorAll('label[data-check]').forEach(label => {
                    const ci = parseInt(label.getAttribute('data-check'));
                    label.querySelector('input').onchange = () => {
                        trips[idx].checklist[ci].done = !trips[idx].checklist[ci].done;
                        update();
                    };
                });

                const checkInput = item.querySelector('.checklist-input');
                const checkAddBtn = item.querySelector('.checklist-add');
                checkAddBtn.onclick = () => {
                    if (checkInput.value.trim()) {
                        if (!trips[idx].checklist) trips[idx].checklist = [];
                        trips[idx].checklist.push({ text: checkInput.value.trim(), done: false });
                        update();
                    }
                };
            });
        };

        addBtn.onclick = () => {
            const dest = destInput.value.trim();
            const start = startInput.value;
            const end = endInput.value;
            if (dest && start && end) {
                trips.push({ destination: dest, start, end, checklist: [] });
                destInput.value = '';
                update();
            }
        };

        attachEvents();
    }

    // ================== CALCULADORA DE DISTÂNCIA ==================
    renderDistance(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app distance-app">
                <div class="dist-inputs">
                    <div class="dist-point">
                        <label>Ponto A</label>
                        <input type="text" id="dist-lat1-${windowId}" placeholder="Latitude" value="-23.5505">
                        <input type="text" id="dist-lon1-${windowId}" placeholder="Longitude" value="-46.6333">
                        <small>São Paulo</small>
                    </div>
                    <div class="dist-point">
                        <label>Ponto B</label>
                        <input type="text" id="dist-lat2-${windowId}" placeholder="Latitude" value="-22.9068">
                        <input type="text" id="dist-lon2-${windowId}" placeholder="Longitude" value="-43.1729">
                        <small>Rio de Janeiro</small>
                    </div>
                </div>
                <button id="dist-calc-${windowId}">Calcular Distância</button>
                <div class="dist-result" id="dist-result-${windowId}">
                    <div class="dist-km">--- km</div>
                    <div class="dist-info">
                        <span>🚗 ~-- h de carro</span>
                        <span>✈️ ~-- h de avião</span>
                    </div>
                </div>
                <div class="dist-presets">
                    <button data-coords="-23.5505,-46.6333,-22.9068,-43.1729">SP → RJ</button>
                    <button data-coords="-23.5505,-46.6333,-15.7942,-47.8822">SP → Brasília</button>
                    <button data-coords="-23.5505,-46.6333,40.7128,-74.0060">SP → NY</button>
                </div>
            </div>
        `;

        this.attachDistanceEvents(container, windowId);
    }

    attachDistanceEvents(container, windowId) {
        const lat1 = container.querySelector(`#dist-lat1-${windowId}`);
        const lon1 = container.querySelector(`#dist-lon1-${windowId}`);
        const lat2 = container.querySelector(`#dist-lat2-${windowId}`);
        const lon2 = container.querySelector(`#dist-lon2-${windowId}`);
        const calcBtn = container.querySelector(`#dist-calc-${windowId}`);
        const resultEl = container.querySelector(`#dist-result-${windowId}`);
        const presets = container.querySelectorAll('.dist-presets button');

        const haversine = (lat1, lon1, lat2, lon2) => {
            const R = 6371;
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLon = (lon2 - lon1) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                      Math.sin(dLon/2) * Math.sin(dLon/2);
            return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        };

        const calculate = () => {
            const dist = haversine(
                parseFloat(lat1.value), parseFloat(lon1.value),
                parseFloat(lat2.value), parseFloat(lon2.value)
            );
            const carHours = (dist / 80).toFixed(1);
            const planeHours = (dist / 800).toFixed(1);

            resultEl.innerHTML = `
                <div class="dist-km">${dist.toFixed(0)} km</div>
                <div class="dist-info">
                    <span>🚗 ~${carHours} h de carro</span>
                    <span>✈️ ~${planeHours} h de avião</span>
                </div>
            `;
        };

        calcBtn.onclick = calculate;

        presets.forEach(btn => {
            btn.onclick = () => {
                const [la1, lo1, la2, lo2] = btn.getAttribute('data-coords').split(',');
                lat1.value = la1;
                lon1.value = lo1;
                lat2.value = la2;
                lon2.value = lo2;
                calculate();
            };
        });

        calculate();
    }

    // ================== TRADUTOR ==================
    renderTranslator(container, windowId) {
        container.innerHTML = `
            <div class="tudoemum-app translator-app">
                <div class="trans-langs">
                    <select id="trans-from-${windowId}">
                        <option value="pt">Português</option>
                        <option value="en">English</option>
                        <option value="es">Español</option>
                        <option value="fr">Français</option>
                        <option value="de">Deutsch</option>
                        <option value="it">Italiano</option>
                        <option value="ja">日本語</option>
                        <option value="zh">中文</option>
                    </select>
                    <button id="trans-swap-${windowId}">⇄</button>
                    <select id="trans-to-${windowId}">
                        <option value="en" selected>English</option>
                        <option value="pt">Português</option>
                        <option value="es">Español</option>
                        <option value="fr">Français</option>
                        <option value="de">Deutsch</option>
                        <option value="it">Italiano</option>
                        <option value="ja">日本語</option>
                        <option value="zh">中文</option>
                    </select>
                </div>
                <div class="trans-boxes">
                    <textarea id="trans-input-${windowId}" placeholder="Digite o texto..."></textarea>
                    <textarea id="trans-output-${windowId}" placeholder="Tradução..." readonly></textarea>
                </div>
                <button id="trans-btn-${windowId}">Traduzir</button>
                <div class="trans-note">Nota: Usa API gratuita, pode ter limitações</div>
            </div>
        `;

        this.attachTranslatorEvents(container, windowId);
    }

    attachTranslatorEvents(container, windowId) {
        const fromLang = container.querySelector(`#trans-from-${windowId}`);
        const toLang = container.querySelector(`#trans-to-${windowId}`);
        const swapBtn = container.querySelector(`#trans-swap-${windowId}`);
        const input = container.querySelector(`#trans-input-${windowId}`);
        const output = container.querySelector(`#trans-output-${windowId}`);
        const transBtn = container.querySelector(`#trans-btn-${windowId}`);

        swapBtn.onclick = () => {
            const temp = fromLang.value;
            fromLang.value = toLang.value;
            toLang.value = temp;
            const tempText = input.value;
            input.value = output.value;
            output.value = tempText;
        };

        transBtn.onclick = async () => {
            const text = input.value.trim();
            if (!text) return;

            output.value = 'Traduzindo...';

            try {
                const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang.value}|${toLang.value}`);
                const data = await response.json();
                output.value = data.responseData.translatedText;
            } catch (e) {
                output.value = 'Erro na tradução. Tente novamente.';
            }
        };
    }

    // ================== GERADOR DE NOMES ==================
    renderNameGenerator(container, windowId) {
        const firstNames = {
            male: ['João', 'Pedro', 'Lucas', 'Gabriel', 'Matheus', 'Rafael', 'Gustavo', 'Felipe', 'Bruno', 'Daniel', 'Leonardo', 'Arthur', 'Miguel', 'Henrique', 'Vitor'],
            female: ['Maria', 'Ana', 'Julia', 'Beatriz', 'Laura', 'Mariana', 'Camila', 'Amanda', 'Isabela', 'Leticia', 'Fernanda', 'Carolina', 'Bianca', 'Larissa', 'Gabriela']
        };
        const lastNames = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves', 'Pereira', 'Lima', 'Gomes', 'Costa', 'Ribeiro', 'Martins', 'Carvalho', 'Almeida'];

        container.innerHTML = `
            <div class="tudoemum-app namegen-app">
                <div class="namegen-result" id="namegen-result-${windowId}">
                    <span class="generated-name">Clique em Gerar</span>
                </div>
                <div class="namegen-options">
                    <label><input type="radio" name="gender-${windowId}" value="any" checked> Qualquer</label>
                    <label><input type="radio" name="gender-${windowId}" value="male"> Masculino</label>
                    <label><input type="radio" name="gender-${windowId}" value="female"> Feminino</label>
                </div>
                <div class="namegen-count">
                    <label>Quantidade:</label>
                    <input type="number" id="namegen-count-${windowId}" value="1" min="1" max="10">
                </div>
                <button id="namegen-btn-${windowId}">🎲 Gerar Nome</button>
                <div class="namegen-history" id="namegen-history-${windowId}"></div>
            </div>
        `;

        this.attachNameGeneratorEvents(container, windowId, firstNames, lastNames);
    }

    attachNameGeneratorEvents(container, windowId, firstNames, lastNames) {
        const resultEl = container.querySelector(`#namegen-result-${windowId}`);
        const countInput = container.querySelector(`#namegen-count-${windowId}`);
        const genBtn = container.querySelector(`#namegen-btn-${windowId}`);
        const historyEl = container.querySelector(`#namegen-history-${windowId}`);
        const history = [];

        const generate = () => {
            const gender = container.querySelector(`input[name="gender-${windowId}"]:checked`).value;
            const count = parseInt(countInput.value) || 1;
            const names = [];

            for (let i = 0; i < count; i++) {
                let g = gender;
                if (g === 'any') g = Math.random() > 0.5 ? 'male' : 'female';
                const first = firstNames[g][Math.floor(Math.random() * firstNames[g].length)];
                const last = lastNames[Math.floor(Math.random() * lastNames.length)];
                names.push(`${first} ${last}`);
            }

            resultEl.innerHTML = names.map(n => `<span class="generated-name">${n}</span>`).join('');
            history.unshift(...names);
            if (history.length > 20) history.length = 20;
            historyEl.innerHTML = history.map(n => `<div>${n}</div>`).join('');
        };

        genBtn.onclick = generate;
        generate();
    }
}

// Initialize bridge
window.TudoEmUmBridge = new TudoEmUmBridge();
