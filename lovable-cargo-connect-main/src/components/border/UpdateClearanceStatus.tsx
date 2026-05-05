import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, XCircle, Clock, AlertTriangle, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const UpdateClearanceStatus = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedShipment, setSelectedShipment] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState("");
  const [remarks, setRemarks] = useState("");
  const { toast } = useToast();

  const shipments = [
    { id: "SHP-2024-001", carrier: "TransAfric Logistics", cargoType: "Electronics", currentStatus: "Awaiting Inspection", arrivalTime: "08:30 AM" },
    { id: "SHP-2024-002", carrier: "West Coast Freight", cargoType: "Textiles", currentStatus: "Documents Pending", arrivalTime: "09:15 AM" },
    { id: "SHP-2024-003", carrier: "Sahel Transport", cargoType: "Agricultural", currentStatus: "Awaiting Inspection", arrivalTime: "10:00 AM" },
    { id: "SHP-2024-004", carrier: "Pan African Cargo", cargoType: "Machinery", currentStatus: "Under Review", arrivalTime: "10:45 AM" },
  ];

  const statusOptions = [
    { value: "cleared", label: "Cleared", icon: CheckCircle, color: "text-emerald-500" },
    { value: "delayed", label: "Delayed", icon: Clock, color: "text-amber-500" },
    { value: "rejected", label: "Rejected", icon: XCircle, color: "text-destructive" },
    { value: "pending_documents", label: "Pending Documents", icon: AlertTriangle, color: "text-orange-500" },
    { value: "under_inspection", label: "Under Inspection", icon: Clock, color: "text-blue-500" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Cleared": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100";
      case "Awaiting Inspection": return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100";
      case "Documents Pending": return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100";
      case "Under Review": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleUpdateStatus = () => {
    if (!selectedShipment || !newStatus) {
      toast({
        title: "Error",
        description: "Please select a shipment and status",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Status Updated",
      description: `Shipment ${selectedShipment} has been marked as ${newStatus}`,
    });

    setSelectedShipment(null);
    setNewStatus("");
    setRemarks("");
  };

  const filteredShipments = shipments.filter(s => 
    s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.carrier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            Update Clearance Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search shipment ID or carrier..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="rounded-md border mb-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Select</TableHead>
                  <TableHead>Shipment ID</TableHead>
                  <TableHead>Carrier</TableHead>
                  <TableHead>Cargo Type</TableHead>
                  <TableHead>Current Status</TableHead>
                  <TableHead>Arrival Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredShipments.map((shipment) => (
                  <TableRow 
                    key={shipment.id}
                    className={selectedShipment === shipment.id ? "bg-primary/10" : ""}
                  >
                    <TableCell>
                      <input
                        type="radio"
                        name="shipment"
                        checked={selectedShipment === shipment.id}
                        onChange={() => setSelectedShipment(shipment.id)}
                        className="h-4 w-4"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{shipment.id}</TableCell>
                    <TableCell>{shipment.carrier}</TableCell>
                    <TableCell>{shipment.cargoType}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(shipment.currentStatus)}>
                        {shipment.currentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>{shipment.arrivalTime}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {selectedShipment && (
            <Card className="bg-muted/30">
              <CardHeader>
                <CardTitle className="text-lg">Update Status for {selectedShipment}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>New Status</Label>
                  <Select value={newStatus} onValueChange={setNewStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select new status" />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex items-center gap-2">
                            <option.icon className={`h-4 w-4 ${option.color}`} />
                            <span>{option.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Remarks / Notes</Label>
                  <Textarea
                    placeholder="Add any remarks or notes about this status update..."
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    rows={4}
                  />
                </div>

                <div className="flex gap-3">
                  <Button onClick={handleUpdateStatus} className="flex-1">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Update Status
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSelectedShipment(null);
                      setNewStatus("");
                      setRemarks("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UpdateClearanceStatus;
