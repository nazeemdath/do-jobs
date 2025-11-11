import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SlidersHorizontal, X } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

interface AssignmentFilters {
  date: string;
  location: string;
  category: string;
  contractValue: string;
  payType: string;
  sortBy: string;
  distance: string;
  duration: string;
  status: string;
  urgency: string;
}

interface AssignmentFilterBarProps {
  filters: AssignmentFilters;
  onFilterChange: (key: string, value: string) => void;
  onReset: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const AssignmentFilterBar = ({ filters, onFilterChange, onReset, open, onOpenChange }: AssignmentFilterBarProps) => {
  const activeFilterCount = Object.values(filters).filter(v => v !== "all").length;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="h-[85vh] overflow-y-auto">
        <SheetHeader className="flex flex-row items-center justify-between">
          <SheetTitle className="text-xl">Filters</SheetTitle>
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="ml-2">
              {activeFilterCount} active
            </Badge>
          )}
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Service Category */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Service Category</Label>
            <Select value={filters.category} onValueChange={(value) => onFilterChange("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="cleaning">Cleaning Services</SelectItem>
                <SelectItem value="pest-control">Pest Control</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="security">Security</SelectItem>
                <SelectItem value="landscaping">Landscaping</SelectItem>
                <SelectItem value="hvac">HVAC</SelectItem>
                <SelectItem value="plumbing">Plumbing</SelectItem>
                <SelectItem value="electrical">Electrical</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Contract Value Range */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Contract Value</Label>
            <RadioGroup value={filters.contractValue} onValueChange={(value) => onFilterChange("contractValue", value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="value-all" />
                <Label htmlFor="value-all" className="font-normal cursor-pointer">All Values</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="5000-20000" id="value-5k-20k" />
                <Label htmlFor="value-5k-20k" className="font-normal cursor-pointer">$5,000 - $20,000</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="20000-50000" id="value-20k-50k" />
                <Label htmlFor="value-20k-50k" className="font-normal cursor-pointer">$20,000 - $50,000</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="50000-100000" id="value-50k-100k" />
                <Label htmlFor="value-50k-100k" className="font-normal cursor-pointer">$50,000 - $100,000</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="100000+" id="value-100k-plus" />
                <Label htmlFor="value-100k-plus" className="font-normal cursor-pointer">$100,000+</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          {/* Payment Type */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Payment Type</Label>
            <RadioGroup value={filters.payType} onValueChange={(value) => onFilterChange("payType", value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="pay-all" />
                <Label htmlFor="pay-all" className="font-normal cursor-pointer">All Types</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fixed" id="pay-fixed" />
                <Label htmlFor="pay-fixed" className="font-normal cursor-pointer">Fixed Price</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="hourly" id="pay-hourly" />
                <Label htmlFor="pay-hourly" className="font-normal cursor-pointer">Hourly Rate</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="per_unit" id="pay-unit" />
                <Label htmlFor="pay-unit" className="font-normal cursor-pointer">Per Unit</Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          {/* Contract Duration */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Duration</Label>
            <Select value={filters.duration} onValueChange={(value) => onFilterChange("duration", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Durations</SelectItem>
                <SelectItem value="one-time">One-time Project</SelectItem>
                <SelectItem value="3-months">Up to 3 months</SelectItem>
                <SelectItem value="6-months">3-6 months</SelectItem>
                <SelectItem value="12-months">6-12 months</SelectItem>
                <SelectItem value="12-months+">12+ months</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Location & Distance */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Location</Label>
            <Select value={filters.location} onValueChange={(value) => onFilterChange("location", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="central">Central</SelectItem>
                <SelectItem value="north">North</SelectItem>
                <SelectItem value="south">South</SelectItem>
                <SelectItem value="east">East</SelectItem>
                <SelectItem value="west">West</SelectItem>
              </SelectContent>
            </Select>

            <Label className="text-sm font-semibold">Distance</Label>
            <Select value={filters.distance} onValueChange={(value) => onFilterChange("distance", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select distance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Distance</SelectItem>
                <SelectItem value="5km">Within 5 km</SelectItem>
                <SelectItem value="10km">Within 10 km</SelectItem>
                <SelectItem value="25km">Within 25 km</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Status & Urgency */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Contract Status</Label>
            <Select value={filters.status} onValueChange={(value) => onFilterChange("status", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold">Urgency</Label>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="urgent"
                checked={filters.urgency === "urgent"}
                onCheckedChange={(checked) => onFilterChange("urgency", checked ? "urgent" : "all")}
              />
              <Label htmlFor="urgent" className="font-normal cursor-pointer">
                Show only urgent contracts
              </Label>
            </div>
          </div>

          <Separator />

          {/* Sort By */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Sort By</Label>
            <Select value={filters.sortBy} onValueChange={(value) => onFilterChange("sortBy", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select sorting" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Default</SelectItem>
                <SelectItem value="value-high">Contract Value: High to Low</SelectItem>
                <SelectItem value="value-low">Contract Value: Low to High</SelectItem>
                <SelectItem value="date-new">Start Date: Nearest First</SelectItem>
                <SelectItem value="date-far">Start Date: Furthest First</SelectItem>
                <SelectItem value="distance">Distance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="sticky bottom-0 left-0 right-0 bg-background pt-4 pb-4 mt-6 flex gap-3 border-t">
          <Button variant="outline" className="flex-1" onClick={onReset}>
            <X className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button className="flex-1" onClick={() => onOpenChange?.(false)}>
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default AssignmentFilterBar;
