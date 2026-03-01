import { OpeningHoursType } from './opening-hours.type';

export interface CafeType {
  id: number;
  name: string;
  city: string;
  address: string;
  opening_hours: OpeningHoursType[];
}
