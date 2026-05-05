import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Plus,
  Bell,
  AlertTriangle,
  Info,
  CheckCircle,
  Send,
  Trash2,
  Users,
  Loader2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

type NotificationRow = {
  id: string;
  title: string;
  message: string;
  type: string;
  audience: string | null;
  status: string | null;
  created_at: string;
};

type AnnouncementRow = {
  id: string;
  title: string;
  content: string;
  author: string;
  created_at: string;
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case "warning":
      return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
    case "info":
      return <Info className="h-5 w-5 text-primary" />;
    case "success":
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    case "alert":
      return <Bell className="h-5 w-5 text-destructive" />;
    default:
      return <Bell className="h-5 w-5" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "warning":
      return "bg-yellow-500/20 text-yellow-600";
    case "info":
      return "bg-primary/20 text-primary";
    case "success":
      return "bg-green-500/20 text-green-600";
    case "alert":
      return "bg-destructive/20 text-destructive";
    default:
      return "bg-muted text-muted-foreground";
  }
};

const Notifications = () => {
  const [notifications, setNotifications] = useState<NotificationRow[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isAnnounceOpen, setIsAnnounceOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [newNotification, setNewNotification] = useState({
    title: "",
    message: "",
    type: "",
    audience: "",
  });
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    content: "",
    author: "Admin",
  });

  const fetchData = async () => {
    setLoading(true);
    const [{ data: notifs, error: nErr }, { data: anns, error: aErr }] = await Promise.all([
      supabase
        .from("notifications")
        .select("id, title, message, type, audience, status, created_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("announcements")
        .select("id, title, content, author, created_at")
        .order("created_at", { ascending: false }),
    ]);
    if (nErr) toast({ title: "Error", description: nErr.message, variant: "destructive" });
    if (aErr) toast({ title: "Error", description: aErr.message, variant: "destructive" });
    setNotifications((notifs as NotificationRow[]) || []);
    setAnnouncements((anns as AnnouncementRow[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSendNotification = async () => {
    if (!newNotification.title || !newNotification.message || !newNotification.type || !newNotification.audience) {
      toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { data: userData } = await supabase.auth.getUser();
    const { error } = await supabase.from("notifications").insert({
      title: newNotification.title,
      message: newNotification.message,
      type: newNotification.type,
      audience: newNotification.audience,
      status: "Active",
      created_by: userData.user?.id ?? null,
      user_id: userData.user?.id ?? null,
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }
    setNewNotification({ title: "", message: "", type: "", audience: "" });
    setIsCreateOpen(false);
    toast({ title: "Success", description: "Notification sent successfully" });
    fetchData();
  };

  const handleCreateAnnouncement = async () => {
    if (!newAnnouncement.title || !newAnnouncement.content) {
      toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { data: userData } = await supabase.auth.getUser();
    const { error } = await supabase.from("announcements").insert({
      title: newAnnouncement.title,
      content: newAnnouncement.content,
      author: newAnnouncement.author || "Admin",
      created_by: userData.user?.id ?? null,
    });
    setSubmitting(false);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }
    setNewAnnouncement({ title: "", content: "", author: "Admin" });
    setIsAnnounceOpen(false);
    toast({ title: "Success", description: "Announcement created" });
    fetchData();
  };

  const handleDeleteNotification = async (id: string) => {
    const { error } = await supabase.from("notifications").delete().eq("id", id);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Success", description: "Notification deleted" });
    fetchData();
  };

  const handleDeleteAnnouncement = async (id: string) => {
    const { error } = await supabase.from("announcements").delete().eq("id", id);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Success", description: "Announcement deleted" });
    fetchData();
  };

  const stats = [
    { label: "Active Alerts", value: notifications.filter((n) => n.status === "Active").length, icon: Bell, color: "text-primary" },
    { label: "Warnings", value: notifications.filter((n) => n.type === "warning").length, icon: AlertTriangle, color: "text-yellow-500" },
    { label: "Announcements", value: announcements.length, icon: Info, color: "text-accent" },
    { label: "Total Sent", value: notifications.length, icon: Send, color: "text-green-500" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="card-elevated">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Notifications */}
        <Card className="card-elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>System Notifications</CardTitle>
              <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create Alert
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Send New Notification</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div>
                      <Label>Title</Label>
                      <Input
                        value={newNotification.title}
                        onChange={(e) => setNewNotification({ ...newNotification, title: e.target.value })}
                        placeholder="Notification title"
                      />
                    </div>
                    <div>
                      <Label>Message</Label>
                      <Textarea
                        value={newNotification.message}
                        onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })}
                        placeholder="Enter your message..."
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Type</Label>
                        <Select
                          value={newNotification.type}
                          onValueChange={(value) => setNewNotification({ ...newNotification, type: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="info">Information</SelectItem>
                            <SelectItem value="warning">Warning</SelectItem>
                            <SelectItem value="success">Success</SelectItem>
                            <SelectItem value="alert">Alert</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Audience</Label>
                        <Select
                          value={newNotification.audience}
                          onValueChange={(value) => setNewNotification({ ...newNotification, audience: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select audience" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="All Users">All Users</SelectItem>
                            <SelectItem value="Drivers">Drivers</SelectItem>
                            <SelectItem value="Clients">Clients</SelectItem>
                            <SelectItem value="Managers">Managers</SelectItem>
                            <SelectItem value="Border Officials">Border Officials</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button onClick={handleSendNotification} disabled={submitting} className="w-full gap-2">
                      {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                      Send Notification
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
            ) : notifications.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No notifications yet</p>
            ) : (
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div key={notification.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-full ${getTypeColor(notification.type)}`}>
                          {getTypeIcon(notification.type)}
                        </div>
                        <div>
                          <p className="font-medium">{notification.title}</p>
                          <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                          <div className="flex items-center gap-2 mt-2">
                            {notification.audience && (
                              <Badge variant="secondary" className="text-xs">
                                <Users className="h-3 w-3 mr-1" />
                                {notification.audience}
                              </Badge>
                            )}
                            <span className="text-xs text-muted-foreground">
                              {new Date(notification.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteNotification(notification.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Announcements */}
        <Card className="card-elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Announcements</CardTitle>
              <Button variant="outline" className="gap-2" onClick={() => setIsAnnounceOpen(true)}>
                <Plus className="h-4 w-4" />
                New Announcement
              </Button>
              <Dialog open={isAnnounceOpen} onOpenChange={setIsAnnounceOpen}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Announcement</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div>
                      <Label>Title</Label>
                      <Input
                        value={newAnnouncement.title}
                        onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                        placeholder="Announcement title"
                      />
                    </div>
                    <div>
                      <Label>Content</Label>
                      <Textarea
                        value={newAnnouncement.content}
                        onChange={(e) => setNewAnnouncement({ ...newAnnouncement, content: e.target.value })}
                        placeholder="Write your announcement..."
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label>Author / Department</Label>
                      <Input
                        value={newAnnouncement.author}
                        onChange={(e) => setNewAnnouncement({ ...newAnnouncement, author: e.target.value })}
                        placeholder="e.g. Admin, Operations, HR"
                      />
                    </div>
                    <Button onClick={handleCreateAnnouncement} disabled={submitting} className="w-full gap-2">
                      {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                      Publish Announcement
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
            ) : announcements.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No announcements yet</p>
            ) : (
              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="p-4 bg-secondary/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{announcement.title}</h4>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{announcement.author}</Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => handleDeleteAnnouncement(announcement.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5 text-destructive" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{announcement.content}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(announcement.created_at).toLocaleDateString()}
                    </p>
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

export default Notifications;
