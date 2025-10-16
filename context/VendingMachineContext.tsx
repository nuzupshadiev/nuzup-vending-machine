"use client";

import React, { createContext, useContext, useReducer, ReactNode } from "react";
import {
  VendingMachineState,
  VendingMachineAction,
  VendingMachineContextType,
} from "@/types/vending-machine";
import {
  vendingMachineReducer,
  initialVendingMachineState,
} from "@/hooks/useVendingMachine";

const VendingMachineContext = createContext<
  VendingMachineContextType | undefined
>(undefined);

export function VendingMachineProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    vendingMachineReducer,
    initialVendingMachineState
  );

  return (
    <VendingMachineContext.Provider value={{ state, dispatch }}>
      {children}
    </VendingMachineContext.Provider>
  );
}

export function useVendingMachineContext() {
  const context = useContext(VendingMachineContext);
  if (context === undefined) {
    throw new Error(
      "useVendingMachineContext must be used within a VendingMachineProvider"
    );
  }
  return context;
}
