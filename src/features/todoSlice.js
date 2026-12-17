
import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    todos: [],
}

const todoSlice = createSlice({
    name: "todos",
    initialState: initialState,
    reducers: {
        addTodo: (state, action) => {
            state.todos.push({ id: Date.now(), isActive: true, todoText: action.payload })
        },
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        }
    }
})



export const { addTodo, deleteTodo } = todoSlice.actions
export default todoSlice.reducer