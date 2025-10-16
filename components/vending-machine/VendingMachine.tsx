"use client";

import React, { useEffect } from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { useVendingMachineContext } from "@/context/VendingMachineContext";
import { DrinkSelector } from "./DrinkSelector";
import { PaymentMethodSelector } from "./PaymentMethodSelector";
import { CashPaymentPanel } from "./CashPaymentPanel";
import { CardPaymentPanel } from "./CardPaymentPanel";
import { TransactionDisplay } from "./TransactionDisplay";
import { MessageDisplay } from "./MessageDisplay";

export function VendingMachine() {
  const { state, dispatch } = useVendingMachineContext();

  // Auto-clear messages after 5 seconds
  useEffect(() => {
    if (state.success || state.error) {
      const timer = setTimeout(() => {
        dispatch({ type: "CLEAR_MESSAGES" });
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [state.success, state.error, dispatch]);

  // Auto-complete transaction after payment
  useEffect(() => {
    if (state.transactionInProgress && !state.cardPaymentProcessing) {
      const timer = setTimeout(() => {
        dispatch({ type: "COMPLETE_TRANSACTION" });
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [state.transactionInProgress, state.cardPaymentProcessing, dispatch]);

  // Auto-finish dispensing after 3 seconds
  useEffect(() => {
    if (state.dispensingDrink) {
      const timer = setTimeout(() => {
        dispatch({ type: "FINISH_DISPENSING" });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [state.dispensingDrink, dispatch]);

  // Clear payment method after transaction completion (but keep drink selection)
  useEffect(() => {
    if (state.lastTransaction && !state.transactionInProgress) {
      const timer = setTimeout(() => {
        dispatch({ type: "CLEAR_PAYMENT_STATE" });
      }, 2000); // Clear payment state after 2 seconds

      return () => clearTimeout(timer);
    }
  }, [state.lastTransaction, state.transactionInProgress, dispatch]);

  const handleSelectDrink = (drink: any) => {
    dispatch({ type: "SELECT_DRINK", payload: drink });
  };

  const handleSelectPaymentMethod = (method: "cash" | "card") => {
    dispatch({ type: "SELECT_PAYMENT_METHOD", payload: method });
  };

  const handleInsertCash = (amount: number) => {
    dispatch({ type: "INSERT_CASH", payload: amount });
  };

  const handleProcessCardPayment = () => {
    dispatch({ type: "PROCESS_CARD_PAYMENT" });
  };

  const handleCompleteCardPayment = () => {
    dispatch({ type: "COMPLETE_TRANSACTION" });
  };

  const handleCancelTransaction = () => {
    dispatch({ type: "CANCEL_TRANSACTION" });
  };

  const handleClearMessages = () => {
    dispatch({ type: "CLEAR_MESSAGES" });
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <Card className="w-full">
        <CardHeader className="text-center">
          <h1 className="text-3xl font-bold">🥤 Vending Machine</h1>
        </CardHeader>
      </Card>

      {/* Messages */}
      <MessageDisplay onClearMessages={handleClearMessages} />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Selection and Payment */}
        <div className="space-y-6">
          {/* Drink Selection */}
          <DrinkSelector onSelectDrink={handleSelectDrink} />

          {/* Payment Method Selection */}
          <PaymentMethodSelector
            onSelectPaymentMethod={handleSelectPaymentMethod}
          />

          {/* Cash Payment Panel */}
          <CashPaymentPanel
            onInsertCash={handleInsertCash}
            onCancelTransaction={handleCancelTransaction}
          />

          {/* Card Payment Panel */}
          <CardPaymentPanel
            onProcessCardPayment={handleProcessCardPayment}
            onCancelTransaction={handleCancelTransaction}
            onCompleteCardPayment={handleCompleteCardPayment}
          />
        </div>

        {/* Right Column - Transaction Display */}
        <div className="space-y-6">
          <TransactionDisplay />
        </div>
      </div>
    </div>
  );
}
