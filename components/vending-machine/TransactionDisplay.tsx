"use client";

import React from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { useVendingMachineContext } from "@/context/VendingMachineContext";

interface TransactionDisplayProps {}

export function TransactionDisplay({}: TransactionDisplayProps) {
  const { state } = useVendingMachineContext();

  if (!state.lastTransaction) {
    return (
      <Card className="w-full">
        <CardHeader>
          <h2 className="text-xl font-bold">Transaction History</h2>
        </CardHeader>
        <CardBody>
          <p className="text-default-600 text-center py-8">
            No recent transactions
          </p>
        </CardBody>
      </Card>
    );
  }

  const { drink, paymentMethod, amountPaid, change, timestamp } =
    state.lastTransaction;

  return (
    <Card className="w-full">
      <CardHeader>
        <h2 className="text-xl font-bold">Last Transaction</h2>
      </CardHeader>
      <CardBody className="space-y-4">
        {/* Transaction Details */}
        <div className="bg-success-50 dark:bg-success-900/20 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-lg text-success">
              Transaction Complete!
            </h3>
            <Chip color="success" size="sm">
              {timestamp.toLocaleTimeString()}
            </Chip>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Drink:</span>
              <span className="font-semibold">
                {drink?.name} {drink?.image}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Payment Method:</span>
              <span className="font-semibold">
                {paymentMethod === "cash" ? "💵 Cash" : "💳 Card"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Amount Paid:</span>
              <span className="font-semibold">
                ₩{amountPaid.toLocaleString()}
              </span>
            </div>
            {change > 0 && (
              <div className="flex justify-between">
                <span>Change Returned:</span>
                <span className="font-semibold text-success">
                  ₩{change.toLocaleString()}
                </span>
              </div>
            )}
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
