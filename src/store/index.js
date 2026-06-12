import { configureStore } from '@reduxjs/toolkit';
import inventoryReducer from './slices/inventorySlice';
import cartReducer from './slices/cartSlice';
import salesReducer from './slices/salesSlice';
export const store = configureStore({
reducer: {
inventory: inventoryReducer,
cart: cartReducer,
sales: salesReducer,
},
});