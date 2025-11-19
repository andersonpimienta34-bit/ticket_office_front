import type { CustomerResponseI } from "../accounts/customer";
import type { ShowResponseI } from "../schedule/show";
import type { SeatResponseI } from "../schedule/seat";
import type { PromotionResponseI } from "./promotion";
import { ActiveStatus, TicketStatus } from "../common/enums";

export interface TicketI {
  id?: number;
  customer_id: number;
  show_id: number;
  seat_id: number;
  ticket_code: string;
  price: number;
  ticket_status: TicketStatus;
  status: ActiveStatus;
}

export interface TicketResponseI {
  id: number;
  customer: CustomerResponseI;
  show: ShowResponseI;
  seat: SeatResponseI;
  ticket_code: string;
  price: number;
  purchase_datetime: string;
  ticket_status: TicketStatus;
  status: ActiveStatus;
  promotions: PromotionResponseI[];
}
