import { useReducer, useState } from "react"
 
 
 
 // Primero defines qué estructura tiene un todo
type Todo = {
    id: number;
    text: string;
}

// Después defines cómo es el estado global del reducer.
type State = {
    todos: Todo[]
}

// Aquí defines las acciones que pueden modificar el estado.
type Action = 
    | { type:  "ADD_TODO"; payload: string } // type → indica qué acción ocurre, payload → datos necesarios para ejecutar la acción
    | { type:  "REMOVE_TODO"; payload: number }



const initialState: State = {    // creamos el estado inicial
    todos: [],
};


const TodoReducer = (state: State, action: Action) => {
    switch(action.type) {
        case "ADD_TODO":
        {   
            const newTodo: Todo = {id: state.todos.length + 1 , text: action.payload }
            return {todos: [...state.todos, newTodo]}
        }
        
        case "REMOVE_TODO":
        
            return { todos: state.todos.filter(todo => todo.id !== action.payload) } // Quédate con los todos cuyo id sea diferente del payload.
            default:
                return state;

    }

}


const emojiMap: {[key: string] : string} = {
    eat: "🍔",
    sleep: "🛏️",
    gym: "🧑‍💼"
};










const TodoList: React.FC = () => {
    const [state, dispacth] = useReducer(TodoReducer, initialState);
    const [todoText, setTodoText] = useState("");

    const handelAddTodo = () => {
        const mappedText = emojiMap[todoText.toLowerCase()] || todoText // Aquí intentas buscar un emoji en emojiMap usando el texto del input.
        if(mappedText.trim()){
            dispacth({ type:  "ADD_TODO", payload:  mappedText});
            setTodoText("");
        }
    }

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if(event.key === "Enter") {
            handelAddTodo()
        }

    }

    return (
        <div>
            <em>Made with useReducer</em>
            <h1>Emoji Todo List</h1>
            <input type="text" placeholder="Esrbibe el nuevo Todo" value={todoText} onChange={(event) => setTodoText(event.target.value)} onKeyDown={handleKeyDown}/>
            <ul>
                {state.todos.map((todo) => (
                    <li key={todo.id} onClick={() => dispacth({ type:  "REMOVE_TODO", payload: todo.id })}>{todo.text}</li>
                ))}
            </ul>
        </div>
    )
}




export default TodoList
