class CounterApp {
    constructor() {
        this.counterValue = this.loadFromStorage() || 0;
        this.counterElement = document.getElementById('counter-value');
        this.incrementBtn = document.getElementById('increment-btn');
        this.decrementBtn = document.getElementById('decrement-btn');
        this.resetBtn = document.getElementById('reset-btn');
        
        this.init();
    }

    init() {
        this.updateDisplay();
        this.attachEventListeners();
    }

    loadFromStorage() {
        const saved = localStorage.getItem('counterValue');
        return saved ? parseInt(saved, 10) : null;
    }

    saveToStorage() {
        localStorage.setItem('counterValue', this.counterValue.toString());
    }

    updateDisplay() {
        this.counterElement.textContent = this.counterValue;
        this.saveToStorage();
    }

    increment() {
        this.counterValue++;
        this.updateDisplay();
    }

    decrement() {
        if (this.counterValue > 0) {
            this.counterValue--;
            this.updateDisplay();
        }
    }

    reset() {
        this.counterValue = 0;
        this.updateDisplay();
    }

    attachEventListeners() {
        this.incrementBtn.addEventListener('click', () => this.increment());
        this.decrementBtn.addEventListener('click', () => this.decrement());
        this.resetBtn.addEventListener('click', () => this.reset());
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new CounterApp();
});