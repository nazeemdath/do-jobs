import React from "react";
import { Sparkles, Bug, Wrench, Shield, Flower, Wind, Droplet, Zap, HelpCircle, LucideIcon } from "lucide-react";
import { ServiceCategory } from "@/types/assignment";

interface ServiceCategoryIconProps {
  category: ServiceCategory;
  className?: string;
}

const categoryIconMap: Record<ServiceCategory, LucideIcon> = {
  cleaning: Sparkles,
  "pest-control": Bug,
  maintenance: Wrench,
  security: Shield,
  landscaping: Flower,
  hvac: Wind,
  plumbing: Droplet,
  electrical: Zap,
  other: HelpCircle,
};

export const ServiceCategoryIcon: React.FC<ServiceCategoryIconProps> = ({
  category,
  className,
}) => {
  const Icon = categoryIconMap[category];
  return <Icon className={className} />;
};
