import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { CafesSlice } from './cafesSlice';
import { CafeDetailsSlice } from './cafeDetailsSlice';
import { registrationSlice } from './registrationSlice';
import { usersSlice } from './UsersSlice';
import { favoritesSlice } from './favoritesSlice';
import { tableReservationSlice } from './tableReservationSlice';

const rootReducer = combineSlices(
  CafesSlice,
  CafeDetailsSlice,
  registrationSlice,
  usersSlice,
  favoritesSlice,
  tableReservationSlice,
);

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
