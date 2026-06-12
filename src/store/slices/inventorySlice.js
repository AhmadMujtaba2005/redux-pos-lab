import { createSlice } from '@reduxjs/toolkit';
const initialState = [
{ id: 1, name: 'Wireless Mouse', price: 29.99, stock: 15, category: 'tech' },
{ id: 2, name: 'USB-C Cable', price: 9.99, stock: 42, category: 'tech' },
{ id: 3, name: 'Notebook A5', price: 4.50, stock: 8, category: 'office' },
{ id: 4, name: 'Desk Lamp', price: 34.99, stock: 3, category: 'office' },
];
export const inventorySlice = createSlice({
name: 'inventory',
initialState,
reducers: {
updateStock: (state, action) => {
const { id, quantity } = action.payload;
const item = state.find(p => p.id === id);
if (item) item.stock = Math.max(0, item.stock - quantity);
},
restock: (state, action) => {
const { id, quantity } = action.payload;
const item = state.find(p => p.id === id);
if (item) item.stock += quantity;
},
},
});
export const { updateStock, restock } = inventorySlice.actions;
export default inventorySlice.reducer;