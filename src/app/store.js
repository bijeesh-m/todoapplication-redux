

import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counterSlice"
import todoReducer from "../features/todoSlice"
import cartReducer from "../features/cartSlice"


const store = configureStore({
    reducer: {
        counter: counterReducer,
        todos: todoReducer,
        cart: cartReducer,
    }
})



export default store