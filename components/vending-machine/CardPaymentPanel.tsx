"use client";

import React, { useEffect } from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Spinner } from "@heroui/spinner";
import { useVendingMachineContext } from "@/context/VendingMachineContext";

interface CardPaymentPanelProps {
  onProcessCardPayment: () => void;
  onCancelTransaction: () => void;
  onCompleteCardPayment: () => void;
}

export function CardPaymentPanel({
  onProcessCardPayment,
  onCancelTransaction,
  onCompleteCardPayment,
}: CardPaymentPanelProps) {
  const { state } = useVendingMachineContext();

  useEffect(() => {
    if (state.cardPaymentProcessing && state.paymentMethod === "card") {
      const timer = setTimeout(() => {
        onCompleteCardPayment();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [state.cardPaymentProcessing, state.paymentMethod, onCompleteCardPayment]);

  if (state.paymentMethod !== "card" || !state.selectedDrink) {
    return null;
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <h2 className="text-xl font-bold">Card Payment</h2>
      </CardHeader>
      <CardBody className="space-y-4">
        <div className="bg-default-100 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Selected Drink:</span>
            <span>
              {state.selectedDrink.name} - ₩
              {state.selectedDrink.price.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-semibold">Payment Method:</span>
            <span className="text-secondary">💳 Card Payment</span>
          </div>
        </div>

        <div className="text-center space-y-4">
          {state.dispensingDrink ? (
            <div className="space-y-4">
              <Spinner size="lg" color="success" />
              <p className="text-lg font-semibold text-success">
                Dispensing {state.selectedDrink?.name}...
              </p>
              <p className="text-sm text-default-600">
                Please wait while your drink is being prepared
              </p>
            </div>
          ) : state.cardPaymentProcessing ? (
            <div className="space-y-4">
              <Spinner size="lg" color="primary" />
              <p className="text-lg font-semibold">
                Processing Card Payment...
              </p>
              <p className="text-sm text-default-600">
                Please keep your card in place
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-6xl">💳</div>
              <p className="text-lg font-semibold">Ready for Card Payment</p>
              <p className="text-sm text-default-600">
                Tap your card or insert it into the reader
              </p>
              <Button
                color="primary"
                size="lg"
                className="w-full"
                onPress={() => onProcessCardPayment()}
                isDisabled={
                  state.transactionInProgress || state.dispensingDrink
                }
              >
                Process Card Payment
              </Button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="pt-4">
          <Button
            color="danger"
            variant="bordered"
            size="lg"
            className="w-full"
            onPress={onCancelTransaction}
            isDisabled={state.transactionInProgress || state.dispensingDrink}
          >
            Cancel Transaction
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
