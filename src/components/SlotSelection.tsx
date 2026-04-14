import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const ranges = ["0–20", "21–40", "41–60", "61–80", "81–100"];

interface Slot {
  id: string;
  occupied: boolean;
}

const slots: Slot[] = [
  { id: "F2-21", occupied: true },
  { id: "F2-22", occupied: true },
  { id: "F2-23", occupied: false },
  { id: "F2-24", occupied: true },
  { id: "F2-25", occupied: false },
  { id: "F2-26", occupied: true },
  { id: "F2-27", occupied: false },
  { id: "F2-28", occupied: false },
];

interface SlotSelectionProps {
  onBack: () => void;
}

function TopViewCar() {
  return (
    <svg width="24" height="38" viewBox="0 0 24 38" fill="none">
      {/* Body */}
      <rect x="3" y="2" width="18" height="34" rx="5" fill="white" opacity="0.85" />
      {/* Windshield */}
      <rect x="5" y="5" width="14" height="7" rx="3" fill="white" opacity="0.3" />
      {/* Rear window */}
      <rect x="5" y="26" width="14" height="6" rx="3" fill="white" opacity="0.3" />
      {/* Side mirrors */}
      <rect x="0" y="9" width="3" height="5" rx="1.5" fill="white" opacity="0.7" />
      <rect x="21" y="9" width="3" height="5" rx="1.5" fill="white" opacity="0.7" />
      {/* Front bumper */}
      <rect x="6" y="1" width="12" height="2" rx="1" fill="white" opacity="0.4" />
      {/* Rear bumper */}
      <rect x="6" y="35" width="12" height="2" rx="1" fill="white" opacity="0.4" />
    </svg>
  );
}

export default function SlotSelection({ onBack }: SlotSelectionProps) {
  const [activeRange, setActiveRange] = useState("21–40");
  const [selectedSlot, setSelectedSlot] = useState("F2-23");

  const leftSlots = slots.filter((_, i) => i % 2 === 0);
  const rightSlots = slots.filter((_, i) => i % 2 === 1);
  const freeCount = slots.filter((s) => !s.occupied).length;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col min-h-screen parking-bg-gradient px-5 pt-12 pb-8"
    >
      {/* Header */}
      <div className="flex items-center mb-6">
        <button onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h1 className="flex-1 text-center text-primary-foreground font-bold text-lg">Choose Slot</h1>
        <div className="w-6" />
      </div>

      {/* Range Tabs */}
      <div className="flex gap-1 mb-6 overflow-x-auto pb-1">
        {ranges.map((r) => (
          <button
            key={r}
            onClick={() => setActiveRange(r)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              activeRange === r
                ? "bg-primary-foreground text-primary"
                : "text-primary-foreground/50"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Entrance */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="h-px flex-1 bg-primary-foreground/20" />
        <span className="text-[10px] uppercase tracking-widest text-primary-foreground/50 font-semibold">Entrance ↓</span>
        <div className="h-px flex-1 bg-primary-foreground/20" />
      </div>

      {/* Parking Layout */}
      <div className="flex-1 relative flex">
        {/* Left column */}
        <div className="flex-1 flex flex-col gap-2">
          {leftSlots.map((slot) => (
            <SlotCell
              key={slot.id}
              slot={slot}
              selected={selectedSlot === slot.id}
              onSelect={() => !slot.occupied && setSelectedSlot(slot.id)}
            />
          ))}
        </div>

        {/* Center lane */}
        <div className="w-12 flex items-stretch justify-center">
          <div className="border-l border-dashed border-primary-foreground/20 h-full" />
        </div>

        {/* Right column */}
        <div className="flex-1 flex flex-col gap-2">
          {rightSlots.map((slot) => (
            <SlotCell
              key={slot.id}
              slot={slot}
              selected={selectedSlot === slot.id}
              onSelect={() => !slot.occupied && setSelectedSlot(slot.id)}
            />
          ))}
        </div>

        {/* Free slots label */}
        <div className="absolute -right-2 top-1/2 -translate-y-1/2">
          <span
            className="text-[9px] uppercase tracking-[0.2em] text-primary-foreground/30 font-bold"
            style={{ writingMode: "vertical-rl" }}
          >
            {freeCount} SLOTS FREE
          </span>
        </div>
      </div>

      {/* Continue Button */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        className="w-full py-4 rounded-2xl bg-primary-foreground text-primary text-base font-bold shadow-lg mt-6"
      >
        Continue
      </motion.button>
    </motion.div>
  );
}

function SlotCell({
  slot,
  selected,
  onSelect,
}: {
  slot: Slot;
  selected: boolean;
  onSelect: () => void;
}) {
  if (slot.occupied) {
    return (
      <div className="relative h-24 rounded-xl bg-primary-foreground/8 flex items-center justify-center">
        <TopViewCar />
        <span className="absolute bottom-1.5 text-[9px] text-primary-foreground/25 font-medium">{slot.id}</span>
      </div>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onSelect}
      className={`relative h-24 rounded-xl flex items-center justify-center transition-all duration-200 ${
        selected
          ? "border-2 border-primary-foreground bg-primary-foreground/10 shadow-[0_0_15px_rgba(255,255,255,0.15)]"
          : "border border-dashed border-primary-foreground/25"
      }`}
    >
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-8 h-8 rounded-full bg-primary-foreground flex items-center justify-center"
        >
          <Check size={16} className="text-primary" />
        </motion.div>
      )}
      <span className={`absolute bottom-1.5 text-[9px] font-medium ${selected ? "text-primary-foreground" : "text-primary-foreground/40"}`}>
        {slot.id}
      </span>
    </motion.button>
  );
}
