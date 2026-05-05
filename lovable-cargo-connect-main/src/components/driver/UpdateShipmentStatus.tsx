import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { RefreshCw, Package, Truck, MapPin, Clock, CheckCircle, AlertTriangle } from "lucide-react";

const activeShipment = {
  id: "TRK-12345679",
  origin: "Lagos, Nigeria",
  destination: "Freetown, Sierra Leone",
  currentStatus: "In Transit",
};

const statusOptions = [
  { value: "in-transit", label: "In Transit", description: "Currently on the way to destination", icon: Truck },
  { value: "at-border", label: "At Border", description: "Waiting at border checkpoint", icon: MapPin },
  { value: "customs-clearance", label: "Customs Clearance", description: "Undergoing customs processing", icon: Clock },
  { value: "delayed", label: "Delayed", description: "Shipment is delayed", icon: AlertTriangle },
  { value: "delivered", label: "Delivered", description: "Successfully delivered to recipient", icon: CheckCircle },
];

const UpdateShipmentStatus = () => {
  const { toast } = useToast();
  const [selectedStatus, setSelectedStatus] = useState("in-transit");
  const [notes, setNotes] = useState("");

  const handleUpdate = () => {
    toast({
      title: "Status Updated",
      description: `Shipment ${activeShipment.id} status changed to ${statusOptions.find(s => s.value === selectedStatus)?.label}`,
    });
    setNotes("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Update Shipment Status</h1>
        <p className="text-muted-foreground mt-1">Update shipment progress (In Transit, At Border, Delayed, Delivered)</p>
      </div>

      {/* Current Shipment */}
      <Card className="border-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Active Shipment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-lg">{activeShipment.id}</p>
              <p className="text-muted-foreground">
                {activeShipment.origin} → {activeShipment.destination}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Current Status</p>
              <p className="font-medium text-primary">{activeShipment.currentStatus}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Select New Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={selectedStatus} onValueChange={setSelectedStatus} className="space-y-3">
            {statusOptions.map((status) => (
              <div
                key={status.value}
                className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedStatus === status.value
                    ? "border-primary bg-primary/5"
                    : "border-border hover:bg-muted/50"
                }`}
                onClick={() => setSelectedStatus(status.value)}
              >
                <RadioGroupItem value={status.value} id={status.value} />
                <status.icon className={`h-5 w-5 ${
                  status.value === "delayed" ? "text-amber-500" :
                  status.value === "delivered" ? "text-green-500" :
                  "text-primary"
                }`} />
                <div className="flex-1">
                  <Label htmlFor={status.value} className="font-medium cursor-pointer">
                    {status.label}
                  </Label>
                  <p className="text-sm text-muted-foreground">{status.description}</p>
                </div>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Notes (Optional)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any additional notes about the status update..."
            rows={4}
          />
          <Button onClick={handleUpdate} className="w-full">
            <RefreshCw className="h-4 w-4 mr-2" />
            Update Status
          </Button>
        </CardContent>
      </Card>

      {/* Status History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Status Updates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="font-medium">In Transit</p>
                <p className="text-sm text-muted-foreground">Jan 2, 2025 - 10:30 AM</p>
                <p className="text-sm text-muted-foreground">Departed from Lagos warehouse</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-muted mt-2" />
              <div>
                <p className="font-medium">At Border</p>
                <p className="text-sm text-muted-foreground">Jan 2, 2025 - 2:45 PM</p>
                <p className="text-sm text-muted-foreground">Arrived at Seme Border</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-muted mt-2" />
              <div>
                <p className="font-medium">Customs Clearance</p>
                <p className="text-sm text-muted-foreground">Jan 2, 2025 - 3:00 PM</p>
                <p className="text-sm text-muted-foreground">Documents submitted for clearance</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UpdateShipmentStatus;
