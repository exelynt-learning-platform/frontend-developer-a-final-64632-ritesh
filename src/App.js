import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Typography, Paper, Grid, Button } from '@mui/material';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import SearchById from './components/SearchById';
import { loadEmployees } from './features/employeesSlice';
import { loadCountries } from './features/countriesSlice';

export default function App() {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    dispatch(loadEmployees());
    dispatch(loadCountries());
  }, [dispatch]);

  return (
    <Container className="app-container">
      <Typography variant="h4" gutterBottom>Employee Management</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={8}>
          <Paper style={{ padding: 12 }}>
            <SearchById />
            <EmployeeList onEdit={(e) => setEditing(e)} />
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper style={{ padding: 12 }}>
            <EmployeeForm employee={editing} onDone={() => setEditing(null)} />
            <Button fullWidth style={{ marginTop: 12 }} variant="outlined" onClick={() => setEditing(null)}>Add New</Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
