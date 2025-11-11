import { motion } from "framer-motion";
import { Coins, DollarSign, Clock, Star, TrendingUp, CheckCircle2, Banknote } from "lucide-react";

export const WelcomeVisual = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
      {/* Animated Confetti Particles - Top area only */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full"
          style={{
            background: `hsl(${Math.random() * 360}, 70%, 60%)`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 40}%`, // Only top 40% of screen
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export const SearchJobsVisual = () => {
  const jobCards = [
    { title: "Barista", pay: "$18/hr", icon: "☕" },
    { title: "Retail", pay: "$16/hr", icon: "🛍️" },
    { title: "Delivery", pay: "$20/hr", icon: "🚚" },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Job Cards - ONLY in top 25% of screen */}
      <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-full max-w-[300px]">
        <div className="space-y-2">
          {jobCards.map((job, i) => (
            <motion.div
              key={i}
              initial={{ x: i % 2 === 0 ? -100 : 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ 
                delay: 0.3 + i * 0.15,
                duration: 0.5,
                type: "spring"
              }}
            >
              <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{job.icon}</span>
                    <div>
                      <div className="text-white font-bold text-sm">{job.title}</div>
                      <div className="text-white/80 text-xs">{job.pay}</div>
                    </div>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle background decorations - edges only */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute opacity-10"
          style={{
            left: i % 2 === 0 ? '5%' : 'auto',
            right: i % 2 === 1 ? '5%' : 'auto',
            top: `${10 + (i % 2) * 15}%`,
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        >
          <div className="text-white text-3xl">🔍</div>
        </motion.div>
      ))}
    </div>
  );
};

export const EarnRewardsVisual = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Main Wallet - ONLY in top 20% */}
      <div className="absolute top-[5%] left-1/2 -translate-x-1/2">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, 0, -5, 0]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-7xl drop-shadow-2xl"
          >
            💰
          </motion.div>
        </motion.div>

        {/* Small floating coins around wallet */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2"
            animate={{
              x: Math.cos(i * Math.PI / 2) * 60 - 10,
              y: Math.sin(i * Math.PI / 2) * 60 - 10,
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
              repeatDelay: 1,
            }}
          >
            <Coins className="w-5 h-5 text-yellow-300" />
          </motion.div>
        ))}
      </div>

      {/* Small money icons - far edges only */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute opacity-10"
          style={{
            left: i < 3 ? '5%' : 'auto',
            right: i >= 3 ? '5%' : 'auto',
            top: `${10 + (i % 3) * 12}%`,
          }}
          animate={{
            y: [0, -12, 0],
            opacity: [0.08, 0.12, 0.08],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        >
          {i % 2 === 0 ? (
            <DollarSign className="w-6 h-6 text-white" />
          ) : (
            <Coins className="w-6 h-6 text-white" />
          )}
        </motion.div>
      ))}
    </div>
  );
};

export const TrackProgressVisual = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Progress curve at very top */}
      <motion.div
        className="absolute top-[3%] left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <svg width="160" height="50" viewBox="0 0 160 50">
          <motion.path
            d="M 10 40 Q 80 5 150 40"
            stroke="white"
            strokeWidth="2"
            fill="none"
            strokeDasharray="200"
            strokeLinecap="round"
            initial={{ strokeDashoffset: 200, opacity: 0.2 }}
            animate={{ strokeDashoffset: 0, opacity: 0.3 }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />
        </svg>
      </motion.div>

      {/* Dashboard cards - ONLY top 30% of screen */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 grid grid-cols-2 gap-2.5 max-w-[250px]">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="p-3 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-xl"
        >
          <Clock className="w-7 h-7 text-blue-300 mb-1" />
          <div className="text-white/70 text-xs">Hours</div>
          <div className="text-xl font-bold text-white">152</div>
        </motion.div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="p-3 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-xl"
        >
          <CheckCircle2 className="w-7 h-7 text-green-300 mb-1" />
          <div className="text-white/70 text-xs">Jobs</div>
          <div className="text-xl font-bold text-white">24</div>
        </motion.div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="p-3 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-xl"
        >
          <Star className="w-7 h-7 text-yellow-300 fill-yellow-300 mb-1" />
          <div className="text-white/70 text-xs">Rating</div>
          <div className="text-xl font-bold text-white">4.9</div>
        </motion.div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring" }}
          className="p-3 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-xl"
        >
          <TrendingUp className="w-7 h-7 text-green-400 mb-1" />
          <div className="text-white/70 text-xs">Earned</div>
          <div className="text-xl font-bold text-white">$3.2K</div>
        </motion.div>
      </div>

      {/* Subtle icons at edges */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute opacity-8"
          style={{
            left: i % 2 === 0 ? '5%' : 'auto',
            right: i % 2 === 1 ? '5%' : 'auto',
            top: `${15 + (i % 2) * 12}%`,
          }}
          animate={{
            y: [0, -8, 0],
            opacity: [0.05, 0.1, 0.05],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        >
          <TrendingUp className="w-5 h-5 text-white" />
        </motion.div>
      ))}
    </div>
  );
};
