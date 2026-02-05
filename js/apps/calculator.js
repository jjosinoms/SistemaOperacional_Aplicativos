/**
 * Windows 7 Web Simulator - Calculator
 */

class Calculator {
    constructor() {
        this.display = '0';
        this.previousValue = null;
        this.operation = null;
        this.waitingForNewValue = false;
        this.history = [];

        // First create window with empty content
        this.windowId = window.windowManager.createWindow({
            title: 'Calculator',
            icon: 'bi-calculator-fill',
            width: 320,
            height: 420,
            minWidth: 280,
            minHeight: 380,
            app: 'calculator',
            content: '' // Empty initially
        });

        // Check if window was created successfully
        if (!this.windowId) {
            console.error('Failed to create Calculator window');
            return;
        }

        // Now set content after windowId is assigned
        const windowContent = window.windowManager.getWindowContent(this.windowId);
        if (windowContent) {
            windowContent.innerHTML = this.render();
            
            // Use setTimeout to ensure DOM is fully updated
            setTimeout(() => this.attachEvents(), 0);
        } else {
            console.error('Calculator window content not found');
        }
    }

    render() {
        return `
            <div class="calculator">
                <div class="calc-display">
                    <div class="calc-display-operation" id="calc-op-${this.windowId}"></div>
                    <div class="calc-display-value" id="calc-display-${this.windowId}">0</div>
                </div>
                <div class="calc-buttons">
                    <button class="calc-btn function" data-action="clear">C</button>
                    <button class="calc-btn function" data-action="clear-entry">CE</button>
                    <button class="calc-btn function" data-action="backspace">⌫</button>
                    <button class="calc-btn operator" data-action="divide">÷</button>
                    
                    <button class="calc-btn" data-value="7">7</button>
                    <button class="calc-btn" data-value="8">8</button>
                    <button class="calc-btn" data-value="9">9</button>
                    <button class="calc-btn operator" data-action="multiply">×</button>
                    
                    <button class="calc-btn" data-value="4">4</button>
                    <button class="calc-btn" data-value="5">5</button>
                    <button class="calc-btn" data-value="6">6</button>
                    <button class="calc-btn operator" data-action="subtract">−</button>
                    
                    <button class="calc-btn" data-value="1">1</button>
                    <button class="calc-btn" data-value="2">2</button>
                    <button class="calc-btn" data-value="3">3</button>
                    <button class="calc-btn operator" data-action="add">+</button>
                    
                    <button class="calc-btn function" data-action="negate">±</button>
                    <button class="calc-btn" data-value="0">0</button>
                    <button class="calc-btn" data-action="decimal">.</button>
                    <button class="calc-btn equals" data-action="equals">=</button>
                </div>
                <div class="calc-buttons" style="margin-top: 4px;">
                    <button class="calc-btn function" data-action="sqrt">√</button>
                    <button class="calc-btn function" data-action="percent">%</button>
                    <button class="calc-btn function" data-action="inverse">1/x</button>
                    <button class="calc-btn function" data-action="square">x²</button>
                </div>
            </div>
        `;
    }

    attachEvents() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) {
            console.error('Calculator content not found');
            return;
        }

        // Number buttons
        content.querySelectorAll('.calc-btn[data-value]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.inputNumber(btn.getAttribute('data-value'));
            });
        });

        // Action buttons
        content.querySelectorAll('.calc-btn[data-action]').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.getAttribute('data-action');
                this.handleAction(action);
            });
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (window.windowManager.activeWindowId !== this.windowId) return;

            if (e.key >= '0' && e.key <= '9') {
                this.inputNumber(e.key);
            } else if (e.key === '.') {
                this.handleAction('decimal');
            } else if (e.key === '+') {
                this.handleAction('add');
            } else if (e.key === '-') {
                this.handleAction('subtract');
            } else if (e.key === '*') {
                this.handleAction('multiply');
            } else if (e.key === '/') {
                this.handleAction('divide');
                e.preventDefault();
            } else if (e.key === 'Enter' || e.key === '=') {
                this.handleAction('equals');
            } else if (e.key === 'Escape') {
                this.handleAction('clear');
            } else if (e.key === 'Backspace') {
                this.handleAction('backspace');
            }
        });
    }

    inputNumber(num) {
        if (this.waitingForNewValue) {
            this.display = num;
            this.waitingForNewValue = false;
        } else {
            this.display = this.display === '0' ? num : this.display + num;
        }
        this.updateDisplay();
    }

    handleAction(action) {
        const currentValue = parseFloat(this.display);

        switch (action) {
            case 'clear':
                this.display = '0';
                this.previousValue = null;
                this.operation = null;
                this.updateOperation('');
                break;

            case 'clear-entry':
                this.display = '0';
                break;

            case 'backspace':
                this.display = this.display.length > 1 ? this.display.slice(0, -1) : '0';
                break;

            case 'decimal':
                if (!this.display.includes('.')) {
                    this.display += '.';
                }
                break;

            case 'negate':
                this.display = (parseFloat(this.display) * -1).toString();
                break;

            case 'add':
            case 'subtract':
            case 'multiply':
            case 'divide':
                this.setOperation(action, currentValue);
                break;

            case 'equals':
                this.calculate();
                break;

            case 'sqrt':
                if (currentValue >= 0) {
                    this.display = Math.sqrt(currentValue).toString();
                } else {
                    this.display = 'Error';
                }
                break;

            case 'percent':
                if (this.previousValue !== null) {
                    this.display = ((this.previousValue * currentValue) / 100).toString();
                } else {
                    this.display = (currentValue / 100).toString();
                }
                break;

            case 'inverse':
                if (currentValue !== 0) {
                    this.display = (1 / currentValue).toString();
                } else {
                    this.display = 'Error';
                }
                break;

            case 'square':
                this.display = (currentValue * currentValue).toString();
                break;
        }

        this.updateDisplay();
    }

    setOperation(op, value) {
        if (this.previousValue !== null && !this.waitingForNewValue) {
            this.calculate();
            value = parseFloat(this.display);
        }

        this.previousValue = value;
        this.operation = op;
        this.waitingForNewValue = true;

        const opSymbol = { add: '+', subtract: '−', multiply: '×', divide: '÷' }[op];
        this.updateOperation(`${value} ${opSymbol}`);
    }

    calculate() {
        if (this.previousValue === null || this.operation === null) return;

        const currentValue = parseFloat(this.display);
        let result;

        switch (this.operation) {
            case 'add':
                result = this.previousValue + currentValue;
                break;
            case 'subtract':
                result = this.previousValue - currentValue;
                break;
            case 'multiply':
                result = this.previousValue * currentValue;
                break;
            case 'divide':
                result = currentValue !== 0 ? this.previousValue / currentValue : 'Error';
                break;
        }

        // Handle precision issues
        if (typeof result === 'number' && !Number.isInteger(result)) {
            result = parseFloat(result.toPrecision(12));
        }

        this.display = result.toString();
        
        // Save to history
        const opSymbol = { add: '+', subtract: '−', multiply: '×', divide: '÷' }[this.operation];
        this.history.push(`${this.previousValue} ${opSymbol} ${currentValue} = ${result}`);

        this.previousValue = null;
        this.operation = null;
        this.waitingForNewValue = true;
        this.updateOperation('');
    }

    updateDisplay() {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const displayEl = content.querySelector(`#calc-display-${this.windowId}`);
        if (displayEl) {
            // Format large numbers
            let displayValue = this.display;
            if (displayValue !== 'Error' && displayValue.length > 15) {
                displayValue = parseFloat(displayValue).toExponential(10);
            }
            displayEl.textContent = displayValue;
        }
    }

    updateOperation(text) {
        const content = window.windowManager.getWindowContent(this.windowId);
        if (!content) return;

        const opEl = content.querySelector(`#calc-op-${this.windowId}`);
        if (opEl) {
            opEl.textContent = text;
        }
    }
}

window.Calculator = Calculator;
