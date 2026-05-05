import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Search, MapPin, Truck, Package, CheckCircle, Clock, Building } from "lucide-react";

const TrackMyShipment = () => {
  const [trackingId, setTrackingId] = useState("");
  const [shipmentData, setShipmentData] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);

  const mockShipmentData = {
    id: "SHP-2024-001",
    status: "In Transit",
    progress: 65,
    origin: { city: "Lagos", country: "Nigeria", address: "15 Apapa Wharf Road" },
    destination: { city: "Freetown", country: "Sierra Leone", address: "42 Wilberforce Street" },
    eta: "January 18, 2024 - 4:00 PM",
    carrier: "TransAfric Logistics",
    weight: "2,500 kg",
    cargoType: "Electronics",
    timeline: [
      { status: "Shipment Created", location: "Lagos, Nigeria", time: "Jan 15, 2024 - 06:00 AM", completed: true, icon: Package },
      { status: "Picked Up", location: "Lagos Warehouse", time: "Jan 15, 2024 - 08:30 AM", completed: true, icon: Building },
      { status: "In Transit", location: "On route to border", time: "Jan 15, 2024 - 10:00 AM", completed: true, icon: Truck },
      { status: "Border Checkpoint", location: "Seme Border", time: "Jan 16, 2024 - 02:00 PM", completed: true, icon: Building },
      { status: "Customs Cleared", location: "Seme Border", time: "Jan 16, 2024 - 04:30 PM", completed: true, icon: CheckCircle },
      { status: "In Transit", location: "En route to destination", time: "Jan 17, 2024 - 08:00 AM", completed: true, icon: Truck },
      { status: "Out for Delivery", location: "Freetown", time: "Pending", completed: false, icon: Truck },
      { status: "Delivered", location: "Destination", time: "Pending", completed: false, icon: CheckCircle },
    ]
  };

  const handleTrack = () => {
    if (!trackingId.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setShipmentData(mockShipmentData);
      setIsSearching(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Transit": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100";
      case "Delivered": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100";
      case "At Border": return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            Track Your Shipment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Enter your tracking ID (e.g., SHP-2024-001)"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                className="pl-10"
                onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              />
            </div>
            <Button onClick={handleTrack} disabled={isSearching}>
              {isSearching ? "Searching..." : "Track"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {shipmentData && (
        <>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  Shipment {shipmentData.id}
                </CardTitle>
                <Badge className={getStatusColor(shipmentData.status)}>
                  {shipmentData.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Progress</span>
                  <span className="font-medium">{shipmentData.progress}%</span>
                </div>
                <Progress value={shipmentData.progress} className="h-3" />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-emerald-600" />
                    <span className="font-medium text-emerald-700 dark:text-emerald-300">Origin</span>
                  </div>
                  <p className="font-semibold">{shipmentData.origin.city}, {shipmentData.origin.country}</p>
                  <p className="text-sm text-muted-foreground">{shipmentData.origin.address}</p>
                </div>
                <div className="p-4 rounded-lg bg-primary/10">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="font-medium text-primary">Destination</span>
                  </div>
                  <p className="font-semibold">{shipmentData.destination.city}, {shipmentData.destination.country}</p>
                  <p className="text-sm text-muted-foreground">{shipmentData.destination.address}</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                <div>
                  <p className="text-sm text-muted-foreground">Carrier</p>
                  <p className="font-medium">{shipmentData.carrier}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Cargo Type</p>
                  <p className="font-medium">{shipmentData.cargoType}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Weight</p>
                  <p className="font-medium">{shipmentData.weight}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ETA</p>
                  <p className="font-medium">{shipmentData.eta}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Shipment Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                {shipmentData.timeline.map((event: any, index: number) => (
                  <div key={index} className="flex gap-4 pb-6 last:pb-0">
                    <div className="relative flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        event.completed 
                          ? "bg-primary text-primary-foreground" 
                          : "bg-muted text-muted-foreground"
                      }`}>
                        <event.icon className="h-5 w-5" />
                      </div>
                      {index < shipmentData.timeline.length - 1 && (
                        <div className={`absolute top-10 w-0.5 h-full ${
                          event.completed ? "bg-primary" : "bg-muted"
                        }`} />
                      )}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className={`font-medium ${event.completed ? "text-foreground" : "text-muted-foreground"}`}>
                        {event.status}
                      </p>
                      <p className="text-sm text-muted-foreground">{event.location}</p>
                      <p className="text-sm text-muted-foreground">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default TrackMyShipment;
