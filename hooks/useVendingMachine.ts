import {
  VendingMachineState,
  VendingMachineAction,
} from "@/types/vending-machine";

export const initialVendingMachineState: VendingMachineState = {
  drinks: [
    {
      id: "cola",
      name: "Cola",
      price: 1100,
      stock: 10,
      image: "🥤",
    },
    {
      id: "water",
      name: "Water",
      price: 600,
      stock: 15,
      image: "💧",
    },
    {
      id: "coffee",
      name: "Coffee",
      price: 700,
      stock: 8,
      image: "☕",
    },
  ],
  selectedDrink: null,
  paymentMethod: null,
  insertedCash: 0,
  cashDenominations: [
    { value: 100, count: 20 },
    { value: 500, count: 15 },
    { value: 1000, count: 10 },
    { value: 5000, count: 5 },
    { value: 10000, count: 3 },
  ],
  cardPaymentProcessing: false,
  transactionInProgress: false,
  dispensingDrink: false,
  lastTransaction: null,
  error: null,
  success: null,
};

export function vendingMachineReducer(
  state: VendingMachineState,
  action: VendingMachineAction
): VendingMachineState {
  switch (action.type) {
    case "SELECT_DRINK":
      if (action.payload.stock <= 0) {
        return {
          ...state,
          error: "This drink is out of stock",
          success: null,
        };
      }
      return {
        ...state,
        selectedDrink: action.payload,
        error: null,
        success: null,
      };

    case "SELECT_PAYMENT_METHOD":
      return {
        ...state,
        paymentMethod: action.payload,
        error: null,
        success: null,
      };

    case "INSERT_CASH":
      const newInsertedCash = state.insertedCash + action.payload;
      const selectedDrink = state.selectedDrink;

      if (!selectedDrink) {
        return {
          ...state,
          error: "Please select a drink first",
          success: null,
        };
      }

      if (newInsertedCash >= selectedDrink.price) {
        return {
          ...state,
          insertedCash: newInsertedCash,
          transactionInProgress: true,
          error: null,
          success: `Payment complete! Dispensing ${selectedDrink.name}...`,
        };
      }

      return {
        ...state,
        insertedCash: newInsertedCash,
        error: null,
        success: `Inserted ₩${action.payload}. Need ₩${selectedDrink.price - newInsertedCash} more.`,
      };

    case "PROCESS_CARD_PAYMENT":
      if (!state.selectedDrink) {
        return {
          ...state,
          error: "Please select a drink first",
          success: null,
        };
      }

      return {
        ...state,
        cardPaymentProcessing: true,
        transactionInProgress: true,
        error: null,
        success: "Processing card payment...",
      };

    case "COMPLETE_TRANSACTION":
      if (!state.selectedDrink || !state.paymentMethod) {
        return {
          ...state,
          error: "Transaction cannot be completed",
          success: null,
        };
      }

      return {
        ...state,
        dispensingDrink: true,
        cardPaymentProcessing: false,
        transactionInProgress: false,
        error: null,
        success: `Payment complete! Dispensing ${state.selectedDrink.name}...`,
      };

    case "FINISH_DISPENSING":
      if (!state.selectedDrink || !state.paymentMethod) {
        return {
          ...state,
          error: "Dispensing cannot be completed",
          success: null,
        };
      }

      const change =
        state.paymentMethod === "cash"
          ? state.insertedCash - state.selectedDrink.price
          : 0;

      return {
        ...state,
        drinks: state.drinks.map((drink) =>
          drink.id === state.selectedDrink!.id
            ? { ...drink, stock: drink.stock - 1 }
            : drink
        ),
        lastTransaction: {
          drink: state.selectedDrink,
          paymentMethod: state.paymentMethod,
          amountPaid:
            state.paymentMethod === "cash"
              ? state.insertedCash
              : state.selectedDrink.price,
          change,
          timestamp: new Date(),
        },
        dispensingDrink: false,
        error: null,
        success: `Transaction completed! ${change > 0 ? `Change: ₩${change}` : ""}`,
      };

    case "CANCEL_TRANSACTION":
      const refundAmount = state.insertedCash;
      return {
        ...state,
        selectedDrink: null,
        paymentMethod: null,
        insertedCash: 0,
        cardPaymentProcessing: false,
        transactionInProgress: false,
        dispensingDrink: false,
        error: null,
        success:
          refundAmount > 0
            ? `Transaction cancelled. Refund: ₩${refundAmount}`
            : "Transaction cancelled.",
      };

    case "DISPENSE_DRINK":
      if (!state.selectedDrink) {
        return {
          ...state,
          error: "No drink selected",
          success: null,
        };
      }

      return {
        ...state,
        error: null,
        success: `Dispensing ${state.selectedDrink.name}...`,
      };

    case "RETURN_CHANGE":
      return {
        ...state,
        insertedCash: 0,
        error: null,
        success: `Change returned: ₩${action.payload}`,
      };

    case "CLEAR_MESSAGES":
      return {
        ...state,
        error: null,
        success: null,
      };

    case "CLEAR_PAYMENT_STATE":
      return {
        ...state,
        selectedDrink: null, // Clear selected drink
        paymentMethod: null,
        insertedCash: 0,
        cardPaymentProcessing: false,
        transactionInProgress: false,
        dispensingDrink: false,
        error: null,
        success: null,
      };

    default:
      return state;
  }
}
