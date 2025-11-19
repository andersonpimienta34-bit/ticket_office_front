import { ShowStatus } from "../common/enums";
import type { EventResponseI } from "../setup/event";
import type { VenueResponseI } from "../setup/venue";

export interface ShowI {
  id?: number;
  event_id: number;
  venue_id: number;
  show_datetime: string;
  base_price: number;
  status: ShowStatus;
}

export interface ShowResponseI {
  id: number;
  event: EventResponseI;
  venue: VenueResponseI;
  show_datetime: string;
  base_price: number;
  status: ShowStatus;
}
