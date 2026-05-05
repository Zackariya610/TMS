import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { History, Search, Filter, Download, CheckCircle, XCircle, Clock, FileText, AlertTriangle } from "lucide-react";

const ActivityLog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activityFilter, setActivityFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("today");

  const activityLogs = [
    { id: "LOG-001", timestamp: "2024-01-17 08:45:23", action: "Shipment Cleared", shipmentId: "SHP-2024-001", officer: "Officer Kamara", details: "All documents verified, cargo cleared for entry" },
    { id: "LOG-002", timestamp: "2024-01-17 08:30:15", action: "Inspection Started", shipmentId: "SHP-2024-001", officer: "Officer Kamara", details: "Full inspection initiated" },
    { id: "LOG-003", timestamp: "2024-01-17 08:15:00", action: "Documents Received", shipmentId: "SHP-2024-002", officer: "Officer Sesay", details: "Bill of lading and commercial invoice received" },
    { id: "LOG-004", timestamp: "2024-01-16 17:30:45", action: "Shipment Delayed", shipmentId: "SHP-2024-015", officer: "Officer Bangura", details: "Missing certificate of origin" },
    { id: "LOG-005", timestamp: "2024-01-16 16:45:30", action: "Issue Reported", shipmentId: "SHP-2024-012", officer: "Officer Kamara", details: "Cargo discrepancy found during inspection" },
    { id: "LOG-006", timestamp: "2024-01-16 15:20:10", action: "Shipment Cleared", shipmentId: "SHP-2024-010", officer: "Officer Sesay", details: "Express clearance completed" },
    { id: "LOG-007", timestamp: "2024-01-16 14:00:00", action: "Shipment Rejected", shipmentId: "SHP-2024-008", officer: "Officer Bangura", details: "Prohibited items detected" },
    { id: "LOG-008", timestamp: "2024-01-16 12:30:20", action: "Document Verified", shipmentId: "SHP-2024-009", officer: "Officer Kamara", details: "Export license verified" },
  ];

  const getActionIcon = (action: string) => {
    switch (action) {
      case "Shipment Cleared": return <CheckCircle className="h-4 w-4 text-emerald-500" />;
      case "Shipment Rejected": return <XCircle className="h-4 w-4 text-destructive" />;
      case "Shipment Delayed": return <Clock className="h-4 w-4 text-amber-500" />;
      case "Issue Reported": return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case "Documents Received": 
      case "Document Verified": return <FileText className="h-4 w-4 text-blue-500" />;
      case "Inspection Started": return <Search className="h-4 w-4 text-primary" />;
      default: return <History className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case "Shipment Cleared": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100";
      case "Shipment Rejected": return "bg-destructive/20 text-destructive";
      case "Shipment Delayed": return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100";
      case "Issue Reported": return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100";
      case "Documents Received":
      case "Document Verified": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100";
      case "Inspection Started": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const filteredLogs = activityLogs.filter(log => {
    const matchesSearch = log.shipmentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.officer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesActivity = activityFilter === "all" || log.action.toLowerCase().includes(activityFilter.toLowerCase());
    return matchesSearch && matchesActivity;
  });

  const stats = {
    totalActions: activityLogs.length,
    cleared: activityLogs.filter(l => l.action === "Shipment Cleared").length,
    delayed: activityLogs.filter(l => l.action === "Shipment Delayed").length,
    issues: activityLogs.filter(l => l.action === "Issue Reported").length,
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Actions</p>
                <p className="text-2xl font-bold">{stats.totalActions}</p>
              </div>
              <History className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cleared</p>
                <p className="text-2xl font-bold text-emerald-600">{stats.cleared}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Delayed</p>
                <p className="text-2xl font-bold text-amber-600">{stats.delayed}</p>
              </div>
              <Clock className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Issues</p>
                <p className="text-2xl font-bold text-destructive">{stats.issues}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              Activity Log
            </CardTitle>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by shipment ID, officer, or action..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={activityFilter} onValueChange={setActivityFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter activity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Activities</SelectItem>
                <SelectItem value="cleared">Cleared</SelectItem>
                <SelectItem value="delayed">Delayed</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="issue">Issues</SelectItem>
                <SelectItem value="document">Documents</SelectItem>
                <SelectItem value="inspection">Inspections</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Shipment ID</TableHead>
                  <TableHead>Officer</TableHead>
                  <TableHead>Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                      {log.timestamp}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getActionIcon(log.action)}
                        <Badge variant="outline" className={getActionColor(log.action)}>
                          {log.action}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{log.shipmentId}</TableCell>
                    <TableCell>{log.officer}</TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                      {log.details}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredLogs.length} of {activityLogs.length} activities
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActivityLog;
