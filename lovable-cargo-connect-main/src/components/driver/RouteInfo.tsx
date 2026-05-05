import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Route, MapPin, Clock, AlertTriangle, Phone, FileText } from "lucide-react";

const routeDetails = {
  name: "Lagos - Freetown Express",
  totalDistance: "1,200 km",
  estimatedTime: "18 hours",
  remainingDistance: "420 km",
  remainingTime: "6 hours",
};

const checkpoints = [
  { name: "Lagos Warehouse", status: "completed", time: "Jan 2, 8:00 AM", notes: "Pickup completed" },
  { name: "Ibadan Checkpoint", status: "completed", time: "Jan 2, 10:30 AM", notes: "Security check passed" },
  { name: "Seme Border (Nigeria)", status: "completed", time: "Jan 2, 2:45 PM", notes: "Exit clearance obtained" },
  { name: "Cotonou, Benin", status: "completed", time: "Jan 2, 4:00 PM", notes: "Transit through Benin" },
  { name: "Lome, Togo", status: "completed", time: "Jan 2, 7:00 PM", notes: "Refueling stop" },
  { name: "Accra, Ghana", status: "current", time: "In Progress", notes: "Currently here" },
  { name: "Abidjan, Ivory Coast", status: "upcoming", time: "Expected: Jan 3, 2:00 AM", notes: "" },
  { name: "Monrovia, Liberia", status: "upcoming", time: "Expected: Jan 3, 8:00 AM", notes: "" },
  { name: "Freetown Border", status: "upcoming", time: "Expected: Jan 3, 12:00 PM", notes: "" },
  { name: "Freetown Warehouse", status: "upcoming", time: "Expected: Jan 3, 2:00 PM", notes: "Final destination" },
];

const instructions = [
  { type: "important", text: "Carry all customs documentation in the front cabin" },
  { type: "important", text: "Contact dispatch before crossing each border" },
  { type: "info", text: "Approved rest stops: Accra Truck Park, Monrovia Transit Center" },
  { type: "info", text: "Maximum speed limit on Ghana highways: 100 km/h" },
  { type: "warning", text: "Heavy traffic expected at Abidjan - Avoid 7-9 AM local time" },
];

const contacts = [
  { name: "Dispatch Center", phone: "+234 801 234 5678", available: "24/7" },
  { name: "Route Manager", phone: "+234 802 345 6789", available: "8 AM - 8 PM" },
  { name: "Emergency Support", phone: "+234 800 123 4567", available: "24/7" },
];

const RouteInfo = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Route Information</h1>
        <p className="text-muted-foreground mt-1">View assigned route and delivery instructions</p>
      </div>

      {/* Route Summary */}
      <Card className="border-primary">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Route className="h-5 w-5" />
            {routeDetails.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Distance</p>
              <p className="text-xl font-bold">{routeDetails.totalDistance}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Estimated Time</p>
              <p className="text-xl font-bold">{routeDetails.estimatedTime}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Remaining</p>
              <p className="text-xl font-bold text-primary">{routeDetails.remainingDistance}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ETA</p>
              <p className="text-xl font-bold text-primary">{routeDetails.remainingTime}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Checkpoints */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Route Checkpoints
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {checkpoints.map((checkpoint, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className={`h-4 w-4 rounded-full ${
                    checkpoint.status === "completed" ? "bg-green-500" :
                    checkpoint.status === "current" ? "bg-blue-500 animate-pulse" :
                    "bg-muted"
                  }`} />
                  {index < checkpoints.length - 1 && (
                    <div className={`w-0.5 h-12 ${
                      checkpoint.status === "completed" ? "bg-green-500" : "bg-muted"
                    }`} />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between">
                    <p className={`font-medium ${
                      checkpoint.status === "current" ? "text-primary" : ""
                    }`}>
                      {checkpoint.name}
                    </p>
                    {checkpoint.status === "current" && (
                      <Badge className="bg-blue-100 text-blue-800">Current</Badge>
                    )}
                    {checkpoint.status === "completed" && (
                      <Badge className="bg-green-100 text-green-800">Completed</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3" />
                    {checkpoint.time}
                  </p>
                  {checkpoint.notes && (
                    <p className="text-sm text-muted-foreground mt-1">{checkpoint.notes}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Delivery Instructions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {instructions.map((instruction, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg flex items-start gap-3 ${
                  instruction.type === "important" ? "bg-red-50 border border-red-200" :
                  instruction.type === "warning" ? "bg-amber-50 border border-amber-200" :
                  "bg-blue-50 border border-blue-200"
                }`}
              >
                <AlertTriangle className={`h-5 w-5 flex-shrink-0 ${
                  instruction.type === "important" ? "text-red-500" :
                  instruction.type === "warning" ? "text-amber-500" :
                  "text-blue-500"
                }`} />
                <p className={`text-sm ${
                  instruction.type === "important" ? "text-red-800" :
                  instruction.type === "warning" ? "text-amber-800" :
                  "text-blue-800"
                }`}>
                  {instruction.text}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Emergency Contacts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {contacts.map((contact, index) => (
              <div key={index} className="p-4 border border-border rounded-lg">
                <p className="font-medium">{contact.name}</p>
                <p className="text-primary font-medium">{contact.phone}</p>
                <p className="text-sm text-muted-foreground">{contact.available}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RouteInfo;
