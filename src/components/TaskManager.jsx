import SummaryCard from './SummaryCard';
import TaskInput from './TaskInput';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

export default function TaskManager({
  tasks,
  onAdd,
  onToggle,
  onDelete,
  input,
  onInputChange,
}) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;

  return (
    <div className="manager">
      <header className="manager__header">
        <h1 className="manager__title">Today&apos;s Focus</h1>
        <p className="manager__subtitle">One task at a time.</p>
      </header>

      <div className="manager__summary">
        <SummaryCard
          label="Total Tasks"
          count={total}
          variant="blue"
        />
        <SummaryCard
          label="Completed"
          count={completed}
          variant="lavender"
        />
      </div>

      <TaskInput
        value={input}
        onChange={onInputChange}
        onSubmit={onAdd}
      />

      <section className="manager__list">
        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="manager__items">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
