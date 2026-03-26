import { createSlice } from '@reduxjs/toolkit';
import { initialCartItems } from '../../data/dummyData';

const calculateSummary = (items, products) => {
  const subtotal = items.reduce((sum, cartItem) => {
    const product = products.find((item) => item.id === cartItem.productId);
    if (!product) {
      return sum;
    }
    return sum + product.price * cartItem.quantity;
  }, 0);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    totalItems,
    subtotal,
  };
};

const initialState = {
  items: initialCartItems,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { productId, quantity = 1 } = action.payload;
      const existingItem = state.items.find((item) => item.productId === productId);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({ productId, quantity });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.productId !== action.payload);
    },
    incrementCartItem: (state, action) => {
      const target = state.items.find((item) => item.productId === action.payload);
      if (target) {
        target.quantity += 1;
      }
    },
    decrementCartItem: (state, action) => {
      const target = state.items.find((item) => item.productId === action.payload);
      if (target && target.quantity > 1) {
        target.quantity -= 1;
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const selectCartItemsWithProducts = (state) =>
  state.cart.items
    .map((item) => {
      const product = state.products.items.find((entry) => entry.id === item.productId);
      if (!product) {
        return null;
      }
      return {
        ...item,
        product,
        lineTotal: product.price * item.quantity,
      };
    })
    .filter(Boolean);

export const selectCartSummary = (state) =>
  calculateSummary(state.cart.items, state.products.items);

export const { addToCart, removeFromCart, incrementCartItem, decrementCartItem, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
