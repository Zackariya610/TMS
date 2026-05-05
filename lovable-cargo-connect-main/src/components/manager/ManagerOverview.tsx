import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Truck, Clock, CheckCircle, TrendingUp, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const ManagerOverview = () => {
  const [loading, setLoading] = useState(true);
  const [shipments, setShipments] = useState<any[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("shipments").select("*").order("created_at", { ascending: false });
      setShipments(data ?? []);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return <div className="space-y-4"><Skeleton className="h-28 w-full" /><Skeleton className="h-64 w-full" /></div>;

  const count = (status: string) => shipments.filter(s => s.status === status).length;
  const pending = shipments.filter(s => !s.driver_id).length;
  const delivered = shipments.filter(s => s.status === "delivered").length;
  const onTime = shipments.length > 0 ? Math.round((delivered / Math.max(shipments.length, 1)) * 100) : 0;

  const stats = [
    { label: "Active Shipments", value: shipments.length, icon: Package, color: "text-blue-500" },
    { label: "Pending Assignments", value: pending, icon: Clock, color: "text-amber-500" },
    { label: "In Transit", value: count("in_transit"), icon: Truck, color: "text-purple-500" },
    { label: "Delivered", value: delivered, icon: CheckCircle, color: "text-green-500" },
    { label: "Completion Rate", value: `${onTime}%`, icon: TrendingUp, color: "text-emerald-500" },
    { label: "Delayed", value: count("delayed"), icon: AlertTriangle, color: "text-red-500" },
  ];

  const recentShipments = shipments.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Monitor your shipment operations and performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`h-10 w-10 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Recent Shipments</CardTitle></CardHeader>
        <CardContent>
          {recentShipments.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No shipments yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Tracking ID</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Origin</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Destination</th>
                    <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentShipments.map((s) => (
                    <tr key={s.id} className="border-b border-border last:border-0">
                      <td className="py-3 px-4 font-medium">{s.tracking_number}</td>
                      <td className="py-3 px-4 text-muted-foreground">{s.origin_city || s.origin_address}</td>
                      <td className="py-3 px-4 text-muted-foreground">{s.destination_city || s.destination_address}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          s.status === "delivered" ? "bg-green-100 text-green-800" :
                          s.status === "in_transit" ? "bg-blue-100 text-blue-800" :
                          s.status === "at_border" ? "bg-purple-100 text-purple-800" :
                          "bg-amber-100 text-amber-800"
                        }`}>
                          {s.status.replace(/_/g, " ")}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ManagerOverview;
