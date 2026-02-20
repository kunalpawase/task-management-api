import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { taskService } from '../services/api';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', status: 'pending' });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await taskService.getTasks();
      setTasks(response.data);
    } catch (error) {
      if (error.response?.status === 401) navigate('/login');
      setMessage('Failed to fetch tasks');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await taskService.updateTask(editingId, formData);
        setMessage('Task updated successfully');
        setEditingId(null);
      } else {
        await taskService.createTask(formData);
        setMessage('Task created successfully');
      }
      setFormData({ title: '', description: '', status: 'pending' });
      fetchTasks();
    } catch (error) {
      setMessage(error.response?.data?.detail || 'Operation failed');
    }
  };

  const handleEdit = (task) => {
    setFormData({ title: task.title, description: task.description, status: task.status });
    setEditingId(task.id);
  };

  const handleDelete = async (id) => {
    try {
      await taskService.deleteTask(id);
      setMessage('Task deleted successfully');
      fetchTasks();
    } catch (error) {
      setMessage('Failed to delete task');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Task Dashboard</h2>
        <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
      </div>
      
      <div style={styles.formCard}>
        <h3>{editingId ? 'Edit Task' : 'Create Task'}</h3>
        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <textarea
            style={styles.textarea}
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <select
            style={styles.select}
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <button style={styles.button} type="submit">{editingId ? 'Update' : 'Create'}</button>
          {editingId && <button style={styles.cancelBtn} onClick={() => { setEditingId(null); setFormData({ title: '', description: '', status: 'pending' }); }}>Cancel</button>}
        </form>
        {message && <p style={styles.message}>{message}</p>}
      </div>

      <div style={styles.taskList}>
        <h3>Tasks</h3>
        {tasks.map(task => (
          <div key={task.id} style={styles.taskCard}>
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <span style={task.status === 'completed' ? styles.statusCompleted : styles.statusPending}>
              {task.status}
            </span>
            <div style={styles.actions}>
              <button style={styles.editBtn} onClick={() => handleEdit(task)}>Edit</button>
              <button style={styles.deleteBtn} onClick={() => handleDelete(task.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '2rem', maxWidth: '1200px', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
  logoutBtn: { padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  formCard: { backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '2rem' },
  input: { width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box', minHeight: '80px' },
  select: { width: '100%', padding: '10px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px', boxSizing: 'border-box' },
  button: { padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
  message: { marginTop: '10px', color: '#28a745' },
  taskList: { backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  taskCard: { padding: '1rem', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '1rem' },
  statusCompleted: { padding: '4px 8px', backgroundColor: '#28a745', color: 'white', borderRadius: '4px', fontSize: '12px' },
  statusPending: { padding: '4px 8px', backgroundColor: '#ffc107', color: 'black', borderRadius: '4px', fontSize: '12px' },
  actions: { marginTop: '10px' },
  editBtn: { padding: '6px 12px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' },
  deleteBtn: { padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }
};

export default Dashboard;
