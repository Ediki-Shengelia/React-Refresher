import React, { useState } from "react";

const Todo = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  function AddTodo() {
    if (!text.trim()) return;

    setTodos([...todos, { id: Date.now(), title: text }]);
    setText("");
  }

  function deleteTodos(id) {
    setTodos(todos.filter((e) => e.id !== id));
  }
  return (
    <div>
      <h2>ToDO App</h2>
      <input
        type="text"
        name="title"
        onChange={(e) => setText(e.target.value)}
        id=""
      />
      {text == "" ? null : <button onClick={AddTodo}>Add</button>}

      <ul>
        {todos.length == 0 ? (
          <p>'No list yet'</p>
        ) : (
          todos.map((e) => {
            return (
              <li key={e.id}>
                {e.title}
                <button onClick={() => deleteTodos(e.id)}>delete</button>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
};

export default Todo;
