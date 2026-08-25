import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Table, TableBody, TableCell, TableHead, TableRow, CircularProgress, Typography, IconButton, Button } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ConfirmDialog from './ConfirmDialog';
import { removeEmployee, loadEmployees } from '../features/employeesSlice';

export default function EmployeeList({ onEdit }) {
  const { list, loading, error } = useSelector(s => s.employees);
  const countries = useSelector(s => s.countries.list);
  const dispatch = useDispatch();
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [toDelete, setToDelete] = React.useState(null);

  const handleDelete = (id) => { setToDelete(id); setConfirmOpen(true); };
  const confirmDelete = async () => { await dispatch(removeEmployee(toDelete)); setConfirmOpen(false); };

  if (loading) return <CircularProgress />;
  if (error) return (
    <div>
      <Typography color="error">{error}</Typography>
      <Button onClick={() => dispatch(loadEmployees())}>Retry</Button>
    </div>
  );
  if (!list || list.length === 0) return (
    <div>
      <Typography>No employees found.</Typography>
      <Button onClick={() => dispatch(loadEmployees())}>Refresh</Button>
    </div>
  );

  const countryName = (countryId) => {
    const c = countries.find(x => x.id === countryId || x.name === countryId);
    return c ? c.name : countryId || '';
  };

  return (
    <div>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Mobile</TableCell>
            <TableCell>Country</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {list.map(emp => (
            <TableRow key={emp.id}>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.email}</TableCell>
              <TableCell>{emp.mobile}</TableCell>
              <TableCell>{countryName(emp.country)}</TableCell>
              <TableCell>
                <IconButton onClick={() => onEdit(emp)} size="small"><EditIcon /></IconButton>
                <IconButton onClick={() => handleDelete(emp.id)} size="small"><DeleteIcon /></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <ConfirmDialog open={confirmOpen} title="Delete employee?" onClose={() => setConfirmOpen(false)} onConfirm={confirmDelete} />
    </div>
  );
}
