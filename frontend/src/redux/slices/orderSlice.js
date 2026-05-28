import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';
import toast from 'react-hot-toast';

export const createOrder = createAsyncThunk('orders/create', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/orders', data);
    toast.success('Order placed successfully!');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Order failed');
  }
});

export const fetchMyOrders = createAsyncThunk('orders/myOrders', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/orders/my');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const fetchOrderById = createAsyncThunk('orders/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const res = await api.get(`/orders/${id}`);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const fetchAllOrders = createAsyncThunk('orders/fetchAll', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/orders', { params });
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const updateOrderStatus = createAsyncThunk('orders/updateStatus', async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await api.put(`/orders/${id}`, data);
    toast.success('Order updated!');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const cancelOrder = createAsyncThunk('orders/cancel', async (id, { rejectWithValue }) => {
  try {
    const res = await api.put(`/orders/${id}/cancel`);
    toast.success('Order cancelled');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Cannot cancel order');
  }
});

export const fetchAnalytics = createAsyncThunk('orders/analytics', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/orders/analytics');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [], myOrders: [], current: null, analytics: null,
    loading: false, error: null, page: 1, pages: 1, total: 0,
  },
  reducers: { clearCurrent: (state) => { state.current = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => { state.loading = true; })
      .addCase(createOrder.fulfilled, (state, action) => { state.loading = false; state.current = action.payload; })
      .addCase(createOrder.rejected, (state, action) => { state.loading = false; toast.error(action.payload); })
      .addCase(fetchMyOrders.fulfilled, (state, action) => { state.myOrders = action.payload; })
      .addCase(fetchOrderById.fulfilled, (state, action) => { state.current = action.payload; })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.orders = action.payload.orders;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
        state.total = action.payload.total;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const idx = state.orders.findIndex((o) => o._id === action.payload._id);
        if (idx !== -1) state.orders[idx] = action.payload;
        if (state.current?._id === action.payload._id) state.current = action.payload;
      })
      .addCase(cancelOrder.fulfilled, (state, action) => {
        const idx = state.myOrders.findIndex((o) => o._id === action.payload._id);
        if (idx !== -1) state.myOrders[idx] = action.payload;
      })
      .addCase(fetchAnalytics.fulfilled, (state, action) => { state.analytics = action.payload; });
  },
});

export const { clearCurrent } = orderSlice.actions;
export default orderSlice.reducer;
