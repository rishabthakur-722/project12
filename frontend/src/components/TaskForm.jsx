import { useState } from 'react';

function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!title.trim() || !description.trim()) {
      setError('Please fill in both title and description');
      return;
    }

    setLoading(true);
    try {
      await onTaskAdded({ title, description });
      setTitle('');
      setDescription('');
    } catch (err) {
      setError('Failed to add task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-form-container animate-fade-in">
      <h3 style={{marginBottom: '1rem'}}>Add New Task</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
        <div>
          <input 
            type="text" 
            placeholder="Task Title" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
          />
        </div>
        <div>
          <textarea 
            placeholder="Task Description" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
            style={{
              width: '100%', 
              padding: '0.75rem 1rem', 
              border: '1px solid var(--border)', 
              borderRadius: 'var(--radius-md)',
              minHeight: '80px',
              resize: 'vertical'
            }}
          />
        </div>
        <div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Adding...' : 'Add Task'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;
