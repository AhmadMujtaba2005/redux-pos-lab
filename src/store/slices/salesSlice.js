import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
export const completeSale = createAsyncThunk('sales/complete', async (_, { getState,
rejectWithValue }) => {
const cart = getState().cart;
if (cart.items.length === 0) return rejectWithValue('Cart is empty');
// Simulate backend processing
await new Promise(res => setTimeout(res, 800));
return {
id: Date.now(),
items: cart.items,
total: cart.total,
timestamp: new Date().toISOString(),
status: 'completed',
};
});
const salesSlice = createSlice({
name: 'sales',
initialState: { history: [], loading: false, error: null, totalRevenue: 0 },
reducers: {},
extraReducers: (builder) => {
builder
.addCase(completeSale.pending, (state) => { state.loading = true; state.error = null; })
.addCase(completeSale.fulfilled, (state, action) => {
state.loading = false;
state.history.unshift(action.payload);
state.totalRevenue += action.payload.total;
})
.addCase(completeSale.rejected, (state, action) => {
state.loading = false;
state.error = action.payload || 'Sale failed';
});
},
});
export default salesSlice.reducer;
import { createSelector } from '@reduxjs/toolkit';
export const selectSalesMetrics = createSelector(
[state => state.sales.history, state => state.sales.totalRevenue],
(history, revenue) => ({
totalSales: history.length,
totalRevenue: revenue,
avgOrderValue: history.length > 0 ? revenue / history.length : 0,
})
);