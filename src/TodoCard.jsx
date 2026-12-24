import React, { useState } from "react";

const TodoCard = ({ todo, updateStatus, deleteTodo, editTodo }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [todoName, setTodoName] = useState(todo.name);
    const [todoDesc, setTodoDesc] = useState(todo.desc);

    const handleUpdate = ()=>{
        editTodo(todoName, todoDesc, todo.id);
        setIsEdit(false)
    }
  return (
    <div className="todo-card">
      {isEdit ? (
        <>
          <h3>Name: </h3>
          <input type="text" 
          className="edit-input" 
          value={todoName} 
          onChange={(e)=>(setTodoName(e.target.value))}/>
          <p>
            <strong>Description:</strong> 
          </p>
          <input type="text" 
          className="edit-input"
          value={todoDesc}
          onChange={(e)=>(setTodoDesc(e.target.value))}
          />
        </>
      ) : (
        <>
          <h3>Name: {todo.name}</h3>
          <p>
            <strong>Description:</strong> {todo.desc}
          </p>
        </>
      )}
      <div className="todo-status">
        <label htmlFor="">
          <strong>Status:</strong>{" "}
        </label>
        <select
          name=""
          value={todo.status}
          onChange={(e) => updateStatus(e.target.value, todo.id)}
          className= {todo.status==="Completed"?"status-completed":"status-notcompleted"}
        >
          <option value="Completed" className="status-completed">Completed</option>
          <option value="Not Completed" className="status-notcompleted">Not Completed</option>
        </select>
      </div>
      <div className="todo-card-buttons">
        {
            isEdit && <button className="update-btn" onClick={handleUpdate}>Update</button>
        }
        <button id="edit" onClick={() => setIsEdit(true)}>
          Edit
        </button>
        <button id="delete" onClick={() => deleteTodo(todo.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoCard;
