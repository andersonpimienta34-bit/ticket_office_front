import { ActiveStatus, SeatStatus } from "../common/enums";
import type { ShowResponseI } from "./show";

export interface SeatI {
  id?: number;
  show_id: number;
  row: string;
  number: string;
  seat_type?: string | null;
  base_price_modifier: number;
  seat_status: SeatStatus;
  status: ActiveStatus;
}

export interface SeatResponseI {
  id: number;
  show: ShowResponseI;
  row: string;
  number: string;
  seat_type?: string | null;
  base_price_modifier: number;
  seat_status: SeatStatus;
  status: ActiveStatus;
}
