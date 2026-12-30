import { createContext, useReducer } from "react";

const TaskManagementContext = createContext();

const initialState = [
  {
    id: 1,
    title: "Complete React preparation",
    description: "Practise reducer concepts",
    priority: "High",
    status: "Pending",
  },
  {
    id: 2,
    title: "Complete Javascript preparation",
    description: "Practise objects and arrays",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: 3,
    title: "Complete Typescript preparation",
    description: "react event types",
    priority: "High",
    status: "Pending",
  },
  {
    id: 4,
    title: "Go to Gym",
    description: "Leg workout",
    priority: "Low",
    status: "Pending",
  },
  {
    id: 5,
    title: "Go to Temple",
    description: "Pooja in Temple",
    priority: "Low",
    status: "Pending",
  },
];

const taskReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    case "REMOVE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((item) => {
          return item.id !== action.payload.id;
        }),
      };
    case "CLEAR_CART":
      return initialState;
    default:
      return state;
  }
};

const TaskManagementProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  return (
    <TaskManagementContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskManagementContext.Provider>
  );
};

export { TaskManagementContext, TaskManagementProvider };
