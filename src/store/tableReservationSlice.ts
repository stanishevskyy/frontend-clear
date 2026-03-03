import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Slot = {
  table_id: number;
  table_name: string;
  seats: number;
  start_time: string;
  end_time: string;
};

export interface ReservationState {
  seats: number;
  date: string;
  time: string;
  selectedTable: Slot | null;
}

const initialState: ReservationState = {
  seats: 1,
  date: '',
  time: '',
  selectedTable: null,
};

export const tableReservationSlice = createSlice({
  name: 'tableReservation',
  initialState,
  reducers: {
    setSeats: (state, action: PayloadAction<number>) => {
      state.seats = action.payload;
      state.time = '';
      state.selectedTable = null;
    },

    setDate: (state, action: PayloadAction<string>) => {
      state.date = action.payload;
      state.time = '';
      state.selectedTable = null;
    },
    setTime: (state, action: PayloadAction<string>) => {
      state.time = action.payload;
    },
    setSelectedTable: (state, action: PayloadAction<Slot | null>) => {
      state.selectedTable = action.payload;
    },
  },
});

export const { setSeats, setDate, setTime, setSelectedTable } =
  tableReservationSlice.actions;

export default tableReservationSlice.reducer;
