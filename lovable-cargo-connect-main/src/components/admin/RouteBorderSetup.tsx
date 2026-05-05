import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Trash2,
  MapPin,
  Route,
  Flag,
  Clock,
  Loader2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";

type RouteRow = {
  id: string;
  name: string;
  origin_city: string;
  origin_country: string;
  destination_city: string;
  destination_country: string;
  distance_km: number | null;
  estimated_duration_hours: number | null;
  border_crossings: string[] | null;
  status: string;
};

type BorderPointRow = {
  id: string;
  name: string;
  country: string;
  type: string;
  operating_hours: string;
  status: string;
};

const RouteBorderSetup = () => {
  const [routes, setRoutes] = useState<RouteRow[]>([]);
  const [borderPoints, setBorderPoints] = useState<BorderPointRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [isAddRouteOpen, setIsAddRouteOpen] = useState(false);
  const [isAddBorderOpen, setIsAddBorderOpen] = useState(false);
  const [isAddCheckpointOpen, setIsAddCheckpointOpen] = useState(false);

  const [newRoute, setNewRoute] = useState({
    name: "",
    origin_city: "",
    origin_country: "Nigeria",
    destination_city: "",
    destination_country: "Sierra Leone",
    distance_km: "",
    estimated_duration_hours: "",
  });
  const [newBorder, setNewBorder] = useState({
    name: "",
    country: "",
    type: "Main Crossing",
    operating_hours: "24/7",
  });
  const [newCheckpoint, setNewCheckpoint] = useState({
    route_id: "",
    name: "",
  });

  const fetchAll = async () => {
    setLoading(true);
    const [{ data: r, error: rErr }, { data: b, error: bErr }] = await Promise.all([
      supabase.from("routes").select("*").order("created_at", { ascending: false }),
      supabase.from("border_points").select("*").order("created_at", { ascending: false }),
    ]);
    if (rErr) toast({ title: "Error", description: rErr.message, variant: "destructive" });
    if (bErr) toast({ title: "Error", description: bErr.message, variant: "destructive" });
    setRoutes((r as RouteRow[]) || []);
    setBorderPoints((b as BorderPointRow[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleAddRoute = async () => {
    if (!newRoute.name || !newRoute.origin_city || !newRoute.destination_city) {
      toast({ title: "Error", description: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("routes").insert({
      name: newRoute.name,
      origin_city: newRoute.origin_city,
      origin_country: newRoute.origin_country,
      destination_city: newRoute.destination_city,
      destination_country: newRoute.destination_country,
      distance_km: newRoute.distance_km ? Number(newRoute.distance_km) : null,
      estimated_duration_hours: newRoute.estimated_duration_hours ? Number(newRoute.estimated_duration_hours) : null,
      status: "active",
    });
    setSubmitting(false);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    setNewRoute({ name: "", origin_city: "", origin_country: "Nigeria", destination_city: "", destination_country: "Sierra Leone", distance_km: "", estimated_duration_hours: "" });
    setIsAddRouteOpen(false);
    toast({ title: "Success", description: "Route added" });
    fetchAll();
  };

  const handleDeleteRoute = async (id: string) => {
    const { error } = await supabase.from("routes").delete().eq("id", id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted", description: "Route removed" });
    fetchAll();
  };

  const handleAddBorder = async () => {
    if (!newBorder.name || !newBorder.country) {
      toast({ title: "Error", description: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("border_points").insert({
      name: newBorder.name,
      country: newBorder.country,
      type: newBorder.type,
      operating_hours: newBorder.operating_hours,
      status: "Active",
    });
    setSubmitting(false);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    setNewBorder({ name: "", country: "", type: "Main Crossing", operating_hours: "24/7" });
    setIsAddBorderOpen(false);
    toast({ title: "Success", description: "Border point added" });
    fetchAll();
  };

  const handleDeleteBorder = async (id: string) => {
    const { error } = await supabase.from("border_points").delete().eq("id", id);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted", description: "Border point removed" });
    fetchAll();
  };

  const handleAddCheckpoint = async () => {
    if (!newCheckpoint.route_id || !newCheckpoint.name) {
      toast({ title: "Error", description: "Select a route and enter checkpoint name", variant: "destructive" });
      return;
    }
    const route = routes.find((r) => r.id === newCheckpoint.route_id);
    if (!route) return;
    const updated = [...(route.border_crossings || []), newCheckpoint.name];
    setSubmitting(true);
    const { error } = await supabase.from("routes").update({ border_crossings: updated }).eq("id", route.id);
    setSubmitting(false);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    setNewCheckpoint({ route_id: "", name: "" });
    setIsAddCheckpointOpen(false);
    toast({ title: "Success", description: "Checkpoint added" });
    fetchAll();
  };

  const handleRemoveCheckpoint = async (routeId: string, checkpointName: string) => {
    const route = routes.find((r) => r.id === routeId);
    if (!route) return;
    const updated = (route.border_crossings || []).filter((c) => c !== checkpointName);
    const { error } = await supabase.from("routes").update({ border_crossings: updated }).eq("id", routeId);
    if (error) return toast({ title: "Error", description: error.message, variant: "destructive" });
    toast({ title: "Deleted", description: "Checkpoint removed" });
    fetchAll();
  };

  const checkpoints = routes.flatMap((r) =>
    (r.border_crossings || []).map((c) => ({ routeId: r.id, routeName: r.name, name: c }))
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <Tabs defaultValue="routes" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
          <TabsTrigger value="routes" className="gap-2"><Route className="h-4 w-4" />Routes</TabsTrigger>
          <TabsTrigger value="borders" className="gap-2"><Flag className="h-4 w-4" />Border Points</TabsTrigger>
          <TabsTrigger value="checkpoints" className="gap-2"><MapPin className="h-4 w-4" />Checkpoints</TabsTrigger>
        </TabsList>

        {/* Routes */}
        <TabsContent value="routes">
          <Card className="card-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Transport Routes</CardTitle>
                <Button className="gap-2" onClick={() => setIsAddRouteOpen(true)}>
                  <Plus className="h-4 w-4" />Add Route
                </Button>
                <Dialog open={isAddRouteOpen} onOpenChange={setIsAddRouteOpen}>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Add New Route</DialogTitle></DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div>
                        <Label>Route Name</Label>
                        <Input value={newRoute.name} onChange={(e) => setNewRoute({ ...newRoute, name: e.target.value })} placeholder="e.g., Lagos - Freetown Express" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Origin City</Label>
                          <Input value={newRoute.origin_city} onChange={(e) => setNewRoute({ ...newRoute, origin_city: e.target.value })} placeholder="Lagos" />
                        </div>
                        <div>
                          <Label>Origin Country</Label>
                          <Input value={newRoute.origin_country} onChange={(e) => setNewRoute({ ...newRoute, origin_country: e.target.value })} />
                        </div>
                        <div>
                          <Label>Destination City</Label>
                          <Input value={newRoute.destination_city} onChange={(e) => setNewRoute({ ...newRoute, destination_city: e.target.value })} placeholder="Freetown" />
                        </div>
                        <div>
                          <Label>Destination Country</Label>
                          <Input value={newRoute.destination_country} onChange={(e) => setNewRoute({ ...newRoute, destination_country: e.target.value })} />
                        </div>
                        <div>
                          <Label>Distance (km)</Label>
                          <Input type="number" value={newRoute.distance_km} onChange={(e) => setNewRoute({ ...newRoute, distance_km: e.target.value })} placeholder="1250" />
                        </div>
                        <div>
                          <Label>Duration (hours)</Label>
                          <Input type="number" value={newRoute.estimated_duration_hours} onChange={(e) => setNewRoute({ ...newRoute, estimated_duration_hours: e.target.value })} placeholder="18" />
                        </div>
                      </div>
                      <Button onClick={handleAddRoute} disabled={submitting} className="w-full">
                        {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Add Route
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
              ) : routes.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No routes yet</p>
              ) : (
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Route Name</TableHead>
                        <TableHead>Origin</TableHead>
                        <TableHead>Destination</TableHead>
                        <TableHead>Distance</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {routes.map((route) => (
                        <TableRow key={route.id}>
                          <TableCell className="font-medium">{route.name}</TableCell>
                          <TableCell>{route.origin_city}, {route.origin_country}</TableCell>
                          <TableCell>{route.destination_city}, {route.destination_country}</TableCell>
                          <TableCell>{route.distance_km ? `${route.distance_km} km` : "—"}</TableCell>
                          <TableCell>{route.estimated_duration_hours ? `${route.estimated_duration_hours} h` : "—"}</TableCell>
                          <TableCell>
                            <Badge variant={route.status === "active" ? "default" : "outline"}>{route.status}</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteRoute(route.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Borders */}
        <TabsContent value="borders">
          <Card className="card-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Border Points</CardTitle>
                <Button className="gap-2" onClick={() => setIsAddBorderOpen(true)}>
                  <Plus className="h-4 w-4" />Add Border Point
                </Button>
                <Dialog open={isAddBorderOpen} onOpenChange={setIsAddBorderOpen}>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Add Border Point</DialogTitle></DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div>
                        <Label>Border Name</Label>
                        <Input value={newBorder.name} onChange={(e) => setNewBorder({ ...newBorder, name: e.target.value })} placeholder="e.g., Seme Border" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Country</Label>
                          <Input value={newBorder.country} onChange={(e) => setNewBorder({ ...newBorder, country: e.target.value })} placeholder="Nigeria" />
                        </div>
                        <div>
                          <Label>Type</Label>
                          <Input value={newBorder.type} onChange={(e) => setNewBorder({ ...newBorder, type: e.target.value })} placeholder="Main Crossing" />
                        </div>
                      </div>
                      <div>
                        <Label>Operating Hours</Label>
                        <Input value={newBorder.operating_hours} onChange={(e) => setNewBorder({ ...newBorder, operating_hours: e.target.value })} placeholder="24/7" />
                      </div>
                      <Button onClick={handleAddBorder} disabled={submitting} className="w-full">
                        {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Add Border Point
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
              ) : borderPoints.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No border points yet</p>
              ) : (
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Operating Hours</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {borderPoints.map((b) => (
                        <TableRow key={b.id}>
                          <TableCell className="font-medium">{b.name}</TableCell>
                          <TableCell>{b.country}</TableCell>
                          <TableCell>{b.type}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              {b.operating_hours}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={b.status === "Active" ? "default" : "outline"}>{b.status}</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteBorder(b.id)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Checkpoints */}
        <TabsContent value="checkpoints">
          <Card className="card-elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Checkpoints</CardTitle>
                <Button className="gap-2" onClick={() => setIsAddCheckpointOpen(true)}>
                  <Plus className="h-4 w-4" />Add Checkpoint
                </Button>
                <Dialog open={isAddCheckpointOpen} onOpenChange={setIsAddCheckpointOpen}>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Add Checkpoint to Route</DialogTitle></DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div>
                        <Label>Route</Label>
                        <select
                          className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                          value={newCheckpoint.route_id}
                          onChange={(e) => setNewCheckpoint({ ...newCheckpoint, route_id: e.target.value })}
                        >
                          <option value="">Select a route...</option>
                          {routes.map((r) => (
                            <option key={r.id} value={r.id}>{r.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Label>Checkpoint Name</Label>
                        <Input
                          value={newCheckpoint.name}
                          onChange={(e) => setNewCheckpoint({ ...newCheckpoint, name: e.target.value })}
                          placeholder="e.g., Seme Border Crossing"
                        />
                      </div>
                      <Button onClick={handleAddCheckpoint} disabled={submitting} className="w-full">
                        {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}Add Checkpoint
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
              ) : checkpoints.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No checkpoints yet</p>
              ) : (
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Checkpoint Name</TableHead>
                        <TableHead>Route</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {checkpoints.map((c, idx) => (
                        <TableRow key={`${c.routeId}-${c.name}-${idx}`}>
                          <TableCell className="font-medium">{c.name}</TableCell>
                          <TableCell>{c.routeName}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveCheckpoint(c.routeId, c.name)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RouteBorderSetup;
