import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    cart: []
}

// Operations that we need in the cart
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem(state, action) {
            // payload = newItem
            state.cart.push(action.payload);
        },
        deleteItem(state, action) {
            //payload = pizzaId
            state.cart = state.cart.filter((item) => item.pizzaId !== action.payload)
        },
        increaseItemQuantity(state, action) {
            const item = state.cart.find((item) => item.pizzaId == action.payload);

            item.quantity++;
            item.totalPrice = item.quantity * item.unitPrice;
        },
        decreaseItemQuantity(state, action) {
            const item = state.cart.find((item) => item.pizzaId == action.payload);

            item.quantity--;
            item.totalPrice = item.quantity * item.unitPrice;

            if(item.quantity === 0) cartSlice.caseReducers.deleteItem(state, action);
        },
        clearCart(state, action) {
            state.cart = [];
        }
    }
})

export const {addItem, clearCart, decreaseItemQuantity, deleteItem, increaseItemQuantity} = cartSlice.actions
export default cartSlice.reducer;

// handle complex data

export const getAllItems = (state) => state.cart.cart;

export const getItemsTotal = (state) => state.cart.cart.reduce((sum, item) => sum + item.quantity, 0)

export const getTotalPrice = (state) => state.cart.cart.reduce((sum, item) => sum + item.totalPrice, 0)

export const getUserName = state => state.user.username;

export const getDeleteItem = state => state.cart.deleteItem;

export const getCurrentQuantityById = id => state => state.cart.cart.find((item) => item.pizzaId === id)?.quantity ?? 0;