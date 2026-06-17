import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import TaskManager from './components/TaskManager';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, done: false },
    ]);
    setInput('');
  };

  const toggleDone = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="app">
      <div className={`app__screen ${screen === 'welcome' ? 'app__screen--active' : 'app__screen--exit'}`}>
        {screen === 'welcome' && (
          <WelcomeScreen onStart={() => setScreen('main')} />
        )}
      </div>
      <div className={`app__screen ${screen === 'main' ? 'app__screen--active' : ''}`}>
        {screen === 'main' && (
          <TaskManager
            tasks={tasks}
            onAdd={addTask}
            onToggle={toggleDone}
            onDelete={deleteTask}
            input={input}
            onInputChange={setInput}
          />
        )}
      </div>
    </div>
  );
}
