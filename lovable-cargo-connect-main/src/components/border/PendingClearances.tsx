import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, CheckCircle, Clock, MapPin } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

const PendingClearances = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [shipments, setShipments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchShipments = async () => {
    const { data } = await supabase
      .from("shipments")
      .select("*")
      .eq("status", "at_border")
      .order("created_at", { ascending: false });
    setShipments(data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchShipments(); }, []);

  const handleProcess = async (shipment: any) => {
    if (!user) return;
    const { error } = await supabase.from("border_clearances").insert({
      shipment_id: shipment.id,
      official_id: user.id,
      checkpoint_name: "Border Checkpoint",
      status: "cleared",
      cleared_at: new Date().toISOString(),
    });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      await supabase.from("shipments").update({ status: "in_transit" }).eq("id", shipment.id);
      toast({ title: "Cleared", description: `Shipment ${shipment.tracking_number} has been cleared` });
      fetchShipments();
    }
  };

  const filtered = shipments.filter(s =>
    s.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.origin_city ?? "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <Skeleton className="h-96 w-full" />;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Clock className="h-5 w-5 text-primary" /> Pending Border Clearances</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No shipments pending clearance</p>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tracking #</TableHead>
                    <TableHead>Route</TableHead>
                    <TableHead>Cargo</TableHead>
                    <TableHead>Weight</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell className="font-medium">{s.tracking_number}</TableCell>
                      <TableCell className="text-sm">{s.origin_city || "—"} → {s.destination_city || "—"}</TableCell>
                      <TableCell>{s.cargo_type}</TableCell>
                      <TableCell>{s.weight_kg ? `${s.weight_kg} kg` : "—"}</TableCell>
                      <TableCell>
                        <Button size="sm" onClick={() => handleProcess(s)}>
                          <CheckCircle className="h-4 w-4 mr-1" /> Clear
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          <div className="mt-4 text-sm text-muted-foreground">
            {filtered.length} pending clearances
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PendingClearances;
