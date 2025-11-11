import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { mockShifts } from "@/lib/mockData";
import { useNavigate } from "react-router-dom";

interface Invoice {
  id: string;
  invoiceNumber: string;
  period: string;
  amount: number;
  staffCount: number;
  totalHours: number;
  status: string;
  submittedDate: string;
  dueDate: string;
  receivedDate?: string;
}

interface InvoiceDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invoice: Invoice | null;
}

export function InvoiceDetailDialog({ open, onOpenChange, invoice }: InvoiceDetailDialogProps) {
  const navigate = useNavigate();

  if (!invoice) return null;

  // Get attendance dates for the invoice period
  const getAttendanceDates = () => {
    const relevantShifts = mockShifts.filter(s => 
      s.status === "completed" || s.status === "working"
    );
    const uniqueDates = [...new Set(relevantShifts.map(s => s.date))];
    return uniqueDates.slice(0, 5); // Show up to 5 dates
  };

  // Get shifts for a specific date
  const getShiftsForDate = (date: string) => {
    return mockShifts.filter(s => s.date === date && (s.status === "completed" || s.status === "working"));
  };

  // Calculate stats for a date
  const getDateStats = (date: string) => {
    const shifts = getShiftsForDate(date);
    const totalHours = shifts.reduce((sum, s) => sum + (s.totalHours || 8), 0);
    const totalStaff = shifts.length;
    return { totalHours, totalStaff };
  };

  const attendanceDates = getAttendanceDates();

  const handleDateClick = (date: string) => {
    onOpenChange(false);
    // Navigate to attendance page with date filter
    navigate(`/attendance?date=${date}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Invoice Details</DialogTitle>
          <DialogDescription>
            Detailed view of invoice {invoice.invoiceNumber}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Invoice Summary */}
          <Card>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground">Invoice Number</p>
                  <p className="text-lg font-semibold">{invoice.invoiceNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Period</p>
                  <p className="text-lg font-semibold">{invoice.period}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Submitted Date</p>
                  <p className="text-lg font-semibold">{invoice.submittedDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Due Date</p>
                  <p className="text-lg font-semibold">{invoice.dueDate}</p>
                </div>
                {invoice.receivedDate && (
                  <div>
                    <p className="text-sm text-muted-foreground">Payment Received</p>
                    <p className="text-lg font-semibold text-success">{invoice.receivedDate}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="text-2xl font-bold text-primary">
                    ${invoice.amount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge
                    variant={
                      invoice.status === "paid"
                        ? "default"
                        : invoice.status === "pending"
                          ? "secondary"
                          : "destructive"
                    }
                    className={
                      invoice.status === "paid"
                        ? "bg-success text-white"
                        : invoice.status === "pending"
                          ? "bg-warning text-white"
                          : ""
                    }
                  >
                    {invoice.status.toUpperCase()}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">DOER Count</p>
                  <p className="text-lg font-semibold">{invoice.staffCount} DOER</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Hours</p>
                  <p className="text-lg font-semibold">{invoice.totalHours}h</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Attendance Dates */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Connected Attendance Dates</h3>
            <div className="space-y-3">
              {attendanceDates.map(date => {
                const stats = getDateStats(date);
                const shifts = getShiftsForDate(date);

                return (
                  <Card
                    key={date}
                    className="cursor-pointer hover:border-primary transition-all hover:shadow-md"
                    onClick={() => handleDateClick(date)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <Eye className="h-5 w-5 text-primary" />
                            <div>
                              <p className="font-semibold">
                                {new Date(date).toLocaleDateString('en-US', { 
                                  weekday: 'long', 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {stats.totalStaff} DOER • {stats.totalHours} hours • {shifts.length} shifts
                              </p>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            {attendanceDates.length === 0 && (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No attendance records found for this invoice period
                </CardContent>
              </Card>
            )}
            {attendanceDates.length > 0 && (
              <p className="text-xs text-muted-foreground mt-4 text-center">
                Click on any date to view detailed attendance records
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
