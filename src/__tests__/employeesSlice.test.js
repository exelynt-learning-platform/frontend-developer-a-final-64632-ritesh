import reducer, { loadEmployees } from '../features/employeesSlice';

describe('employees slice basic', () => {
  it('should return the initial state', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toHaveProperty('list');
  });
});
