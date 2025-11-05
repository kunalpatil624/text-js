import React, { useRef } from 'react';
import { Button } from '@mui/material';
import { parseCsvFile, exportCsv } from '../utils/csv';
import { useDispatch, useSelector } from 'react-redux';
import { setRows, addRow } from '../store/slices/tableSlice';
import type { RootState } from '../store/store';
import { v4 as uuidv4 } from 'uuid';

export default function ImportExportControls() {
  const fileRef = useRef<HTMLInputElement|null>(null);
  const dispatch = useDispatch();
  const columns = useSelector((s: RootState) => s.table.columns);

  const onImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const { data, errors } = await parseCsvFile(f);
      if (errors && errors.length) {
        alert('CSV parse errors: ' + JSON.stringify(errors.slice(0,3)));
      }
      // map CSV rows to Row type; ensure id
      const mapped = (data as any[]).map(r => ({ id: uuidv4(), ...r }));
      dispatch(setRows(mapped));
    } catch (err) { alert('Invalid CSV or parse error'); }
    if (fileRef.current) fileRef.current.value = '';
  };

  const onExport = () => {
    const rows = (useSelector as any)((s: RootState) => s.table.rows); // but we already can use hook above only in component top
  };

  return (
    <div style={{ display:'flex', gap:8 }}>
      <input ref={fileRef} type="file" accept=".csv,text/csv" style={{display:'none'}} onChange={onImport} />
      <Button variant="outlined" onClick={()=>fileRef.current?.click()}>Import CSV</Button>
      <Button variant="outlined" onClick={()=>exportCsv((window as any).__APP_ROWS, columns)}>Export CSV</Button>
    </div>
  );
}
