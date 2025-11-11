import { useState } from "react";
import { Calendar, Download, Filter, ChevronDown, ChevronUp, Send, QrCode, ArrowLeftRight } from "lucide-react";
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
import { mockShifts, mockStaff } from "@/lib/mockData";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useToast } from "@/hooks/use-toast";
import { ReplacementBadge } from "@/components/ReplacementBadge";

export default function Attendance() {
  const [dateFilter, setDateFilter] = useState<string>("all");
  const [staffFilter, setStaffFilter] = useState<string>("all");
  const [replacementFilter, setReplacementFilter] = useState<string>("all");
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const { toast } = useToast();
  
  const completedShifts = mockShifts.filter((s) => s.status === "completed");
  
  const getAttendanceRate = (staffId: string) => {
    const staffShifts = mockShifts.filter((s) => s.staffId === staffId);
    const completed = staffShifts.filter((s) => s.status === "completed").length;
    return staffShifts.length > 0 ? Math.round((completed / staffShifts.length) * 100) : 0;
  };

  const toggleRow = (staffId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(staffId)) {
      newExpanded.delete(staffId);
    } else {
      newExpanded.add(staffId);
    }
    setExpandedRows(newExpanded);
  };

  const handleExport = (format: 'pdf' | 'csv') => {
    toast({
      title: `Exporting as ${format.toUpperCase()}`,
      description: `Your attendance report will be downloaded shortly.`,
    });
  };

  const handleSend = () => {
    toast({
      title: "Sending Attendance",
      description: "Attendance report will be sent via email.",
    });
  };

  const handleViewQR = () => {
    toast({
      title: "View QR Code",
      description: "QR code for attendance tracking opened.",
    });
  };

  const filteredStaff = mockStaff.filter(staff => {
    if (staffFilter !== "all" && staff.id !== staffFilter) return false;
    
    // Apply replacement filter
    if (replacementFilter === "replacements-only") {
      const staffShifts = mockShifts.filter(s => s.staffId === staff.id);
      const hasReplacements = staffShifts.some(s => s.wasReplaced || s.isReplacement);
      if (!hasReplacements) return false;
    }
    
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Attendance Overview</h1>
          <p className="text-muted-foreground">Track DOER attendance and performance</p>
        </div>
        <div className="flex gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Filter by DOER</h4>
                  <Select value={staffFilter} onValueChange={setStaffFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All DOER" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All DOER</SelectItem>
                      {mockStaff.map(staff => (
                        <SelectItem key={staff.id} value={staff.id}>{staff.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Filter by Date</h4>
                  <Select value={dateFilter} onValueChange={setDateFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Time</SelectItem>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Filter by Replacements</h4>
                  <Select value={replacementFilter} onValueChange={setReplacementFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All shifts" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Shifts</SelectItem>
                      <SelectItem value="replacements-only">Replacements Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download Attendances
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48">
              <div className="space-y-2">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => handleExport('pdf')}
                >
                  Export as PDF
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start"
                  onClick={() => handleExport('csv')}
                >
                  Export as CSV
                </Button>
              </div>
            </PopoverContent>
          </Popover>
          <Button variant="outline" onClick={handleSend}>
            <Send className="mr-2 h-4 w-4" />
            Send
          </Button>
          <Button variant="outline" onClick={handleViewQR}>
            <QrCode className="mr-2 h-4 w-4" />
            View QR Code
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shifts</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockShifts.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <Calendar className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedShifts.length}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((completedShifts.length / mockShifts.length) * 100)}% completion rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
            <Calendar className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockShifts.filter((s) => s.status === "absent").length}
            </div>
            <p className="text-xs text-muted-foreground">Needs attention</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>DOER Attendance Records</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>DOER Name</TableHead>
                <TableHead>Total Shifts</TableHead>
                <TableHead>Completed</TableHead>
                <TableHead>Attendance Rate</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Replacements</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((staff) => {
                const staffShifts = mockShifts.filter((s) => s.staffId === staff.id);
                const completed = staffShifts.filter((s) => s.status === "completed").length;
                const rate = getAttendanceRate(staff.id);
                const isExpanded = expandedRows.has(staff.id);
                
                // Count replacements
                const replacedCount = staffShifts.filter((s) => s.wasReplaced).length;
                const replacementCount = staffShifts.filter((s) => s.isReplacement).length;
                const hasReplacements = replacedCount > 0 || replacementCount > 0;

                return (
                  <Collapsible key={staff.id} open={isExpanded} onOpenChange={() => toggleRow(staff.id)} asChild>
                    <>
                      <TableRow className="cursor-pointer">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            {staff.name}
                          </div>
                        </TableCell>
                        <TableCell>{staffShifts.length}</TableCell>
                        <TableCell>{completed}</TableCell>
                        <TableCell>
                          <Badge
                            variant={rate >= 80 ? "default" : rate >= 60 ? "secondary" : "destructive"}
                            className={
                              rate >= 80
                                ? "bg-success text-white"
                                : rate >= 60
                                  ? "bg-warning text-white"
                                  : ""
                            }
                          >
                            {rate}%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-medium">{staff.rating}</span>
                            <span className="text-xs text-muted-foreground">/ 5.0</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {hasReplacements ? (
                            <div className="flex items-center gap-2">
                              <ArrowLeftRight className="h-4 w-4 text-primary" />
                              <div className="text-sm">
                                {replacedCount > 0 && (
                                  <span className="text-red-600 font-medium">{replacedCount} replaced</span>
                                )}
                                {replacedCount > 0 && replacementCount > 0 && <span className="text-muted-foreground"> / </span>}
                                {replacementCount > 0 && (
                                  <span className="text-blue-600 font-medium">{replacementCount} as replacement</span>
                                )}
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">None</span>
                          )}
                        </TableCell>
                      </TableRow>
                      <CollapsibleContent asChild>
                        <TableRow>
                          <TableCell colSpan={5} className="bg-muted/50">
                            <div className="p-4 space-y-2">
                              <h4 className="font-medium text-sm mb-3">Shift History</h4>
                              {staffShifts.slice(0, 5).map(shift => (
                                <div key={shift.id} className="flex justify-between items-center text-sm p-2 rounded bg-background">
                                  <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                      <span className="font-medium">{shift.date}</span>
                                      <span className="text-muted-foreground">
                                        {shift.startTime} - {shift.endTime}
                                      </span>
                                      {shift.wasReplaced && (
                                        <ReplacementBadge type="was-replaced" replacementInfo={shift.replacementInfo} />
                                      )}
                                      {shift.isReplacement && (
                                        <ReplacementBadge type="is-replacement" replacementInfo={shift.replacementInfo} />
                                      )}
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <span className="text-muted-foreground">{shift.location}</span>
                                    <Badge variant="outline">{shift.status}</Badge>
                                  </div>
                                </div>
                              ))}
                              {staffShifts.length > 5 && (
                                <p className="text-xs text-muted-foreground pt-2">
                                  Showing 5 of {staffShifts.length} shifts
                                </p>
                              )}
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
