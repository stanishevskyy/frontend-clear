import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
//eslint-disable-next-line
import { CafeDetail } from '../shared/types/serviceTypes/example-cafe-details.type';
import { cafeServices } from '../shared/services/cafeServices';

export interface LoadingState {
  loading: boolean;
  error: string | null;
}

const initialState: CafeDetail & LoadingState = {
  id: 0,
  name: '',
  city: { id: 0, name: '' },
  address: '',
  phone: '',
  website: '',
  instagram: '',
  description: '',
  seats: 0,
  opening_hours: [],
  amenities: [],
  workspaces: [],
  menu_food_options: [],
  status: [],
  menus: [],
  reviews: [],
  ratings: [],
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
  reducers: {},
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
