export interface OpeningHoursType {
  id: number;
  weekday: number;
  cafe_id: number;
  open_time: string;
  close_time: string;
  is_open: boolean;
}
