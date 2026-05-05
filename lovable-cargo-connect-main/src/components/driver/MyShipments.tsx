import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, MapPin, Clock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";

const MyShipments = () => {
  const { user } = useAuth();
  const [shipments, setShipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetch = async () => {
      const { data } = await supabase.from("shipments").select("*").eq("driver_id", user.id).order("created_at", { ascending: false });
      setShipments(data ?? []);
      setLoading(false);
    };
    fetch();
  }, [user]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in_transit": return "bg-blue-100 text-blue-800";
      case "pending": case "loading": return "bg-amber-100 text-amber-800";
      case "delivered": return "bg-green-100 text-green-800";
      default: return "bg-muted text-muted-foreground";
    }
  };

  if (loading) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Shipments</h1>
        <p className="text-muted-foreground mt-1">View shipments assigned to you</p>
      </div>

      {shipments.length === 0 ? (
        <Card><CardContent className="py-8 text-center text-muted-foreground">No shipments assigned to you yet</CardContent></Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {shipments.map((s) => (
            <Card key={s.id}>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Package className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-lg">{s.tracking_number}</span>
                    <Badge className={getStatusColor(s.status)}>{s.status.replace(/_/g, " ")}</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-green-500 mt-1" />
                      <div><p className="text-sm text-muted-foreground">Pickup</p><p className="font-medium">{s.origin_city || s.origin_address}</p></div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-red-500 mt-1" />
                      <div><p className="text-sm text-muted-foreground">Delivery</p><p className="font-medium">{s.destination_city || s.destination_address}</p></div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{s.cargo_type}</span>
                    {s.weight_kg && <span>• {s.weight_kg} kg</span>}
                    {s.pickup_date && <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {s.pickup_date}</span>}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyShipments;
