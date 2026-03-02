import { createSlice, PayloadAction } from '@reduxjs/toolkit';
//eslint-disable-next-line
import {
  UserDetails,
  Reviews,
  ReviewComment,
  History,
} from '../shared/types/serviceTypes/example-user-details.type';

export interface UsersState {
  users: UserDetails[];
  activeUserId: number | null; // id поточного користувача
}

const loadStateFromLocalStorage = () => {
  const savedItems = localStorage.getItem('users');

  if (savedItems) {
    return JSON.parse(savedItems);
  }

  return [];
};

const initialState: UsersState = {
  users: loadStateFromLocalStorage(),
  activeUserId: null,
};

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    registerUser(state, action: PayloadAction<UserDetails>) {
      // додаємо нового користувача
      state.users.push(action.payload);
      state.activeUserId = action.payload.id;

      localStorage.setItem('users', JSON.stringify(state.users));
      localStorage.setItem('activeUserId', JSON.stringify(state.activeUserId));
    },

    setActiveUser(state, action: PayloadAction<number>) {
      state.activeUserId = action.payload;

      localStorage.setItem('activeUserId', JSON.stringify(state.activeUserId));
    },

    updateProfile(
      state,
      action: PayloadAction<{ id: number; data: Partial<UserDetails> }>,
    ) {
      const user = state.users.find(u => u.id === action.payload.id);

      if (user) {
        Object.assign(user, action.payload.data);
        localStorage.setItem('users', JSON.stringify(state.users));
      }
    },

    addOwnReview(
      state,
      action: PayloadAction<{ userId: number; review: Reviews }>,
    ) {
      const user = state.users.find(u => u.id === action.payload.userId);

      if (user) {
        user.reviews.ownReview.push(action.payload.review);
        localStorage.setItem('users', JSON.stringify(state.users));
      }
    },

    addAnswerReview(
      state,
      action: PayloadAction<{ userId: number; review: Reviews }>,
    ) {
      const user = state.users.find(u => u.id === action.payload.userId);

      if (user) {
        user.reviews.answerReview.push(action.payload.review);
        localStorage.setItem('users', JSON.stringify(state.users));
      }
    },

    addCommentToReview(
      state,
      action: PayloadAction<{
        userId: number;
        reviewId: number;
        comment: ReviewComment;
        type: 'ownReview' | 'answerReview';
      }>,
    ) {
      const user = state.users.find(u => u.id === action.payload.userId);

      if (!user) {
        return;
      }

      const reviewsArray = user.reviews[action.payload.type];
      const review = reviewsArray.find(r => r.id === action.payload.reviewId);

      if (review) {
        review.comments = review.comments || [];
        review.comments.push(action.payload.comment);
      }

      localStorage.setItem('users', JSON.stringify(state.users));
    },

    addToHistory(
      state,
      action: PayloadAction<{ userId: number; historyItem: History }>,
    ) {
      const user = state.users.find(u => u.id === action.payload.userId);

      if (user) {
        if (!user.historyItems) {
          user.historyItems = [];
        }

        // створюємо новий об’єкт, щоб TypeScript не скаржився
        user.historyItems.push(action.payload.historyItem);

        localStorage.setItem('users', JSON.stringify(state.users));
      }
    },
    removeFromHistory(
      state,
      action: PayloadAction<{ userId: number; historyItemId: number }>,
    ) {
      const user = state.users.find(u => u.id === action.payload.userId);

      if (user && user.historyItems) {
        user.historyItems = user.historyItems.filter(
          item => item.id !== action.payload.historyItemId,
        );

        localStorage.setItem('users', JSON.stringify(state.users));
      }
    },

    loadUsersFromStorage(state) {
      const data = localStorage.getItem('users');
      const activeId = localStorage.getItem('activeUserId');

      if (data) {
        state.users = JSON.parse(data);
      }

      if (activeId) {
        state.activeUserId = JSON.parse(activeId);
      }
    },

    logoutActiveUser(state) {
      state.activeUserId = null;
      localStorage.removeItem('activeUserId');
    },
    loginUser: (
      state,
      action: PayloadAction<{ email: string; password: string }>,
    ) => {
      const { email, password } = action.payload;
      const user = state.users.find(
        u => u.email === email && u.password === password,
      );

      if (user) {
        state.activeUserId = user.id;
        localStorage.setItem('activeUserId', JSON.stringify(user.id));
      } else {
        alert('Invalid email or password');
      }
    },
  },
});

export const {
  registerUser,
  setActiveUser,
  updateProfile,
  addOwnReview,
  addAnswerReview,
  addCommentToReview,
  loadUsersFromStorage,
  logoutActiveUser,
  loginUser,
  addToHistory,
  removeFromHistory,
} = usersSlice.actions;

export default usersSlice.reducer;
