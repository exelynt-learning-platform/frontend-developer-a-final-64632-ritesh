import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCountries } from '../api';

export const loadCountries = createAsyncThunk('countries/load', async () => {
  return await fetchCountries();
});

const slice = createSlice({
  name: 'countries',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadCountries.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loadCountries.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(loadCountries.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
  }
});

export default slice.reducer;
