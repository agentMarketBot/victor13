import './style.css'

class CounterApp {
  constructor() {
    this.counter = 0;
    this.storageKey = 'counter-app-value';
    this.init();
  }

  init() {
    this.loadFromStorage();
    this.bindEvents();
    this.updateDisplay();
  }

  loadFromStorage() {
    const savedValue = localStorage.getItem(this.storageKey);
    if (savedValue !== null) {
      this.counter = parseInt(savedValue, 10);
    }
  }

  saveToStorage() {
    localStorage.setItem(this.storageKey, this.counter.toString());
  }

  updateDisplay() {
    const display = document.getElementById('counter-display');
    if (display) {
      display.textContent = this.counter;
    }
  }

  increment() {
    this.counter++;
    this.updateDisplay();
    this.saveToStorage();
  }

  decrement() {
    if (this.counter > 0) {
      this.counter--;
      this.updateDisplay();
      this.saveToStorage();
    }
  }

  reset() {
    this.counter = 0;
    this.updateDisplay();
    this.saveToStorage();
  }

  bindEvents() {
    const incrementBtn = document.getElementById('increment-btn');
    const decrementBtn = document.getElementById('decrement-btn');
    const resetBtn = document.getElementById('reset-btn');

    if (incrementBtn) {
      incrementBtn.addEventListener('click', () => this.increment());
    }

    if (decrementBtn) {
      decrementBtn.addEventListener('click', () => this.decrement());
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => this.reset());
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CounterApp();
});