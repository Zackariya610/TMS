import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, CheckCircle, AlertTriangle, FileText, TrendingUp, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";

const BorderOfficialOverview = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [shipments, setShipments] = useState<any[]>([]);
  const [clearances, setClearances] = useState<any[]>([]);
  const [inspections, setInspections] = useState<any[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const [shipRes, clearRes, inspRes] = await Promise.all([
        supabase.from("shipments").select("*").in("status", ["at_border", "pending", "in_transit"]).order("created_at", { ascending: false }),
        supabase.from("border_clearances").select("*").order("created_at", { ascending: false }),
        supabase.from("inspection_reports").select("*").order("created_at", { ascending: false }),
      ]);
      setShipments(shipRes.data ?? []);
      setClearances(clearRes.data ?? []);
      setInspections(inspRes.data ?? []);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <Skeleton key={i} className="h-24 w-full" />)}</div>;

  const pendingClearances = clearances.filter(c => c.status === "pending").length;
  const clearedToday = clearances.filter(c => c.status === "cleared" && new Date(c.cleared_at).toDateString() === new Date().toDateString()).length;
  const pendingIssues = clearances.filter(c => c.status === "rejected" || c.status === "delayed").length;
  const atBorder = shipments.filter(s => s.status === "at_border");

  const stats = [
    { title: "Awaiting Inspection", value: atBorder.length, icon: Clock, color: "text-amber-500" },
    { title: "Cleared Today", value: clearedToday, icon: CheckCircle, color: "text-emerald-500" },
    { title: "Pending Issues", value: pendingIssues, icon: AlertTriangle, color: "text-destructive" },
    { title: "Total Processed", value: clearances.length, icon: FileText, color: "text-primary" },
  ];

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

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" /> Shipments at Border</CardTitle>
          </CardHeader>
          <CardContent>
            {atBorder.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No shipments at border</p>
            ) : (
              <div className="space-y-4">
                {atBorder.map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                    <div className="space-y-1">
                      <p className="font-medium text-foreground">{s.tracking_number}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {s.origin_city || "—"} → {s.destination_city || "—"}
                      </p>
                    </div>
                    <Badge className="bg-amber-100 text-amber-800">At Border</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5 text-primary" /> Activity Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
                <span className="text-sm font-medium">Cleared</span>
                <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{clearances.filter(c => c.status === "cleared").length}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                <span className="text-sm font-medium">Pending</span>
                <span className="text-lg font-bold text-amber-600 dark:text-amber-400">{pendingClearances}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-destructive/10">
                <span className="text-sm font-medium">Rejected/Delayed</span>
                <span className="text-lg font-bold text-destructive">{pendingIssues}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <span className="text-sm font-medium">Inspections Done</span>
                <span className="text-lg font-bold text-blue-600 dark:text-blue-400">{inspections.length}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BorderOfficialOverview;
