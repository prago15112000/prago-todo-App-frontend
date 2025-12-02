import ToDo from "./components/ToDo";
import { useEffect, useState } from "react";
import { getallTodos, addToDo, updateTodo, deleteTodo } from "./utility/HandleApi";

function App() {
  const [toDo, setTodo] = useState([]);
  const [text, setText] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [todoId, setTodoId] = useState("");

  useEffect(()=>{
    getallTodos(setTodo);
  },[])

  const updateMode = (_id, text) => {
    setIsUpdating(true);
    setText(text);
    setTodoId(_id);
  }
  return (
    <div className="App">
      <div className="container">
        <h1>Welcome to the App</h1>
        <div className="top">

          <input 
            type="text" 
            placeholder="Enter something..." 
            value={text}
            onChange={(e) => setText(e.target.value)}
          />


          <div className="add" 
          onClick = {isUpdating ? 
            () => updateTodo(todoId, text, setText, setTodo, setIsUpdating) 
            : 
            () => addToDo(text, setText, setTodo)}
          >

           {isUpdating ? "Update" : "Add"}
          </div>
        </div>
        <div className="list">
          {/* List items will go here */}
          {toDo.map((item) =>{
            return <ToDo 
            key={item._id} 
            text={item.text} 
            updateMode={()=>updateMode(item._id, item.text)}
            deleteTodo={()=>deleteTodo(item._id, setTodo)}
            
            />
          })}
         
        </div>
       
      </div>
    </div>
  );
}

export default App;
