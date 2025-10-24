class CounterApp {
  constructor() {
    this.counterValue = 0;
    this.storageKey = 'counterApp_value';
    this.init();
  }

  init() {
    this.loadFromStorage();
    this.bindElements();
    this.updateDisplay();
    this.attachEventListeners();
  }

  bindElements() {
    this.counterDisplay = document.getElementById('counterDisplay');
    this.incrementBtn = document.getElementById('incrementBtn');
    this.decrementBtn = document.getElementById('decrementBtn');
    this.resetBtn = document.getElementById('resetBtn');
  }

  loadFromStorage() {
    const storedValue = localStorage.getItem(this.storageKey);
    if (storedValue !== null) {
      this.counterValue = parseInt(storedValue, 10);
      if (isNaN(this.counterValue)) {
        this.counterValue = 0;
      }
    }
  }

  saveToStorage() {
    localStorage.setItem(this.storageKey, this.counterValue.toString());
  }

  updateDisplay() {
    this.counterDisplay.textContent = this.counterValue;
    // Add visual feedback
    this.counterDisplay.classList.add('updating');
    setTimeout(() => {
      this.counterDisplay.classList.remove('updating');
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

  attachEventListeners() {
    this.incrementBtn.addEventListener('click', () => this.increment());
    this.decrementBtn.addEventListener('click', () => this.decrement());
    this.resetBtn.addEventListener('click', () => this.reset());

    // Add keyboard support
    document.addEventListener('keydown', (event) => {
      switch(event.key) {
        case 'ArrowUp':
        case '+':
        case '=':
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
            return; // Don't interfere with browser refresh
          }
          event.preventDefault();
          this.reset();
          break;
      }
    });
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CounterApp();
});