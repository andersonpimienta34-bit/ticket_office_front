import { ActiveStatus } from "../common/enums";

export interface CategoryI {
  id?: number;
  name: string;
  description?: string | null;
  status: ActiveStatus;
}

export interface CategoryResponseI {
  id: number;
  name: string;
  description?: string | null;
  status: ActiveStatus;
}
