import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle, Plus, Clock, XCircle, FileWarning, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DelayIssueReporting = () => {
  const [selectedShipment, setSelectedShipment] = useState("");
  const [issueType, setIssueType] = useState("");
  const [severity, setSeverity] = useState("");
  const [description, setDescription] = useState("");
  const [actionTaken, setActionTaken] = useState("");
  const { toast } = useToast();

  const activeShipments = [
    { id: "SHP-2024-001", carrier: "TransAfric Logistics", status: "Awaiting Inspection" },
    { id: "SHP-2024-002", carrier: "West Coast Freight", status: "Documents Pending" },
    { id: "SHP-2024-003", carrier: "Sahel Transport", status: "Under Review" },
    { id: "SHP-2024-004", carrier: "Pan African Cargo", status: "Awaiting Inspection" },
  ];

  const reportedIssues = [
    { id: "ISS-001", shipmentId: "SHP-2024-015", type: "Document Discrepancy", severity: "Medium", status: "Resolved", date: "2024-01-16 14:30" },
    { id: "ISS-002", shipmentId: "SHP-2024-012", type: "Cargo Seizure", severity: "High", status: "Under Investigation", date: "2024-01-16 11:15" },
    { id: "ISS-003", shipmentId: "SHP-2024-011", type: "Border Delay", severity: "Low", status: "Resolved", date: "2024-01-15 16:45" },
    { id: "ISS-004", shipmentId: "SHP-2024-008", type: "Missing Documents", severity: "Medium", status: "Pending", date: "2024-01-15 09:20" },
    { id: "ISS-005", shipmentId: "SHP-2024-006", type: "Customs Violation", severity: "High", status: "Escalated", date: "2024-01-14 13:00" },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High": return "bg-destructive text-destructive-foreground";
      case "Medium": return "bg-amber-500 text-white";
      case "Low": return "bg-muted text-muted-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100";
      case "Pending": return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100";
      case "Under Investigation": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100";
      case "Escalated": return "bg-destructive/20 text-destructive";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleSubmitIssue = () => {
    if (!selectedShipment || !issueType || !severity) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Issue Reported",
      description: `Issue for shipment ${selectedShipment} has been logged`,
    });

    setSelectedShipment("");
    setIssueType("");
    setSeverity("");
    setDescription("");
    setActionTaken("");
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Report New Issue
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Select Shipment *</Label>
              <Select value={selectedShipment} onValueChange={setSelectedShipment}>
                <SelectTrigger>
                  <SelectValue placeholder="Select affected shipment" />
                </SelectTrigger>
                <SelectContent>
                  {activeShipments.map((shipment) => (
                    <SelectItem key={shipment.id} value={shipment.id}>
                      {shipment.id} - {shipment.carrier}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Issue Type *</Label>
              <Select value={issueType} onValueChange={setIssueType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select issue type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="border_delay">Border Delay</SelectItem>
                  <SelectItem value="document_discrepancy">Document Discrepancy</SelectItem>
                  <SelectItem value="missing_documents">Missing Documents</SelectItem>
                  <SelectItem value="cargo_seizure">Cargo Seizure</SelectItem>
                  <SelectItem value="customs_violation">Customs Violation</SelectItem>
                  <SelectItem value="prohibited_goods">Prohibited Goods</SelectItem>
                  <SelectItem value="vehicle_issue">Vehicle/Driver Issue</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Severity *</Label>
              <Select value={severity} onValueChange={setSeverity}>
                <SelectTrigger>
                  <SelectValue placeholder="Select severity level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>Low - Minor delay or issue</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="medium">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                      <span>Medium - Requires attention</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="high">
                    <div className="flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-destructive" />
                      <span>High - Critical issue</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Issue Description</Label>
              <Textarea
                placeholder="Describe the issue in detail..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Action Taken</Label>
              <Textarea
                placeholder="Describe any immediate actions taken..."
                value={actionTaken}
                onChange={(e) => setActionTaken(e.target.value)}
                rows={3}
              />
            </div>

            <Button onClick={handleSubmitIssue} className="w-full">
              <FileWarning className="h-4 w-4 mr-2" />
              Submit Issue Report
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-primary" />
              Recent Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Issue ID</TableHead>
                    <TableHead>Shipment</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reportedIssues.map((issue) => (
                    <TableRow key={issue.id}>
                      <TableCell className="font-medium">{issue.id}</TableCell>
                      <TableCell>{issue.shipmentId}</TableCell>
                      <TableCell className="text-sm">{issue.type}</TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(issue.severity)}>
                          {issue.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(issue.status)}>
                          {issue.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DelayIssueReporting;
