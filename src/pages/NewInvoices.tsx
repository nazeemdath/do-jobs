import { useState } from "react";
import { Download, FileText, DollarSign, ChevronDown, ChevronUp, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockInvoices, mockShifts, Invoice } from "@/lib/mockData";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { PaymentDialog } from "@/components/PaymentDialog";
import { InvoiceDetailDialog } from "@/components/InvoiceDetailDialog";
import { useNavigate } from "react-router-dom";

export default function NewInvoices() {
  const [expandedInvoices, setExpandedInvoices] = useState<Set<string>>(new Set());
  const [expandedDates, setExpandedDates] = useState<Set<string>>(new Set());
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const totalAmount = mockInvoices.reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = mockInvoices
    .filter((inv) => inv.status === "pending")
    .reduce((sum, inv) => sum + inv.amount, 0);

  const toggleInvoice = (invoiceId: string) => {
    const newExpanded = new Set(expandedInvoices);
    if (newExpanded.has(invoiceId)) {
      newExpanded.delete(invoiceId);
    } else {
      newExpanded.add(invoiceId);
    }
    setExpandedInvoices(newExpanded);
  };

  const toggleDate = (dateKey: string) => {
    const newExpanded = new Set(expandedDates);
    if (newExpanded.has(dateKey)) {
      newExpanded.delete(dateKey);
    } else {
      newExpanded.add(dateKey);
    }
    setExpandedDates(newExpanded);
  };

  const handleViewInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsDetailDialogOpen(true);
  };

  const handleDownload = (invoiceId: string) => {
    toast({
      title: "Downloading Invoice",
      description: `Invoice ${invoiceId} will be downloaded now.`,
    });
  };

  const handleDateClick = (date: string) => {
    navigate(`/attendance?date=${date}`);
  };

  const handleExportAll = () => {
    toast({
      title: "Exporting All Invoices",
      description: "Your invoice export will be ready shortly.",
    });
  };

  const handleMakePayment = () => {
    setIsPaymentDialogOpen(true);
  };

  // Get attendance dates for an invoice period
  const getAttendanceDates = (invoicePeriod: string) => {
    // Mock logic: get unique dates from completed/working shifts
    const relevantShifts = mockShifts.filter(s => 
      s.status === "completed" || s.status === "working"
    );
    const uniqueDates = [...new Set(relevantShifts.map(s => s.date))];
    return uniqueDates.slice(0, 3); // Limit to 3 dates for demo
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

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Invoices</h1>
          <p className="text-muted-foreground">Manage and track your payments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportAll}>
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>
          <Button onClick={handleMakePayment}>Make Payment</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
            <DollarSign className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All invoices</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <FileText className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${pendingAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {mockInvoices.filter((i) => i.status === "pending").length} invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid</CardTitle>
            <FileText className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              $
              {mockInvoices
                .filter((i) => i.status === "paid")
                .reduce((sum, inv) => sum + inv.amount, 0)
                .toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {mockInvoices.filter((i) => i.status === "paid").length} invoices
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Invoice History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice Number</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Submitted</TableHead>
                <TableHead>Staff Count</TableHead>
                <TableHead>Total Hours</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...mockInvoices].reverse().map((invoice) => {
                const isExpanded = expandedInvoices.has(invoice.id);
                const attendanceDates = getAttendanceDates(invoice.period);

                return (
                  <Collapsible key={invoice.id} open={isExpanded} onOpenChange={() => toggleInvoice(invoice.id)} asChild>
                    <>
                      <TableRow className="cursor-pointer">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            {invoice.invoiceNumber}
                          </div>
                        </TableCell>
                        <TableCell>{invoice.period}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {new Date(invoice.submittedDate).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric'
                            })}
                          </div>
                        </TableCell>
                        <TableCell>{invoice.staffCount}</TableCell>
                        <TableCell>{invoice.totalHours}h</TableCell>
                        <TableCell className="font-semibold">
                          ${invoice.amount.toLocaleString()}
                        </TableCell>
                        <TableCell>{invoice.dueDate}</TableCell>
                        <TableCell>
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
                            {invoice.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewInvoice(invoice);
                              }}
                            >
                              View
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDownload(invoice.id);
                              }}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      <CollapsibleContent asChild>
                        <TableRow>
                          <TableCell colSpan={9} className="bg-muted/50 p-0">
                            <div className="p-6 space-y-4">
                              <Card className="bg-accent/50">
                                <CardContent className="pt-4">
                                  <div className="grid grid-cols-3 gap-4 text-center">
                                    <div>
                                      <p className="text-xs text-muted-foreground mb-1">Submitted</p>
                                      <p className="font-semibold">{invoice.submittedDate}</p>
                                    </div>
                                    <div>
                                      <p className="text-xs text-muted-foreground mb-1">Due Date</p>
                                      <p className="font-semibold">{invoice.dueDate}</p>
                                    </div>
                                    {invoice.receivedDate && (
                                      <div>
                                        <p className="text-xs text-muted-foreground mb-1">Paid On</p>
                                        <p className="font-semibold text-success">{invoice.receivedDate}</p>
                                      </div>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>

                              <div className="flex items-center gap-2 mb-4">
                                <Calendar className="h-5 w-5 text-primary" />
                                <h4 className="font-semibold text-base">Connected Attendance Dates</h4>
                              </div>

                              {attendanceDates.map(date => {
                                const dateKey = `${invoice.id}-${date}`;
                                const isDateExpanded = expandedDates.has(dateKey);
                                const shifts = getShiftsForDate(date);
                                const stats = getDateStats(date);

                                return (
                                  <Card key={date} className="border-l-4 border-l-primary">
                                    <Collapsible open={isDateExpanded} onOpenChange={() => toggleDate(dateKey)}>
                                      <CollapsibleTrigger asChild>
                                        <CardHeader 
                                          className="cursor-pointer hover:bg-accent transition-colors"
                                          onClick={(e) => {
                                            // Allow the collapsible to work, but add a visual hint
                                            if (e.target instanceof HTMLElement && !e.target.closest('button')) {
                                              // Do nothing, let collapsible handle it
                                            }
                                          }}
                                        >
                                          <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                              {isDateExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                              <div>
                                                <CardTitle className="text-base">
                                                  {new Date(date).toLocaleDateString('en-US', { 
                                                    weekday: 'long', 
                                                    year: 'numeric', 
                                                    month: 'long', 
                                                    day: 'numeric' 
                                                  })}
                                                </CardTitle>
                                                <p className="text-sm text-muted-foreground mt-1">
                                                  {stats.totalStaff} staff • {stats.totalHours} hours
                                                </p>
                                              </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                              <Badge variant="outline">
                                                {shifts.length} shifts
                                              </Badge>
                                              <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  handleDateClick(date);
                                                }}
                                              >
                                                View in Attendance
                                              </Button>
                                            </div>
                                          </div>
                                        </CardHeader>
                                      </CollapsibleTrigger>

                                      <CollapsibleContent>
                                        <CardContent className="pt-0">
                                          <Separator className="mb-4" />
                                          <div className="space-y-3">
                                            {shifts.map(shift => (
                                              <div 
                                                key={shift.id} 
                                                className="flex items-center justify-between p-3 rounded-lg bg-background border"
                                              >
                                                <div className="flex-1">
                                                  <div className="flex items-center gap-2">
                                                    <span className="font-medium">{shift.staffName}</span>
                                                    {shift.gender && (
                                                      <Badge variant="outline" className="text-xs">
                                                        {shift.gender === "M" ? "Male" : "Female"}
                                                      </Badge>
                                                    )}
                                                  </div>
                                                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                                    <span>{shift.startTime} - {shift.endTime}</span>
                                                    {shift.location && <span>• {shift.location}</span>}
                                                    {shift.station && <span>• {shift.station}</span>}
                                                  </div>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                  {shift.checkIn && (
                                                    <div className="text-sm text-right">
                                                      <p className="text-muted-foreground">Check In</p>
                                                      <p className="font-medium text-success">{shift.checkIn}</p>
                                                    </div>
                                                  )}
                                                  {shift.checkOut && (
                                                    <div className="text-sm text-right">
                                                      <p className="text-muted-foreground">Check Out</p>
                                                      <p className="font-medium">{shift.checkOut}</p>
                                                    </div>
                                                  )}
                                                  {shift.totalHours && (
                                                    <div className="text-sm text-right">
                                                      <p className="text-muted-foreground">Hours</p>
                                                      <p className="font-medium">{shift.totalHours}h</p>
                                                    </div>
                                                  )}
                                                  <Badge 
                                                    variant="outline" 
                                                    className={
                                                      shift.status === "completed" 
                                                        ? "bg-success text-white" 
                                                        : "bg-primary text-white"
                                                    }
                                                  >
                                                    {shift.status}
                                                  </Badge>
                                                </div>
                                              </div>
                                            ))}
                                          </div>

                                          <div className="mt-4 p-3 rounded-lg bg-muted">
                                            <div className="flex items-center justify-between text-sm">
                                              <span className="font-medium">Date Summary</span>
                                              <div className="flex items-center gap-4">
                                                <span>Total Staff: <strong>{stats.totalStaff}</strong></span>
                                                <span>Total Hours: <strong>{stats.totalHours}h</strong></span>
                                                <span>Status: <Badge variant="outline" className="bg-success text-white">All Processed</Badge></span>
                                              </div>
                                            </div>
                                          </div>
                                        </CardContent>
                                      </CollapsibleContent>
                                    </Collapsible>
                                  </Card>
                                );
                              })}

                              <p className="text-xs text-muted-foreground pt-2 text-center">
                                Showing {attendanceDates.length} attendance dates for this invoice period. Click "View in Attendance" to see full details.
                              </p>
                            </div>
                          </TableCell>
                        </TableRow>
                      </CollapsibleContent>
                    </>
                  </Collapsible>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <PaymentDialog
        open={isPaymentDialogOpen}
        onOpenChange={setIsPaymentDialogOpen}
        invoices={mockInvoices}
      />

      <InvoiceDetailDialog
        open={isDetailDialogOpen}
        onOpenChange={setIsDetailDialogOpen}
        invoice={selectedInvoice}
      />
    </div>
  );
}
