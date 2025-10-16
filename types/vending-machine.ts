export interface Drink {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string;
}

export interface CashDenomination {
  value: number;
  count: number;
}

export type PaymentMethod = "cash" | "card";

export interface VendingMachineState {
  drinks: Drink[];
  selectedDrink: Drink | null;
  paymentMethod: PaymentMethod | null;
  insertedCash: number;
  cashDenominations: CashDenomination[];
  cardPaymentProcessing: boolean;
  transactionInProgress: boolean;
  dispensingDrink: boolean;
  lastTransaction: {
    drink: Drink | null;
    paymentMethod: PaymentMethod | null;
    amountPaid: number;
    change: number;
    timestamp: Date;
  } | null;
  error: string | null;
  success: string | null;
}

export type VendingMachineAction =
  | { type: "SELECT_DRINK"; payload: Drink }
  | { type: "SELECT_PAYMENT_METHOD"; payload: PaymentMethod }
  | { type: "INSERT_CASH"; payload: number }
  | { type: "PROCESS_CARD_PAYMENT" }
  | { type: "COMPLETE_TRANSACTION" }
  | { type: "CANCEL_TRANSACTION" }
  | { type: "DISPENSE_DRINK" }
  | { type: "FINISH_DISPENSING" }
  | { type: "RETURN_CHANGE"; payload: number }
  | { type: "CLEAR_MESSAGES" }
  | { type: "CLEAR_PAYMENT_STATE" };

export interface VendingMachineContextType {
  state: VendingMachineState;
  dispatch: React.Dispatch<VendingMachineAction>;
}
