import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, Search, Wallet, Calendar, X } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import IntroSlide from "./IntroSlide";
import { 
  WelcomeVisual, 
  SearchJobsVisual, 
  EarnRewardsVisual, 
  TrackProgressVisual 
} from "./AnimatedVisuals";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { storage } from "@/lib/storage";

const slides = [
  {
    icon: Sparkles,
    title: "Welcome to DO",
    description: "Your gateway to flexible work opportunities. Find, apply, and earn on your schedule.",
    gradientClass: "bg-gradient-to-br from-primary via-accent to-primary",
    visualElement: <WelcomeVisual />,
  },
  {
    icon: Search,
    title: "Stop Searching, Start Working",
    description: "Thousands of verified jobs appear instantly. No more endless scrolling—just opportunities that match you.",
    gradientClass: "bg-gradient-to-br from-blue-500 via-cyan-500 to-blue-600",
    visualElement: <SearchJobsVisual />,
  },
  {
    icon: Wallet,
    title: "DO More. Earn More",
    description: "Fast payouts, loyalty points, and exclusive perks. Watch your earnings grow with every shift you complete.",
    gradientClass: "bg-gradient-to-br from-orange-500 via-pink-500 to-orange-600",
    visualElement: <EarnRewardsVisual />,
  },
  {
    icon: Calendar,
    title: "Track Your DOings",
    description: "Monitor hours, earnings, ratings, and growth. Your complete work journey in one beautiful dashboard.",
    gradientClass: "bg-gradient-to-br from-green-500 via-teal-500 to-green-600",
    visualElement: <TrackProgressVisual />,
  },
];

const IntroSlides = () => {
  const navigate = useNavigate();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const handleComplete = () => {
    storage.markIntroCompleted();
    navigate("/");
  };

  const handleSkip = () => {
    storage.markIntroCompleted();
    navigate("/");
  };

  // Update current slide when carousel changes
  useEffect(() => {
    if (!api) return;

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const isLastSlide = current === slides.length - 1;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Skip Button with Animation */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-6 right-6 z-50"
      >
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSkip}
          className="text-primary-foreground hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2"
        >
          <X className="w-4 h-4 mr-1" />
          Skip
        </Button>
      </motion.div>

      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: false,
        }}
        className="w-full h-full"
      >
        <CarouselContent className="h-screen">
          {slides.map((slide, index) => (
            <CarouselItem key={index} className="h-full">
              <IntroSlide {...slide} />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Dot Indicators with Glass Effect */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-32 left-0 right-0 flex justify-center gap-3 z-10"
        >
          <div className="flex gap-3 p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
            {slides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => api?.scrollTo(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="relative"
                aria-label={`Go to slide ${index + 1}`}
              >
                <motion.div
                  className={`rounded-full transition-all duration-300 ${
                    current === index 
                      ? "w-10 h-3 bg-primary-foreground shadow-lg" 
                      : "w-3 h-3 bg-primary-foreground/40"
                  }`}
                  animate={{
                    width: current === index ? 40 : 12,
                  }}
                />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons with Animation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-0 right-0 px-8 z-50 flex gap-4"
        >
          {!isLastSlide ? (
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full"
            >
              <Button
                onClick={() => api?.scrollNext()}
                size="lg"
                className="w-full bg-white text-primary hover:bg-white/90 touch-target shadow-2xl font-semibold text-lg"
              >
                Next
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="w-full"
            >
              <Button
                onClick={handleComplete}
                size="lg"
                className="w-full bg-white text-primary hover:bg-white/90 touch-target shadow-2xl font-bold text-lg"
              >
                Get Started 🚀
              </Button>
            </motion.div>
          )}
        </motion.div>
      </Carousel>
    </div>
  );
};

export default IntroSlides;
