import { CheckinStatus, ActiveStatus } from "../common/enums";
import type { TicketResponseI } from "./ticket";

export interface CheckinI {
  id?: number;
  ticket_id: number;
  checkin_datetime?: string | null;
  gate?: string | null;
  checkin_status: CheckinStatus;
  status: ActiveStatus;
}

export interface CheckinResponseI {
  id: number;
  ticket: TicketResponseI;
  checkin_datetime?: string | null;
  gate?: string | null;
  checkin_status: CheckinStatus;
  status: ActiveStatus;
}
