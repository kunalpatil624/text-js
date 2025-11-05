import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type UIState = { search: string; sortKey?: string; sortDir?: 'asc'|'desc'; page: number; rowsPerPage: number; darkMode: boolean; };

const initial: UIState = { search: '', page: 0, rowsPerPage: 10, darkMode: false };

const ui = createSlice({
  name: 'ui',
  initialState: initial as UIState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) { state.search = action.payload; state.page = 0; },
    setSort(state, action: PayloadAction<{ key?: string; dir?: 'asc'|'desc' }>) { state.sortKey = action.payload.key; state.sortDir = action.payload.dir; },
    setPage(state, action: PayloadAction<number>) { state.page = action.payload; },
    toggleTheme(state) { state.darkMode = !state.darkMode; },
    setRowsPerPage(state, action: PayloadAction<number>) { state.rowsPerPage = action.payload; }
  }
});

export const { setSearch, setSort, setPage, toggleTheme, setRowsPerPage } = ui.actions;
export default ui.reducer;
