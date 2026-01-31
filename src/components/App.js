import React, { Component } from 'react';
import StudentTimer from './StudentTimer';
var Sound = require('react-sound').default;

export default class App extends Component {
    constructor() {
        super();
        this.state = {
            playSound: 'STOPPED',
            darkMode: localStorage.getItem('darkMode') === 'true'
        };
        this.handleTimerComplete = this.handleTimerComplete.bind(this);
        this.handleSoundFinished = this.handleSoundFinished.bind(this);
        this.toggleDarkMode = this.toggleDarkMode.bind(this);
    }

    handleTimerComplete() {
        this.setState({ playSound: 'PLAYING' });
    }

    handleSoundFinished() {
        this.setState({ playSound: 'STOPPED' });
    }

    toggleDarkMode() {
        const newMode = !this.state.darkMode;
        this.setState({ darkMode: newMode });
        localStorage.setItem('darkMode', newMode.toString());
    }

    render() {
        const { darkMode, playSound } = this.state;
        
        return (
            <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
                <Sound 
                    url="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"
                    playStatus={playSound}
                    onFinishedPlaying={this.handleSoundFinished}
                />
                
                <button 
                    className="dark-mode-toggle"
                    onClick={this.toggleDarkMode}
                    aria-label="Toggle dark mode"
                >
                    {darkMode ? '☀️' : '🌙'}
                </button>

                <div className="app-content">
                    <header className="app-header">
                        <h1>📚 Ronit Timer</h1>
                        <p className="subtitle">Focus. Study. Succeed.</p>
                    </header>
                    
                    <StudentTimer 
                        onTimerComplete={this.handleTimerComplete}
                        darkMode={darkMode}
                    />
                </div>
            </div>
        );
    }
}
