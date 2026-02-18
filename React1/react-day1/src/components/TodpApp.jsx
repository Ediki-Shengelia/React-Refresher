import React, { useState } from "react";

const TodpApp = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [show, setShow] = useState(false);
  const [saveText, setSaveText] = useState("");
  const [editingId, setEditingId] = useState(null);


  function deleteTask(id) {
    setTodos(todos.filter((task) => task.id !== id));
  }

  function saveTextFunc() {
    setTodos(
      todos.map((todo) =>
        todo.id == editingId ? { ...todo, title: saveText } : todo,
      ),
    );
    setShow(false);
    setEditingId(null);

    setSaveText("");
  }

  function cancelEdit() {
    setShow(false);
    setEditingId(null);
    setSaveText("");
  }
  function submitLogic(e) {
    e.preventDefault();
    if (text.trim() == "") return;

    setTodos([...todos, { id: Date.now(), title: text }]);
    setText("");
  }


  return (
    <div>
      <h2>ToDo App</h2>

      {!show ? (
        <div>
          <form onSubmit={submitLogic}>
            <input
              type="text"
              name="title"
              placeholder="Input"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          </form>

          <br />
          {text.length > 0 ? <button type="submit">Add</button> : null}
        </div>
      ) : (
        <div>
          <input
            type="text"
            placeholder="edit"
            value={saveText}
            name="edit"
            onChange={(e) => setSaveText(e.target.value)}
          />
          <button onClick={saveTextFunc}>Save</button>
          <button onClick={cancelEdit}>Cancel</button>
        </div>
      )}

      {todos.length > 0 ? (
        <>
          {todos.map((e) => {
            return (
              <div key={e.title}>
                {e.title}
                <button onClick={() => deleteTask(e.id)}>Delete</button>
                <button
                  onClick={() => {
                    setShow(true);
                    setEditingId(e.id);
                    setSaveText(e.title); // pre-fill input
                  }}
                >
                  Edit
                </button>
              </div>
            );
          })}
        </>
      ) : (
        <p>No tasks yet</p>
      )}
    </div>
  );
};

export default TodpApp;
