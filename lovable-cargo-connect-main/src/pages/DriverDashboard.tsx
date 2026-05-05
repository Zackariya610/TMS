import { useState } from "react";
import { 
  LayoutDashboard, 
  Package, 
  RefreshCw, 
  MapPin, 
  Route, 
  AlertTriangle, 
  User,
  Menu,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

import DriverOverview from "@/components/driver/DriverOverview";
import MyShipments from "@/components/driver/MyShipments";
import UpdateShipmentStatus from "@/components/driver/UpdateShipmentStatus";
import UpdateLocation from "@/components/driver/UpdateLocation";
import RouteInfo from "@/components/driver/RouteInfo";
import ReportIssues from "@/components/driver/ReportIssues";
import DriverProfile from "@/components/driver/DriverProfile";

const navItems = [
  { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { id: "my-shipments", label: "My Shipments", icon: Package },
  { id: "update-status", label: "Update Shipment Status", icon: RefreshCw },
  { id: "update-location", label: "Update Location", icon: MapPin },
  { id: "route-info", label: "Route Information", icon: Route },
  { id: "report-issues", label: "Report Issues", icon: AlertTriangle },
  { id: "profile", label: "Profile", icon: User },
];

const DriverDashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <DriverOverview />;
      case "my-shipments":
        return <MyShipments />;
      case "update-status":
        return <UpdateShipmentStatus />;
      case "update-location":
        return <UpdateLocation />;
      case "route-info":
        return <RouteInfo />;
      case "report-issues":
        return <ReportIssues />;
      case "profile":
        return <DriverProfile />;
      default:
        return <DriverOverview />;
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
            <h1 className="text-lg font-bold text-primary">Driver Panel</h1>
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

export default DriverDashboard;
