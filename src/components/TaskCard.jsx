export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <li className={`task ${task.done ? 'task--done' : ''}`}>
      <button
        className={`task__check ${task.done ? 'task__check--done' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? 'Mark as not done' : 'Mark as done'}
      >
        {task.done && (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>
      <span className={`task__text ${task.done ? 'task__text--done' : ''}`}>
        {task.text}
      </span>
      <button
        className="task__delete"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </li>
  );
}
