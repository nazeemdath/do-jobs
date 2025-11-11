import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DollarSign, TrendingUp, Clock, ArrowUpRight, ArrowDownRight, Briefcase } from "lucide-react";
import { mockTransactions } from "@/lib/jobMockData";
import { toast } from "sonner";

export default function Wallet() {
  const [payoutAmount, setPayoutAmount] = useState('');

  const totalBalance = 560;
  const availableBalance = 360;
  const pendingBalance = 200;

  const monthlyEarnings = 850;
  const jobsCompleted = 4;
  const avgHourlyRate = 22;

  const handleRequestPayout = () => {
    if (!payoutAmount || parseFloat(payoutAmount) <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    if (parseFloat(payoutAmount) > availableBalance) {
      toast.error("Insufficient available balance");
      return;
    }
    toast.success(`Payout request of $${payoutAmount} submitted!`);
    setPayoutAmount('');
  };

  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
        <CardContent className="pt-8 pb-6 relative">
          <div className="mb-6">
            <p className="text-sm text-purple-100 mb-2">Total Balance</p>
            <p className="text-5xl font-bold mb-1">${totalBalance}.00</p>
            <p className="text-sm text-purple-100">Available for withdrawal</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-xs text-purple-100 mb-1">Available</p>
              <p className="text-2xl font-bold">${availableBalance}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-xs text-purple-100 mb-1">Pending</p>
              <p className="text-2xl font-bold">${pendingBalance}</p>
            </div>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="w-full h-12 bg-white text-purple-700 hover:bg-purple-50 rounded-xl font-semibold">
                <ArrowUpRight className="mr-2 h-5 w-5" />
                Request Payout
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Request Payout</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Available Balance</p>
                  <p className="text-3xl font-bold text-purple-700">${availableBalance}.00</p>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Amount to Withdraw</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={payoutAmount}
                    onChange={(e) => setPayoutAmount(e.target.value)}
                    className="text-lg"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Funds will be transferred to your registered bank account within 2-3 business days.
                </p>
                <Button 
                  className="w-full h-12 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                  onClick={handleRequestPayout}
                >
                  Confirm Payout
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* Earnings Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">This Month</p>
                <p className="text-3xl font-bold text-blue-700">${monthlyEarnings}</p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                <TrendingUp className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Jobs Done</p>
                <p className="text-3xl font-bold text-green-700">{jobsCompleted}</p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
                <Briefcase className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Rate</p>
                <p className="text-3xl font-bold text-orange-700">${avgHourlyRate}/hr</p>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-orange-600 to-orange-700 flex items-center justify-center">
                <DollarSign className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction History */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-gray-50 to-white hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                      transaction.type === 'incoming'
                        ? 'bg-gradient-to-br from-green-100 to-green-200'
                        : 'bg-gradient-to-br from-red-100 to-red-200'
                    }`}
                  >
                    {transaction.type === 'incoming' ? (
                      <ArrowDownRight className="h-6 w-6 text-green-700" />
                    ) : (
                      <ArrowUpRight className="h-6 w-6 text-red-700" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{transaction.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`text-lg font-bold ${
                      transaction.type === 'incoming' ? 'text-green-700' : 'text-red-700'
                    }`}
                  >
                    {transaction.type === 'incoming' ? '+' : '-'}${transaction.amount}
                  </p>
                  <Badge
                    variant={transaction.status === 'completed' ? 'default' : 'secondary'}
                    className={
                      transaction.status === 'completed'
                        ? 'bg-gradient-to-r from-green-600 to-green-700'
                        : ''
                    }
                  >
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
