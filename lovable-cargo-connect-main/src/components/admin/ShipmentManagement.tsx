import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Search, Eye, MapPin, Filter, Truck, Calendar, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors: Record<string, string> = {
  "in_transit": "bg-accent/20 text-accent",
  "at_border": "bg-yellow-500/20 text-yellow-600",
  "loading": "bg-primary/20 text-primary",
  "delivered": "bg-green-500/20 text-green-600",
  "pending": "bg-muted text-muted-foreground",
};

const ShipmentManagement = () => {
  const [shipments, setShipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedShipment, setSelectedShipment] = useState<any | null>(null);

  useEffect(() => {
    const fetchShipments = async () => {
      const { data } = await supabase
        .from("shipments")
        .select("*")
        .order("created_at", { ascending: false });
      setShipments(data ?? []);
      setLoading(false);
    };
    fetchShipments();
  }, []);

  const filteredShipments = shipments.filter((s) => {
    const matchesSearch =
      s.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.origin_city ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.destination_city ?? "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const countByStatus = (status: string) => shipments.filter(s => s.status === status).length;

  if (loading) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Shipments", value: shipments.length, icon: Package },
          { label: "In Transit", value: countByStatus("in_transit"), icon: Truck },
          { label: "At Border", value: countByStatus("at_border"), icon: MapPin },
          { label: "Delivered", value: countByStatus("delivered"), icon: Calendar },
        ].map((stat, i) => (
          <Card key={i} className="card-elevated">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className="h-8 w-8 text-primary/50" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="card-elevated">
        <CardHeader><CardTitle>All Shipments</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search shipments..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in_transit">In Transit</SelectItem>
                <SelectItem value="at_border">At Border</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filteredShipments.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No shipments found</p>
          ) : (
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tracking #</TableHead>
                    <TableHead>Origin</TableHead>
                    <TableHead>Destination</TableHead>
                    <TableHead>Cargo</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredShipments.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell className="font-medium">{s.tracking_number}</TableCell>
                      <TableCell>{s.origin_city || s.origin_address}</TableCell>
                      <TableCell>{s.destination_city || s.destination_address}</TableCell>
                      <TableCell>{s.cargo_type}</TableCell>
                      <TableCell>
                        <Badge className={statusColors[s.status] || "bg-muted text-muted-foreground"}>
                          {s.status.replace(/_/g, " ")}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(s.created_at).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => setSelectedShipment(s)}>
                          <Eye className="h-4 w-4" />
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

      <Dialog open={!!selectedShipment} onOpenChange={() => setSelectedShipment(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Shipment Details - {selectedShipment?.tracking_number}</DialogTitle>
          </DialogHeader>
          {selectedShipment && (
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Origin", value: `${selectedShipment.origin_city || ""}, ${selectedShipment.origin_country || ""}` },
                  { label: "Destination", value: `${selectedShipment.destination_city || ""}, ${selectedShipment.destination_country || ""}` },
                  { label: "Cargo Type", value: selectedShipment.cargo_type },
                  { label: "Weight", value: selectedShipment.weight_kg ? `${selectedShipment.weight_kg} kg` : "—" },
                  { label: "Pickup Date", value: selectedShipment.pickup_date || "—" },
                  { label: "Est. Delivery", value: selectedShipment.estimated_delivery_date || "—" },
                ].map((item, i) => (
                  <div key={i}>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Status</p>
                <Badge className={statusColors[selectedShipment.status] || "bg-muted"}>
                  {selectedShipment.status.replace(/_/g, " ")}
                </Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ShipmentManagement;
