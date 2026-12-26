<div align="center">

# 🍅 FOCUS

### Pomodoro Study Timer

**A clean, distraction-free Pomodoro timer that tracks your study sessions and focus time with beautiful visuals and subtle notifications.**

<br>

![React](https://img.shields.io/badge/React-18.3+-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4+-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS](https://img.shields.io/badge/CSS-Custom-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Web Audio API](https://img.shields.io/badge/Web%20Audio-API-333333?style=for-the-badge)

</div>

---

## 📌 Overview

**FOCUS** is a beautiful, responsive Pomodoro timer built with React and Vite. It helps you track study sessions and focus time with a clean interface, circular timer animations, and 3-second completion chimes. Perfect for placement preparation, exam study sessions, or any focused work period.

The app combines a modern, responsive frontend with real-time session tracking, showing both sessions completed and total focus time accumulated throughout your study day.

---

## ✨ Features

| Feature | Description |
|---|---|
| **🍅 Pomodoro Timer** | Classic 25-min focus / 5-min break timer or fully customizable durations |
| **🎯 Circular Timer Visual** | Animated SVG progress indicator showing remaining time |
| **🔔 3-Second Completion Chime** | Subtle audio cue when any timer ends (focus or break) |
| **📊 Session Tracking** | Real-time stats for Sessions Today and Focus Time Today |
| **🔄 Automatic Restart** | One-click restart after timer completion for quick session chaining |
| **⚙️ Customizable Durations** | Full control over hours, minutes, and seconds for both modes |
| **📱 Responsive Design** | Works beautifully on desktop, tablet, and mobile devices |
| **💾 Persistent Stats** | Daily stats reset automatically, streaks saved in localStorage |
| **🎨 Focus Mode Coloring** | Distinct color schemes for Focus (cyan) and Break (pink) modes |

---

## 🛠️ Tech Stack

```
Frontend      React 18.3+ · React-DOM · Vite 5.4 (Build Tool & Dev Server)
Language      JavaScript (ES2022) · JSX
Styling       CSS Custom Properties · CSS Modules
Audio         Web Audio API (for completion chime)
Deployment    Static site (no backend required)
```

---

## 📂 Project Structure

```
focus-timer-app/
├── index.html              # App entry point
├── package.json            # Scripts and dependencies
├── vite.config.js          # Vite configuration
├── README.md               # This file
│
├── src/
│   ├── main.jsx            # React entry point and DOM rendering
│   ├── App.jsx             # Main application component
│   ├── index.css           # Global styles and CSS variables
│   │
│   └── components/
│       ├── App.jsx         # Timer logic, state management
│       ├── CircularTimer.jsx  # Animated SVG timer visualization
│       ├── TimeInput.jsx   # Customizable time input component
│       ├── Stats.jsx       # Session and time tracking display
│       └── Controls.jsx    # Start/Pause/Restart/Reset buttons
│
└── dist/                   # Production build output (auto-generated)
    ├── index.html
    └── assets/
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18.x or later**
- **npm** (comes with Node.js)

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/focus-timer-app.git
cd focus-timer-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

The app will start on **`http://localhost:5173`**. Open your browser and navigate to that URL.

### 4. Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder, ready to be served via any static web server.

---

## 📄 How It Works

### Architecture

```
Browser (JS + JSX)
       │
       ▼
    React Components  ──►  State & Effects
       │
       ▼
    Vite Dev Server  ──►  HMR (Hot Module Replacement)
       │
       ▼
    Web Audio API  ──►  3-second completion chime
```

### Key Components

**`src/App.jsx`** — Main orchestration:
- Timer state management (start, pause, reset, restart)
- Daily session tracking (stored in localStorage, resets on date change)
- 3-second audio chime using Web Audio API
- Mode switching between Focus and Break timers

**`src/components/CircularTimer.jsx`** — Visual timer:
- React.memo for performance optimization
- Animated SVG stroke progress indicator
- Color-coded by mode (cyan for Focus, pink for Break)

**`src/components/TimeInput.jsx`** — Customizable time entries:
- Full-width input fields with hour/minute/second groups
- Live validation for 00:00:00 minimum and <60 constraints
- Shows "Total" hint with calculated duration

**`src/components/Stats.jsx`** — Session statistics:
- Displays Sessions Today count
- Shows Focus Time Today as mm:ss (hh:mm:ss for long sessions)

---

## 🎮 Usage

1. **Start**: Click the `Start` button to begin your focus session
2. **Pause**: Click `Pause` to temporarily halt the timer
3. **Restart**: When the timer reaches 0, the `Restart` button appears
4. **Reset**: Click `Reset` anytime to restart the current timer
5. **Switch Mode**: Use Focus/Break tabs to toggle between timer types
6. **Customize**: Adjust time values before starting for custom durations

---

## 📖 Example Sessions / Screenshots 

<img width="897" height="857" alt="Screenshot 2026-12-26 131405" src="https://github.com/user-attachments/assets/674e228c-a775-49ad-9f74-694d6b8ce812" />
<img width="915" height="862" alt="Screenshot 2026-12-26 131451" src="https://github.com/user-attachments/assets/d946a3c9-f7de-4d54-aa66-4cf50373a444" />

---

## ⚙️ Configuration

### Default Time Settings (in `src/App.jsx`)

```javascript
const DEFAULT_FOCUS = { hours: 0, minutes: 25, seconds: 0 };
const DEFAULT_BREAK = { hours: 0, minutes: 5,  seconds: 0 };
```

Change these values in `App.jsx` to update the default timer durations.

---

## 🧪 Testing

Since this is a frontend-only app without a backend:

1. **Visual Testing**: Open in multiple browsers (Chrome, Firefox, Edge, Safari)
2. **Responsive Testing**: Resize window or use Chrome DevTools device mode
3. **Audio Test**: Ensure speakers/headphones are unmuted for completion chime
4. **Timer Accuracy**: Verify countdown matches expected duration

---

## 🔒 Security & Best Practices

- No sensitive user data stored server-side (all stats are localStorage-based)
- No network requests (works 100% offline after initial load)
- Input validation prevents invalid time configurations
- Audio API wrapped in try/catch for browsers with autoplay restrictions

---

## 📁 License

MIT © 2026 — Free to use, modify, and learn from.

---

## 🎨 Design Philosophy

**FOCUS** prioritizes:
- **Minimalism** — Clean interface with no distractions
- **Usability** — Intuitive buttons and instant visual feedback
- **Accessibility** — Sufficient contrast, readable fonts, clear labels
- **Performance** — Optimized renders, efficient animations
- **Subtlety** — Audio chime is notification, not jarring alarm

---

## 📝 Future Enhancements

Ideas for future versions:
- Dark/light mode toggle
- Custom session naming (e.g., "Chapter 1: Organic Chemistry")
- Session history log
- Export session data to CSV
- Keyboard shortcuts (Space to start/pause)
- Background customization

---

<div align="center">

**Built with ❤️ using React + Vite**

*For questions or suggestions, open an issue on GitHub.*

</div>
