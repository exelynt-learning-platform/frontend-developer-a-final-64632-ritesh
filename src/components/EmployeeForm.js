import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { TextField, Button, MenuItem, Typography } from '@mui/material';
import { addEmployee, editEmployee, clearSelected } from '../features/employeesSlice';

export default function EmployeeForm({ employee, onDone }) {
  const dispatch = useDispatch();
  const countries = useSelector(s => s.countries.list);
  const countriesLoading = useSelector(s => s.countries.loading);
  const countriesError = useSelector(s => s.countries.error);
  const employeesLoading = useSelector(s => s.employees.loading);
  const employeesError = useSelector(s => s.employees.error);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: {} });

  useEffect(() => {
    if (employee) reset(employee);
    else reset({ name: '', email: '', mobile: '', country: '' });
  }, [employee, reset]);

  const onSubmit = async (data) => {
    if (employee && employee.id) {
      await dispatch(editEmployee({ id: employee.id, payload: data }));
      dispatch(clearSelected());
    } else {
      await dispatch(addEmployee(data));
    }
    reset();
    onDone && onDone();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h6">{employee ? 'Edit' : 'Add'} Employee</Typography>
      <TextField fullWidth label="Name" margin="normal" {...register('name', { required: true, maxLength: 100 })} error={!!errors.name} helperText={errors.name && 'Name is required'} />
      <TextField fullWidth label="Email" margin="normal" {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })} error={!!errors.email} helperText={errors.email && 'Valid email required'} />
      <TextField fullWidth label="Mobile" margin="normal" {...register('mobile', { required: true, minLength: 6, maxLength: 20 })} error={!!errors.mobile} helperText={errors.mobile && 'Mobile number required'} />
      {countriesLoading ? (
        <Typography>Loading countries...</Typography>
      ) : countriesError ? (
        <Typography color="error">Failed to load countries</Typography>
      ) : (
        <TextField select fullWidth label="Country" margin="normal" {...register('country', { required: true })} error={!!errors.country} helperText={errors.country && 'Country required'}>
          {countries.map(c => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
        </TextField>
      )}
      <TextField fullWidth label="State" margin="normal" {...register('state')} />
      <TextField fullWidth label="District" margin="normal" {...register('district')} />
      {employeesError && <Typography color="error" style={{ marginTop: 8 }}>{employeesError}</Typography>}
      <Button type="submit" variant="contained" fullWidth style={{ marginTop: 12 }} disabled={employeesLoading}>{employee ? 'Update' : 'Create'}</Button>
    </form>
  );
}
