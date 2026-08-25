import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import EmployeeForm from '../components/EmployeeForm';

const mockStore = configureStore([]);

test('shows validation errors when submitting empty form', async () => {
  const store = mockStore({ countries: { list: [], loading: false, error: null }, employees: { selected: null } });
  render(
    <Provider store={store}>
      <EmployeeForm onDone={() => {}} />
    </Provider>
  );

  const btn = screen.getByRole('button', { name: /create/i });
  await userEvent.click(btn);

  expect(await screen.findByText(/Name is required/i)).toBeInTheDocument();
  expect(await screen.findByText(/Valid email required/i)).toBeInTheDocument();
});
