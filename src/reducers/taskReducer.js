const initialState = {
  tasks: [],
  loading: false,
};

// Action Types
export const ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  UPDATE_TASK_STATUS: 'UPDATE_TASK_STATUS',
  LOAD_TASKS: 'LOAD_TASKS',
  CLONE_TASK: 'CLONE_TASK',
};

export default function taskReducer(state = initialState, action) {
  switch (action.type) {
    case ACTIONS.ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    case ACTIONS.UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
      };

    case ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case ACTIONS.UPDATE_TASK_STATUS:
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, status: action.payload.status }
            : task
        ),
      };

    case ACTIONS.CLONE_TASK:
      const taskToClone = state.tasks.find((task) => task.id === action.payload);
      if (!taskToClone) return state;
      const clonedTask = {
        ...taskToClone,
        id: `${taskToClone.id}-clone-${Date.now()}`,
        name: `${taskToClone.name} (Copy)`,
      };
      return {
        ...state,
        tasks: [...state.tasks, clonedTask],
      };

    case ACTIONS.LOAD_TASKS:
      return {
        ...state,
        tasks: action.payload,
      };

    default:
      return state;
  }
}
  