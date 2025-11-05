export type Row = {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  [key: string]: any; // dynamic fields allowed
};

export type ColumnDef = {
  key: string;
  label: string;
  visible: boolean;
  type?: 'string' | 'number' | 'email';
};
