import { createSlice } from '@reduxjs/toolkit';
import { notifications } from '../../data/dummyData';

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: {
    items: notifications,
  },
  reducers: {
    markNotificationRead: (state, action) => {
      const notification = state.items.find((item) => item.id === action.payload);
      if (notification) {
        notification.isRead = true;
      }
    },
    markAllNotificationsRead: (state) => {
      state.items = state.items.map((item) => ({ ...item, isRead: true }));
    },
    addNotification: (state, action) => {
      state.items.unshift(action.payload);
    },
  },
});

export const selectUnreadNotificationsCount = (state) =>
  state.notifications.items.filter((item) => !item.isRead).length;

export const { markNotificationRead, markAllNotificationsRead, addNotification } =
  notificationsSlice.actions;

export default notificationsSlice.reducer;
