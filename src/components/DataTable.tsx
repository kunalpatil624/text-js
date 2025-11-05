'use client';
import React, { useMemo, useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, TableSortLabel, TablePagination, TextField, IconButton, Button } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { setSearch, setSort, setPage } from '../store/slices/uiSlice';
import { deleteRow, setEditedRow, saveAllEdits, cancelAllEdits, updateRow } from '../store/slices/tableSlice';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

export default function DataTable() {
  const dispatch = useDispatch();
  const rows = useSelector((s: RootState) => s.table.rows);
  const columns = useSelector((s: RootState) => s.table.columns);
  const search = useSelector((s: RootState) => s.ui.search);
  const sortKey = useSelector((s: RootState) => s.ui.sortKey);
  const sortDir = useSelector((s: RootState) => s.ui.sortDir);
  const page = useSelector((s: RootState) => s.ui.page);
  const rowsPerPage = useSelector((s: RootState) => s.ui.rowsPerPage);
  const edited = useSelector((s: RootState) => s.table.editedRows);

  const visibleCols = columns.filter(c => c.visible);

  // filtering
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let r = rows;
    if (q) {
      r = r.filter(row => visibleCols.some(col => String(row[col.key] ?? '').toLowerCase().includes(q)));
    }
    if (sortKey) {
      r = [...r].sort((a,b) => {
        const va = a[sortKey]; const vb = b[sortKey];
        if (va == null) return 1;
        if (vb == null) return -1;
        if (typeof va === 'number' && typeof vb === 'number') return sortDir==='asc' ? va - vb : vb - va;
        return sortDir==='asc' ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
      });
    }
    return r;
  }, [rows, search, sortKey, sortDir, columns]);

  const pageSlice = filtered.slice(page*rowsPerPage, page*rowsPerPage + rowsPerPage);

  const onSort = (key: string) => {
    if (sortKey === key) dispatch(setSort({ key, dir: sortDir === 'asc' ? 'desc' : 'asc' }));
    else dispatch(setSort({ key, dir: 'asc' }));
  };

  return (
    <div>
      <div style={{ display:'flex', gap:8, marginBottom:8 }}>
        <TextField placeholder="Global search..." value={search} onChange={e=>dispatch(setSearch(e.target.value))} />
        <Button variant="contained" onClick={()=>dispatch(saveAllEdits())}>Save All</Button>
        <Button variant="outlined" onClick={()=>dispatch(cancelAllEdits())}>Cancel All</Button>
      </div>

      <Table>
        <TableHead>
          <TableRow>
            {visibleCols.map(col => (
              <TableCell key={col.key}>
                <TableSortLabel active={sortKey===col.key} direction={sortDir ?? 'asc'} onClick={()=>onSort(col.key)}>
                  {col.label}
                </TableSortLabel>
              </TableCell>
            ))}
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {pageSlice.map(row => (
            <TableRow key={row.id}>
              {visibleCols.map(col => (
                <TableCell key={col.key}>
                  {/* Inline edit simple: if edited exists show input */}
                  {edited[row.id] && edited[row.id][col.key] !== undefined ? (
                    <input value={edited[row.id][col.key]} onChange={e => dispatch(setEditedRow({ id: row.id, row: { ...edited[row.id], [col.key]: e.target.value } }))} />
                  ) : (
                    row[col.key]
                  )}
                </TableCell>
              ))}
              <TableCell>
                <IconButton onClick={() => {
                  // toggle edit start: if not editing, setEditedRow with row copy
                  if (!edited[row.id]) dispatch(setEditedRow({ id: row.id, row: { ...row } }));
                  else dispatch(setEditedRow({ id: row.id, row: null }));
                }}><EditIcon/></IconButton>

                <IconButton onClick={() => {
                  if (confirm('Delete this row?')) dispatch(deleteRow(row.id));
                }}><DeleteIcon/></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={(_, p) => dispatch(setPage(p))}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => console.log('set rows per page to', e.target.value)}
        rowsPerPageOptions={[5,10,25]}
      />
    </div>
  );
}
