import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Route, Clock, MapPin, Plus, Edit, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const RouteManagement = () => {
  const { toast } = useToast();
  const [routes, setRoutes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({ name: "", origin_city: "", origin_country: "Nigeria", destination_city: "", destination_country: "Sierra Leone", distance_km: "", estimated_duration_hours: "", border_crossings: "" });

  const fetchRoutes = async () => {
    const { data } = await supabase.from("routes").select("*").order("created_at", { ascending: false });
    setRoutes(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchRoutes(); }, []);

  const handleAdd = async () => {
    if (!form.name || !form.origin_city || !form.destination_city) {
      toast({ title: "Error", description: "Fill in required fields", variant: "destructive" });
      return;
    }
    const { error } = await supabase.from("routes").insert({
      name: form.name,
      origin_city: form.origin_city,
      origin_country: form.origin_country,
      destination_city: form.destination_city,
      destination_country: form.destination_country,
      distance_km: form.distance_km ? Number(form.distance_km) : null,
      estimated_duration_hours: form.estimated_duration_hours ? Number(form.estimated_duration_hours) : null,
      border_crossings: form.border_crossings ? form.border_crossings.split(",").map(s => s.trim()) : [],
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Route Added" });
      setShowAddForm(false);
      setForm({ name: "", origin_city: "", origin_country: "Nigeria", destination_city: "", destination_country: "Sierra Leone", distance_km: "", estimated_duration_hours: "", border_crossings: "" });
      fetchRoutes();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("routes").delete().eq("id", id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else { toast({ title: "Route Deleted" }); fetchRoutes(); }
  };

  if (loading) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Route Management</h1>
          <p className="text-muted-foreground mt-1">Manage shipment routes and schedules</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)}><Plus className="h-4 w-4 mr-2" /> Add Route</Button>
      </div>

      {showAddForm && (
        <Card>
          <CardHeader><CardTitle>Add New Route</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Route Name *</Label><Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Lagos - Freetown Express" /></div>
              <div className="space-y-2"><Label>Origin City *</Label><Input value={form.origin_city} onChange={e => setForm({...form, origin_city: e.target.value})} /></div>
              <div className="space-y-2"><Label>Origin Country</Label><Input value={form.origin_country} onChange={e => setForm({...form, origin_country: e.target.value})} /></div>
              <div className="space-y-2"><Label>Destination City *</Label><Input value={form.destination_city} onChange={e => setForm({...form, destination_city: e.target.value})} /></div>
              <div className="space-y-2"><Label>Destination Country</Label><Input value={form.destination_country} onChange={e => setForm({...form, destination_country: e.target.value})} /></div>
              <div className="space-y-2"><Label>Distance (km)</Label><Input type="number" value={form.distance_km} onChange={e => setForm({...form, distance_km: e.target.value})} /></div>
              <div className="space-y-2"><Label>Duration (hours)</Label><Input type="number" value={form.estimated_duration_hours} onChange={e => setForm({...form, estimated_duration_hours: e.target.value})} /></div>
              <div className="space-y-2"><Label>Border Crossings (comma-separated)</Label><Input value={form.border_crossings} onChange={e => setForm({...form, border_crossings: e.target.value})} /></div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setShowAddForm(false)}>Cancel</Button>
              <Button onClick={handleAdd}>Save Route</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {routes.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">No routes configured yet. Add your first route above.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {routes.map((route) => (
            <Card key={route.id}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Route className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold">{route.name}</h3>
                      <Badge variant={route.status === "active" ? "default" : "secondary"}>{route.status}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{route.origin_city}, {route.origin_country} → {route.destination_city}, {route.destination_country}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      {route.distance_km && <span className="flex items-center gap-1"><Route className="h-4 w-4" />{route.distance_km} km</span>}
                      {route.estimated_duration_hours && <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{route.estimated_duration_hours} hours</span>}
                    </div>
                    {route.border_crossings?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {route.border_crossings.map((c: string, i: number) => <Badge key={i} variant="outline" className="text-xs">{c}</Badge>)}
                      </div>
                    )}
                  </div>
                  <Button variant="outline" size="sm" className="text-destructive" onClick={() => handleDelete(route.id)}>
                    <Trash2 className="h-4 w-4 mr-1" /> Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default RouteManagement;
