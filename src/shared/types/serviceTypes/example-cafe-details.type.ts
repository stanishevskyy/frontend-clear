export interface CafeDetail {
  id: number;
  name: string;
  city: {
    id: number;
    name: string;
  };
  address: string;
  phone: string;
  website: string;
  instagram: string;
  description: string;
  seats: number;
  opening_hours: OpeningHour[];
  amenities: string[];
  workspaces: string[];
  menu_food_options: string[];
  status: string[];
  menus: Menu[];
  reviews: Review[];
  ratings: Rating[];
}

export interface OpeningHour {
  id: number;
  weekday: number; // 1 = Monday ... 7 = Sunday
  cafe_id: number;
  open_time: string | null; // "08:00:00.000Z" або null якщо закрито
  close_time: string | null;
  is_open: boolean;
  tables: Table[];
}

export interface Table {
  id: number;
  name: string;
  seats: number;
  availability: TableAvailability[];
}

export interface TableAvailability {
  year: number;
  month: number;
  day: number;
  start_time: string; // "08:00"
  end_time: string; // "09:00"
  is_available: boolean;
}

export interface Menu {
  id: number;
  name: string;
  cafe_id: number;
  cafe: {
    id: number;
    name: string;
  };
  items: MenuItem[];
}

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  menu_id: number;
  menu: {
    id: number;
    name: string;
  };
}

export interface Review {
  id: number;
  cafe_id: number;
  user_id: number;
  review: string;
  created_at: string; // ISO date
}

export interface Rating {
  cafe_id: number;
  user_id: number;
  rating: number;
  created_at: string; // ISO date
}
