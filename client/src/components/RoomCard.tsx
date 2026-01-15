import { motion } from "framer-motion";
import { User, Cross, MapPin, Users, Calendar } from "lucide-react";
import type { RoomResponse } from "@shared/routes";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RoomEditor } from "./RoomEditor";
import { useState } from "react";

interface RoomCardProps {
  room: RoomResponse;
}

export function RoomCard({ room }: RoomCardProps) {
  const [open, setOpen] = useState(false);
  const isActive = room.status === "active";
  const isEmpty = room.status === "empty";

  // Formatter for display fields to handle potential empty strings
  const displayOrFallback = (val: string | null | undefined, fallback: string = "-") => 
    val && val.length > 0 ? val : fallback;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <motion.button
          layoutId={`room-${room.id}`}
          whileHover={{ scale: 1.01, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            "relative w-full h-full text-left overflow-hidden rounded-lg border transition-all duration-300 group outline-none focus:ring-2 focus:ring-primary/50",
            isActive 
              ? "bg-card border-border shadow-lg shadow-black/40 hover:border-primary/30" 
              : "bg-card/30 border-white/5 opacity-70 hover:opacity-100 hover:bg-card/50"
          )}
        >
          {/* Header Strip */}
          <div className={cn(
            "absolute top-0 left-0 right-0 h-1",
            isActive ? "bg-primary" : "bg-white/10"
          )} />

          <div className="p-4 md:p-5 h-full flex flex-col">
            {/* Room Number Badge */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <span className={cn(
                  "text-3xl font-serif font-bold tracking-tight",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}>
                  Room {room.roomNumber}
                </span>
                {isActive && room.religion && (
                  <span className="text-xs px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-muted-foreground">
                    {room.religion}
                  </span>
                )}
              </div>
              
              {!isActive && (
                <span className="text-xs uppercase tracking-widest text-muted-foreground/50 font-bold border border-white/5 px-2 py-1 rounded">
                  Available
                </span>
              )}
            </div>

            {isActive ? (
              <div className="flex-1 flex flex-col gap-4">
                {/* Deceased Info */}
                <div className="flex gap-4 items-start">
                  <div className="relative shrink-0 w-20 h-24 bg-black/40 rounded border border-white/10 overflow-hidden">
                    {room.deceasedPhotoUrl ? (
                      <img 
                        src={room.deceasedPhotoUrl} 
                        alt={room.deceasedName || "Deceased"} 
                        className="w-full h-full object-cover grayscale opacity-90"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                        <User className="w-8 h-8" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl font-bold text-foreground leading-tight truncate mb-1">
                      {displayOrFallback(room.deceasedName, "Unknown Name")}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                      <span>{displayOrFallback(room.deceasedGender)}</span>
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      <span>Age {room.deceasedAge ?? "?"}</span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-3.5 h-3.5 text-primary/70" />
                        <span className="text-muted-foreground text-xs uppercase tracking-wider">Valediction:</span>
                        <span className="text-primary font-medium">
                          {displayOrFallback(room.valedictionTime)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-3.5 h-3.5 text-muted-foreground/70" />
                        <span className="text-muted-foreground text-xs uppercase tracking-wider">Burial:</span>
                        <span className="text-foreground/90 truncate">
                          {displayOrFallback(room.burialPlace)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Info */}
                <div className="mt-auto pt-3 border-t border-white/5">
                  <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                    <span className="text-muted-foreground">Chief Mourner:</span>
                    <span className="font-medium text-foreground truncate">{displayOrFallback(room.chiefMourner)}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-muted-foreground/40 text-sm font-medium italic">
                  Select to assign room
                </p>
              </div>
            )}
          </div>
        </motion.button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-2xl bg-card border-border text-foreground">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif text-primary">
            Manage Room {room.roomNumber}
          </DialogTitle>
        </DialogHeader>
        <RoomEditor room={room} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
