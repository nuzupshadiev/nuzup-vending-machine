"use client";

import React from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";
import { Spinner } from "@heroui/spinner";
import { useVendingMachineContext } from "@/context/VendingMachineContext";

interface CashPaymentPanelProps {
  onInsertCash: (amount: number) => void;
  onCancelTransaction: () => void;
}

export function CashPaymentPanel({
  onInsertCash,
  onCancelTransaction,
}: CashPaymentPanelProps) {
  const { state } = useVendingMachineContext();

  if (state.paymentMethod !== "cash" || !state.selectedDrink) {
    return null;
  }

  const cashDenominations = state.cashDenominations.map((denom) => denom.value);
  const remainingAmount = state.selectedDrink.price - state.insertedCash;
  const isPaymentComplete = state.insertedCash >= state.selectedDrink.price;

  return (
    <Card className="w-full">
      <CardHeader>
        <h2 className="text-xl font-bold">Cash Payment</h2>
      </CardHeader>
      <CardBody className="space-y-4">
        {/* Payment Status */}
        <div className="bg-default-100 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Selected Drink:</span>
            <span>
              {state.selectedDrink.name} - ₩
              {state.selectedDrink.price.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Inserted Amount:</span>
            <span className="text-primary font-bold">
              ₩{state.insertedCash.toLocaleString()}
            </span>
          </div>
          <Divider className="my-2" />
          <div className="flex justify-between items-center">
            <span className="font-semibold">
              {isPaymentComplete ? "Change:" : "Remaining:"}
            </span>
            <span
              className={`font-bold ${isPaymentComplete ? "text-success" : "text-warning"}`}
            >
              ₩{Math.abs(remainingAmount).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Cash Denominations */}
        <div>
          <h3 className="font-semibold mb-3">Insert Cash</h3>
          {state.dispensingDrink ? (
            <div className="text-center space-y-4 py-8">
              <Spinner size="lg" color="success" />
              <p className="text-lg font-semibold text-success">
                Dispensing {state.selectedDrink?.name}...
              </p>
              <p className="text-sm text-default-600">
                Please wait while your drink is being prepared
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {cashDenominations.map((denomination) => (
                <Button
                  key={denomination}
                  color="primary"
                  variant="bordered"
                  size="sm"
                  className="h-12"
                  onPress={() => onInsertCash(denomination)}
                  isDisabled={
                    state.transactionInProgress || state.dispensingDrink
                  }
                >
                  ₩{denomination.toLocaleString()}
                </Button>
              ))}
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

        {/* Machine Cash Status */}
        <Divider />
        <div>
          <h3 className="font-semibold mb-2">Machine Cash Status</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {state.cashDenominations.map((denom) => (
              <Chip
                key={denom.value}
                size="sm"
                color={denom.count > 0 ? "success" : "danger"}
                variant="flat"
              >
                ₩{denom.value}: {denom.count}
              </Chip>
            ))}
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
