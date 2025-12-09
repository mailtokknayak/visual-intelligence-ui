import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

// Example async thunk (mocked)
export const fetchCountFromApi = createAsyncThunk('counter/fetchCount', async () => {
const res = await api.get('/count');
return res.data.count;
});

const counterSlice = createSlice({
name: 'counter',
initialState: { value: 0, loading: false, error: null },
reducers: {
increment: (state) => { state.value += 1; },
decrement: (state) => { state.value -= 1; },
reset: (state) => { state.value = 0; }
},
extraReducers: (builder) => {
builder
.addCase(fetchCountFromApi.pending, (state) => { state.loading = true; })
.addCase(fetchCountFromApi.fulfilled, (state, action) => {
state.loading = false;
state.value = action.payload;
})
.addCase(fetchCountFromApi.rejected, (state, action) => {
state.loading = false;
state.error = action.error.message;
});
}
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;