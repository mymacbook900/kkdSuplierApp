import { createSlice } from '@reduxjs/toolkit';
import { orders } from '../../data/dummyData';

const initialState = {
  items: orders,
  loading: false,
  error: null,
  filter: 'Processing', // 'All', 'Processing', 'Delivered', 'Cancelled'
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders: (state, action) => {
      state.items = action.payload;
    },
    addOrder: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateOrder: (state, action) => {
      const index = state.items.findIndex(o => o.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteOrder: (state, action) => {
      state.items = state.items.filter(o => o.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { setOrders, addOrder, updateOrder, deleteOrder, setFilter } = ordersSlice.actions;
export default ordersSlice.reducer;
