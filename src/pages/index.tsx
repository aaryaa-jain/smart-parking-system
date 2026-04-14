import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import HomeScreen from "@/components/HomeScreen";
import FloorSelection from "@/components/FloorSelection";
import SlotSelection from "@/components/SlotSelection";

type Screen = "home" | "floor" | "slot";

const Index = () => {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedVehicle, setSelectedVehicle] = useState("car");

  const handleSelectVehicle = (v: string) => {
    setSelectedVehicle(v);
    setTimeout(() => setScreen("floor"), 300);
  };

  return (
    <div className="min-h-screen flex justify-center bg-muted">
      <div className="w-full max-w-[390px] relative overflow-hidden">
        <AnimatePresence mode="wait">
          {screen === "home" && (
            <HomeScreen
              key="home"
              selectedVehicle={selectedVehicle}
              onSelectVehicle={handleSelectVehicle}
            />
          )}
          {screen === "floor" && (
            <FloorSelection
              key="floor"
              onPark={() => setScreen("slot")}
              onBack={() => setScreen("home")}
            />
          )}
          {screen === "slot" && (
            <SlotSelection
              key="slot"
              onBack={() => setScreen("floor")}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Index;
