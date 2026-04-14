import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import carTopView from "@/assets/car-topview.png";

const floors = [
  { id: 1, label: "Floor 1", status: "Full", free: 0, total: 24 },
  { id: 2, label: "Floor 2", status: "Available", free: 12, total: 24 },
  { id: 3, label: "Floor 3", status: "Available", free: 5, total: 18 },
];

interface FloorSelectionProps {
  onPark: () => void;
  onBack: () => void;
}

export default function FloorSelection({ onPark, onBack }: FloorSelectionProps) {
  const [activeFloor, setActiveFloor] = useState(2);

  const currentFloor = floors.find((f) => f.id === activeFloor)!;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col min-h-screen parking-bg-gradient px-5 pt-12 pb-8"
    >
      {/* Back */}
      <button onClick={onBack} className="self-start mb-6">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Floor Tabs */}
      <div className="flex gap-2 mb-12">
        {floors.map((floor) => (
          <button
            key={floor.id}
            onClick={() => setActiveFloor(floor.id)}
            className={`flex-1 py-3 px-2 rounded-2xl text-center transition-all duration-300 ${
              activeFloor === floor.id
                ? "bg-primary-foreground shadow-lg"
                : "bg-transparent border border-primary-foreground/20"
            }`}
          >
            <p className={`text-sm font-bold ${activeFloor === floor.id ? "text-primary" : "text-primary-foreground"}`}>
              {floor.label}
            </p>
            <p
              className={`text-[10px] font-medium mt-0.5 ${
                activeFloor === floor.id
                  ? floor.status === "Full" ? "text-destructive" : "text-primary"
                  : "text-primary-foreground/60"
              }`}
            >
              {floor.status}
            </p>
            <p
              className={`text-[8px] mt-0.5 ${
                activeFloor === floor.id ? "text-primary/60" : "text-primary-foreground/40"
              }`}
            >
              {floor.free} / {floor.total} slots
            </p>
          </button>
        ))}
      </div>

      {/* Car with Radar */}
      <div className="flex-1 flex items-center justify-center relative">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border border-primary-foreground/10"
            style={{
              width: `${120 + i * 80}px`,
              height: `${120 + i * 80}px`,
              animation: `radar-pulse 2.5s ease-out infinite`,
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}

        <motion.img
          key={activeFloor}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          src={carTopView}
          alt="Car top view"
          className="w-44 h-44 object-contain relative z-10 drop-shadow-2xl"
        />
      </div>

      {/* Status */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFloor}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="text-center mb-6"
        >
          {currentFloor.status === "Full" ? (
            <p className="text-primary-foreground/70 text-sm font-medium">This floor is currently full</p>
          ) : (
            <>
              <p className="text-primary-foreground text-3xl font-extrabold">{currentFloor.free} Free Slots</p>
              <p className="text-primary-foreground/50 text-sm mt-1">out of {currentFloor.total} total</p>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Park Button */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={currentFloor.status !== "Full" ? onPark : undefined}
        className={`w-full py-4 rounded-2xl text-base font-bold transition-all ${
          currentFloor.status === "Full"
            ? "bg-primary-foreground/20 text-primary-foreground/40 cursor-not-allowed"
            : "bg-primary-foreground text-primary shadow-lg"
        }`}
      >
        Let's Park
      </motion.button>
    </motion.div>
  );
}
