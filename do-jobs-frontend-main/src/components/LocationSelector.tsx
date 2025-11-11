import { useState, useEffect } from "react";
import { MapPin, Crosshair, ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface LocationSelectorProps {
  onLocationChange?: (location: string) => void;
}

const LocationSelector = ({ onLocationChange }: LocationSelectorProps) => {
  const [currentLocation, setCurrentLocation] = useState<string | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [open, setOpen] = useState(false);

  const locations = [
    { value: "current", label: "Use Current Location", icon: Crosshair },
    { value: "downtown", label: "Downtown", distance: "2.5 km" },
    { value: "industrial", label: "Industrial Area", distance: "5.1 km" },
    { value: "suburban", label: "Suburban", distance: "8.3 km" },
    { value: "eastside", label: "Eastside", distance: "6.7 km" },
    { value: "westside", label: "Westside", distance: "7.2 km" },
    { value: "northside", label: "Northside", distance: "9.1 km" },
    { value: "southside", label: "Southside", distance: "4.8 km" },
  ];

  // Get phone location on mount
  useEffect(() => {
    detectLocation();
  }, []);

  const detectLocation = async () => {
    setIsDetecting(true);
    
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      setCurrentLocation("Downtown"); // Fallback
      setIsDetecting(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // In a real app, you would reverse geocode these coordinates
        const { latitude, longitude } = position.coords;
        console.log("Location detected:", latitude, longitude);
        
        // Simulate getting address from coordinates
        const detectedLocation = "Current Location";
        setCurrentLocation(detectedLocation);
        onLocationChange?.(detectedLocation);
        toast.success("Location detected", {
          description: "Using your current location"
        });
        setIsDetecting(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        setCurrentLocation("Downtown"); // Fallback
        onLocationChange?.("Downtown");
        
        if (error.code === error.PERMISSION_DENIED) {
          toast.error("Location access denied", {
            description: "Please enable location in your browser settings"
          });
        } else {
          toast.error("Could not detect location", {
            description: "Using default location"
          });
        }
        setIsDetecting(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );
  };

  const handleLocationSelect = (location: string) => {
    if (location === "current") {
      detectLocation();
    } else {
      setCurrentLocation(location);
      onLocationChange?.(location);
      toast.success("Location updated", {
        description: `Now showing jobs near ${location}`
      });
    }
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="h-11 px-3 justify-start gap-2 hover:bg-accent/50 rounded-xl"
        >
          <MapPin className="h-4 w-4 text-primary" />
          <div className="flex items-center gap-1.5 flex-1">
            <span className="text-sm font-medium truncate">
              {isDetecting ? "Detecting..." : currentLocation || "Select Location"}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          </div>
        </Button>
      </SheetTrigger>
      
      <SheetContent side="bottom" className="h-[70vh] rounded-t-3xl">
        <SheetHeader>
          <SheetTitle>Select Location</SheetTitle>
        </SheetHeader>
        
        <div className="mt-6 space-y-2 overflow-y-auto max-h-[calc(70vh-100px)]">
          {locations.map((location) => (
            <button
              key={location.value}
              onClick={() => handleLocationSelect(location.label)}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-xl transition-all border-2",
                currentLocation === location.label
                  ? "bg-primary/10 border-primary"
                  : "bg-muted/50 border-transparent hover:bg-muted"
              )}
            >
              <div className="flex items-center gap-3">
                {location.icon ? (
                  <location.icon className="h-5 w-5 text-primary" />
                ) : (
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                )}
                <div className="text-left">
                  <p className="font-medium">{location.label}</p>
                  {location.distance && (
                    <p className="text-xs text-muted-foreground">
                      {location.distance} away
                    </p>
                  )}
                </div>
              </div>
              {currentLocation === location.label && (
                <Check className="h-5 w-5 text-primary" />
              )}
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default LocationSelector;
