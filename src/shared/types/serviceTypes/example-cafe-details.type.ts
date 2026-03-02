/* =========================================
   Cafe Types (Frontend) – готовий файл
   ========================================= */

/* ---------- Base Types ---------- */

export type ID = number;

export type ISODateString = string; // "2026-03-01T11:54:21.693Z"
export type TimeString = string; // "08:00"
export type ISOTimeString = string; // "08:00:00.000Z"
export type ImageURL = string;

/* ---------- City ---------- */

export interface City {
  id: ID;
  name: string;
}

/* ---------- Table Availability ---------- */

export interface TableAvailability {
  year: number;
  month: number;
  day: number;
  start_time: TimeString;
  end_time: TimeString;
  is_available: boolean;
}

/* ---------- Table ---------- */

export interface Table {
  id: ID;
  name: string;
  seats: number;
  availability: TableAvailability[];
}

/* ---------- Opening Hours ---------- */

export interface OpeningHour {
  id: ID;
  weekday: number; // 1 = Monday
  cafe_id: ID;
  open_time: ISOTimeString;
  close_time: ISOTimeString;
  is_open: boolean;
  tables: Table[];
}

/* ---------- Menu ---------- */

export interface MenuItem {
  id: ID;
  name: string;
  price: number;
  image_url?: ImageURL; // фото страви
  menu_id: ID;
  menu: {
    id: ID;
    name: string;
  };
}

export interface Menu {
  id: ID;
  name: string;
  image_url?: ImageURL; // фото меню (банер)
  cafe_id: ID;
  cafe: {
    id: ID;
    name: string;
  };
  items: MenuItem[];
}

/* ---------- Review Comments ---------- */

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

/* ---------- Main Cafe ---------- */

export interface Cafe {
  id: ID;
  name: string;
  city: City;
  address: string;
  phone: string;
  description: string;
  image_url?: ImageURL; // фото закладу
  opening_hours: OpeningHour[];
  menus: Menu[];
  reviews: Reviews[];
}
