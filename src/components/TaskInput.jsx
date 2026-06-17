import { useState } from 'react';

export default function TaskInput({ value, onChange, onSubmit }) {
  const [focused, setFocused] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSubmit();
    }
  };

  return (
    <section className="input-section">
      <h2 className="input-section__label">
        What needs your attention today?
      </h2>
      <div className={`input-section__row ${focused ? 'input-section__row--focused' : ''}`}>
        <input
          className="input-section__input"
          type="text"
          placeholder="Add a task..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <button className="input-section__btn" onClick={onSubmit}>
          + Add Task
        </button>
      </div>
    </section>
  );
}
