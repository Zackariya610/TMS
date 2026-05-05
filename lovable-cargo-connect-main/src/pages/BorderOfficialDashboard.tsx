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
  Clock, 
  FileText, 
  CheckCircle, 
  ClipboardList, 
  AlertTriangle, 
  History,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import BorderOfficialOverview from "@/components/border/BorderOfficialOverview";
import PendingClearances from "@/components/border/PendingClearances";
import ShipmentDetails from "@/components/border/ShipmentDetails";
import UpdateClearanceStatus from "@/components/border/UpdateClearanceStatus";
import InspectionReports from "@/components/border/InspectionReports";
import DelayIssueReporting from "@/components/border/DelayIssueReporting";
import ActivityLog from "@/components/border/ActivityLog";

const menuItems = [
  { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { id: "pending", label: "Pending Clearances", icon: Clock },
  { id: "details", label: "Shipment Details", icon: FileText },
  { id: "clearance", label: "Update Clearance Status", icon: CheckCircle },
  { id: "inspection", label: "Inspection Reports", icon: ClipboardList },
  { id: "issues", label: "Delay & Issue Reporting", icon: AlertTriangle },
  { id: "activity", label: "Activity Log", icon: History },
];

const BorderOfficialDashboard = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const navigate = useNavigate();

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <BorderOfficialOverview />;
      case "pending":
        return <PendingClearances />;
      case "details":
        return <ShipmentDetails />;
      case "clearance":
        return <UpdateClearanceStatus />;
      case "inspection":
        return <InspectionReports />;
      case "issues":
        return <DelayIssueReporting />;
      case "activity":
        return <ActivityLog />;
      default:
        return <BorderOfficialOverview />;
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
              <h2 className="text-lg font-bold text-primary">Border Official</h2>
              <p className="text-sm text-muted-foreground">Checkpoint Panel</p>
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

export default BorderOfficialDashboard;
