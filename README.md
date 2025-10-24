# Counter Application

A simple, elegant counter application built with vanilla JavaScript and Vite. This app allows users to track numerical counts with increment, decrement, and reset functionality, while persisting data locally.

## Features

### Core Functionality (Phase 1)
- **Display Counter Value**: Clear, prominent display of the current numerical value
- **Increment Button**: Increases counter value by one with each click
- **Decrement Button**: Decreases counter value by one (prevents going below zero)
- **Reset Button**: Resets counter value to zero
- **Data Persistence**: Saves counter value to localStorage, retains data across browser sessions

### Design Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, minimalist design with smooth animations
- **Accessibility**: Keyboard navigation and focus indicators
- **Cross-Browser Support**: Compatible with Chrome, Firefox, Safari, and Edge

## Tech Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with Flexbox and CSS Grid
- **JavaScript (ES6+)**: Core functionality and DOM manipulation
- **Vite**: Build tool and development server
- **localStorage**: Client-side data persistence

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd victor13
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

1. **Increment**: Click the "+" button to increase the counter
2. **Decrement**: Click the "-" button to decrease the counter (stops at 0)
3. **Reset**: Click the "Reset" button to set the counter back to 0
4. **Persistence**: Your counter value is automatically saved and will be restored when you reload the page

## Future Enhancements (Phase 2)

- Multiple counters with custom names
- Custom step values (count by 2, 5, 10, etc.)
- Manual value input
- Light/Dark theme toggle
- Export counter data

## Contributing

Feel free to submit issues and enhancement requests!

---

Repository for chat room: Victor13
