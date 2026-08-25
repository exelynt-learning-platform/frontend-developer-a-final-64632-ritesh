import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import EmployeeList from '../components/EmployeeList';

const mockStore = configureStore([]);

test('renders empty state message', () => {
  const store = mockStore({ employees: { list: [], loading: false, error: null }, countries: { list: [] } });
  render(<Provider store={store}><EmployeeList onEdit={() => {}} /></Provider>);
  expect(screen.getByText(/No employees found/i)).toBeInTheDocument();
});
