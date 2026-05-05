import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, CheckCircle, Truck, AlertTriangle, FileText, Package, Check, Trash2 } from "lucide-react";

const ClientNotifications = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: "transit", title: "Shipment In Transit", message: "Your shipment SHP-2024-001 has passed Seme Border checkpoint and is now in transit to Sierra Leone.", time: "2 hours ago", read: false, shipmentId: "SHP-2024-001" },
    { id: 2, type: "border", title: "Border Clearance Update", message: "Shipment SHP-2024-002 is currently undergoing customs inspection at the border.", time: "4 hours ago", read: false, shipmentId: "SHP-2024-002" },
    { id: 3, type: "document", title: "Document Required", message: "Please upload the certificate of origin for shipment SHP-2024-003 to proceed with clearance.", time: "6 hours ago", read: false, shipmentId: "SHP-2024-003" },
    { id: 4, type: "delivered", title: "Delivery Confirmed", message: "Shipment SHP-2024-005 has been delivered successfully. Please confirm receipt.", time: "Yesterday", read: true, shipmentId: "SHP-2024-005" },
    { id: 5, type: "transit", title: "Shipment Dispatched", message: "Your shipment SHP-2024-004 has been dispatched from Lagos warehouse.", time: "2 days ago", read: true, shipmentId: "SHP-2024-004" },
    { id: 6, type: "delivered", title: "Delivery Completed", message: "Shipment SHP-2024-006 was delivered to the specified address.", time: "3 days ago", read: true, shipmentId: "SHP-2024-006" },
    { id: 7, type: "alert", title: "Delay Notification", message: "Shipment SHP-2024-007 experienced a minor delay due to traffic conditions.", time: "4 days ago", read: true, shipmentId: "SHP-2024-007" },
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "transit": return <Truck className="h-5 w-5 text-blue-500" />;
      case "delivered": return <CheckCircle className="h-5 w-5 text-emerald-500" />;
      case "border": return <Package className="h-5 w-5 text-amber-500" />;
      case "document": return <FileText className="h-5 w-5 text-orange-500" />;
      case "alert": return <AlertTriangle className="h-5 w-5 text-destructive" />;
      default: return <Bell className="h-5 w-5 text-primary" />;
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bell className="h-6 w-6 text-primary" />
          <div>
            <h2 className="text-lg font-semibold">Notifications</h2>
            <p className="text-sm text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : "All caught up!"}
            </p>
          </div>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            <Check className="h-4 w-4 mr-2" />
            Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {notifications.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No notifications yet</p>
            </CardContent>
          </Card>
        ) : (
          notifications.map((notification) => (
            <Card 
              key={notification.id} 
              className={`transition-colors ${!notification.read ? "border-primary/50 bg-primary/5" : ""}`}
            >
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-foreground">{notification.title}</h3>
                          {!notification.read && (
                            <Badge variant="secondary" className="bg-primary text-primary-foreground text-xs">
                              New
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-xs text-muted-foreground">{notification.time}</span>
                          <Badge variant="outline" className="text-xs">
                            {notification.shipmentId}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {!notification.read && (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            onClick={() => markAsRead(notification.id)}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => deleteNotification(notification.id)}
                        >
                          <Trash2 className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default ClientNotifications;
