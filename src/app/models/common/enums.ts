export type ActiveStatus = "active" | "inactive";

export type ShowStatus = "scheduled" | "ongoing" | "finished" | "cancelled";

export type SeatStatus = "available" | "reserved" | "sold" | "blocked";

export type TicketStatus = "reserved" | "paid" | "cancelled" | "used";

export type CheckinStatus = "pending" | "checked_in" | "rejected";

export type PaymentMethod = "cash" | "card" | "transfer" | "other";

export type PaymentStatus =
  | "pending"
  | "completed"
  | "failed"
  | "refunded";
