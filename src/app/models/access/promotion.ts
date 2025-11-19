import { ActiveStatus } from "../common/enums";

export interface PromotionI {
  id?: number;
  name: string;
  code: string;
  description?: string | null;
  discount_percentage: number;
  start_date: string;
  end_date: string;
  status: ActiveStatus;
}

export interface PromotionResponseI {
  id: number;
  name: string;
  code: string;
  description?: string | null;
  discount_percentage: number;
  start_date: string;
  end_date: string;
  status: ActiveStatus;
}
