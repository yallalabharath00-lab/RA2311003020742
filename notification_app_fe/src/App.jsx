import { useState } from 'react';
import './App.css';

function App() {
  const [logs, setLogs] = useState([]);

  const handleLog = (message) => {
    setLogs([...logs, message]);
  };

  return (
    <div className="App">
      <h1>Logging App</h1>
      <button onClick={() => handleLog('Button clicked!')}>Log Message</button>
      <div className="logs">
        {logs.map((log, index) => (
          <p key={index}>{log}</p>
        ))}
      </div>
    </div>
  );
}

export default App;