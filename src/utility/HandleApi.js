import axios from "axios";
// const baseUrl = "http://localhost:5000";
const baseUrl = "https://prago-todo-app-backend.onrender.com";

const getallTodos = async (setTodo) =>{
    await axios
    .get(baseUrl)
    .then(({data}) =>{
        console.log('data....->', data);
        setTodo(data);
    })
    
}

const addToDo = async (text, setText, setTodo) =>{
    await axios
    .post(`${baseUrl}/save`, {text})
    .then((data) =>{
        console.log("Added data: ", data);
        setText("");
        getallTodos(setTodo);
    })
    .catch((err) => console.log("Error while adding todo: ", err));
}



const updateTodo = async (todoId, text, setText, setTodo, setIsUpdating) => {
    await axios
    .put(`${baseUrl}/update`, {_id: todoId, text: text})
    .then((data) =>{
        setText("");
        setIsUpdating(false);
        getallTodos(setTodo);
    })
    .catch((err) => console.log("Error while updating todo: ", err));
}

// const deleteTodo = async (_id, setTodo) => {
//      axios
//     .post(`${baseUrl}/delete`, {_id})
//     .then((data) =>{
//         console.log("Deleted data: ", data);
//         getallTodos(setTodo);
//     })
//     .catch((err) => console.log("Error while deleting todo: ", err));
// }

const deleteTodo = async (_id, setTodo) => {
  await axios
    .post(`${baseUrl}/delete`, { _id })
    .then((data) => {
        console.log("Deleted data: ", data);
        getallTodos(setTodo);
    })
    .catch((err) => console.log("Error while deleting todo: ", err));
};










export { getallTodos, addToDo, updateTodo, deleteTodo };


// import axios from "axios";
// const baseUrl = "http://localhost:5000";

// const getallTodos = async (setTodo) => {
//     try {
//         const { data } = await axios.get(baseUrl);
//         console.log("data....->", data);
//         setTodo(data);
//     } catch (error) {
//         console.error("Error fetching todos:", error);
//     }
// };

// export { getallTodos };
