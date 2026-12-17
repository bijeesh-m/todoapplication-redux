
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: {count:10},
    reducers: {
        increment: (state, action) => {
            state.count =  state.count + 1
        },
        incrementByValue: (state, action) => {
            return state + Number(action.payload)
        }

    }
})


export const { increment, incrementByValue } = counterSlice.actions
export default counterSlice.reducer