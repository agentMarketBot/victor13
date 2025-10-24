# Counter Application

A versatile and user-friendly Counter Application built with modern web technologies.

## Features

### Core Functionality (Phase 1 - Implemented)
- **Display Counter Value**: Clear and prominent display of the current numerical value
- **Increment Button**: Increase counter value by one with each click
- **Decrement Button**: Decrease counter value by one (cannot go below zero)
- **Reset Button**: Reset counter value to zero
- **Data Persistence**: Counter value is saved locally and persists across sessions
- **Keyboard Support**: Use arrow keys, +/- keys, or 'R' to control the counter
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Accessibility**: Full keyboard navigation and screen reader support

### Technical Features
- Modern ES6+ JavaScript with class-based architecture
- CSS Grid and Flexbox for responsive layout
- localStorage for client-side data persistence
- Smooth animations and visual feedback
- Cross-browser compatibility
- Progressive enhancement principles

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development
Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173/`

### Production Build
Build the application for production:
```bash
npm run build
```
The built files will be in the `dist/` directory.

### Preview Production Build
Preview the production build locally:
```bash
npm run preview
```

## Usage

### Basic Controls
- **Click the + button** or **press Arrow Up/+ key** to increment
- **Click the - button** or **press Arrow Down/- key** to decrement  
- **Click Reset** or **press R key** to reset to zero
- **Counter automatically saves** your progress locally

### Keyboard Shortcuts
- `↑` or `+` or `=`: Increment counter
- `↓` or `-`: Decrement counter
- `R`: Reset counter (when not using Ctrl+R for refresh)

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements (Phase 2)
- Multiple counters with custom names
- Custom step values (count by 2, 5, 10, etc.)
- Manual value input
- Light/Dark theme toggle
- Export/import counter data

## Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Build Tool**: Vite
- **Storage**: Browser localStorage
- **Styling**: Modern CSS with CSS Grid and Flexbox

## License
ISC License
