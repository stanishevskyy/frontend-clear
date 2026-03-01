import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { cafeServices } from '../shared/services/cafeServices';
//eslint-disable-next-line
import { ExampleCafesType } from '../shared/types/serviceTypes/example-cafes.type';

export interface LoadingState {
  loading: boolean;
  error: string | null;
}

const initialState: ExampleCafesType & LoadingState = {
  cafes: [],
  prev_page: null,
  next_page: null,
  total_pages: 0,
  total_items: 0,
  loading: false,
  error: null,
};

export const fetchCafesData = createAsyncThunk('cafes', async () => {
  const response = await cafeServices.list();

  return response;
});

export const CafesSlice = createSlice({
  name: 'cafes',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(fetchCafesData.pending, state => {
      return {
        ...state,
        loading: true,
        error: null,
      };
    });
    builder.addCase(fetchCafesData.fulfilled, (state, action) => {
      return {
        ...state,
        loading: false,
        cafes: action.payload.cafes,
        prev_page: action.payload.prev_page,
        next_page: action.payload.next_page,
        total_pages: action.payload.total_pages,
        total_items: action.payload.total_items,
      };
    });
    builder.addCase(fetchCafesData.rejected, state => {
      return {
        ...state,
        loading: false,
        error: 'Failed load data',
      };
    });
  },
});
