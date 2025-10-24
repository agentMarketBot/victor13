import './style.css'

class CounterApp {
  constructor() {
    this.counter = 0;
    this.init();
  }

  init() {
    // Load counter value from localStorage
    this.loadCounter();
    
    // Create the app structure
    this.createApp();
    
    // Attach event listeners
    this.attachEventListeners();
    
    // Update display
    this.updateDisplay();
  }

  loadCounter() {
    const savedValue = localStorage.getItem('counterValue');
    if (savedValue !== null) {
      this.counter = parseInt(savedValue, 10);
    }
  }

  saveCounter() {
    localStorage.setItem('counterValue', this.counter.toString());
  }

  createApp() {
    const app = document.querySelector('#app');
    
    app.innerHTML = `
      <div class="counter-container">
        <h1 class="app-title">Counter App</h1>
        <div class="counter-display" id="counter-display">0</div>
        <div class="controls">
          <button class="btn btn-decrement" id="btn-decrement">-</button>
          <button class="btn btn-reset" id="btn-reset">Reset</button>
          <button class="btn btn-increment" id="btn-increment">+</button>
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    const incrementBtn = document.getElementById('btn-increment');
    const decrementBtn = document.getElementById('btn-decrement');
    const resetBtn = document.getElementById('btn-reset');

    incrementBtn.addEventListener('click', () => this.increment());
    decrementBtn.addEventListener('click', () => this.decrement());
    resetBtn.addEventListener('click', () => this.reset());
  }

  increment() {
    this.counter++;
    this.updateDisplay();
    this.saveCounter();
  }

  decrement() {
    // Constraint: counter should not go below zero
    if (this.counter > 0) {
      this.counter--;
      this.updateDisplay();
      this.saveCounter();
    }
  }

  reset() {
    this.counter = 0;
    this.updateDisplay();
    this.saveCounter();
  }

  updateDisplay() {
    const display = document.getElementById('counter-display');
    display.textContent = this.counter;
    
    // Add animation class for visual feedback
    display.classList.add('updated');
    setTimeout(() => {
      display.classList.remove('updated');
    }, 300);
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CounterApp();
});

// For Vite, we need to initialize immediately since DOMContentLoaded might have already fired
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new CounterApp());
} else {
  new CounterApp();
}