import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { CafesSlice } from './cafesSlice';
import { CafeDetailsSlice } from './cafeDetailsSlice';
import { registrationSlice } from './registrationSlice';
import { usersSlice } from './UsersSlice';

const rootReducer = combineSlices(
  CafesSlice,
  CafeDetailsSlice,
  registrationSlice,
  usersSlice,
);

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
