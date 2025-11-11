import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Briefcase, TrendingUp, CheckCircle2 } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import FloatingShapes from "@/components/FloatingShapes";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

interface Slide {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  features: string[];
}

const slides: Slide[] = [
  {
    icon: CheckCircle2,
    title: "Every Great Business Starts with DO",
    description: "From Manual to Magical. Let AI DO the work for you.",
    features: [
      "AI-driven workforce optimization and scheduling",
      "Intelligent task automation and assignment",
      "Smart analytics and predictive insights",
    ],
  },
  {
    icon: Users,
    title: "Think Less. DO More",
    description: "Empowering every workforce, everywhere with intelligent coordination",
    features: [
      "Real-time attendance and availability tracking",
      "Automated roster management with DO Assist",
      "Seamless staff coordination and communication",
    ],
  },
  {
    icon: Briefcase,
    title: "Your Time, Your Terms, Your DO",
    description: "Work Smarter, Get Better with dynamic job marketplace",
    features: [
      "Flexible job matching for full-time and casual work",
      "Instant booking and transparent payments",
      "Build your talent pool and scale on demand",
    ],
  },
  {
    icon: TrendingUp,
    title: "Empowering the World to DO Better",
    description: "Just DO. See what DO can DO for you. DO together, grow together.",
    features: [
      "End-to-end workforce management in one platform",
      "AI-powered insights for better decision making",
      "Seamless integration from hiring to invoicing",
    ],
  },
];

export default function IntroSlides() {
  const navigate = useNavigate();
  const [hasSeenIntro, setHasSeenIntro] = useLocalStorage("hasSeenIntro", false);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const handleSkip = () => {
    setHasSeenIntro(true);
    navigate("/login");
  };

  const handleGetStarted = () => {
    setHasSeenIntro(true);
    navigate("/login");
  };

  const isLastSlide = current === slides.length - 1;

  return (
    <div className="relative h-screen w-full overflow-hidden bg-background">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-gradient" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),transparent_50%)]" />
      
      {/* Floating shapes */}
      <FloatingShapes />
      
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center p-6 md:p-8">
        <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Do Connect
        </div>
        {!isLastSlide && (
          <Button
            variant="ghost"
            onClick={handleSkip}
            className="text-muted-foreground hover:text-foreground"
          >
            Skip
          </Button>
        )}
      </div>

      <Carousel setApi={setApi} className="h-full">
        <CarouselContent className="h-full">
          {slides.map((slide, index) => {
            const Icon = slide.icon;
            return (
              <CarouselItem key={index} className="h-full">
                <div className="h-full flex items-center justify-center px-4 md:px-16">
                  <div className="w-full max-w-7xl">
                    <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
                      {/* Left side - Content */}
                      <div className="flex flex-col space-y-8 animate-fade-in">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm border border-primary/20">
                          <Icon className="w-12 h-12 text-primary" />
                        </div>
                        
                        <div className="space-y-4">
                          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight tracking-tight">
                            {slide.title}
                          </h1>
                          
                          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                            {slide.description}
                          </p>
                        </div>
                      </div>

                      {/* Right side - Features */}
                      <div className="flex flex-col space-y-6 animate-fade-in">
                        {slide.features.map((feature, idx) => (
                          <div 
                            key={idx}
                            className="group flex items-start gap-4 p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 transition-all duration-300 hover:bg-card/80 hover:border-primary/30 hover:shadow-lg hover:scale-[1.02]"
                            style={{ animationDelay: `${idx * 100}ms` }}
                          >
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center mt-1 group-hover:scale-110 transition-transform">
                              <div className="w-3 h-3 rounded-full bg-primary" />
                            </div>
                            <span className="text-lg text-foreground font-medium leading-relaxed">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        {/* Navigation */}
        <div className="absolute bottom-8 left-0 right-0 z-50">
          <div className="flex items-center justify-center gap-6 px-8">
            {/* Previous Button - Hide on first slide */}
            {current > 0 && (
              <Button
                variant="outline"
                size="lg"
                onClick={() => api?.scrollPrev()}
                className="bg-card/80 backdrop-blur-sm border-border/50 hover:bg-card text-base px-6"
              >
                Previous
              </Button>
            )}
            
            {/* Progress indicators */}
            <div className="flex gap-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => api?.scrollTo(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === current
                      ? "w-16 bg-gradient-to-r from-primary to-accent"
                      : "w-8 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Next / Get Started Button */}
            {isLastSlide ? (
              <Button
                size="lg"
                onClick={handleGetStarted}
                className="gap-2 text-base px-8 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={() => api?.scrollNext()}
                className="gap-2 text-base px-8 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              >
                Next
                <ArrowRight className="w-5 h-5" />
              </Button>
            )}
          </div>
        </div>
      </Carousel>
    </div>
  );
}
