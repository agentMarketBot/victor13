# Counter Application

A simple, responsive counter application built with vanilla JavaScript and Vite. This application allows users to increment, decrement, and reset a counter value, with automatic localStorage persistence.

## Features

### Core Functionality (Phase 1)
- ✅ **Display Counter Value**: Clear and prominent numerical display
- ✅ **Increment Button**: Increases counter by 1 with each click
- ✅ **Decrement Button**: Decreases counter by 1 (minimum value: 0)
- ✅ **Reset Button**: Resets counter to 0
- ✅ **Data Persistence**: Counter value persists across browser sessions using localStorage

### Technical Features
- 🎨 **Responsive Design**: Works on desktop, tablet, and mobile devices
- ⚡ **Modern Build System**: Powered by Vite for fast development and optimized builds
- 🌟 **Clean UI**: Minimalist design with smooth animations and gradients
- 📱 **Mobile-First**: Optimized for mobile devices with touch-friendly buttons

## Technology Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with Flexbox and responsive design
- **JavaScript (ES6+)**: Module-based architecture with classes
- **Vite**: Development server and build tool
- **localStorage**: Client-side data persistence

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd counter-app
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

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
counter-app/
├── src/
│   ├── script.js      # Application logic and localStorage handling
│   └── style.css      # Responsive styles and animations
├── index.html         # Main HTML structure
├── vite.config.js     # Vite configuration
├── package.json       # Project dependencies and scripts
└── README.md          # Project documentation
```

## Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## Usage

1. **Increment**: Click the "+" button to increase the counter
2. **Decrement**: Click the "-" button to decrease the counter (stops at 0)
3. **Reset**: Click the "Reset" button to set the counter back to 0
4. **Persistence**: Your counter value is automatically saved and will be restored when you return

## Future Enhancements (Phase 2)

- [ ] Multiple counter support
- [ ] Custom step values
- [ ] Manual value input
- [ ] Theme switching (light/dark mode)
- [ ] Counter naming and labeling

## Contributing

This project follows modern web development best practices and is open for contributions that align with the project specification.
