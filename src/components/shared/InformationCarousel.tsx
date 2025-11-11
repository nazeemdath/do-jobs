import { useState, useEffect } from "react";
import { Award, Star, Target, Gift, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Poster {
  title: string;
  description: string;
  gradient: string;
  icon: React.ComponentType<{ className?: string }>;
}

const informationPosters: Poster[] = [
  {
    title: "Boost Your Career Growth!",
    description: "Access exclusive training programs",
    gradient: "from-[hsl(200,95%,50%)] via-[hsl(220,95%,55%)] to-[hsl(240,95%,60%)]",
    icon: TrendingUp,
  },
  {
    title: "Earn Premium Rewards!",
    description: "Get bonuses for outstanding performance",
    gradient: "from-primary via-[hsl(340,95%,60%)] to-[hsl(330,95%,65%)]",
    icon: Award,
  },
  {
    title: "Join Top Rated Teams!",
    description: "Work with the best employers in the industry",
    gradient: "from-[hsl(270,95%,60%)] via-[hsl(280,95%,55%)] to-[hsl(290,95%,60%)]",
    icon: Star,
  },
  {
    title: "Achieve Your Goals!",
    description: "Track your progress and milestones",
    gradient: "from-[hsl(150,95%,45%)] via-[hsl(160,95%,50%)] to-[hsl(170,95%,55%)]",
    icon: Target,
  },
  {
    title: "Exclusive Member Benefits!",
    description: "Special perks and priority access to shifts",
    gradient: "from-[hsl(30,95%,55%)] via-[hsl(20,95%,60%)] to-[hsl(10,95%,65%)]",
    icon: Gift,
  },
];

interface InformationCarouselProps {
  autoPlayInterval?: number;
}

/**
 * Reusable information poster carousel component
 * Features: Auto-play, manual navigation, smooth transitions
 */
export function InformationCarousel({ autoPlayInterval = 5000 }: InformationCarouselProps) {
  const [currentPoster, setCurrentPoster] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPoster((prev) => (prev + 1) % informationPosters.length);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [autoPlayInterval]);

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-lg" role="region" aria-label="Information carousel">
      <div 
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentPoster * 100}%)` }}
      >
        {informationPosters.map((poster, index) => {
          const IconComponent = poster.icon;
          return (
            <div 
              key={index}
              className={`min-w-full relative overflow-hidden rounded-2xl bg-gradient-to-r ${poster.gradient} p-8`}
              aria-hidden={index !== currentPoster}
            >
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-primary-foreground mb-2">
                  {poster.title}
                </h2>
                <p className="text-primary-foreground/90 mb-6 text-lg">
                  {poster.description}
                </p>
                <Button 
                  variant="secondary" 
                  size="lg"
                  className="bg-card hover:bg-card/90 text-card-foreground font-semibold"
                  aria-label={`Learn more about ${poster.title}`}
                >
                  Learn more
                </Button>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2 flex gap-4 opacity-30" aria-hidden="true">
                <div className="h-16 w-16 rounded-full bg-primary-foreground/40" />
                <div className="h-16 w-16 rounded-full bg-primary-foreground/40" />
                <div className="h-16 w-16 rounded-full bg-primary-foreground" />
              </div>
              <div className="absolute right-32 top-8 opacity-20" aria-hidden="true">
                <IconComponent className="h-24 w-24 text-primary-foreground" />
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Carousel Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20" role="tablist" aria-label="Carousel navigation">
        {informationPosters.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPoster(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentPoster 
                ? "w-8 bg-primary-foreground" 
                : "w-2 bg-primary-foreground/50 hover:bg-primary-foreground/75"
            }`}
            role="tab"
            aria-label={`Go to slide ${index + 1}`}
            aria-selected={index === currentPoster}
          />
        ))}
      </div>
    </div>
  );
}
