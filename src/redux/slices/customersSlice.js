import { createSlice } from '@reduxjs/toolkit';
import { customers } from '../../data/dummyData';

const initialState = {
  items: customers,
  loading: false,
  error: null,
  filter: 'All', // 'All', 'Active', 'VIP', 'New'
};

const customersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    setCustomers: (state, action) => {
      state.items = action.payload;
    },
    addCustomer: (state, action) => {
      state.items.push(action.payload);
    },
    updateCustomer: (state, action) => {
      const index = state.items.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteCustomer: (state, action) => {
      state.items = state.items.filter(c => c.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { setCustomers, addCustomer, updateCustomer, deleteCustomer, setFilter } = customersSlice.actions;
export default customersSlice.reducer;
