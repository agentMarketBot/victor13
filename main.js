import './style.css'

class CounterApp {
  constructor() {
    this.counterValue = 0;
    this.storageKey = 'counterAppValue';
    
    // Get DOM elements
    this.counterDisplay = document.getElementById('counterDisplay');
    this.incrementBtn = document.getElementById('incrementBtn');
    this.decrementBtn = document.getElementById('decrementBtn');
    this.resetBtn = document.getElementById('resetBtn');
    
    // Initialize the app
    this.init();
  }
  
  init() {
    // Load saved value from localStorage
    this.loadCounterValue();
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Update the display
    this.updateDisplay();
  }
  
  loadCounterValue() {
    const savedValue = localStorage.getItem(this.storageKey);
    if (savedValue !== null) {
      this.counterValue = parseInt(savedValue, 10);
      // Ensure the value is not negative
      if (this.counterValue < 0) {
        this.counterValue = 0;
      }
    }
  }
  
  saveCounterValue() {
    localStorage.setItem(this.storageKey, this.counterValue.toString());
  }
  
  updateDisplay() {
    this.counterDisplay.textContent = this.counterValue;
    
    // Disable decrement button if counter is at 0
    this.decrementBtn.disabled = this.counterValue <= 0;
    
    // Add a subtle animation effect
    this.counterDisplay.style.transform = 'scale(1.1)';
    setTimeout(() => {
      this.counterDisplay.style.transform = 'scale(1)';
    }, 150);
  }
  
  increment() {
    this.counterValue++;
    this.updateDisplay();
    this.saveCounterValue();
  }
  
  decrement() {
    if (this.counterValue > 0) {
      this.counterValue--;
      this.updateDisplay();
      this.saveCounterValue();
    }
  }
  
  reset() {
    this.counterValue = 0;
    this.updateDisplay();
    this.saveCounterValue();
  }
  
  setupEventListeners() {
    this.incrementBtn.addEventListener('click', () => this.increment());
    this.decrementBtn.addEventListener('click', () => this.decrement());
    this.resetBtn.addEventListener('click', () => this.reset());
    
    // Add keyboard support
    document.addEventListener('keydown', (event) => {
      switch(event.key) {
        case '+':
        case '=':
        case 'ArrowUp':
          event.preventDefault();
          this.increment();
          break;
        case '-':
        case '_':
        case 'ArrowDown':
          event.preventDefault();
          this.decrement();
          break;
        case 'r':
        case 'R':
          if (event.ctrlKey || event.metaKey) {
            // Don't interfere with browser refresh
            break;
          }
          event.preventDefault();
          this.reset();
          break;
        case '0':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            this.reset();
          }
          break;
      }
    });
  }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CounterApp();
});