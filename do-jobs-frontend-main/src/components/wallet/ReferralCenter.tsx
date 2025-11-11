import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Copy, Check, Gift, Share2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export const ReferralCenter = () => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const referralCode = "DOER-A8F2X9";
  const referralsCount = 3;
  const pointsEarned = 150;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Referral code copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: "Join DOER Platform",
      text: `Use my referral code ${referralCode} to join DOER and earn bonus points!`,
      url: `https://doer.app/signup?ref=${referralCode}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      handleCopy();
    }
  };

  return (
    <Card className="shadow-md border-primary/20 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-purple-500/20">
            <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          </div>
          Referral Center
        </CardTitle>
        <CardDescription>Earn 50 points for each friend who joins and completes their first shift</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="p-4 rounded-xl bg-white/50 dark:bg-background/50 border border-purple-200 dark:border-purple-800"
          >
            <p className="text-xs text-muted-foreground mb-1">Friends Referred</p>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
              {referralsCount}
            </p>
          </motion.div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="p-4 rounded-xl bg-white/50 dark:bg-background/50 border border-amber-200 dark:border-amber-800"
          >
            <p className="text-xs text-muted-foreground mb-1">Points Earned</p>
            <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">
              {pointsEarned}
            </p>
          </motion.div>
        </div>

        {/* Referral Code */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          <label className="text-sm font-medium">Your Referral Code</label>
          <div className="flex gap-2">
            <div className="flex-1 p-4 rounded-xl bg-white dark:bg-background border-2 border-purple-300 dark:border-purple-700">
              <p className="text-2xl font-mono font-bold text-center text-purple-600 dark:text-purple-400 tracking-wider">
                {referralCode}
              </p>
            </div>
            <Button
              onClick={handleCopy}
              size="lg"
              className="px-6 bg-purple-600 hover:bg-purple-700 text-white"
            >
              {copied ? (
                <>
                  <Check className="h-5 w-5" />
                </>
              ) : (
                <>
                  <Copy className="h-5 w-5" />
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Share Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            onClick={handleShare}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg"
            size="lg"
          >
            <Share2 className="h-5 w-5 mr-2" />
            Share with Friends
          </Button>
        </motion.div>

        {/* How it Works */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="p-4 rounded-xl bg-white/50 dark:bg-background/50 border"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-purple-500/20">
              <Gift className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="flex-1 space-y-2">
              <h4 className="font-semibold text-sm">How It Works</h4>
              <ol className="space-y-1 text-sm text-muted-foreground list-decimal list-inside">
                <li>Share your unique referral code</li>
                <li>Friend signs up using your code</li>
                <li>They complete their first shift</li>
                <li>You both earn 50 bonus points!</li>
              </ol>
            </div>
          </div>
        </motion.div>

        {/* Recent Referrals */}
        {referralsCount > 0 && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-2"
          >
            <h4 className="text-sm font-medium">Recent Referrals</h4>
            <div className="space-y-2">
              {[
                { name: "Sarah M.", status: "completed", date: "2 days ago" },
                { name: "John D.", status: "pending", date: "5 days ago" },
                { name: "Emily R.", status: "completed", date: "1 week ago" },
              ].map((referral, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-white/50 dark:bg-background/50 border"
                >
                  <div>
                    <p className="text-sm font-medium">{referral.name}</p>
                    <p className="text-xs text-muted-foreground">{referral.date}</p>
                  </div>
                  <Badge
                    className={
                      referral.status === "completed"
                        ? "bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30"
                        : "bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30"
                    }
                  >
                    {referral.status === "completed" ? "+50 pts" : "Pending"}
                  </Badge>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
};
