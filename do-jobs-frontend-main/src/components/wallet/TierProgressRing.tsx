import { motion } from "framer-motion";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { RewardTier } from "@/types/rewards";
import { Trophy, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { useEffect, useRef } from "react";

interface TierProgressRingProps {
  currentTier: RewardTier;
  points: number;
  nextTier: RewardTier | null;
  progress: number;
}

export const TierProgressRing = ({
  currentTier,
  points,
  nextTier,
  progress,
}: TierProgressRingProps) => {
  const ringRef = useRef<HTMLDivElement>(null);

  const handleRingHover = () => {
    if (ringRef.current) {
      const rect = ringRef.current.getBoundingClientRect();
      confetti({
        particleCount: 30,
        spread: 60,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: [currentTier.color, '#FFD700', '#FFA500'],
        ticks: 100,
      });
    }
  };

  useEffect(() => {
    // Celebration animation on mount if high tier
    if (currentTier.name === 'Platinum' || currentTier.name === 'Gold') {
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      }, 500);
    }
  }, [currentTier.name]);

  return (
    <div className="flex flex-col md:flex-row items-center gap-6">
      {/* 3D Progress Ring */}
      <motion.div
        ref={ringRef}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
        onHoverStart={handleRingHover}
        className="relative w-48 h-48 cursor-pointer"
      >
        {/* Outer Glow Effect */}
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-50"
          style={{ backgroundColor: currentTier.color }}
        />

        {/* Progress Ring */}
        <div className="relative z-10">
          <CircularProgressbar
            value={progress}
            strokeWidth={8}
            styles={buildStyles({
              pathColor: currentTier.color,
              trailColor: "hsl(var(--muted))",
              pathTransitionDuration: 1.5,
            })}
          />
        </div>

        {/* Center Content */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="text-center">
            <div
              className="text-5xl mb-2"
              style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.2))" }}
            >
              {currentTier.icon}
            </div>
          </div>
        </motion.div>

        {/* Sparkle Effect */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -top-2 -right-2"
        >
          <Sparkles className="h-6 w-6 text-amber-400" />
        </motion.div>
      </motion.div>

      {/* Tier Information */}
      <div className="flex-1 space-y-4">
        {/* Current Tier Badge */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl shadow-lg border-2"
          style={{
            background: `linear-gradient(135deg, ${currentTier.color}15, ${currentTier.color}05)`,
            borderColor: `${currentTier.color}40`,
          }}
        >
          <Trophy className="h-6 w-6" style={{ color: currentTier.color }} />
          <div>
            <p className="text-xs font-medium opacity-70">Current Tier</p>
            <p className="text-2xl font-bold" style={{ color: currentTier.color }}>
              {currentTier.name}
            </p>
          </div>
        </motion.div>

        {/* Points Display */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-2"
        >
          <div className="flex items-baseline gap-2">
            <motion.span
              key={points}
              initial={{ scale: 1.5, color: currentTier.color }}
              animate={{ scale: 1, color: "inherit" }}
              className="text-4xl font-bold"
            >
              {points.toLocaleString()}
            </motion.span>
            <span className="text-lg text-muted-foreground">points</span>
          </div>

          {nextTier && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  {nextTier.minPoints - points} points to {nextTier.name}
                </span>
                <span className="font-semibold">{progress}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${currentTier.color}, ${nextTier.color})`,
                  }}
                />
              </div>
            </div>
          )}
        </motion.div>

        {/* Multiplier Badge */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-400/30"
        >
          <Zap className="h-4 w-4 text-amber-500" />
          <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">
            {currentTier.multiplier}x Points Multiplier
          </span>
        </motion.div>
      </div>
    </div>
  );
};

const Zap = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
