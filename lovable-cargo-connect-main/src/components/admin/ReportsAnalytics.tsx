import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Download,
  TrendingUp,
  TrendingDown,
  Truck,
  Clock,
  AlertTriangle,
  CheckCircle,
  Calendar
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const deliveryStats = {
  totalDeliveries: 956,
  onTimeDeliveries: 823,
  delayedDeliveries: 98,
  cancelledDeliveries: 35,
  avgDeliveryTime: "16.5 hours",
  onTimeRate: "86.1%",
};

const monthlyData = [
  { month: "Jan", deliveries: 78, delays: 8 },
  { month: "Feb", deliveries: 92, delays: 12 },
  { month: "Mar", deliveries: 85, delays: 9 },
  { month: "Apr", deliveries: 110, delays: 15 },
  { month: "May", deliveries: 95, delays: 7 },
  { month: "Jun", deliveries: 125, delays: 11 },
];

const topRoutes = [
  { route: "Lagos - Freetown", deliveries: 245, percentage: 25.6 },
  { route: "Abuja - Bo", deliveries: 189, percentage: 19.8 },
  { route: "Port Harcourt - Kenema", deliveries: 156, percentage: 16.3 },
  { route: "Kano - Makeni", deliveries: 134, percentage: 14.0 },
  { route: "Ibadan - Freetown", deliveries: 112, percentage: 11.7 },
];

const recentReports = [
  { id: 1, name: "Monthly Delivery Report", type: "Deliveries", date: "2024-01-15", status: "Ready" },
  { id: 2, name: "Delay Analysis Q4", type: "Performance", date: "2024-01-10", status: "Ready" },
  { id: 3, name: "Driver Performance", type: "Personnel", date: "2024-01-08", status: "Ready" },
  { id: 4, name: "Border Crossing Times", type: "Operations", date: "2024-01-05", status: "Ready" },
];

const ReportsAnalytics = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Time Filter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">Performance Overview</h2>
        <Select defaultValue="month">
          <SelectTrigger className="w-48">
            <Calendar className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Last 7 Days</SelectItem>
            <SelectItem value="month">Last 30 Days</SelectItem>
            <SelectItem value="quarter">Last Quarter</SelectItem>
            <SelectItem value="year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="card-elevated">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Deliveries</p>
                <p className="text-3xl font-bold mt-1">{deliveryStats.totalDeliveries}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-500">+12%</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-primary/20">
                <Truck className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">On-Time Rate</p>
                <p className="text-3xl font-bold mt-1">{deliveryStats.onTimeRate}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-500">+2.3%</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-green-500/20">
                <CheckCircle className="h-6 w-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Delivery Time</p>
                <p className="text-3xl font-bold mt-1">{deliveryStats.avgDeliveryTime}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-500">-1.2h</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-accent/20">
                <Clock className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Delayed Deliveries</p>
                <p className="text-3xl font-bold mt-1">{deliveryStats.delayedDeliveries}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingDown className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-500">-15%</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-destructive/20">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle>Monthly Delivery Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <span className="w-10 text-sm text-muted-foreground">{data.month}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-muted rounded-full h-3">
                        <div 
                          className="bg-primary h-3 rounded-full"
                          style={{ width: `${(data.deliveries / 125) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium w-12">{data.deliveries}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Routes */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle>Top Performing Routes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topRoutes.map((route, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                      {index + 1}
                    </div>
                    <span className="font-medium">{route.route}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{route.deliveries}</p>
                    <p className="text-xs text-muted-foreground">{route.percentage}%</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Generated Reports */}
      <Card className="card-elevated">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Generated Reports</CardTitle>
            <Button className="gap-2">
              <Download className="h-4 w-4" />
              Generate New Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-secondary">
                    <Download className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{report.name}</p>
                    <p className="text-sm text-muted-foreground">Generated on {report.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant="secondary">{report.type}</Badge>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportsAnalytics;
