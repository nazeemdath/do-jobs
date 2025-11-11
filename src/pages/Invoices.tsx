import { useState } from "react";
import { Download, FileText, DollarSign, ChevronDown, ChevronUp } from "lucide-react";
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
import { mockInvoices, mockShifts } from "@/lib/mockData";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useToast } from "@/hooks/use-toast";

export default function Invoices() {
  const [expandedInvoices, setExpandedInvoices] = useState<Set<string>>(new Set());
  const { toast } = useToast();
  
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

  const handleDownload = (invoiceId: string, format: 'pdf' | 'view') => {
    toast({
      title: format === 'pdf' ? "Downloading Invoice" : "Opening Invoice",
      description: `Invoice ${invoiceId} ${format === 'pdf' ? 'will be downloaded' : 'is opening'} now.`,
    });
  };

  const handleExportAll = () => {
    toast({
      title: "Exporting All Invoices",
      description: "Your invoice export will be ready shortly.",
    });
  };

  const handleGenerateInvoice = () => {
    toast({
      title: "Generating Invoice",
      description: "New invoice is being created based on recent attendance.",
    });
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
          <Button onClick={handleGenerateInvoice}>Generate Invoice</Button>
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
                const relatedShifts = mockShifts.filter(s => s.status === "completed").slice(0, 3);

                return (
                  <Collapsible key={invoice.id} open={isExpanded} onOpenChange={() => toggleInvoice(invoice.id)} asChild>
                    <>
                      <TableRow className="cursor-pointer">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            {invoice.period}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {new Date(invoice.submittedDate).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric',
                              year: 'numeric'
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
                                handleDownload(invoice.id, 'view');
                              }}
                            >
                              View
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDownload(invoice.id, 'pdf');
                              }}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      <CollapsibleContent asChild>
                        <TableRow>
                          <TableCell colSpan={8} className="bg-muted/50">
                            <div className="p-4 space-y-4">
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
                              <h4 className="font-medium text-sm mb-3">Attendance Records</h4>
                              {relatedShifts.map(shift => (
                                <div key={shift.id} className="flex justify-between items-center text-sm p-2 rounded bg-background">
                                  <div>
                                    <span className="font-medium">{shift.staffName}</span>
                                    <span className="text-muted-foreground ml-2">{shift.date}</span>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="text-muted-foreground">
                                      {shift.startTime} - {shift.endTime}
                                    </span>
                                    <span className="text-muted-foreground">{shift.location}</span>
                                    <Badge variant="outline" className="bg-success text-white">
                                      {shift.status}
                                    </Badge>
                                  </div>
                                </div>
                              ))}
                              <p className="text-xs text-muted-foreground pt-2">
                                Showing sample attendance records for this period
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
    </div>
  );
}
