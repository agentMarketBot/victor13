import './style.css'

class CounterApp {
  constructor() {
    this.counterValue = this.loadCounterValue();
    this.init();
  }

  init() {
    this.createUI();
    this.attachEventListeners();
    this.updateDisplay();
  }

  createUI() {
    const app = document.querySelector('#app');
    app.innerHTML = `
      <div class="counter-container">
        <h1>Counter App</h1>
        <div class="counter-display">
          <span id="counter-value">${this.counterValue}</span>
        </div>
        <div class="button-container">
          <button id="decrement-btn" class="counter-btn decrement">-</button>
          <button id="reset-btn" class="counter-btn reset">Reset</button>
          <button id="increment-btn" class="counter-btn increment">+</button>
        </div>
      </div>
    `;
  }

  attachEventListeners() {
    document.getElementById('increment-btn').addEventListener('click', () => this.increment());
    document.getElementById('decrement-btn').addEventListener('click', () => this.decrement());
    document.getElementById('reset-btn').addEventListener('click', () => this.reset());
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

  updateDisplay() {
    const counterDisplay = document.querySelector('.counter-display');
    const counterValue = document.getElementById('counter-value');
    
    counterValue.textContent = this.counterValue;
    
    // Add pulse animation
    counterDisplay.classList.remove('updated');
    // Force reflow to restart animation
    counterDisplay.offsetHeight;
    counterDisplay.classList.add('updated');
    
    // Remove the class after animation completes
    setTimeout(() => {
      counterDisplay.classList.remove('updated');
    }, 300);
  }

  loadCounterValue() {
    const saved = localStorage.getItem('counterValue');
    return saved ? parseInt(saved, 10) : 0;
  }

  saveCounterValue() {
    localStorage.setItem('counterValue', this.counterValue.toString());
  }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CounterApp();
});