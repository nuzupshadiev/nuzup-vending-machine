"use client";

import React from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { useVendingMachineContext } from "@/context/VendingMachineContext";
import { Drink } from "@/types/vending-machine";

interface DrinkSelectorProps {
  onSelectDrink: (drink: Drink) => void;
}

export function DrinkSelector({ onSelectDrink }: DrinkSelectorProps) {
  const { state } = useVendingMachineContext();

  return (
    <Card className="w-full shadow-lg border-2 border-default-200">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between w-full">
          <div>
            <h2 className="text-2xl font-bold text-primary">
              🥤 Select Your Drink
            </h2>
            <p className="text-sm text-default-600 mt-1">
              Choose from our refreshing beverage selection
            </p>
          </div>
        </div>
      </CardHeader>
      <CardBody className="pt-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {state.drinks.map((drink) => (
            <Card
              key={drink.id}
              className={`group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${
                state.selectedDrink?.id === drink.id
                  ? "ring-3 ring-primary shadow-2xl bg-primary-50 dark:bg-primary-900/20"
                  : "hover:bg-default-50 dark:hover:bg-default-100/50"
              } ${drink.stock === 0 || state.dispensingDrink ? "opacity-50 cursor-not-allowed" : ""}`}
              isPressable={drink.stock > 0 && !state.dispensingDrink}
              onPress={() =>
                drink.stock > 0 &&
                !state.dispensingDrink &&
                onSelectDrink(drink)
              }
            >
              <CardBody className="text-center p-6 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-primary-100 dark:bg-primary-800 rounded-full -translate-y-8 translate-x-8 opacity-20"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 bg-primary-200 dark:bg-primary-700 rounded-full translate-y-6 -translate-x-6 opacity-30"></div>

                <div className="relative z-10">
                  <div className="text-5xl mb-3 animate-pulse">
                    {drink.image}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{drink.name}</h3>
                  <p className="text-primary font-bold text-xl mb-3">
                    ₩{drink.price.toLocaleString()}
                  </p>

                  {/* Stock Status */}
                  <Chip
                    size="sm"
                    color={drink.stock > 0 ? "success" : "danger"}
                    variant="flat"
                    className="mb-2"
                  >
                    {drink.stock > 0
                      ? `${drink.stock} available`
                      : "Out of Stock"}
                  </Chip>

                  {/* Selection Indicator */}
                  {state.selectedDrink?.id === drink.id && (
                    <div className="absolute top-3 right-3">
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">✓</span>
                      </div>
                    </div>
                  )}

                  {/* Out of Stock Overlay */}
                  {drink.stock === 0 && (
                    <div className="absolute inset-0 bg-danger-100 dark:bg-danger-900/20 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-danger text-2xl mb-1">❌</div>
                        <p className="text-danger font-semibold text-sm">
                          Out of Stock
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
