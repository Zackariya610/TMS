import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, CheckCircle, Clock, MapPin, Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";

const ClientOverview = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [shipments, setShipments] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    const fetch = async () => {
      const [shipRes, notifRes] = await Promise.all([
        supabase.from("shipments").select("*").eq("client_id", user.id).order("created_at", { ascending: false }),
        supabase.from("notifications").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
      ]);
      setShipments(shipRes.data ?? []);
      setNotifications(notifRes.data ?? []);
      setLoading(false);
    };
    fetch();
  }, [user]);

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <Skeleton key={i} className="h-24 w-full" />)}</div>;

  const total = shipments.length;
  const inTransit = shipments.filter(s => s.status === "in_transit").length;
  const delivered = shipments.filter(s => s.status === "delivered").length;
  const pending = shipments.filter(s => s.status === "pending").length;
  const active = shipments.filter(s => s.status !== "delivered");

  const stats = [
    { title: "Total Shipments", value: total, icon: Package, color: "text-primary" },
    { title: "In Transit", value: inTransit, icon: Truck, color: "text-blue-500" },
    { title: "Delivered", value: delivered, icon: CheckCircle, color: "text-emerald-500" },
    { title: "Pending", value: pending, icon: Clock, color: "text-amber-500" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in_transit": return "bg-blue-100 text-blue-800";
      case "at_border": return "bg-amber-100 text-amber-800";
      case "delivered": return "bg-emerald-100 text-emerald-800";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent><div className="text-2xl font-bold">{stat.value}</div></CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Truck className="h-5 w-5 text-primary" /> Active Shipments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {active.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No active shipments</p>
            ) : active.slice(0, 5).map((s) => (
              <div key={s.id} className="p-4 rounded-lg border border-border bg-card">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-foreground">{s.tracking_number}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{s.origin_city || s.origin_address} → {s.destination_city || s.destination_address}</span>
                    </div>
                  </div>
                  <Badge className={getStatusColor(s.status)}>{s.status.replace(/_/g, " ")}</Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  {s.cargo_type} • {s.weight_kg ? `${s.weight_kg} kg` : ""}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary" /> Recent Updates</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {notifications.length === 0 ? (
              <p className="text-muted-foreground text-sm">No notifications yet</p>
            ) : notifications.map((n) => (
              <div key={n.id} className="flex gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${n.type === "success" ? "bg-emerald-500" : n.type === "warning" ? "bg-amber-500" : "bg-blue-500"}`} />
                <div className="flex-1">
                  <p className="text-sm text-foreground">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{new Date(n.created_at).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClientOverview;
