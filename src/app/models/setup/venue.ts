import { ActiveStatus } from "../common/enums";

export interface VenueI {
  id?: number;
  name: string;
  address: string;
  city?: string | null;
  capacity: number;
  status: ActiveStatus;
}

export interface VenueResponseI {
  id: number;
  name: string;
  address: string;
  city?: string | null;
  capacity: number;
  status: ActiveStatus;
}
