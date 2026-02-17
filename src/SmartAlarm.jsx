import React, { useState, useEffect } from 'react';

const SmartAlarm = () => {
  // 1. State variables
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alarmTime, setAlarmTime] = useState("08:00"); // Default fixed alarm time
  const [isAlarmEnabled, setIsAlarmEnabled] = useState(false);

  // 2. useEffect to keep the clock ticking every second
  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(timerId);
  }, []); // Empty dependency array means this effect runs once on mount

  // 3. Helper logic to check if the alarm should be ringing
  // Format current time to HH:MM (24-hour format) to match the HTML time input
  const currentFormattedTime = currentTime.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false // Force 24-hour format for easy comparison
  });

  // The alarm is ringing if it is enabled AND the times match exactly
  const isRinging = isAlarmEnabled && currentFormattedTime === alarmTime;

  // 4. Toggle function for the alarm button
  const toggleAlarm = () => {
    setIsAlarmEnabled(!isAlarmEnabled);
  };

  return (
    <div style={styles.container}>
      <h2>Smart Alarm Clock</h2>
      
      {/* Live Date and Time Display */}
      <div style={styles.clockDisplay}>
        <p style={styles.dateText}>{currentTime.toLocaleDateString()}</p>
        <h1 style={styles.timeText}>{currentTime.toLocaleTimeString()}</h1>
      </div>

      {/* Alarm Controls */}
      <div style={styles.controls}>
        <label style={styles.label}>
          Set Alarm Time: 
          <input 
            type="time" 
            value={alarmTime} 
            onChange={(e) => setAlarmTime(e.target.value)}
            disabled={isAlarmEnabled} // Prevent changing time while alarm is set
            style={styles.input}
          />
        </label>
        
        <button 
          onClick={toggleAlarm} 
          style={isAlarmEnabled ? styles.btnDisable : styles.btnEnable}
        >
          {isAlarmEnabled ? 'Disable Alarm' : 'Enable Alarm'}
        </button>
      </div>

      {/* Status Message */}
      <p style={{ marginTop: '15px', color: '#555' }}>
        Alarm Status: <strong>{isAlarmEnabled ? 'ON' : 'OFF'}</strong>
      </p>

      {/* 5. Conditional Rendering for the Alarm Ringing message */}
      {isRinging && (
        <div style={styles.ringingBox}>
          <h2>⏰ ALARM RINGING! ⏰</h2>
          <p>Time to wake up!</p>
        </div>
      )}
    </div>
  );
};

// --- Basic Inline Styling ---
const styles = {
  container: {
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    maxWidth: '450px',
    margin: '40px auto',
    padding: '30px',
    textAlign: 'center',
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '12px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
  },
  clockDisplay: {
    backgroundColor: '#212529',
    color: '#00ff00', // Classic digital clock green
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px'
  },
  dateText: {
    margin: '0 0 5px 0',
    fontSize: '1.2rem',
    color: '#adb5bd'
  },
  timeText: {
    margin: 0,
    fontSize: '2.5rem',
    letterSpacing: '2px'
  },
  controls: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    alignItems: 'center'
  },
  label: {
    fontSize: '1rem',
    fontWeight: 'bold',
    color: '#343a40'
  },
  input: {
    marginLeft: '10px',
    padding: '8px',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ced4da'
  },
  btnEnable: {
    padding: '10px 20px',
    fontSize: '1rem',
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: '#0d6efd',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    width: '100%',
    maxWidth: '200px'
  },
  btnDisable: {
    padding: '10px 20px',
    fontSize: '1rem',
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: '#dc3545',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    width: '100%',
    maxWidth: '200px'
  },
  ringingBox: {
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#ffe5e5',
    color: '#d00000',
    border: '2px solid #d00000',
    borderRadius: '8px',
    animation: 'blink 1s infinite' // Note: CSS animation won't work perfectly in inline styles without a stylesheet, but box will show clearly
  }
};

export default SmartAlarm;