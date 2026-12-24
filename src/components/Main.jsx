import React from "react";
import TodoCard from "../TodoCard";

const Main = ({
  todos,
  updateStatus,
  filter,
  setFilter,
  deleteTodo,
  editTodo,
}) => {
  console.log(filter);
  return (
    
    <div className="main-container">
      <div className="top-todo">
        <h2>My Todos</h2>
        <div className="status-filter-container">
          <label>Status Filter: </label>
          <select
            name=""
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={
              filter==="All"? "all"
               : 
               filter==="Completed"? "completed"
               :
               "not-completed"
            }
          >
            <option value="All" className="all">
              All
            </option>
            <option value="Completed" className="completed">
              Completed
            </option>
            <option value="Not Completed" className="not-completed">
              Not Completed
            </option>
          </select>
        </div>
      </div>
      {todos.length === 0 ? (
        <h1 className="welcome-msg">Welcome to My Todo</h1>
      ) : (
        <div className="todo-container">
          {todos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              updateStatus={updateStatus}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Main;
