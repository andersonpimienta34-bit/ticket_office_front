import { ActiveStatus } from "../common/enums";
import type { CategoryResponseI } from "./category";
import type { VenueResponseI } from "./venue";

export interface EventI {
  id?: number;
  name: string;
  description?: string | null;
  category_id: number | null;
  venue_id: number | null;
  start_date: string;
  end_date?: string | null;
  status: ActiveStatus;
}

export interface EventResponseI {
  id: number;
  name: string;
  description?: string | null;
  category: CategoryResponseI | null;
  venue: VenueResponseI | null;
  start_date: string;
  end_date?: string | null;
  status: ActiveStatus;
}
