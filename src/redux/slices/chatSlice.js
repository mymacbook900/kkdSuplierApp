import { createSlice } from '@reduxjs/toolkit';
import { chatThreads } from '../../data/dummyData';

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    threads: chatThreads,
  },
  reducers: {
    markThreadRead: (state, action) => {
      const thread = state.threads.find((item) => item.id === action.payload);
      if (thread) {
        thread.unreadCount = 0;
      }
    },
    sendMessage: (state, action) => {
      const { threadId, text } = action.payload;
      const thread = state.threads.find((item) => item.id === threadId);

      if (!thread || !text?.trim()) {
        return;
      }

      const message = {
        id: `MSG-${Date.now()}`,
        sender: 'You',
        text: text.trim(),
        createdAt: new Date().toISOString(),
        isMine: true,
      };

      thread.messages.push(message);
      thread.lastMessage = message.text;
      thread.lastMessageAt = message.createdAt;
    },
  },
});

export const selectUnreadChatCount = (state) =>
  state.chat.threads.reduce((count, thread) => count + thread.unreadCount, 0);

export const { markThreadRead, sendMessage } = chatSlice.actions;

export default chatSlice.reducer;
