/**
 * Counter Application - Core Logic
 * Implements increment, decrement, reset functionality with localStorage persistence
 */

class CounterApp {
  constructor() {
    this.counterValue = 0;
    this.counterElement = document.getElementById('counter-value');
    this.incrementBtn = document.getElementById('increment-btn');
    this.decrementBtn = document.getElementById('decrement-btn');
    this.resetBtn = document.getElementById('reset-btn');
    
    this.init();
  }

  init() {
    this.loadFromStorage();
    this.bindEvents();
    this.updateDisplay();
  }

  loadFromStorage() {
    const stored = localStorage.getItem('counter-value');
    if (stored !== null) {
      this.counterValue = parseInt(stored, 10);
    } else {
      this.counterValue = 0;
    }
  }

  saveToStorage() {
    localStorage.setItem('counter-value', this.counterValue.toString());
  }

  updateDisplay() {
    this.counterElement.textContent = this.counterValue;
    this.counterElement.classList.add('pulse');
    
    setTimeout(() => {
      this.counterElement.classList.remove('pulse');
    }, 300);
  }

  increment() {
    this.counterValue++;
    this.updateDisplay();
    this.saveToStorage();
  }

  decrement() {
    if (this.counterValue > 0) {
      this.counterValue--;
      this.updateDisplay();
      this.saveToStorage();
    }
  }

  reset() {
    this.counterValue = 0;
    this.updateDisplay();
    this.saveToStorage();
  }

  bindEvents() {
    this.incrementBtn.addEventListener('click', () => this.increment());
    this.decrementBtn.addEventListener('click', () => this.decrement());
    this.resetBtn.addEventListener('click', () => this.reset());

    document.addEventListener('keydown', (event) => {
      switch (event.key) {
        case 'ArrowUp':
        case '+':
          event.preventDefault();
          this.increment();
          break;
        case 'ArrowDown':
        case '-':
          event.preventDefault();
          this.decrement();
          break;
        case 'r':
        case 'R':
          if (event.ctrlKey || event.metaKey) {
            return;
          }
          event.preventDefault();
          this.reset();
          break;
        case ' ':
          event.preventDefault();
          this.increment();
          break;
      }
    });

    document.addEventListener('DOMContentLoaded', () => {
      this.updateDisplay();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CounterApp();
});