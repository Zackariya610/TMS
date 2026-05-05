import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { ClipboardList, Plus, FileText, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const InspectionReports = () => {
  const [selectedShipment, setSelectedShipment] = useState("");
  const [inspectionType, setInspectionType] = useState("");
  const [findings, setFindings] = useState("");
  const [recommendations, setRecommendations] = useState("");
  const [documentsVerified, setDocumentsVerified] = useState(false);
  const [cargoInspected, setCargoInspected] = useState(false);
  const [vehicleChecked, setVehicleChecked] = useState(false);
  const { toast } = useToast();

  const pendingInspections = [
    { id: "SHP-2024-001", carrier: "TransAfric Logistics", cargoType: "Electronics", arrivalTime: "08:30 AM" },
    { id: "SHP-2024-003", carrier: "Sahel Transport", cargoType: "Agricultural", arrivalTime: "10:00 AM" },
    { id: "SHP-2024-004", carrier: "Pan African Cargo", cargoType: "Machinery", arrivalTime: "10:45 AM" },
  ];

  const previousReports = [
    { id: "RPT-001", shipmentId: "SHP-2024-010", date: "2024-01-16", type: "Full Inspection", result: "Passed", inspector: "Officer Kamara" },
    { id: "RPT-002", shipmentId: "SHP-2024-009", date: "2024-01-16", type: "Document Verification", result: "Passed", inspector: "Officer Sesay" },
    { id: "RPT-003", shipmentId: "SHP-2024-008", date: "2024-01-15", type: "Cargo Inspection", result: "Issues Found", inspector: "Officer Kamara" },
    { id: "RPT-004", shipmentId: "SHP-2024-007", date: "2024-01-15", type: "Full Inspection", result: "Passed", inspector: "Officer Bangura" },
  ];

  const getResultColor = (result: string) => {
    switch (result) {
      case "Passed": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100";
      case "Issues Found": return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100";
      case "Failed": return "bg-destructive/20 text-destructive";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleSubmitReport = () => {
    if (!selectedShipment || !inspectionType) {
      toast({
        title: "Error",
        description: "Please select a shipment and inspection type",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Report Submitted",
      description: `Inspection report for ${selectedShipment} has been recorded`,
    });

    setSelectedShipment("");
    setInspectionType("");
    setFindings("");
    setRecommendations("");
    setDocumentsVerified(false);
    setCargoInspected(false);
    setVehicleChecked(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Create Inspection Report
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Select Shipment</Label>
              <Select value={selectedShipment} onValueChange={setSelectedShipment}>
                <SelectTrigger>
                  <SelectValue placeholder="Select shipment to inspect" />
                </SelectTrigger>
                <SelectContent>
                  {pendingInspections.map((shipment) => (
                    <SelectItem key={shipment.id} value={shipment.id}>
                      {shipment.id} - {shipment.carrier} ({shipment.cargoType})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Inspection Type</Label>
              <Select value={inspectionType} onValueChange={setInspectionType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select inspection type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full Inspection</SelectItem>
                  <SelectItem value="document">Document Verification</SelectItem>
                  <SelectItem value="cargo">Cargo Inspection</SelectItem>
                  <SelectItem value="vehicle">Vehicle Check</SelectItem>
                  <SelectItem value="random">Random Spot Check</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Inspection Checklist</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="documents" 
                    checked={documentsVerified}
                    onCheckedChange={(checked) => setDocumentsVerified(checked as boolean)}
                  />
                  <label htmlFor="documents" className="text-sm">Documents Verified</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="cargo" 
                    checked={cargoInspected}
                    onCheckedChange={(checked) => setCargoInspected(checked as boolean)}
                  />
                  <label htmlFor="cargo" className="text-sm">Cargo Inspected</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="vehicle" 
                    checked={vehicleChecked}
                    onCheckedChange={(checked) => setVehicleChecked(checked as boolean)}
                  />
                  <label htmlFor="vehicle" className="text-sm">Vehicle Checked</label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Findings</Label>
              <Textarea
                placeholder="Document inspection findings..."
                value={findings}
                onChange={(e) => setFindings(e.target.value)}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Recommendations</Label>
              <Textarea
                placeholder="Add recommendations or required actions..."
                value={recommendations}
                onChange={(e) => setRecommendations(e.target.value)}
                rows={3}
              />
            </div>

            <Button onClick={handleSubmitReport} className="w-full">
              <ClipboardList className="h-4 w-4 mr-2" />
              Submit Inspection Report
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Recent Inspection Reports
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report ID</TableHead>
                    <TableHead>Shipment</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {previousReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.id}</TableCell>
                      <TableCell>{report.shipmentId}</TableCell>
                      <TableCell>{report.type}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getResultColor(report.result)}>
                          {report.result}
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

export default InspectionReports;
