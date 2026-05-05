import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  Filter,
  LogIn,
  Edit,
  Plus,
  AlertTriangle,
  CheckCircle,
  Clock,
  Loader2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

type SystemLogRow = {
  id: string;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  user_id: string | null;
  details: any;
  created_at: string;
};

type StatusUpdateRow = {
  id: string;
  shipment_id: string;
  updated_by: string;
  old_status: string | null;
  new_status: string;
  notes: string | null;
  location_description: string | null;
  created_at: string;
};

type ProfileLite = { user_id: string; full_name: string | null };

const inferType = (action: string): string => {
  const a = action.toLowerCase();
  if (a.includes("login") || a.includes("logout") || a.includes("signin") || a.includes("auth")) return "auth";
  if (a.includes("user") || a.includes("role")) return "user";
  if (a.includes("shipment")) return "shipment";
  if (a.includes("fail") || a.includes("denied") || a.includes("security")) return "security";
  return "system";
};

const getActionIcon = (type: string) => {
  switch (type) {
    case "auth": return <LogIn className="h-4 w-4" />;
    case "user": return <Edit className="h-4 w-4" />;
    case "shipment": return <Plus className="h-4 w-4" />;
    case "security": return <AlertTriangle className="h-4 w-4" />;
    default: return <CheckCircle className="h-4 w-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "auth": return "bg-primary/20 text-primary";
    case "user": return "bg-accent/20 text-accent";
    case "shipment": return "bg-green-500/20 text-green-600";
    case "security": return "bg-destructive/20 text-destructive";
    default: return "bg-muted text-muted-foreground";
  }
};

const SystemLogs = () => {
  const [logs, setLogs] = useState<SystemLogRow[]>([]);
  const [statusUpdates, setStatusUpdates] = useState<StatusUpdateRow[]>([]);
  const [profiles, setProfiles] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const fetchAll = async () => {
    setLoading(true);
    const [{ data: l, error: lErr }, { data: s, error: sErr }, { data: p }] = await Promise.all([
      supabase.from("system_logs").select("*").order("created_at", { ascending: false }).limit(200),
      supabase.from("shipment_status_updates").select("*").order("created_at", { ascending: false }).limit(200),
      supabase.from("profiles").select("user_id, full_name"),
    ]);
    if (lErr) toast({ title: "Error", description: lErr.message, variant: "destructive" });
    if (sErr) toast({ title: "Error", description: sErr.message, variant: "destructive" });
    setLogs((l as SystemLogRow[]) || []);
    setStatusUpdates((s as StatusUpdateRow[]) || []);
    const map: Record<string, string> = {};
    ((p as ProfileLite[]) || []).forEach((row) => {
      if (row.user_id) map[row.user_id] = row.full_name || "Unknown";
    });
    setProfiles(map);
    setLoading(false);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const userName = (uid: string | null) => (uid ? profiles[uid] || uid.slice(0, 8) : "System");

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const type = inferType(log.action);
      const detailsText = typeof log.details === "string" ? log.details : JSON.stringify(log.details ?? {});
      const matchesSearch =
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        userName(log.user_id).toLowerCase().includes(searchTerm.toLowerCase()) ||
        detailsText.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === "all" || type === typeFilter;
      return matchesSearch && matchesType;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logs, searchTerm, typeFilter, profiles]);

  const loginLogs = logs.filter((l) => inferType(l.action) === "auth");

  return (
    <div className="space-y-6 animate-fade-in">
      <Tabs defaultValue="logs" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
          <TabsTrigger value="logs" className="gap-2"><Clock className="h-4 w-4" />System Logs</TabsTrigger>
          <TabsTrigger value="logins" className="gap-2"><LogIn className="h-4 w-4" />Login History</TabsTrigger>
          <TabsTrigger value="audit" className="gap-2"><Edit className="h-4 w-4" />Audit Trail</TabsTrigger>
        </TabsList>

        {/* System Logs */}
        <TabsContent value="logs">
          <Card className="card-elevated">
            <CardHeader><CardTitle>System Activity Logs</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search logs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="auth">Authentication</SelectItem>
                    <SelectItem value="user">User Management</SelectItem>
                    <SelectItem value="shipment">Shipments</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {loading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
              ) : filteredLogs.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No logs found</p>
              ) : (
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Action</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Details</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Timestamp</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredLogs.map((log) => {
                        const type = inferType(log.action);
                        const detailsText = typeof log.details === "string" ? log.details : (log.details ? JSON.stringify(log.details) : "—");
                        return (
                          <TableRow key={log.id}>
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">{getActionIcon(type)}{log.action}</div>
                            </TableCell>
                            <TableCell>{userName(log.user_id)}</TableCell>
                            <TableCell className="max-w-xs truncate">{detailsText}</TableCell>
                            <TableCell><Badge className={getTypeColor(type)}>{type}</Badge></TableCell>
                            <TableCell className="text-muted-foreground">{new Date(log.created_at).toLocaleString()}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Login History */}
        <TabsContent value="logins">
          <Card className="card-elevated">
            <CardHeader><CardTitle>Login History</CardTitle></CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
              ) : loginLogs.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No login activity recorded</p>
              ) : (
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Action</TableHead>
                        <TableHead>Details</TableHead>
                        <TableHead>Timestamp</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loginLogs.map((log) => {
                        const detailsText = typeof log.details === "string" ? log.details : (log.details ? JSON.stringify(log.details) : "—");
                        return (
                          <TableRow key={log.id}>
                            <TableCell className="font-medium">{userName(log.user_id)}</TableCell>
                            <TableCell>{log.action}</TableCell>
                            <TableCell className="max-w-xs truncate">{detailsText}</TableCell>
                            <TableCell className="text-muted-foreground">{new Date(log.created_at).toLocaleString()}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Audit Trail (shipment status changes) */}
        <TabsContent value="audit">
          <Card className="card-elevated">
            <CardHeader><CardTitle>Audit Trail — Shipment Status Changes</CardTitle></CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
              ) : statusUpdates.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No audit records</p>
              ) : (
                <div className="rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Entity</TableHead>
                        <TableHead>Shipment ID</TableHead>
                        <TableHead>Old Status</TableHead>
                        <TableHead>New Status</TableHead>
                        <TableHead>Updated By</TableHead>
                        <TableHead>Timestamp</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {statusUpdates.map((s) => (
                        <TableRow key={s.id}>
                          <TableCell className="font-medium">Shipment</TableCell>
                          <TableCell className="font-mono text-xs">{s.shipment_id.slice(0, 8)}</TableCell>
                          <TableCell className="text-muted-foreground">{s.old_status || "—"}</TableCell>
                          <TableCell className="text-green-600">{s.new_status}</TableCell>
                          <TableCell>{userName(s.updated_by)}</TableCell>
                          <TableCell className="text-muted-foreground">{new Date(s.created_at).toLocaleString()}</TableCell>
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

export default SystemLogs;
