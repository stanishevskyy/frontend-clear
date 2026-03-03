import { createSlice, PayloadAction } from '@reduxjs/toolkit';
//eslint-disable-next-line
import { ExampleCafeType } from '../shared/types/serviceTypes/example-cafe.type';

export type Favorites = ExampleCafeType[];

const loadStateFromLocalStorage = () => {
  const savedItems = localStorage.getItem('favorites');

  if (savedItems) {
    return JSON.parse(savedItems);
  }

  return [];
};

export const initialState: Favorites = loadStateFromLocalStorage();

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavoritesProduct: (state, action: PayloadAction<ExampleCafeType>) => {
      const newState = [...state, action.payload];

      localStorage.setItem('favorites', JSON.stringify(newState));

      return newState;
    },
    deleteFavoritesProduct: (state, action: PayloadAction<number>) => {
      const newState = state.filter(
        (favorite: ExampleCafeType) => favorite.id !== action.payload,
      );

      localStorage.setItem('favorites', JSON.stringify(newState));

      return newState;
    },
  },
});

export const { addFavoritesProduct, deleteFavoritesProduct } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;
