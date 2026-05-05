import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Bell, Send, Users, Truck, Package } from "lucide-react";

const recentNotifications = [
  { id: 1, title: "Shipment Delay Alert", message: "TRK-12345680 delayed at Seme Border", recipients: "Driver, Client", time: "2 hours ago" },
  { id: 2, title: "Delivery Confirmation", message: "TRK-12345681 delivered successfully", recipients: "Client", time: "4 hours ago" },
  { id: 3, title: "Route Update", message: "Lagos-Freetown route updated with new checkpoint", recipients: "All Drivers", time: "1 day ago" },
  { id: 4, title: "System Maintenance", message: "Scheduled maintenance on Jan 5th", recipients: "All Users", time: "2 days ago" },
];

const ManagerNotifications = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    recipientType: "",
    priority: "",
  });
  const [selectedRecipients, setSelectedRecipients] = useState({
    drivers: false,
    clients: false,
    all: false,
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Notification Sent",
      description: "Your notification has been sent successfully",
    });
    setFormData({ title: "", message: "", recipientType: "", priority: "" });
    setSelectedRecipients({ drivers: false, clients: false, all: false });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
        <p className="text-muted-foreground mt-1">Send shipment updates to drivers and clients</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Send Notification */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="h-5 w-5" />
              Send Notification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSend} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Notification Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter notification title"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Enter your message"
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Recipients</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="drivers"
                      checked={selectedRecipients.drivers}
                      onCheckedChange={(checked) =>
                        setSelectedRecipients({ ...selectedRecipients, drivers: checked as boolean })
                      }
                    />
                    <label htmlFor="drivers" className="text-sm flex items-center gap-2">
                      <Truck className="h-4 w-4" />
                      All Drivers
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="clients"
                      checked={selectedRecipients.clients}
                      onCheckedChange={(checked) =>
                        setSelectedRecipients({ ...selectedRecipients, clients: checked as boolean })
                      }
                    />
                    <label htmlFor="clients" className="text-sm flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      All Clients
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="all"
                      checked={selectedRecipients.all}
                      onCheckedChange={(checked) =>
                        setSelectedRecipients({ ...selectedRecipients, all: checked as boolean })
                      }
                    />
                    <label htmlFor="all" className="text-sm flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      All Users
                    </label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="shipment">Link to Shipment (Optional)</Label>
                <Select
                  value={formData.recipientType}
                  onValueChange={(value) => setFormData({ ...formData, recipientType: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select shipment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="trk-001">TRK-12345679</SelectItem>
                    <SelectItem value="trk-002">TRK-12345680</SelectItem>
                    <SelectItem value="trk-003">TRK-12345681</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" className="w-full">
                <Send className="h-4 w-4 mr-2" />
                Send Notification
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Recent Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Recent Notifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className="p-4 border border-border rounded-lg space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <h4 className="font-medium">{notification.title}</h4>
                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{notification.message}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    <span>Sent to: {notification.recipients}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Quick Notification Templates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
              <span className="font-medium">Shipment Dispatched</span>
              <span className="text-sm text-muted-foreground">Notify client of dispatch</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
              <span className="font-medium">Delay Alert</span>
              <span className="text-sm text-muted-foreground">Inform about delays</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start">
              <span className="font-medium">Delivery Complete</span>
              <span className="text-sm text-muted-foreground">Confirm successful delivery</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManagerNotifications;
