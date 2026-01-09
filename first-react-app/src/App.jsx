
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState, useEffect } from 'react'

function App() {
  const TODOLIST_API_URL = 'http://localhost:5000/api/todos/';
  const initialTodoList = [      // เปลี่ยนชื่อ
    { id: 1,
      title: 'Learn React',
      done: true },
    { id: 2,
      title: 'Build a React App',
      done: false },
  ];
  const [todoList, setTodoList] = useState(initialTodoList);

  const [newTitle, setNewTitle] = useState("");

  
  /*function toggleDone(id) {
    let newTodoList = todoList.map(todo => {
      if (todo.id === id) {
        return { ...todo, done: !todo.done };
      }
      return todo;
    });
    setTodoList(newTodoList);
  }*/

 async function toggleDone(id) {
  const toggle_api_url = `${TODOLIST_API_URL}${id}/toggle`;

  try {
    const response = await fetch(toggle_api_url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error("Failed to toggle todo");
    }

    const updatedTodo = await response.json();

    const newTodoList = todoList.map(todo =>
      todo.id === updatedTodo.id ? updatedTodo : todo
    );

    setTodoList(newTodoList);

  } catch (error) {
    console.error("Error toggling todo:", error);
  }
}


  function newId() {
    if (todoList.length == 0) {
      return 1;
    }
    return 1 + Math.max(...(todoList.map(todo => todo.id)));
  }

  /*function addNewTodo() {
    let title = newTitle;
    let newTodo = {
      id: newId(),
      title: title,
      done: false,
    };
    setTodoList([...todoList, newTodo]);
    setNewTitle("");
  }*/
   async function addNewTodo() {
    try {
      const response = await fetch(TODOLIST_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 'title': newTitle }),
      });
      if (response.ok) {
        const newTodo = await response.json();
        setTodoList([...todoList, newTodo]);
        setNewTitle("");
      }
    } catch (error) {
      console.error("Error adding new todo:", error);
    }
  }


/*function deleteTodo(id) {
  let newTodoList = todoList.filter(todo => todo.id !== id);
  setTodoList(newTodoList);
}

 useEffect(() => {
    fetchTodoList();
  }, []);

  async function fetchTodoList() {
    try {
      const response = await fetch(TODOLIST_API_URL);
      if (!response.ok) { 
        throw new Error('Network error');
      }
      const data = await response.json();
      setTodoList(data);
    } catch (err) {
      alert("Failed to fetch todo list from backend. Make sure the backend is running.");
    }
  }*/

      async function deleteTodo(id) {
    const delete_api_url = `${TODOLIST_API_URL}${id}/`
    try {
      const response = await fetch(delete_api_url, {
        method: 'DELETE',
      });
      if (response.ok) {
        setTodoList(todoList.filter(todo => todo.id !== id));
      }
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  }



  return (
    <>
      <h1>Todo List</h1>
      <ul>
        {todoList.map(todo => (
          <li key={todo.id}>
            <span className={todo.done ? "done" : ""}>{todo.title}</span>

            {todo.done ? (
        <>
         <button onClick={() => {toggleDone(todo.id)}}>RESET</button>

        </>
      ) : (
        <>
         <button onClick={() => {toggleDone(todo.id)}}>DONE</button>

        </>
      )}
      
                <button onClick={() => {deleteTodo(todo.id)}}>❌</button>



          </li>
        ))}
      </ul>
       New: <input type="text" value={newTitle} onChange={(e) => {setNewTitle(e.target.value)}} />
           <button onClick={() => {addNewTodo()}}>Add</button>


      


    </>
  )
}

export default App
