import React from 'react';
import SmartAlarm from './SmartAlarm';

function App() {
  return (
    <div style={styles.appContainer}>
      {/* Renders only Experiment 6 */}
      <SmartAlarm />
    </div>
  );
}

// Simple styling to center the alarm clock on the screen
const styles = {
  appContainer: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f0f2f5',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  }
};

export default App;