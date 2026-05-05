import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { MapPin, Truck, Clock, Package, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const ShipmentTracking = () => {
  const [shipments, setShipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from("shipments")
        .select("*")
        .in("status", ["in_transit", "at_border", "loading"])
        .order("updated_at", { ascending: false });
      setShipments(data ?? []);
      setLoading(false);
    };
    fetch();
  }, []);

  const filtered = shipments.filter(s =>
    s.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.current_location_description ?? "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Shipment Tracking</h1>
        <p className="text-muted-foreground mt-1">Monitor real-time shipment movement</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by tracking ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5" /> Live Tracking</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-muted rounded-lg h-48 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <MapPin className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Showing {filtered.length} active shipments</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">No active shipments being tracked</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((s) => (
            <Card key={s.id}>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{s.tracking_number}</span>
                  </div>
                  <Badge className={s.status === "in_transit" ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800"}>
                    {s.status.replace(/_/g, " ")}
                  </Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{s.origin_city || s.origin_address} → {s.destination_city || s.destination_address}</span>
                  </div>
                  {s.current_location_description && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Truck className="h-4 w-4" />
                      <span>Current: {s.current_location_description}</span>
                    </div>
                  )}
                  {s.estimated_delivery_date && (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>ETA: {s.estimated_delivery_date}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShipmentTracking;
