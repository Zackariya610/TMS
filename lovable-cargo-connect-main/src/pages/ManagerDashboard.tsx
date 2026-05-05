import { useState } from "react";
import { 
  LayoutDashboard, 
  PackagePlus, 
  List, 
  Users, 
  Route, 
  MapPin, 
  BarChart3, 
  Bell,
  Menu,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

import ManagerOverview from "@/components/manager/ManagerOverview";
import CreateShipment from "@/components/manager/CreateShipment";
import ShipmentList from "@/components/manager/ShipmentList";
import AssignDrivers from "@/components/manager/AssignDrivers";
import RouteManagement from "@/components/manager/RouteManagement";
import ShipmentTracking from "@/components/manager/ShipmentTracking";
import ManagerReports from "@/components/manager/ManagerReports";
import ManagerNotifications from "@/components/manager/ManagerNotifications";

const navItems = [
  { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { id: "create-shipment", label: "Create Shipment", icon: PackagePlus },
  { id: "shipment-list", label: "Shipment List", icon: List },
  { id: "assign-drivers", label: "Assign Drivers & Vehicles", icon: Users },
  { id: "route-management", label: "Route Management", icon: Route },
  { id: "tracking", label: "Shipment Tracking", icon: MapPin },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "notifications", label: "Notifications", icon: Bell },
];

const ManagerDashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <ManagerOverview />;
      case "create-shipment":
        return <CreateShipment />;
      case "shipment-list":
        return <ShipmentList />;
      case "assign-drivers":
        return <AssignDrivers />;
      case "route-management":
        return <RouteManagement />;
      case "tracking":
        return <ShipmentTracking />;
      case "reports":
        return <ManagerReports />;
      case "notifications":
        return <ManagerNotifications />;
      default:
        return <ManagerOverview />;
    }
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside
        className={cn(
          "bg-card border-r border-border transition-all duration-300 flex flex-col",
          sidebarOpen ? "w-64" : "w-16"
        )}
      >
        <div className="p-4 border-b border-border flex items-center justify-between">
          {sidebarOpen && (
            <h1 className="text-lg font-bold text-primary">Manager Panel</h1>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 p-2 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                activeSection === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-2 border-t border-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default ManagerDashboard;
