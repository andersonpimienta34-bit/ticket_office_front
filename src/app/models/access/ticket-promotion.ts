import type { TicketResponseI } from "./ticket";
import type { PromotionResponseI } from "./promotion";
import { ActiveStatus } from "../common/enums";

export interface TicketPromotionI {
  id?: number;
  ticket_id: number;
  promotion_id: number;
  applied_amount: number;
  status: ActiveStatus;
}

export interface TicketPromotionResponseI {
  id: number;
  ticket: TicketResponseI;
  promotion: PromotionResponseI;
  applied_amount: number;
  status: ActiveStatus;
}
