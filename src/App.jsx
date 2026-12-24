import React, { useState } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import "./App.css";
const App = () => {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("All");

  const addTodo = (todoName, todoDesc) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        name: todoName,
        desc: todoDesc,
        status: "Not Completed",
      },
    ]);
  };

  const updateStatus = (todoStatus, todoId) => {
    setTodos(
      todos.map((todo) =>
        todo.id === todoId ? { ...todo, status: todoStatus } : todo,
      ),
    );
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "All") return true;
    else return todo.status === filter;
  });

  const deleteTodo = (todoId) => {
    setTodos(todos.filter((todo) => todo.id !== todoId));
  };

  const editTodo = (todoName, todoDesc, todoId)=>{
    const arr = todos.map((todo)=>(todo.id===todoId?{...todo,name:todoName,desc:todoDesc}:todo))
    setTodos(arr);
  }
  return (
    <div className="container">
      <h1>My Todo</h1>
      <Header addTodo={addTodo} />
      <Main
        todos={filteredTodos}
        updateStatus={updateStatus}
        filter={filter}
        setFilter={setFilter}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
      />
    </div>
  );
};

export default App;
