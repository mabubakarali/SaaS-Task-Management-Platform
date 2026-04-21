import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, LayoutDashboard, Plus } from 'lucide-react';
import Board from '../components/Board';
import api from '../utils/api';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tasks', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDragEnd = async (result) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    // Optimistic UI Update
    const updatedTasks = Array.from(tasks);
    const taskIndex = updatedTasks.findIndex(t => t._id === draggableId);
    
    // Save old status in case API fails
    const oldStatus = updatedTasks[taskIndex].status;
    
    // Update locally
    updatedTasks[taskIndex].status = destination.droppableId;
    setTasks(updatedTasks);

    // Persist to Backend
    try {
      await api.put(`/tasks/${draggableId}`, { status: destination.droppableId });
    } catch (error) {
      console.error('Failed to update task status', error);
      // Revert on failure
      const revertedTasks = Array.from(tasks);
      revertedTasks[taskIndex].status = oldStatus;
      setTasks(revertedTasks);
    }
  };

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAddingTask, setIsAddingTask] = useState(false);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      const { data } = await api.post('/tasks', { title: newTaskTitle, status: 'todo' });
      setTasks([...tasks, data]);
      setNewTaskTitle('');
      setIsAddingTask(false);
    } catch (error) {
      console.error('Error creating task', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter((t) => t._id !== taskId));
    } catch (error) {
      console.error('Error deleting task', error);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <nav className="navbar">
        <div className="nav-brand">
          <LayoutDashboard color="#3b82f6" />
          SaaS Workspace
        </div>
        <div className="nav-actions">
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Welcome, {user?.name} {user?.role === 'admin' ? '(Admin)' : ''}
          </span>
          <button onClick={logout} className="btn-icon" title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="dashboard-container">
        <div className="board-header">
          <h1 className="board-title">Project Board</h1>
          {!isAddingTask ? (
            <button 
              className="btn-primary" 
              style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              onClick={() => setIsAddingTask(true)}
            >
              <Plus size={18} /> New Task
            </button>
          ) : (
            <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Task title..." 
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                autoFocus
              />
              <button type="submit" className="btn-primary" style={{ width: 'auto' }}>Add</button>
              <button type="button" className="btn-icon" onClick={() => setIsAddingTask(false)}>Cancel</button>
            </form>
          )}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
            Loading board...
          </div>
        ) : (
          <Board tasks={tasks} onDragEnd={handleDragEnd} onDeleteTask={handleDeleteTask} />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
