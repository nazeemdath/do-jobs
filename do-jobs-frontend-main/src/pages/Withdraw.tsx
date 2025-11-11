import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, DollarSign, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Withdraw = () => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  // This would come from your wallet state/context
  const availableBalance = 1247.50;
  
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow numbers and decimal point
    if (value === "" || /^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value);
    }
  };

  const handleWithdraw = () => {
    const withdrawAmount = parseFloat(amount);
    
    if (!amount || withdrawAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    
    if (withdrawAmount > availableBalance) {
      toast.error("Insufficient balance");
      return;
    }
    
    if (withdrawAmount < 10) {
      toast.error("Minimum withdrawal amount is $10.00");
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      toast.success("Withdrawal request submitted successfully! Status: Processing");
      navigate("/wallet");
    }, 1500);
  };

  const handleQuickAmount = (value: number) => {
    if (value <= availableBalance) {
      setAmount(value.toString());
    }
  };

  const isValidAmount = amount && parseFloat(amount) > 0 && parseFloat(amount) <= availableBalance;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto p-4 md:p-6 lg:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/wallet")}
            className="rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Withdraw Funds</h1>
            <p className="text-muted-foreground">Transfer money to your bank account</p>
          </div>
        </div>

        {/* Available Balance */}
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Available Balance</p>
                <p className="text-3xl font-bold text-primary">${availableBalance.toFixed(2)}</p>
              </div>
              <div className="p-3 rounded-full bg-primary/10">
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Withdrawal Form */}
        <Card>
          <CardHeader>
            <CardTitle>Enter Amount</CardTitle>
            <CardDescription>Minimum withdrawal amount is $10.00</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="amount">Withdrawal Amount</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">
                  $
                </span>
                <Input
                  id="amount"
                  type="text"
                  placeholder="0.00"
                  value={amount}
                  onChange={handleAmountChange}
                  className="pl-8 text-2xl h-14 font-semibold"
                  disabled={isProcessing}
                />
              </div>
              {amount && parseFloat(amount) > availableBalance && (
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <AlertCircle className="h-4 w-4" />
                  <span>Amount exceeds available balance</span>
                </div>
              )}
            </div>

            {/* Quick Amount Buttons */}
            <div className="space-y-2">
              <Label>Quick Select</Label>
              <div className="grid grid-cols-4 gap-2">
                {[50, 100, 250, 500].map((value) => (
                  <Button
                    key={value}
                    variant="outline"
                    onClick={() => handleQuickAmount(value)}
                    disabled={value > availableBalance || isProcessing}
                    className="hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    ${value}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                onClick={() => handleQuickAmount(availableBalance)}
                disabled={isProcessing}
                className="w-full hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                All (${availableBalance.toFixed(2)})
              </Button>
            </div>

            {/* Info Box */}
            <div className="bg-muted/50 p-4 rounded-lg space-y-2 text-sm">
              <p className="font-medium">Withdrawal Information</p>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Processing time: 1-3 business days</li>
                <li>• Funds will be transferred to your linked bank account</li>
                <li>• No withdrawal fees applied</li>
              </ul>
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleWithdraw}
              disabled={!isValidAmount || isProcessing}
              className="w-full h-12 text-lg"
            >
              {isProcessing ? "Processing..." : "Confirm Withdrawal"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Withdraw;
