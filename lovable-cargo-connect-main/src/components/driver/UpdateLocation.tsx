import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Navigation, Clock, CheckCircle } from "lucide-react";

const checkpoints = [
  "Lagos Warehouse",
  "Ibadan Checkpoint",
  "Seme Border (Nigeria)",
  "Cotonou, Benin",
  "Lome, Togo",
  "Accra, Ghana",
  "Abidjan, Ivory Coast",
  "Monrovia, Liberia",
  "Freetown Border (Sierra Leone)",
  "Freetown Warehouse",
];

const recentLocations = [
  { location: "Accra, Ghana", time: "2 hours ago", type: "Checkpoint" },
  { location: "Lome, Togo", time: "5 hours ago", type: "Border" },
  { location: "Cotonou, Benin", time: "8 hours ago", type: "City" },
];

const UpdateLocation = () => {
  const { toast } = useToast();
  const [locationType, setLocationType] = useState("checkpoint");
  const [selectedCheckpoint, setSelectedCheckpoint] = useState("");
  const [customLocation, setCustomLocation] = useState("");

  const handleUpdateLocation = () => {
    const location = locationType === "checkpoint" ? selectedCheckpoint : customLocation;
    toast({
      title: "Location Updated",
      description: `Current location set to: ${location}`,
    });
  };

  const handleShareGPS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          toast({
            title: "GPS Location Shared",
            description: `Coordinates: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`,
          });
        },
        (error) => {
          toast({
            title: "GPS Error",
            description: "Unable to get your location. Please check permissions.",
            variant: "destructive",
          });
        }
      );
    } else {
      toast({
        title: "GPS Not Supported",
        description: "Your browser doesn't support GPS location.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Update Location</h1>
        <p className="text-muted-foreground mt-1">Share current location or checkpoint status</p>
      </div>

      {/* Quick GPS Share */}
      <Card className="border-primary">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Navigation className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-semibold">Share GPS Location</h3>
                <p className="text-sm text-muted-foreground">Instantly share your current GPS coordinates</p>
              </div>
            </div>
            <Button onClick={handleShareGPS}>
              <Navigation className="h-4 w-4 mr-2" />
              Share Now
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Manual Location Update */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Manual Location Update
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Location Type</Label>
            <Select value={locationType} onValueChange={setLocationType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="checkpoint">Checkpoint</SelectItem>
                <SelectItem value="custom">Custom Location</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {locationType === "checkpoint" ? (
            <div className="space-y-2">
              <Label>Select Checkpoint</Label>
              <Select value={selectedCheckpoint} onValueChange={setSelectedCheckpoint}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a checkpoint" />
                </SelectTrigger>
                <SelectContent>
                  {checkpoints.map((checkpoint) => (
                    <SelectItem key={checkpoint} value={checkpoint}>
                      {checkpoint}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : (
            <div className="space-y-2">
              <Label>Enter Location</Label>
              <Input
                value={customLocation}
                onChange={(e) => setCustomLocation(e.target.value)}
                placeholder="Enter your current location"
              />
            </div>
          )}

          <Button onClick={handleUpdateLocation} className="w-full">
            <CheckCircle className="h-4 w-4 mr-2" />
            Update Location
          </Button>
        </CardContent>
      </Card>

      {/* Recent Locations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Location Updates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentLocations.map((loc, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-border rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">{loc.location}</p>
                    <p className="text-sm text-muted-foreground">{loc.type}</p>
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">{loc.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Route Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Route Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {checkpoints.slice(0, 6).map((checkpoint, index) => (
              <div key={checkpoint} className="flex items-center gap-3">
                <div className={`h-3 w-3 rounded-full ${
                  index < 4 ? "bg-green-500" : index === 4 ? "bg-blue-500 animate-pulse" : "bg-muted"
                }`} />
                <span className={`text-sm ${
                  index < 4 ? "text-muted-foreground" : index === 4 ? "font-medium" : "text-muted-foreground"
                }`}>
                  {checkpoint}
                </span>
                {index < 4 && (
                  <CheckCircle className="h-4 w-4 text-green-500 ml-auto" />
                )}
                {index === 4 && (
                  <span className="text-xs text-blue-500 ml-auto">Current</span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UpdateLocation;
