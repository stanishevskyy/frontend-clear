import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
//eslint-disable-next-line
import {
  Cafe,
  Reviews,
} from '../shared/types/serviceTypes/example-cafe-details.type';
import { cafeServices } from '../shared/services/cafeServices';

export interface LoadingState {
  loading: boolean;
  error: string | null;
}

const initialState: Cafe & LoadingState = {
  id: 0,
  name: '',
  city: { id: 0, name: '' },
  address: '',
  phone: '',
  description: '',
  opening_hours: [],
  menus: [],
  reviews: [],
  loading: false,
  error: null,
};

export const fetchCafeDetails = createAsyncThunk(
  'cafeDetails/fetch',
  async () => {
    const response = await cafeServices.detail();

    return response;
  },
);

export const CafeDetailsSlice = createSlice({
  name: 'cafeDetails',
  initialState,
  reducers: {
    addNewComment: (state, action: PayloadAction<Reviews>) => {
      state.reviews.push(action.payload);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCafeDetails.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCafeDetails.fulfilled, (state, action) => {
        state.loading = false;
        Object.assign(state, action.payload);
      })
      .addCase(fetchCafeDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch cafe details';
      });
  },
});

export default CafeDetailsSlice.reducer;
export const { addNewComment } = CafeDetailsSlice.actions;
