import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Target, Clock, Zap, Trophy } from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: number;
  deadline: string;
  difficulty: "easy" | "medium" | "hard";
}

const challenges: Challenge[] = [
  {
    id: "1",
    title: "Complete 5 Shifts",
    description: "Work 5 shifts this week",
    progress: 3,
    target: 5,
    reward: 50,
    deadline: "2 days left",
    difficulty: "easy",
  },
  {
    id: "2",
    title: "Perfect Week",
    description: "Achieve perfect attendance for 7 days",
    progress: 4,
    target: 7,
    reward: 100,
    deadline: "3 days left",
    difficulty: "medium",
  },
  {
    id: "3",
    title: "Top Performer",
    description: "Receive 5-star ratings on 3 shifts",
    progress: 1,
    target: 3,
    reward: 75,
    deadline: "5 days left",
    difficulty: "hard",
  },
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "easy":
      return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20";
    case "medium":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
    case "hard":
      return "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export const WeeklyChallenges = () => {
  return (
    <Card className="shadow-md border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Target className="h-5 w-5 text-primary" />
          </div>
          Weekly Challenges
        </CardTitle>
        <CardDescription>Complete challenges to earn bonus points</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {challenges.map((challenge, index) => (
          <motion.div
            key={challenge.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="p-4 rounded-xl border bg-card hover:shadow-md transition-all duration-200"
          >
            <div className="space-y-3">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold">{challenge.title}</h4>
                    <Badge className={getDifficultyColor(challenge.difficulty)}>
                      {challenge.difficulty}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {challenge.description}
                  </p>
                </div>
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center border border-amber-500/30"
                >
                  <Trophy className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                </motion.div>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    Progress: {challenge.progress}/{challenge.target}
                  </span>
                  <span className="font-semibold">
                    {Math.round((challenge.progress / challenge.target) * 100)}%
                  </span>
                </div>
                <Progress
                  value={(challenge.progress / challenge.target) * 100}
                  className="h-2"
                />
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between text-sm pt-2 border-t">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span>{challenge.deadline}</span>
                </div>
                <div className="flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                  <Zap className="h-4 w-4" />
                  <span>+{challenge.reward} points</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </CardContent>
    </Card>
  );
};
