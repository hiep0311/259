import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todo/todoSlice";

const PERSIST_KEY = "todo_redux_state";

// Load state từ localStorage
const loadState = () => {
  try {
    const savedState = localStorage.getItem(PERSIST_KEY);
    if (!savedState) return undefined;
    return JSON.parse(savedState);
  } catch (err) {
    return undefined;
  }
};

// Lưu state vào localStorage
const saveState = (state) => {
  try {
    localStorage.setItem(PERSIST_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Could not save state", err);
  }
};

const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
  preloadedState: loadState(),
});

// Lắng nghe thay đổi state
store.subscribe(() => {
  saveState(store.getState());
});

export default store;
