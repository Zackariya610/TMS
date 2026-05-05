import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Package, Truck, CheckCircle2, MapPin, Clock, AlertCircle } from "lucide-react";

// Mock tracking data
const mockShipments: Record<string, {
  id: string;
  status: "processing" | "in_transit" | "delivered" | "pending";
  origin: string;
  destination: string;
  estimatedDelivery: string;
  lastUpdate: string;
  timeline: Array<{
    status: string;
    location: string;
    date: string;
    completed: boolean;
  }>;
}> = {
  "TRA123456789": {
    id: "TRA123456789",
    status: "in_transit",
    origin: "Lagos, Nigeria",
    destination: "Freetown, Sierra Leone",
    estimatedDelivery: "Dec 30, 2024",
    lastUpdate: "Dec 27, 2024 - 14:30 WAT",
    timeline: [
      { status: "Order Placed", location: "Lagos, Nigeria", date: "Dec 24, 2024", completed: true },
      { status: "Package Picked Up", location: "Lagos Warehouse", date: "Dec 25, 2024", completed: true },
      { status: "In Transit", location: "En route to Cotonou", date: "Dec 27, 2024", completed: true },
      { status: "Customs Clearance", location: "Cotonou Border", date: "Pending", completed: false },
      { status: "Delivered", location: "Freetown, Sierra Leone", date: "Pending", completed: false },
    ],
  },
};

const TrackShipment = () => {
  const [searchParams] = useSearchParams();
  const [trackingId, setTrackingId] = useState(searchParams.get("id") || "");
  const [searchedId, setSearchedId] = useState(searchParams.get("id") || "");
  const [hasSearched, setHasSearched] = useState(!!searchParams.get("id"));

  const shipment = mockShipments[searchedId.toUpperCase()];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedId(trackingId);
    setHasSearched(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "text-green-600 bg-green-100";
      case "in_transit": return "text-accent bg-accent/10";
      case "processing": return "text-blue-600 bg-blue-100";
      default: return "text-muted-foreground bg-muted";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 hero-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
                Track Your Shipment
              </h1>
              <p className="text-primary-foreground/80 text-lg mb-8">
                Enter your tracking number to get real-time updates on your shipment.
              </p>
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Enter tracking number (e.g., TRA123456789)"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    className="pl-12 h-14 bg-card border-0 shadow-lg"
                  />
                </div>
                <Button type="submit" variant="hero" size="xl">
                  Track
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {hasSearched && !shipment && (
              <div className="max-w-xl mx-auto text-center py-12">
                <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
                  <AlertCircle className="w-10 h-10 text-destructive" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Shipment Not Found</h2>
                <p className="text-muted-foreground mb-6">
                  We couldn't find a shipment with tracking number "{searchedId}". 
                  Please check the number and try again.
                </p>
                <p className="text-sm text-muted-foreground">
                  Try: <button 
                    onClick={() => { setTrackingId("TRA123456789"); setSearchedId("TRA123456789"); }}
                    className="text-accent hover:underline font-medium"
                  >
                    TRA123456789
                  </button> (demo)
                </p>
              </div>
            )}

            {shipment && (
              <div className="max-w-4xl mx-auto">
                {/* Status Card */}
                <div className="p-6 lg:p-8 rounded-2xl bg-card border border-border shadow-lg mb-8">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Tracking Number</p>
                      <p className="text-2xl font-bold text-foreground">{shipment.id}</p>
                    </div>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold ${getStatusColor(shipment.status)}`}>
                      <Truck className="w-5 h-5" />
                      {shipment.status === "in_transit" ? "In Transit" : shipment.status.charAt(0).toUpperCase() + shipment.status.slice(1)}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> Origin
                      </p>
                      <p className="font-semibold text-foreground">{shipment.origin}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> Destination
                      </p>
                      <p className="font-semibold text-foreground">{shipment.destination}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
                        <Clock className="w-4 h-4" /> Est. Delivery
                      </p>
                      <p className="font-semibold text-foreground">{shipment.estimatedDelivery}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
                        <Clock className="w-4 h-4" /> Last Update
                      </p>
                      <p className="font-semibold text-foreground">{shipment.lastUpdate}</p>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="p-6 lg:p-8 rounded-2xl bg-card border border-border">
                  <h3 className="text-xl font-bold text-foreground mb-6">Shipment Timeline</h3>
                  <div className="space-y-1">
                    {shipment.timeline.map((event, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            event.completed ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                          }`}>
                            {event.completed ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : (
                              <Package className="w-4 h-4" />
                            )}
                          </div>
                          {index < shipment.timeline.length - 1 && (
                            <div className={`w-0.5 h-16 ${event.completed ? "bg-accent" : "bg-muted"}`} />
                          )}
                        </div>
                        <div className="pb-8">
                          <p className={`font-semibold ${event.completed ? "text-foreground" : "text-muted-foreground"}`}>
                            {event.status}
                          </p>
                          <p className="text-sm text-muted-foreground">{event.location}</p>
                          <p className="text-sm text-muted-foreground">{event.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TrackShipment;
