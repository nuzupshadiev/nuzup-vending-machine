"use client";

import React from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { useVendingMachineContext } from "@/context/VendingMachineContext";
import { PaymentMethod } from "@/types/vending-machine";

interface PaymentMethodSelectorProps {
  onSelectPaymentMethod: (method: PaymentMethod) => void;
}

export function PaymentMethodSelector({
  onSelectPaymentMethod,
}: PaymentMethodSelectorProps) {
  const { state } = useVendingMachineContext();

  if (!state.selectedDrink || state.paymentMethod) {
    return null;
  }

  return (
    <Card className="w-full shadow-lg border-2 border-default-200">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between w-full">
          <div>
            <h2 className="text-2xl font-bold text-primary">
              💳 Choose Payment Method
            </h2>
            <p className="text-sm text-default-600 mt-1">
              Select how you'd like to pay for your {state.selectedDrink.name}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardBody className="pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Cash Payment Option */}
          <Card
            className={`group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
              state.paymentMethod === "cash"
                ? "ring-3 ring-primary shadow-2xl bg-primary-50 dark:bg-primary-900/20"
                : "hover:bg-default-50 dark:hover:bg-default-100/50"
            }`}
            isPressable
            onPress={() => onSelectPaymentMethod("cash")}
          >
            <CardBody className="text-center p-8 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-primary-100 dark:bg-primary-800 rounded-full -translate-y-10 translate-x-10 opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-primary-200 dark:bg-primary-700 rounded-full translate-y-8 -translate-x-8 opacity-30"></div>

              <div className="relative z-10">
                <div className="text-6xl mb-4 animate-pulse">💵</div>
                <h3 className="font-bold text-xl mb-2 text-primary">
                  Cash Payment
                </h3>
                <p className="text-sm text-default-600 mb-4">
                  Insert coins and bills into the machine
                </p>

                {/* Cash Denominations */}
                <div className="space-y-2 mb-4">
                  <p className="text-xs font-semibold text-default-500 uppercase tracking-wide">
                    Accepted Denominations
                  </p>
                  <div className="flex flex-wrap justify-center gap-1">
                    {state.cashDenominations.map((denom) => (
                      <Chip
                        key={denom.value}
                        size="sm"
                        color="primary"
                        variant="flat"
                        className="text-xs font-mono"
                      >
                        ₩{denom.value.toLocaleString()}
                      </Chip>
                    ))}
                  </div>
                </div>

                {/* Selection Indicator */}
                {state.paymentMethod === "cash" && (
                  <div className="absolute top-4 right-4">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>

          {/* Card Payment Option */}
          <Card
            className={`group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
              state.paymentMethod === "card"
                ? "ring-3 ring-secondary shadow-2xl bg-secondary-50 dark:bg-secondary-900/20"
                : "hover:bg-default-50 dark:hover:bg-default-100/50"
            }`}
            isPressable
            onPress={() => onSelectPaymentMethod("card")}
          >
            <CardBody className="text-center p-8 relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-secondary-100 dark:bg-secondary-800 rounded-full -translate-y-10 translate-x-10 opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 bg-secondary-200 dark:bg-secondary-700 rounded-full translate-y-8 -translate-x-8 opacity-30"></div>

              <div className="relative z-10">
                <div className="text-6xl mb-4 animate-pulse">💳</div>
                <h3 className="font-bold text-xl mb-2 text-secondary">
                  Card Payment
                </h3>
                <p className="text-sm text-default-600 mb-4">
                  Tap your card or insert it into the reader
                </p>

                {/* Payment Features */}
                <div className="space-y-2 mb-4">
                  <p className="text-xs font-semibold text-default-500 uppercase tracking-wide">
                    Payment Features
                  </p>
                  <div className="flex flex-wrap justify-center gap-1">
                    <Chip
                      size="sm"
                      color="secondary"
                      variant="flat"
                      className="text-xs"
                    >
                      Contactless
                    </Chip>
                    <Chip
                      size="sm"
                      color="secondary"
                      variant="flat"
                      className="text-xs"
                    >
                      Secure
                    </Chip>
                    <Chip
                      size="sm"
                      color="secondary"
                      variant="flat"
                      className="text-xs"
                    >
                      Fast
                    </Chip>
                  </div>
                </div>

                {/* Selection Indicator */}
                {state.paymentMethod === "card" && (
                  <div className="absolute top-4 right-4">
                    <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>
        </div>
      </CardBody>
    </Card>
  );
}
