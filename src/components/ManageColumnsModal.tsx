'use client';
import React, { useState } from 'react';
import { Modal, Box, Button, Checkbox, TextField, List, ListItem, IconButton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { toggleColumnVisibility, addColumn, setColumns } from '../store/slices/tableSlice';
import { v4 as uuidv4 } from 'uuid';

export default function ManageColumnsModal({ open, onClose }: { open: boolean; onClose: ()=>void }) {
  const cols = useSelector((s: RootState) => s.table.columns);
  const dispatch = useDispatch();

  const [newKey, setNewKey] = useState('');
  const [newLabel, setNewLabel] = useState('');

  const addNew = () => {
    if (!newKey.trim()) return;
    dispatch(addColumn({ key: newKey.trim(), label: newLabel || newKey.trim(), visible: true }));
    setNewKey(''); setNewLabel('');
  };

  const onToggle = (k: string, val: boolean) => dispatch(toggleColumnVisibility({ key: k, visible: val }));

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={{ width: 480, p:3, bgcolor:'background.paper', mx:'auto', mt:10 }}>
        <h3>Manage Columns</h3>
        <List>
          {cols.map(c => (
            <ListItem key={c.key} secondaryAction={
              <Checkbox checked={c.visible} onChange={e=>onToggle(c.key, e.target.checked)} />
            }>
              {c.label} <small style={{marginLeft:8, color:'#888'}}>({c.key})</small>
            </ListItem>
          ))}
        </List>

        <Box sx={{ display:'flex', gap:1, mt:2 }}>
          <TextField label="Key" value={newKey} onChange={e=>setNewKey(e.target.value)} />
          <TextField label="Label" value={newLabel} onChange={e=>setNewLabel(e.target.value)} />
          <Button onClick={addNew} variant="contained">Add</Button>
        </Box>

        <Box sx={{ display:'flex', justifyContent:'flex-end', gap:1, mt:2 }}>
          <Button onClick={onClose}>Close</Button>
        </Box>
      </Box>
    </Modal>
  );
}
