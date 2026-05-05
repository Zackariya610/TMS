import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, TrendingUp, Clock, Package, Download, FileText } from "lucide-react";

const performanceData = [
  { label: "Total Deliveries", value: "156", change: "+12%", positive: true },
  { label: "On-Time Delivery Rate", value: "94.2%", change: "+2.1%", positive: true },
  { label: "Average Delivery Time", value: "16.5 hrs", change: "-1.2 hrs", positive: true },
  { label: "Delayed Shipments", value: "9", change: "-3", positive: true },
];

const recentReports = [
  { name: "Monthly Performance Report - December 2024", date: "Jan 1, 2025", type: "Performance" },
  { name: "Driver Efficiency Analysis", date: "Dec 28, 2024", type: "Analysis" },
  { name: "Route Optimization Summary", date: "Dec 25, 2024", type: "Operations" },
  { name: "Border Crossing Statistics", date: "Dec 20, 2024", type: "Statistics" },
];

const ManagerReports = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Reports</h1>
          <p className="text-muted-foreground mt-1">View operational and delivery performance reports</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="month">
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceData.map((item) => (
          <Card key={item.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="text-2xl font-bold mt-1">{item.value}</p>
                  <p className={`text-sm mt-1 ${item.positive ? "text-green-500" : "text-red-500"}`}>
                    {item.change} from last month
                  </p>
                </div>
                <TrendingUp className={`h-8 w-8 ${item.positive ? "text-green-500" : "text-red-500"}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Delivery Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Bar chart showing daily deliveries</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Average Delivery Times
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Clock className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Line chart showing delivery time trends</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Route Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Route Performance Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Route</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Shipments</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">On-Time %</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Avg Time</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Issues</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-3 px-4">Lagos → Freetown</td>
                  <td className="py-3 px-4">45</td>
                  <td className="py-3 px-4 text-green-500">96%</td>
                  <td className="py-3 px-4">17.5 hrs</td>
                  <td className="py-3 px-4">2</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4">Port Harcourt → Bo</td>
                  <td className="py-3 px-4">32</td>
                  <td className="py-3 px-4 text-green-500">92%</td>
                  <td className="py-3 px-4">21.2 hrs</td>
                  <td className="py-3 px-4">4</td>
                </tr>
                <tr className="border-b border-border last:border-0">
                  <td className="py-3 px-4">Abuja → Kenema</td>
                  <td className="py-3 px-4">28</td>
                  <td className="py-3 px-4 text-amber-500">88%</td>
                  <td className="py-3 px-4">24.8 hrs</td>
                  <td className="py-3 px-4">3</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Recent Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReports.map((report, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{report.name}</p>
                    <p className="text-sm text-muted-foreground">{report.date}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManagerReports;
