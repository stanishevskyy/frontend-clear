import { ExampleCafeType } from './example-cafe.type';

export interface ExampleCafesType {
  cafes: ExampleCafeType[];
  prev_page: string | null;
  next_page: string | null;
  total_pages: number;
  total_items: number;
}
