import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, Clock, Wrench, MapPin, FileText, Send } from "lucide-react";

const issueTypes = [
  { value: "delay", label: "Delay", description: "Traffic, weather, or route issues", icon: Clock },
  { value: "breakdown", label: "Vehicle Breakdown", description: "Mechanical issues with the vehicle", icon: Wrench },
  { value: "border", label: "Border Challenge", description: "Documentation or customs issues", icon: MapPin },
  { value: "accident", label: "Accident/Emergency", description: "Road accident or emergency situation", icon: AlertTriangle },
  { value: "other", label: "Other", description: "Any other issue", icon: FileText },
];

const previousReports = [
  { id: "ISS-001", type: "Delay", status: "Resolved", date: "Dec 28, 2024", description: "Traffic congestion at Lome" },
  { id: "ISS-002", type: "Border Challenge", status: "Resolved", date: "Dec 25, 2024", description: "Missing transit document" },
];

const ReportIssues = () => {
  const { toast } = useToast();
  const [issueType, setIssueType] = useState("");
  const [severity, setSeverity] = useState("medium");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Issue Reported",
      description: "Your issue has been submitted and the team has been notified.",
    });
    setIssueType("");
    setSeverity("medium");
    setDescription("");
    setLocation("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Report Issues</h1>
        <p className="text-muted-foreground mt-1">Report delays, breakdowns, or border challenges</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Issue Type Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Issue Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {issueTypes.map((type) => (
                <div
                  key={type.value}
                  onClick={() => setIssueType(type.value)}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    issueType === type.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <type.icon className={`h-5 w-5 ${
                      type.value === "accident" ? "text-red-500" :
                      type.value === "breakdown" ? "text-amber-500" :
                      "text-primary"
                    }`} />
                    <div>
                      <p className="font-medium">{type.label}</p>
                      <p className="text-xs text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Severity */}
        <Card>
          <CardHeader>
            <CardTitle>Severity Level</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={severity} onValueChange={setSeverity} className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="low" id="low" />
                <Label htmlFor="low" className="text-green-600">Low - Minor issue</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="medium" id="medium" />
                <Label htmlFor="medium" className="text-amber-600">Medium - Causing delay</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="high" id="high" />
                <Label htmlFor="high" className="text-red-600">High - Urgent attention needed</Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Details */}
        <Card>
          <CardHeader>
            <CardTitle>Issue Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">Current Location</Label>
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your current location"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue in detail..."
                rows={4}
                required
              />
            </div>
          </CardContent>
        </Card>

        <Button type="submit" className="w-full" disabled={!issueType}>
          <Send className="h-4 w-4 mr-2" />
          Submit Report
        </Button>
      </form>

      {/* Previous Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Previous Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {previousReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{report.id}</span>
                    <span className="text-sm px-2 py-0.5 rounded bg-green-100 text-green-800">
                      {report.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{report.type}</p>
                  <p className="text-xs text-muted-foreground">{report.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card className="border-red-200 bg-red-50/50">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-red-500" />
            <div>
              <p className="font-medium text-red-800">Emergency?</p>
              <p className="text-sm text-red-700">
                For accidents or emergencies, call: <span className="font-bold">+234 800 123 4567</span>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReportIssues;
