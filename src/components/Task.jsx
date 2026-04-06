const Task = ({ task, onEdit, onDelete, onStatusChange, onClone }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'status-pending';
      case 'In Progress':
        return 'status-in-progress';
      case 'Complete':
        return 'status-complete';
      default:
        return 'status-pending';
    }
  };

  const handleStatusClick = () => {
    const statuses = ['Pending', 'In Progress', 'Complete'];
    const currentIndex = statuses.indexOf(task.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    onStatusChange(task.id, statuses[nextIndex]);
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <div className="task-name">{task.name}</div>
      </div>

      <div
        className={`task-status ${getStatusClass(task.status)}`}
        onClick={handleStatusClick}
        style={{ cursor: 'pointer' }}
        title="Click to change status"
      >
        {task.status}
      </div>

      {task.description && (
        <div className="task-description">{task.description}</div>
      )}

      <div className="task-actions">
        <button className="btn-primary btn-small" onClick={() => onEdit(task)}>
          ✏️ Edit
        </button>
        <button className="btn-secondary btn-small" onClick={() => onClone(task.id)}>
          📋 Clone
        </button>
        <button className="btn-danger btn-small" onClick={() => onDelete(task.id)}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default Task;
