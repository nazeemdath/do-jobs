import { useState } from "react";
import { CreditCard, QrCode, Building2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface Invoice {
  id: string;
  invoiceNumber: string;
  period: string;
  amount: number;
  status: string;
  dueDate: string;
}

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invoices: Invoice[];
}

type PaymentMethod = "qr" | "credit-card" | "direct-transfer" | null;

export function PaymentDialog({ open, onOpenChange, invoices }: PaymentDialogProps) {
  const [selectedInvoices, setSelectedInvoices] = useState<Set<string>>(new Set());
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>(null);
  const { toast } = useToast();

  // Only show pending invoices for payment
  const pendingInvoices = invoices.filter(inv => inv.status === "pending");

  const totalAmount = pendingInvoices
    .filter(inv => selectedInvoices.has(inv.id))
    .reduce((sum, inv) => sum + inv.amount, 0);

  const toggleInvoice = (invoiceId: string) => {
    const newSelected = new Set(selectedInvoices);
    if (newSelected.has(invoiceId)) {
      newSelected.delete(invoiceId);
    } else {
      newSelected.add(invoiceId);
    }
    setSelectedInvoices(newSelected);
  };

  const handlePayment = () => {
    if (selectedInvoices.size === 0) {
      toast({
        title: "No Invoice Selected",
        description: "Please select at least one invoice to proceed with payment.",
        variant: "destructive",
      });
      return;
    }

    if (!selectedPaymentMethod) {
      toast({
        title: "No Payment Method Selected",
        description: "Please select a payment method to proceed.",
        variant: "destructive",
      });
      return;
    }

    const methodName = selectedPaymentMethod === "qr" ? "QR Code" 
      : selectedPaymentMethod === "credit-card" ? "Credit Card" 
      : "Direct Transfer";

    toast({
      title: "Payment Initiated",
      description: `Processing payment of $${totalAmount.toLocaleString()} via ${methodName} for ${selectedInvoices.size} invoice(s).`,
    });

    // Reset and close
    setSelectedInvoices(new Set());
    setSelectedPaymentMethod(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Make Payment</DialogTitle>
          <DialogDescription>
            Select invoices and choose your preferred payment method
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Invoice Selection */}
          <div>
            <h3 className="font-semibold mb-3">Select Invoices to Pay</h3>
            {pendingInvoices.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No pending invoices available for payment
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto border rounded-lg p-3">
                {pendingInvoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between p-3 hover:bg-accent rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id={invoice.id}
                        checked={selectedInvoices.has(invoice.id)}
                        onCheckedChange={() => toggleInvoice(invoice.id)}
                      />
                      <Label
                        htmlFor={invoice.id}
                        className="cursor-pointer font-normal"
                      >
                        <div>
                          <p className="font-medium">{invoice.invoiceNumber}</p>
                          <p className="text-sm text-muted-foreground">
                            {invoice.period} • Due: {invoice.dueDate}
                          </p>
                        </div>
                      </Label>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${invoice.amount.toLocaleString()}</p>
                      <Badge variant="secondary" className="bg-warning text-white">
                        {invoice.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Separator />

          {/* Total Amount */}
          <div className="bg-primary/10 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold">Total Amount:</span>
              <span className="text-2xl font-bold text-primary">
                ${totalAmount.toLocaleString()}
              </span>
            </div>
            {selectedInvoices.size > 0 && (
              <p className="text-sm text-muted-foreground mt-1">
                {selectedInvoices.size} invoice{selectedInvoices.size > 1 ? 's' : ''} selected
              </p>
            )}
          </div>

          <Separator />

          {/* Payment Methods */}
          <div>
            <h3 className="font-semibold mb-3">Select Payment Method</h3>
            <div className="grid gap-3">
              {/* QR Code */}
              <Card
                className={`cursor-pointer transition-all ${
                  selectedPaymentMethod === "qr"
                    ? "ring-2 ring-primary border-primary"
                    : "hover:border-primary"
                }`}
                onClick={() => setSelectedPaymentMethod("qr")}
              >
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex-shrink-0">
                    <QrCode className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">QR Code</h4>
                    <p className="text-sm text-muted-foreground">
                      Scan to pay instantly with your mobile wallet
                    </p>
                  </div>
                  {selectedPaymentMethod === "qr" && (
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </CardContent>
              </Card>

              {/* Credit Card */}
              <Card
                className={`cursor-pointer transition-all ${
                  selectedPaymentMethod === "credit-card"
                    ? "ring-2 ring-primary border-primary"
                    : "hover:border-primary"
                }`}
                onClick={() => setSelectedPaymentMethod("credit-card")}
              >
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex-shrink-0">
                    <CreditCard className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Credit Card</h4>
                    <p className="text-sm text-muted-foreground">
                      Pay securely with your credit or debit card
                    </p>
                  </div>
                  {selectedPaymentMethod === "credit-card" && (
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </CardContent>
              </Card>

              {/* Direct Transfer */}
              <Card
                className={`cursor-pointer transition-all ${
                  selectedPaymentMethod === "direct-transfer"
                    ? "ring-2 ring-primary border-primary"
                    : "hover:border-primary"
                }`}
                onClick={() => setSelectedPaymentMethod("direct-transfer")}
              >
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex-shrink-0">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Direct Bank Transfer</h4>
                    <p className="text-sm text-muted-foreground">
                      Transfer directly from your bank account
                    </p>
                  </div>
                  {selectedPaymentMethod === "direct-transfer" && (
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handlePayment}>
            Proceed to Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
