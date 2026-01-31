# 📚 Ronit Student Timer

**The best student timer in the world.** Focus. Study. Succeed.

A modern, mobile-friendly study timer built with React featuring Pomodoro technique support, study presets, and focus tracking.

![Ronit Timer Screenshot](https://via.placeholder.com/600x400?text=Ronit+Student+Timer)

## ✨ Features

- 🍅 **Pomodoro Mode** - Classic 25-min work / 5-min break cycles
- ⏱️ **Quick Presets** - 15, 25, 45, and 60-minute study sessions
- 🎯 **Session Counter** - Track your completed study sessions
- 🌙 **Dark Mode** - Easy on the eyes during late-night study sessions
- 🔔 **Sound Notifications** - Get alerted when your timer ends
- 💪 **Motivational Messages** - Stay motivated with encouraging messages
- 📱 **Mobile-Friendly** - Works great on any device
- 💾 **Persistent Data** - Your session count and preferences are saved

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/shaykovach/ronit-student-timer.git
cd ronit-student-timer

# Install dependencies
npm install

# Start development server
npm run serve:dev

# Build for production
npm run build
```

## 🎮 How to Use

### Basic Timer
1. Select a preset (25, 45, or 60 minutes) or enter a custom time
2. Click **Start** to begin your study session
3. Use **Pause** to take a break, **Resume** to continue
4. **Reset** returns to the initial time

### Pomodoro Mode
1. Toggle **🍅 Pomodoro Mode ON**
2. Work for 25 minutes
3. Take a 5-minute break when prompted
4. Repeat! The timer tracks your pomodoro count

### Dark Mode
Click the 🌙/☀️ button in the top-right corner to toggle dark mode.

## 🛠️ Tech Stack

- React 16
- Webpack 3
- CSS3 with CSS Variables
- react-sound for audio notifications

## 📁 Project Structure

```
ronit-timer/
├── src/
│   ├── components/
│   │   ├── App.js           # Main app component
│   │   └── StudentTimer.js  # Timer logic and UI
│   ├── styles/
│   │   └── app.css          # Modern CSS styling
│   └── index.js             # Entry point
├── public/
│   └── index.html           # HTML template
├── package.json
└── webpack.config.js
```

## 🎨 Customization

### Adding Presets
Edit the `PRESETS` array in `src/components/StudentTimer.js`:

```javascript
const PRESETS = [
    { label: '25 min', minutes: 25, description: 'Pomodoro' },
    { label: '45 min', minutes: 45, description: 'Deep Work' },
    // Add your own presets here
];
```

### Motivational Messages
Customize the messages in the `MOTIVATIONAL_MESSAGES` array in `StudentTimer.js`.

## 📄 License

MIT License - feel free to use this for your own projects!

## 🙏 Credits

Originally based on [react-timer-advanced](https://github.com/drminnaar/react-timer-advanced) by Douglas Minnaar.

Modernized and enhanced with ❤️ for students everywhere.

---

**Happy studying! 📖✨**
