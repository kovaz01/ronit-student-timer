import React, { Component } from 'react';
import PropTypes from 'prop-types';

const MOTIVATIONAL_MESSAGES = [
    '🎉 Amazing work! You crushed it!',
    '💪 One step closer to your goals!',
    '🌟 You\'re doing incredible!',
    '🚀 Keep that momentum going!',
    '🏆 Champion focus right there!',
    '✨ Your future self thanks you!',
    '🧠 Knowledge is power - great job!',
    '🔥 You\'re on fire today!',
    '💎 Quality study time achieved!',
    '🎯 Focus level: Expert!'
];

const PRESETS = [
    { label: '25 min', minutes: 25, description: 'Pomodoro' },
    { label: '45 min', minutes: 45, description: 'Deep Work' },
    { label: '60 min', minutes: 60, description: 'Marathon' },
    { label: '15 min', minutes: 15, description: 'Quick Focus' },
    { label: '5 min', minutes: 5, description: 'Short Break' }
];

class StudentTimer extends Component {
    constructor(props) {
        super(props);
        
        const savedSessions = parseInt(localStorage.getItem('sessionsCompleted')) || 0;
        
        this.state = {
            timeRemaining: 25 * 60, // seconds
            initialTime: 25 * 60,
            isRunning: false,
            isPaused: false,
            sessionsCompleted: savedSessions,
            pomodoroMode: false,
            pomodoroPhase: 'work', // 'work' or 'break'
            pomodoroCount: 0,
            showMessage: false,
            currentMessage: '',
            customMinutes: ''
        };

        this.interval = null;
        this.tick = this.tick.bind(this);
        this.start = this.start.bind(this);
        this.pause = this.pause.bind(this);
        this.resume = this.resume.bind(this);
        this.reset = this.reset.bind(this);
        this.setPreset = this.setPreset.bind(this);
        this.togglePomodoro = this.togglePomodoro.bind(this);
        this.handleCustomInput = this.handleCustomInput.bind(this);
        this.setCustomTime = this.setCustomTime.bind(this);
    }

    componentWillUnmount() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    }

    tick() {
        this.setState(prevState => {
            const newTime = prevState.timeRemaining - 1;
            
            if (newTime <= 0) {
                clearInterval(this.interval);
                this.interval = null;
                this.handleTimerComplete();
                return {
                    timeRemaining: 0,
                    isRunning: false,
                    isPaused: false
                };
            }
            
            return { timeRemaining: newTime };
        });
    }

    handleTimerComplete() {
        const randomMessage = MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
        
        this.setState(prevState => {
            const newSessions = prevState.sessionsCompleted + 1;
            localStorage.setItem('sessionsCompleted', newSessions.toString());
            
            if (prevState.pomodoroMode) {
                const isWorkPhase = prevState.pomodoroPhase === 'work';
                const newPomodoroCount = isWorkPhase ? prevState.pomodoroCount + 1 : prevState.pomodoroCount;
                const nextPhase = isWorkPhase ? 'break' : 'work';
                const nextTime = isWorkPhase ? 5 * 60 : 25 * 60; // 5 min break, 25 min work
                
                return {
                    sessionsCompleted: newSessions,
                    showMessage: true,
                    currentMessage: isWorkPhase 
                        ? `☕ Break time! You've completed ${newPomodoroCount} pomodoro${newPomodoroCount > 1 ? 's' : ''}!`
                        : '📚 Back to work! You got this!',
                    pomodoroPhase: nextPhase,
                    pomodoroCount: newPomodoroCount,
                    timeRemaining: nextTime,
                    initialTime: nextTime
                };
            }
            
            return {
                sessionsCompleted: newSessions,
                showMessage: true,
                currentMessage: randomMessage
            };
        });
        
        if (this.props.onTimerComplete) {
            this.props.onTimerComplete();
        }
        
        // Hide message after 5 seconds
        setTimeout(() => {
            this.setState({ showMessage: false });
        }, 5000);
    }

    start() {
        if (this.state.timeRemaining > 0) {
            this.setState({ isRunning: true, isPaused: false });
            this.interval = setInterval(this.tick, 1000);
        }
    }

    pause() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.setState({ isRunning: false, isPaused: true });
    }

    resume() {
        if (this.state.isPaused && this.state.timeRemaining > 0) {
            this.setState({ isRunning: true, isPaused: false });
            this.interval = setInterval(this.tick, 1000);
        }
    }

    reset() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        this.setState(prevState => ({
            timeRemaining: prevState.initialTime,
            isRunning: false,
            isPaused: false,
            showMessage: false
        }));
    }

    setPreset(minutes) {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        const seconds = minutes * 60;
        this.setState({
            timeRemaining: seconds,
            initialTime: seconds,
            isRunning: false,
            isPaused: false,
            pomodoroMode: false,
            showMessage: false
        });
    }

    togglePomodoro() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
        
        this.setState(prevState => {
            const newPomodoroMode = !prevState.pomodoroMode;
            const newTime = newPomodoroMode ? 25 * 60 : prevState.initialTime;
            
            return {
                pomodoroMode: newPomodoroMode,
                pomodoroPhase: 'work',
                pomodoroCount: 0,
                timeRemaining: newTime,
                initialTime: newTime,
                isRunning: false,
                isPaused: false,
                showMessage: false
            };
        });
    }

    handleCustomInput(e) {
        const value = e.target.value.replace(/\D/g, '');
        this.setState({ customMinutes: value });
    }

    setCustomTime() {
        const minutes = parseInt(this.state.customMinutes);
        if (minutes > 0 && minutes <= 180) {
            this.setPreset(minutes);
            this.setState({ customMinutes: '' });
        }
    }

    formatTime(totalSeconds) {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    getProgress() {
        const { timeRemaining, initialTime } = this.state;
        return ((initialTime - timeRemaining) / initialTime) * 100;
    }

    render() {
        const { 
            timeRemaining, 
            isRunning, 
            isPaused, 
            sessionsCompleted, 
            pomodoroMode, 
            pomodoroPhase,
            pomodoroCount,
            showMessage, 
            currentMessage,
            customMinutes
        } = this.state;

        const progress = this.getProgress();
        const isBreak = pomodoroMode && pomodoroPhase === 'break';

        return (
            <div className="student-timer">
                {/* Session Counter */}
                <div className="sessions-counter">
                    <span className="sessions-icon">🎯</span>
                    <span className="sessions-text">
                        {sessionsCompleted} session{sessionsCompleted !== 1 ? 's' : ''} completed
                    </span>
                    {pomodoroMode && (
                        <span className="pomodoro-badge">
                            🍅 {pomodoroCount}
                        </span>
                    )}
                </div>

                {/* Pomodoro Toggle */}
                <div className="pomodoro-toggle">
                    <button 
                        className={`pomodoro-btn ${pomodoroMode ? 'active' : ''}`}
                        onClick={this.togglePomodoro}
                    >
                        🍅 Pomodoro Mode {pomodoroMode ? 'ON' : 'OFF'}
                    </button>
                    {pomodoroMode && (
                        <div className={`pomodoro-phase ${isBreak ? 'break' : 'work'}`}>
                            {isBreak ? '☕ Break Time' : '📚 Focus Time'}
                        </div>
                    )}
                </div>

                {/* Timer Display */}
                <div className={`timer-display ${isRunning ? 'running' : ''} ${isBreak ? 'break-mode' : ''}`}>
                    <svg className="progress-ring" viewBox="0 0 200 200">
                        <circle
                            className="progress-ring-bg"
                            cx="100"
                            cy="100"
                            r="90"
                            fill="none"
                            strokeWidth="8"
                        />
                        <circle
                            className="progress-ring-fill"
                            cx="100"
                            cy="100"
                            r="90"
                            fill="none"
                            strokeWidth="8"
                            strokeDasharray={`${2 * Math.PI * 90}`}
                            strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress / 100)}`}
                            transform="rotate(-90 100 100)"
                        />
                    </svg>
                    <div className="time-text">
                        {this.formatTime(timeRemaining)}
                    </div>
                </div>

                {/* Motivational Message */}
                {showMessage && (
                    <div className="motivational-message">
                        {currentMessage}
                    </div>
                )}

                {/* Controls */}
                <div className="timer-controls">
                    {!isRunning && !isPaused && (
                        <button 
                            className="control-btn start-btn"
                            onClick={this.start}
                            disabled={timeRemaining === 0}
                        >
                            ▶️ Start
                        </button>
                    )}
                    {isRunning && (
                        <button 
                            className="control-btn pause-btn"
                            onClick={this.pause}
                        >
                            ⏸️ Pause
                        </button>
                    )}
                    {isPaused && (
                        <button 
                            className="control-btn resume-btn"
                            onClick={this.resume}
                        >
                            ▶️ Resume
                        </button>
                    )}
                    <button 
                        className="control-btn reset-btn"
                        onClick={this.reset}
                    >
                        🔄 Reset
                    </button>
                </div>

                {/* Presets */}
                {!pomodoroMode && !isRunning && !isPaused && (
                    <div className="presets-section">
                        <h3>Quick Presets</h3>
                        <div className="presets-grid">
                            {PRESETS.map(preset => (
                                <button
                                    key={preset.minutes}
                                    className="preset-btn"
                                    onClick={() => this.setPreset(preset.minutes)}
                                >
                                    <span className="preset-time">{preset.label}</span>
                                    <span className="preset-desc">{preset.description}</span>
                                </button>
                            ))}
                        </div>
                        
                        {/* Custom Time Input */}
                        <div className="custom-time">
                            <input
                                type="text"
                                placeholder="Custom (min)"
                                value={customMinutes}
                                onChange={this.handleCustomInput}
                                maxLength="3"
                                className="custom-input"
                            />
                            <button 
                                className="custom-btn"
                                onClick={this.setCustomTime}
                                disabled={!customMinutes}
                            >
                                Set
                            </button>
                        </div>
                    </div>
                )}

                {/* Reset Sessions Button */}
                <button 
                    className="reset-sessions-btn"
                    onClick={() => {
                        localStorage.setItem('sessionsCompleted', '0');
                        this.setState({ sessionsCompleted: 0, pomodoroCount: 0 });
                    }}
                >
                    Reset Session Count
                </button>
            </div>
        );
    }
}

StudentTimer.propTypes = {
    onTimerComplete: PropTypes.func,
    darkMode: PropTypes.bool
};

StudentTimer.defaultProps = {
    onTimerComplete: () => {},
    darkMode: false
};

export default StudentTimer;
