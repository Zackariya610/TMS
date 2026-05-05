import { useState } from "react";
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupLabel, 
  SidebarGroupContent, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Search, 
  Package, 
  Bell, 
  FileText, 
  CheckCircle, 
  User,
  LogOut,
  PlusCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import ClientOverview from "@/components/client/ClientOverview";
import TrackMyShipment from "@/components/client/TrackMyShipment";
import ClientShipments from "@/components/client/ClientShipments";
import ClientNotifications from "@/components/client/ClientNotifications";
import ClientDocuments from "@/components/client/ClientDocuments";
import ConfirmDelivery from "@/components/client/ConfirmDelivery";
import ClientProfile from "@/components/client/ClientProfile";
import RequestShipment from "@/components/client/RequestShipment";

const menuItems = [
  { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { id: "request", label: "Request Shipment", icon: PlusCircle },
  { id: "track", label: "Track Shipment", icon: Search },
  { id: "shipments", label: "My Shipments", icon: Package },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "confirm", label: "Confirm Delivery", icon: CheckCircle },
  { id: "profile", label: "Profile Settings", icon: User },
];

const ClientDashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const navigate = useNavigate();

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <ClientOverview />;
      case "request":
        return <RequestShipment />;
      case "track":
        return <TrackMyShipment />;
      case "shipments":
        return <ClientShipments />;
      case "notifications":
        return <ClientNotifications />;
      case "documents":
        return <ClientDocuments />;
      case "confirm":
        return <ConfirmDelivery />;
      case "profile":
        return <ClientProfile />;
      default:
        return <ClientOverview />;
    }
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <Sidebar className="border-r border-border">
          <SidebarContent>
            <div className="p-4 border-b border-border">
              <h2 className="text-lg font-bold text-primary">Client Portal</h2>
              <p className="text-sm text-muted-foreground">Shipment Dashboard</p>
            </div>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        onClick={() => setActiveSection(item.id)}
                        isActive={activeSection === item.id}
                        className="w-full"
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <div className="mt-auto p-4 border-t border-border">
              <Button 
                variant="outline" 
                className="w-full" 
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 overflow-auto">
          <header className="bg-card border-b border-border p-4 flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-xl font-semibold text-foreground">
              {menuItems.find(item => item.id === activeSection)?.label}
            </h1>
          </header>
          <div className="p-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default ClientDashboard;
