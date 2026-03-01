import { OpeningHoursType } from './opening-hours.type';

export interface ExampleCafeType {
  id: number;
  name: string;
  address: string;
  opening_hours: OpeningHoursType[];
  amenities: string[];
  workspaces: string[];
  menu_food_options: string[];
  status: string[];
}
