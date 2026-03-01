import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { CafesSlice } from './cafesSlice';
import { CafeDetailsSlice } from './cafeDetailsSlice';

const rootReducer = combineSlices(CafesSlice, CafeDetailsSlice);

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
