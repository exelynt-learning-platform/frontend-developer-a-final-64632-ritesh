import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../api';

export const loadEmployees = createAsyncThunk('employees/load', async () => {
  return await api.fetchEmployees();
});

export const getEmployeeById = createAsyncThunk('employees/getById', async (id, { rejectWithValue }) => {
  try {
    return await api.fetchEmployeeById(id);
  } catch (err) {
    return rejectWithValue('Employee not found');
  }
});

export const addEmployee = createAsyncThunk('employees/add', async (payload) => {
  return await api.createEmployee(payload);
});

export const editEmployee = createAsyncThunk('employees/edit', async ({ id, payload }) => {
  return await api.updateEmployee(id, payload);
});

export const removeEmployee = createAsyncThunk('employees/remove', async (id) => {
  await api.deleteEmployee(id);
  return id;
});

const slice = createSlice({
  name: 'employees',
  initialState: { list: [], loading: false, error: null, selected: null },
  reducers: {
    clearSelected(state) {
      state.selected = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadEmployees.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loadEmployees.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(loadEmployees.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })

      .addCase(getEmployeeById.pending, (s) => { s.loading = true; s.error = null; s.selected = null; })
      .addCase(getEmployeeById.fulfilled, (s, a) => { s.loading = false; s.selected = a.payload; })
      .addCase(getEmployeeById.rejected, (s, a) => { s.loading = false; s.error = a.payload || a.error.message; })

      .addCase(addEmployee.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(addEmployee.fulfilled, (s, a) => { s.loading = false; s.list.push(a.payload); })
      .addCase(addEmployee.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })

      .addCase(editEmployee.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(editEmployee.fulfilled, (s, a) => {
        s.loading = false;
        s.list = s.list.map(item => item.id === a.payload.id ? a.payload : item);
      })
      .addCase(editEmployee.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })

      .addCase(removeEmployee.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(removeEmployee.fulfilled, (s, a) => {
        s.loading = false;
        s.list = s.list.filter(i => i.id !== a.payload);
      })
      .addCase(removeEmployee.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
  }
});

export const { clearSelected } = slice.actions;
export default slice.reducer;
