import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Truck, Users, CheckCircle, AlertTriangle, TrendingUp, Clock, MapPin, Package 
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const DashboardOverview = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalShipments: 0, activeUsers: 0, delivered: 0, openIssues: 0 });
  const [activeShipments, setActiveShipments] = useState<any[]>([]);
  const [recentLogs, setRecentLogs] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const [shipmentsRes, profilesRes, deliveredRes, issuesRes, activeRes, logsRes] = await Promise.all([
        supabase.from("shipments").select("id", { count: "exact", head: true }),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("shipments").select("id", { count: "exact", head: true }).eq("status", "delivered"),
        supabase.from("issues").select("id", { count: "exact", head: true }).eq("status", "open"),
        supabase.from("shipments").select("*").neq("status", "delivered").order("created_at", { ascending: false }).limit(5),
        supabase.from("system_logs").select("*").order("created_at", { ascending: false }).limit(5),
      ]);

      setStats({
        totalShipments: shipmentsRes.count ?? 0,
        activeUsers: profilesRes.count ?? 0,
        delivered: deliveredRes.count ?? 0,
        openIssues: issuesRes.count ?? 0,
      });
      setActiveShipments(activeRes.data ?? []);
      setRecentLogs(logsRes.data ?? []);
      setLoading(false);
    };
    fetchData();
  }, []);

  const statCards = [
    { title: "Total Shipments", value: stats.totalShipments, icon: Truck, color: "text-primary" },
    { title: "Active Users", value: stats.activeUsers, icon: Users, color: "text-accent" },
    { title: "Completed Deliveries", value: stats.delivered, icon: CheckCircle, color: "text-green-500" },
    { title: "Open Issues", value: stats.openIssues, icon: AlertTriangle, color: "text-destructive" },
  ];

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-28 w-full" />)}
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <Card key={index} className="card-elevated">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-secondary ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              Active Shipments
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activeShipments.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No active shipments</p>
            ) : (
              <div className="space-y-4">
                {activeShipments.map((shipment) => (
                  <div key={shipment.id} className="p-4 bg-secondary/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-sm">{shipment.tracking_number}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-accent/20 text-accent">
                        {shipment.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{shipment.origin_city || shipment.origin_address}</span>
                      <span>→</span>
                      <span>{shipment.destination_city || shipment.destination_address}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentLogs.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No recent activity</p>
            ) : (
              <div className="space-y-4">
                {recentLogs.map((log) => (
                  <div key={log.id} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="p-2 rounded-full bg-primary/20">
                      <TrendingUp className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{log.action}</p>
                      <p className="text-xs text-muted-foreground">{log.entity_type}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(log.created_at).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardOverview;
