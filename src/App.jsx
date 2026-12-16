import { useState } from "react";
import "./app.css";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (event) => {
    event.preventDefault();

    const todoValue = event.target.children[0].value;
    setTodos([...todos, todoValue]);
  };

  return (
    <>
    <div className= "container">
    <h1>Todo App</h1>
      <form onSubmit={addTodo}>
        <input type="text" />
      </form>

      <ul>
        {todos.map((item) => {
          return <li>{item}</li>;
        })}
      </ul>
      </div>
    </>
  );
}

export default App;
