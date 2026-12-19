import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    cart: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState: initialState,
    reducers: {
        addToCart: (state, action) => {
            console.log(action);

            const isItemExist = state.cart.find((item) => item.productId === action.payload.prodId)

            if (isItemExist) {
                state.cart = state.cart.map((item) => {
                    if (item.productId === action.payload.prodId) {
                        item.quantity += 1
                    }

                    return item
                })
            } else {
                state.cart.push({ id: Date.now(), productId: action.payload.prodId, name: action.payload.name, quantity: 1 })
            }

        }
    }
})


export const { addToCart } = cartSlice.actions;

export default cartSlice.reducer