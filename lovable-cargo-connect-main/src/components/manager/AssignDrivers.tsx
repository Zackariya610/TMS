import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { User, Truck, Package, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const AssignDrivers = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [unassigned, setUnassigned] = useState<any[]>([]);
  const [drivers, setDrivers] = useState<any[]>([]);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [assignments, setAssignments] = useState<Record<string, { driver: string; vehicle: string }>>({});

  useEffect(() => {
    const fetch = async () => {
      const [shipRes, driverRes, vehRes] = await Promise.all([
        supabase.from("shipments").select("*").is("driver_id", null).order("created_at", { ascending: false }),
        supabase.from("user_roles").select("user_id, role").eq("role", "driver"),
        supabase.from("vehicles").select("*"),
      ]);

      // Get driver profiles
      const driverIds = (driverRes.data ?? []).map(d => d.user_id);
      let driverProfiles: any[] = [];
      if (driverIds.length > 0) {
        const { data } = await supabase.from("profiles").select("*").in("user_id", driverIds);
        driverProfiles = data ?? [];
      }

      setUnassigned(shipRes.data ?? []);
      setDrivers(driverProfiles);
      setVehicles(vehRes.data ?? []);
      setLoading(false);
    };
    fetch();
  }, []);

  const handleAssign = async (shipmentId: string) => {
    const a = assignments[shipmentId];
    if (!a?.driver || !a?.vehicle) {
      toast({ title: "Incomplete", description: "Select both a driver and vehicle", variant: "destructive" });
      return;
    }
    const { error } = await supabase.from("shipments").update({ driver_id: a.driver, vehicle_id: a.vehicle, status: "loading" }).eq("id", shipmentId);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Assigned", description: "Shipment has been assigned" });
      setUnassigned(prev => prev.filter(s => s.id !== shipmentId));
    }
  };

  const updateAssignment = (id: string, field: "driver" | "vehicle", value: string) => {
    setAssignments(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  if (loading) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Assign Drivers & Vehicles</h1>
        <p className="text-muted-foreground mt-1">Allocate drivers and vehicles to pending shipments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><User className="h-5 w-5" /> Available Drivers</CardTitle></CardHeader>
          <CardContent>
            {drivers.length === 0 ? <p className="text-muted-foreground text-sm">No drivers registered</p> : (
              <div className="space-y-3">
                {drivers.map((d) => (
                  <div key={d.id} className="p-3 border border-border rounded-lg">
                    <span className="font-medium">{d.full_name || "Unnamed Driver"}</span>
                    <p className="text-sm text-muted-foreground">{d.phone || "No phone"}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Truck className="h-5 w-5" /> Available Vehicles</CardTitle></CardHeader>
          <CardContent>
            {vehicles.length === 0 ? <p className="text-muted-foreground text-sm">No vehicles registered</p> : (
              <div className="space-y-3">
                {vehicles.map((v) => (
                  <div key={v.id} className="p-3 border border-border rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{v.vehicle_type}</span>
                      <Badge variant={v.status === "available" ? "default" : "secondary"}>{v.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{v.plate_number} • {v.capacity_kg ? `${v.capacity_kg}kg` : "—"}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Package className="h-5 w-5" /> Pending Assignments</CardTitle></CardHeader>
          <CardContent>
            {unassigned.length === 0 ? <p className="text-muted-foreground text-sm">All shipments assigned</p> : (
              <div className="space-y-4">
                {unassigned.map((s) => (
                  <div key={s.id} className="p-4 border border-border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{s.tracking_number}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{s.origin_city || "—"} → {s.destination_city || "—"}</p>
                    <Select value={assignments[s.id]?.driver || ""} onValueChange={(v) => updateAssignment(s.id, "driver", v)}>
                      <SelectTrigger><SelectValue placeholder="Select Driver" /></SelectTrigger>
                      <SelectContent>
                        {drivers.map(d => <SelectItem key={d.user_id} value={d.user_id}>{d.full_name || "Unnamed"}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Select value={assignments[s.id]?.vehicle || ""} onValueChange={(v) => updateAssignment(s.id, "vehicle", v)}>
                      <SelectTrigger><SelectValue placeholder="Select Vehicle" /></SelectTrigger>
                      <SelectContent>
                        {vehicles.filter(v => v.status === "available").map(v => <SelectItem key={v.id} value={v.id}>{v.vehicle_type} - {v.plate_number}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <Button className="w-full" onClick={() => handleAssign(s.id)}>
                      <CheckCircle className="h-4 w-4 mr-2" /> Assign
                    </Button>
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

export default AssignDrivers;
