import { VendingMachineProvider } from "@/context/VendingMachineContext";
import { VendingMachine } from "@/components/vending-machine/VendingMachine";

export default function Home() {
  return (
    <VendingMachineProvider>
      <VendingMachine />
    </VendingMachineProvider>
  );
}
