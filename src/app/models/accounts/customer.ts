import { ActiveStatus } from "../common/enums";

export interface CustomerI {
  id?: number;
  first_name: string;
  last_name: string;
  document_id: string;
  email: string;
  phone?: string | null;
  status: ActiveStatus;
}

export interface CustomerResponseI {
  id: number;
  first_name: string;
  last_name: string;
  document_id: string;
  email: string;
  phone?: string | null;
  status: ActiveStatus;
}
