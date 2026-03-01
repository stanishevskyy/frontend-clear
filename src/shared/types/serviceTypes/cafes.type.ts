import { CafeType } from './cafe.type';

export interface CafesType {
  cafes: CafeType[];
  prev_page: string | null;
  next_page: string | null;
  total_pages: number;
  total_items: number;
}
