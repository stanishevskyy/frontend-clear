import { OpeningHoursType } from './opening-hours.type';

export interface UserDetails {
  id: number | null;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  country: string;
  birth: string;
  phone: string;
  avatar_url?: ImageURL; // необов’язкове поле для фото
  reviews: {
    ownReview: Reviews[];
    answerReview: Reviews[];
  };
  reports: Reports[];
  historyItems: History[]; // нове поле для історії переглядів (можна зберігати id кафе чи url)
}

export interface History {
  id: number;
  name: string;
  address: string;
  opening_hours: OpeningHoursType[];
  time: string;
}

export type ID = number;

export type ISODateString = string; // "2026-03-01T11:54:21.693Z"
export type TimeString = string; // "08:00"
export type ISOTimeString = string; // "08:00:00.000Z"
export type ImageURL = string;

export interface CommentUser {
  id: ID;
  name: string;
  avatar_url?: ImageURL;
  is_verified?: boolean;
}

export interface ReviewComment {
  id: ID;
  review_id: ID;
  user: CommentUser;
  comment: string;
  created_at: ISODateString;

  likes_count: number;
  dislikes_count: number;

  user_reaction?: 'like' | 'dislike' | null;
}

/* ---------- Reviews ---------- */

export interface ReviewUser {
  id: ID;
  name: string;
  avatar_url?: ImageURL; // фото користувача
  is_verified?: boolean;
}

export type ReportStatus = 'pending' | 'approved' | 'rejected';

export interface ReviewReport {
  reported_by: ID;
  reason: string;
  created_at: ISODateString;
  status: ReportStatus;
}

export type ReactionType = 'like' | 'dislike';

export interface Reviews {
  id: ID;
  cafe_id: ID;
  user: ReviewUser;

  rating: number; // 1–5
  comment: string;
  created_at: ISODateString;

  comments?: ReviewComment[];

  likes_count: number;
  dislikes_count: number;
  comments_count: number;

  is_reported: boolean;
  reports: ReviewReport[];

  user_reaction?: ReactionType | null;
}

export interface Reports {
  id: number;
  cafe: {
    id: number;
    name: string;
  };
  review: {
    id: number;
    text: string;
    created_at: string;
  };
  report_reason: string;
  system_message: string;
  status: 'error' | 'warning' | 'resolved';
  can_appeal: boolean;
  can_edit: boolean;
}
