import { LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface IntroSlideProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradientClass: string;
  iconColor?: string;
  visualElement?: ReactNode;
}

const FloatingOrb = ({ delay = 0, duration = 20, size = "w-64 h-64" }: { delay?: number; duration?: number; size?: string }) => (
  <motion.div
    className={`absolute ${size} rounded-full blur-3xl opacity-30`}
    style={{
      background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)",
    }}
    animate={{
      x: [0, 100, 0, -100, 0],
      y: [0, -100, 0, 100, 0],
      scale: [1, 1.2, 1, 0.8, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  />
);

const IntroSlide = ({ 
  icon: Icon, 
  title, 
  description, 
  gradientClass,
  iconColor = "text-primary-foreground",
  visualElement
}: IntroSlideProps) => {
  return (
    <div className={`relative min-h-screen w-full flex flex-col items-center justify-center p-8 overflow-hidden ${gradientClass}`}>
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingOrb delay={0} duration={25} size="w-96 h-96" />
        <FloatingOrb delay={5} duration={20} size="w-64 h-64" />
        <FloatingOrb delay={10} duration={30} size="w-80 h-80" />
      </div>

      {/* Gradient Mesh Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/20" />

      {/* Visual Element - Custom Animation per Slide */}
      {visualElement && (
        <div className="absolute inset-0 flex items-center justify-center z-0 opacity-90">
          {visualElement}
        </div>
      )}

      {/* Content */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex flex-col items-center text-center max-w-lg z-20 px-6"
      >
        {/* Icon Container with Glassmorphism */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            delay: 0.2, 
            duration: 0.8,
            type: "spring",
            stiffness: 200,
            damping: 15
          }}
          className="relative mb-10"
        >
          {/* Pulsing Glow Effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-white/40 blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Glass Card */}
          <div className="relative p-8 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Icon className={`w-24 h-24 ${iconColor} drop-shadow-2xl`} strokeWidth={1.5} />
            </motion.div>
          </div>

          {/* Decorative Rings */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-white/20"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        </motion.div>
        
        {/* Title with Letter Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6 text-primary-foreground drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] leading-tight"
          style={{
            textShadow: '0 2px 10px rgba(0,0,0,0.3), 0 0 40px rgba(255,255,255,0.1)'
          }}
        >
          {title.split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
              className="inline-block mr-3"
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>
        
        {/* Description with Glass Background */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="p-6 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/30 shadow-2xl"
        >
          <p className="text-base md:text-lg text-primary-foreground font-medium leading-relaxed drop-shadow-lg">
            {description}
          </p>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute -z-10 inset-0 flex items-center justify-center">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/40 rounded-full"
              animate={{
                x: [0, Math.random() * 200 - 100],
                y: [0, Math.random() * 200 - 100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default IntroSlide;
