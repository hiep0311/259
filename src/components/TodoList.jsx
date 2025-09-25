import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleStatus, deleteTodo } from "../features/todo/todoSlice";

export default function TodoList() {
  const [title, setTitle] = useState("");
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (title.trim() === "") return;
    dispatch(addTodo({ title, content: "" }));
    setTitle("");
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Bạn có chắc muốn xóa task này?");
    if (confirmDelete) {
      dispatch(deleteTodo(id));
    }
  };

  return (
    <div className="todo-container">
      <h2>Nhiệm vụ cần làm 🦆</h2>
      <div className="add-task">
        <input
          type="text"
          placeholder="Thêm nhiệm vụ"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={handleAdd}>Thêm</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className={todo.status ? "done" : ""}>
            <input className="a"
              type="checkbox"
              checked={todo.status}
              onChange={() => dispatch(toggleStatus(todo.id))}
            />
            <span>{todo.title}</span>
            <button onClick={() => handleDelete(todo.id)}>Xóa</button>
          </li>
        ))}
      </ul>

      <p>Số lượng nhiệm vụ chưa hoàn thành : {todos.filter((t) => !t.status).length}</p>
      <h6> Do what you love, and love what you do. </h6>
    </div>
  );
}
