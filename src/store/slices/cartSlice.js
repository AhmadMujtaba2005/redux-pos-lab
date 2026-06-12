import { createSlice } from '@reduxjs/toolkit';
const initialState = {
items: [],
total: 0,
};

export const cartSlice = createSlice({
name: 'cart',
initialState,
reducers: {
addItem: (state, action) => {
const product = action.payload;
const existing = state.items.find(i => i.id === product.id);
if (existing) {
existing.quantity += 1;
} else {
state.items.push({ ... product, quantity: 1 });
}
},
removeItem: (state, action) => {
state.items = state.items.filter(i => i.id !== action.payload);
},
updateQuantity: (state, action) => {
const { id, quantity } = action.payload;
const item = state.items.find(i => i.id === id);
if (item) item.quantity = Math.max(1, quantity);
},
clearCart: (state) => {
state.items = [];
state.total = 0;
},
calculateTotal: (state) => {
state.total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
},
},
});
export const { addItem, removeItem, updateQuantity, clearCart, calculateTotal } =
cartSlice.actions;
export default cartSlice.reducer;