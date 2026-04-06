import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ACTIONS } from '../reducers/taskReducer';
import Task from './Task';
import TaskModal from './TaskModal';
import Header from './Header';

const Board = () => {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.tasks);

  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showCloneDropdown, setShowCloneDropdown] = useState(false);
  const cloneDropdownRef = useRef(null);
  const taskCountRef = useRef(0);

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        dispatch({
          type: ACTIONS.LOAD_TASKS,
          payload: parsedTasks,
        });
      } catch (error) {
        console.error('Error loading tasks:', error);
      }
    }
  }, [dispatch]);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        cloneDropdownRef.current &&
        !cloneDropdownRef.current.contains(event.target)
      ) {
        setShowCloneDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // FIX FOR BUG: Use ref to track task count properly
  useEffect(() => {
    taskCountRef.current = tasks.length;
  }, [tasks]);

  const handleAddTask = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleSaveTask = (formData) => {
    if (editingTask) {
      // Update existing task
      dispatch({
        type: ACTIONS.UPDATE_TASK,
        payload: {
          ...editingTask,
          ...formData,
        },
      });
    } else {
      // Add new task
      const newTask = {
        id: `task-${Date.now()}-${Math.random()}`,
        ...formData,
        createdAt: new Date().toISOString(),
      };
      dispatch({
        type: ACTIONS.ADD_TASK,
        payload: newTask,
      });
    }
    setShowModal(false);
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch({
        type: ACTIONS.DELETE_TASK,
        payload: taskId,
      });
    }
  };

  const handleUpdateStatus = (taskId, newStatus) => {
    dispatch({
      type: ACTIONS.UPDATE_TASK_STATUS,
      payload: {
        id: taskId,
        status: newStatus,
      },
    });
  };

  const handleCloneTask = (taskId) => {
    dispatch({
      type: ACTIONS.CLONE_TASK,
      payload: taskId,
    });
    setShowCloneDropdown(false);
  };

  const handleQuickClone = (taskId) => {
    handleCloneTask(taskId);
  };

  return (
    <div className="App">
      <Header />

      <div className="container">
        <div className="board-header">
          <div className="board-title">
            <span>My Tasks</span>
            <span className="task-count-badge">{tasks.length}</span>
          </div>

          <div className="button-group">
            <div className="dropdown" ref={cloneDropdownRef}>
              <button
                className="btn-secondary"
                onClick={() => setShowCloneDropdown(!showCloneDropdown)}
              >
                📋 Clone Task
              </button>
              {showCloneDropdown && tasks.length > 0 && (
                <div className="dropdown-menu">
                  {tasks.map((task) => (
                    <button
                      key={task.id}
                      className="dropdown-item"
                      onClick={() => handleQuickClone(task.id)}
                    >
                      {task.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="btn-primary" onClick={handleAddTask}>
              ➕ Create Task
            </button>
          </div>
        </div>

        {tasks.length === 0 ? (
          <div className="empty-state">
            <h3>🎯 No tasks yet</h3>
            <p>Start by creating your first task to get organized!</p>
            <button
              className="btn-primary"
              onClick={handleAddTask}
              style={{ width: '200px', margin: '0 auto' }}
            >
              ➕ Create First Task
            </button>
          </div>
        ) : (
          <div className="tasks-grid">
            {tasks.map((task) => (
              <Task
                key={task.id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onStatusChange={handleUpdateStatus}
                onClone={handleQuickClone}
              />
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={() => {
            setShowModal(false);
            setEditingTask(null);
          }}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
};

export default Board;
