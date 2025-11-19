import { PaymentMethod, PaymentStatus, ActiveStatus } from "../common/enums";
import type { CustomerResponseI } from "./customer";

export interface PaymentI {
  id?: number;
  customer_id: number;
  amount: number;
  method: PaymentMethod;
  reference_code?: string | null;
  payment_status: PaymentStatus;
  status: ActiveStatus;
}

export interface PaymentResponseI {
  id: number;
  customer: CustomerResponseI;
  amount: number;
  payment_datetime: string;
  method: PaymentMethod;
  reference_code?: string | null;
  payment_status: PaymentStatus;
  status: ActiveStatus;
}
