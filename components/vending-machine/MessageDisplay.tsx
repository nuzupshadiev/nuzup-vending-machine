"use client";

import React from "react";
import { Alert } from "@heroui/alert";
import { Button } from "@heroui/button";
import { useVendingMachineContext } from "@/context/VendingMachineContext";

interface MessageDisplayProps {
  onClearMessages: () => void;
}

export function MessageDisplay({ onClearMessages }: MessageDisplayProps) {
  const { state } = useVendingMachineContext();

  if (!state.error && !state.success) {
    return null;
  }

  return (
    <div className="w-full space-y-2">
      {state.error && (
        <Alert color="danger" title="Error" description={state.error}>
          <Button size="sm" variant="light" onPress={onClearMessages}>
            Dismiss
          </Button>
        </Alert>
      )}

      {state.success && (
        <Alert color="success" title="Success" description={state.success}>
          <Button size="sm" variant="light" onPress={onClearMessages}>
            Dismiss
          </Button>
        </Alert>
      )}
    </div>
  );
}
