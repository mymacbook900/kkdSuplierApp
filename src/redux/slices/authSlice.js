import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Dummy implementation
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ username, password }, thunkAPI) => {
    try {
      // Dummy response matching the theme
      const user = { 
        id: 1, 
        name: 'John Doe', 
        designation: 'B2B Client', 
        token: 'mock-jwt-token-123',
        profileImage: 'https://avatar.iran.liara.run/public/boy'
      };
      await AsyncStorage.setItem('userToken', user.token);
      await AsyncStorage.setItem('userInfo', JSON.stringify(user));
      return user;
    } catch (error) {
      return thunkAPI.rejectWithValue('Invalid credentials');
    }
  }
);

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await AsyncStorage.removeItem('userToken');
  await AsyncStorage.removeItem('userInfo');
  return null;
});

export const checkAuthStatus = createAsyncThunk('auth/checkStatus', async () => {
  const token = await AsyncStorage.getItem('userToken');
  const userInfoStr = await AsyncStorage.getItem('userInfo');
  if (token && userInfoStr) {
    return JSON.parse(userInfoStr);
  }
  return null;
});

const initialState = {
  user: null,
  token: null,
  isLoading: true, // starts true until checkAuthStatus resolves
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
      })
      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.user = action.payload;
          state.token = action.payload.token;
        } else {
          state.user = null;
          state.token = null;
        }
      })
      .addCase(checkAuthStatus.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default authSlice.reducer;
