import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Row, ColumnDef } from '../../types';
import { v4 as uuidv4 } from 'uuid';

type TableState = {
  rows: Row[];
  columns: ColumnDef[];
  editedRows: Record<string, Row>; // for inline editing
};

const defaultColumns: ColumnDef[] = [
  { key: 'name', label: 'Name', visible: true, type: 'string' },
  { key: 'email', label: 'Email', visible: true, type: 'email' },
  { key: 'age', label: 'Age', visible: true, type: 'number' },
  { key: 'role', label: 'Role', visible: true, type: 'string' },
];

const initialState: TableState = {
  rows: [
    { id: uuidv4(), name: 'Alice', email: 'alice@example.com', age: 28, role: 'Engineer' },
    { id: uuidv4(), name: 'Bob', email: 'bob@example.com', age: 34, role: 'Manager' },
  ],
  columns: defaultColumns,
  editedRows: {},
};

const slice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setRows(state, action: PayloadAction<Row[]>) { state.rows = action.payload; },
    addRow(state, action: PayloadAction<Row>) { state.rows.unshift(action.payload); },
    updateRow(state, action: PayloadAction<Row>) {
      const idx = state.rows.findIndex(r => r.id === action.payload.id);
      if (idx !== -1) state.rows[idx] = action.payload;
    },
    deleteRow(state, action: PayloadAction<string>) {
      state.rows = state.rows.filter(r => r.id !== action.payload);
    },
    setColumns(state, action: PayloadAction<ColumnDef[]>) {
      state.columns = action.payload;
    },
    toggleColumnVisibility(state, action: PayloadAction<{ key: string; visible: boolean }>) {
      const c = state.columns.find(col => col.key === action.payload.key);
      if (c) c.visible = action.payload.visible;
    },
    addColumn(state, action: PayloadAction<ColumnDef>) {
      state.columns.push(action.payload);
    },
    setEditedRow(state, action: PayloadAction<{ id: string; row: Row | null }>) {
      if (action.payload.row) state.editedRows[action.payload.id] = action.payload.row;
      else delete state.editedRows[action.payload.id];
    },
    saveAllEdits(state) {
      Object.values(state.editedRows).forEach(edited => {
        const idx = state.rows.findIndex(r => r.id === edited.id);
        if (idx !== -1) state.rows[idx] = edited;
      });
      state.editedRows = {};
    },
    cancelAllEdits(state) {
      state.editedRows = {};
    }
  }
});

export const {
  setRows, addRow, updateRow, deleteRow,
  setColumns, toggleColumnVisibility, addColumn,
  setEditedRow, saveAllEdits, cancelAllEdits
} = slice.actions;

export default slice.reducer;
