import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, Clock, CheckCircle, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";

const DriverOverview = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [shipments, setShipments] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetch = async () => {
      const { data } = await supabase.from("shipments").select("*").eq("driver_id", user.id).order("created_at", { ascending: false });
      setShipments(data ?? []);
      setLoading(false);
    };
    fetch();
  }, [user]);

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <Skeleton key={i} className="h-24 w-full" />)}</div>;

  const assigned = shipments.length;
  const inTransit = shipments.filter(s => s.status === "in_transit").length;
  const delivered = shipments.filter(s => s.status === "delivered").length;
  const pending = shipments.filter(s => s.status === "pending" || s.status === "loading").length;
  const currentTask = shipments.find(s => s.status === "in_transit");
  const upcoming = shipments.filter(s => s.status === "pending" || s.status === "loading");

  const stats = [
    { label: "Assigned", value: assigned, icon: Package, color: "text-blue-500" },
    { label: "In Transit", value: inTransit, icon: Truck, color: "text-purple-500" },
    { label: "Delivered", value: delivered, icon: CheckCircle, color: "text-green-500" },
    { label: "Pending", value: pending, icon: Clock, color: "text-amber-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">View your assigned shipments and tasks</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {currentTask ? (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Truck className="h-5 w-5 text-primary" /> Current Delivery</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-lg">{currentTask.tracking_number}</span>
                <Badge className="bg-blue-100 text-blue-800">In Transit</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-green-500 mt-1" />
                  <div><p className="text-sm text-muted-foreground">Origin</p><p className="font-medium">{currentTask.origin_city || currentTask.origin_address}</p></div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-red-500 mt-1" />
                  <div><p className="text-sm text-muted-foreground">Destination</p><p className="font-medium">{currentTask.destination_city || currentTask.destination_address}</p></div>
                </div>
              </div>
              {currentTask.current_location_description && (
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">Current Location</p>
                  <p className="font-medium">{currentTask.current_location_description}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card><CardContent className="py-8 text-center text-muted-foreground">No active delivery task</CardContent></Card>
      )}

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5" /> Upcoming Tasks</CardTitle></CardHeader>
        <CardContent>
          {upcoming.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">No upcoming tasks</p>
          ) : (
            <div className="space-y-3">
              {upcoming.map(s => (
                <div key={s.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <p className="font-medium">{s.tracking_number}</p>
                    <p className="text-sm text-muted-foreground">{s.origin_city || "—"} → {s.destination_city || "—"}</p>
                  </div>
                  <Badge variant="secondary">{s.status.replace(/_/g, " ")}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DriverOverview;
