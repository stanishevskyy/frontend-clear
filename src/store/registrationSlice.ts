import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface RegistrationState {
  id: number | null;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  country: string;
  birth: string;
}

const initialState: RegistrationState = {
  id: null,
  email: '',
  password: '',
  firstName: '',
  lastName: '',
  country: '',
  birth: '',
};

export const registrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    setEmail(state, action: PayloadAction<string>) {
      state.email = action.payload;
    },

    setPassword(state, action: PayloadAction<string>) {
      state.password = action.payload;
    },

    setProfileData(
      state,
      action: PayloadAction<{
        id: number;
        firstName: string;
        lastName: string;
        country: string;
        birth: string;
      }>,
    ) {
      state.id = action.payload.id;
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.country = action.payload.country;
      state.birth = action.payload.birth;
    },

    resetRegistration(state) {
      state.id = null;
      state.email = '';
      state.password = '';
      state.firstName = '';
      state.lastName = '';
      state.country = '';
      state.birth = '';
    },
  },
});

export const { setEmail, setPassword, setProfileData, resetRegistration } =
  registrationSlice.actions;

export default registrationSlice.reducer;
