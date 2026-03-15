function TaskItem({ task, onToggleComplete, onDelete }) {
  return (
    <div className={`task-card animate-fade-in ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <h4 className="task-title">{task.title}</h4>
      </div>
      <p className="task-desc">{task.description}</p>
      
      <div className="task-actions">
        <button 
          className="btn-secondary"
          onClick={() => onToggleComplete(task._id, !task.completed)}
          style={{
            borderColor: task.completed ? 'var(--secondary)' : 'var(--border)',
            color: task.completed ? 'var(--secondary)' : 'inherit'
          }}
        >
          {task.completed ? 'Completed' : 'Complete'}
        </button>
        <button 
          className="btn-danger"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
