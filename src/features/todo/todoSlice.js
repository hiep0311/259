import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: [],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        title: action.payload.title,
        content: action.payload.content || "",
        status: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    },
    toggleStatus: (state, action) => {
      const todo = state.todos.find((t) => t.id === action.payload);
      if (todo) {
        todo.status = !todo.status;
        todo.updatedAt = new Date().toISOString();
      }
    },
    updateTodo: (state, action) => {
      const { id, title, content } = action.payload;
      const todo = state.todos.find((t) => t.id === id);
      if (todo) {
        todo.title = title;
        todo.content = content;
        todo.updatedAt = new Date().toISOString();
      }
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTodo, toggleStatus, updateTodo, deleteTodo } =
  todoSlice.actions;

export default todoSlice.reducer;
