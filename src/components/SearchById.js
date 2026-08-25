import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { TextField, Button, Typography } from '@mui/material';
import { getEmployeeById } from '../features/employeesSlice';

export default function SearchById() {
  const [id, setId] = useState('');
  const dispatch = useDispatch();
  const { selected, loading, error } = useSelector(s => s.employees);

  const doSearch = (e) => {
    e.preventDefault();
    if (!id) return;
    dispatch(getEmployeeById(id));
  };

  return (
    <div style={{ marginBottom: 12 }}>
      <form onSubmit={doSearch} style={{ display: 'flex', gap: 8 }}>
        <TextField label="Search by ID" value={id} onChange={e => setId(e.target.value)} />
        <Button variant="contained" onClick={doSearch}>Search</Button>
      </form>
      {loading && <Typography>Loading...</Typography>}
      {error && <Typography color="error">{error}</Typography>}
      {selected && (
        <div style={{ marginTop: 8 }}>
          <Typography><strong>Found:</strong> {selected.name} — {selected.email}</Typography>
        </div>
      )}
    </div>
  );
}
