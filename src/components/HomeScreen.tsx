import { Search, MapPin, Home, Share2, User, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

const vehicleTypes = [
  { id: "bike", label: "Bike", icon: BikeIcon },
  { id: "car", label: "Car", icon: CarIcon },
  { id: "truck", label: "Truck", icon: TruckIcon },
];

const recentPlaces = [
  { id: 1, name: "Greenfield Mall", distance: "1.2 km", price: "$2/hr" },
  { id: 2, name: "City Center Plaza", distance: "3.5 km", price: "$3/hr" },
];

function BikeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <ellipse cx="12" cy="28" rx="7" ry="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <ellipse cx="28" cy="28" rx="7" ry="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M12 28L20 14L28 28" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M20 14L26 14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="20" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <rect x="10" y="8" width="20" height="24" rx="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="13" y="11" width="14" height="6" rx="2" stroke="currentColor" strokeWidth="1" fill="none" />
      <circle cx="14" cy="27" r="2" fill="currentColor" opacity="0.6" />
      <circle cx="26" cy="27" r="2" fill="currentColor" opacity="0.6" />
      <line x1="14" y1="20" x2="26" y2="20" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
      <rect x="10" y="6" width="20" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="12" y="8" width="16" height="8" rx="2" stroke="currentColor" strokeWidth="1" fill="none" />
      <circle cx="14" cy="30" r="2" fill="currentColor" opacity="0.6" />
      <circle cx="26" cy="30" r="2" fill="currentColor" opacity="0.6" />
      <line x1="10" y1="18" x2="30" y2="18" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

interface HomeScreenProps {
  selectedVehicle: string;
  onSelectVehicle: (v: string) => void;
}

export default function HomeScreen({ selectedVehicle, onSelectVehicle }: HomeScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col min-h-screen bg-background px-5 pt-12 pb-24"
    >
      {/* Location */}
      <div className="flex items-center gap-2 mb-6">
        <MapPin size={16} className="text-primary" />
        <div>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Your Location</p>
          <p className="text-sm font-semibold text-foreground">San Francisco, CA</p>
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-2xl font-bold text-foreground leading-tight mb-5">
        Find Best<br />Parking Space
      </h1>

      {/* Search */}
      <div className="relative mb-8">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Find Parking Area..."
          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-card border border-border text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {/* Vehicle Type */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-foreground mb-3">Your Vehicle Type</h2>
        <div className="flex gap-3">
          {vehicleTypes.map((v) => {
            const Icon = v.icon;
            const isActive = selectedVehicle === v.id;
            return (
              <motion.button
                key={v.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectVehicle(v.id)}
                className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-2xl border-2 transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-lg"
                    : "bg-card text-foreground border-border hover:border-primary/30"
                }`}
              >
                <Icon />
                <span className="text-xs font-semibold">{v.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Recent Places */}
      <div>
        <h2 className="text-sm font-semibold text-foreground mb-3">Recent Place</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
          {recentPlaces.map((place) => (
            <div
              key={place.id}
              className="min-w-[160px] flex-shrink-0 bg-card rounded-2xl p-4 border border-border"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center mb-3">
                <MapPin size={18} className="text-primary" />
              </div>
              <p className="text-sm font-semibold text-foreground mb-1">{place.name}</p>
              <p className="text-xs text-muted-foreground">{place.distance} • {place.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-card border-t border-border px-6 py-3 flex items-center justify-between">
        <button className="flex flex-col items-center gap-1 text-primary">
          <Home size={20} />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-muted-foreground">
          <Search size={20} />
          <span className="text-[10px] font-medium">Search</span>
        </button>
        <button className="w-12 h-12 rounded-full bg-primary flex items-center justify-center -mt-4 shadow-lg">
          <ArrowUp size={20} className="text-primary-foreground" />
        </button>
        <button className="flex flex-col items-center gap-1 text-muted-foreground">
          <Share2 size={20} />
          <span className="text-[10px] font-medium">Share</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-muted-foreground">
          <User size={20} />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </motion.div>
  );
}
