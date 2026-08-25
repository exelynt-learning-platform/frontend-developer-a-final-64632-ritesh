import { configureStore } from '@reduxjs/toolkit';
import employeesReducer from './features/employeesSlice';
import countriesReducer from './features/countriesSlice';

const store = configureStore({
  reducer: {
    employees: employeesReducer,
    countries: countriesReducer,
  },
});

export default store;
