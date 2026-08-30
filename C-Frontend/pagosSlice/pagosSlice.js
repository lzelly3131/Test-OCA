import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchPagos = createAsyncThunk(
  'pagos/fetchPagos',
  async (clienteId, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/pagos?cliente_id=${clienteId}`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Error al cargar pagos');
    }
  }
);

const pagosSlice = createSlice({
  name: 'pagos',
  initialState: {
    items: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPagos.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPagos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPagos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export default pagosSlice.reducer;