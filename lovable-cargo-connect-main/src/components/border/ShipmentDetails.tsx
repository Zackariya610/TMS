import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, FileText, Package, Truck, User, MapPin, Calendar, Download } from "lucide-react";

const ShipmentDetails = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedShipment, setSelectedShipment] = useState<string | null>("SHP-2024-001");

  const shipmentData = {
    id: "SHP-2024-001",
    status: "Awaiting Inspection",
    priority: "High",
    carrier: {
      name: "TransAfric Logistics",
      contact: "+234 801 234 5678",
      email: "dispatch@transafric.com",
      license: "NG-TL-2024-1234"
    },
    origin: {
      location: "Lagos, Nigeria",
      address: "15 Apapa Wharf Road, Lagos",
      departureDate: "2024-01-15",
      departureTime: "06:00 AM"
    },
    destination: {
      location: "Freetown, Sierra Leone",
      address: "42 Wilberforce Street, Freetown",
      expectedArrival: "2024-01-17",
      expectedTime: "04:00 PM"
    },
    cargo: {
      type: "Electronics",
      description: "Consumer electronics including mobile phones, tablets, and accessories",
      weight: "2,500 kg",
      volume: "15 m³",
      value: "$125,000",
      packages: 150
    },
    documents: [
      { name: "Bill of Lading", status: "Verified", date: "2024-01-15" },
      { name: "Commercial Invoice", status: "Verified", date: "2024-01-15" },
      { name: "Packing List", status: "Verified", date: "2024-01-15" },
      { name: "Certificate of Origin", status: "Pending", date: "2024-01-15" },
      { name: "Customs Declaration", status: "Under Review", date: "2024-01-16" },
      { name: "Insurance Certificate", status: "Verified", date: "2024-01-15" },
    ],
    driver: {
      name: "Adebayo Okonkwo",
      license: "NG-DL-2020-5678",
      phone: "+234 802 345 6789",
      vehicle: "MAN TGS 26.480",
      plateNumber: "LAG-234-AB"
    }
  };

  const getDocumentStatusColor = (status: string) => {
    switch (status) {
      case "Verified": return "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100";
      case "Pending": return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100";
      case "Under Review": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-primary" />
            Search Shipment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Enter shipment ID (e.g., SHP-2024-001)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button>Search</Button>
          </div>
        </CardContent>
      </Card>

      {selectedShipment && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Shipment {shipmentData.id}
              </CardTitle>
              <div className="flex gap-2">
                <Badge className="bg-destructive text-destructive-foreground">{shipmentData.priority}</Badge>
                <Badge variant="outline" className="bg-amber-100 text-amber-800">{shipmentData.status}</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="cargo" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="cargo">Cargo Info</TabsTrigger>
                <TabsTrigger value="route">Route Details</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="driver">Driver/Vehicle</TabsTrigger>
              </TabsList>

              <TabsContent value="cargo" className="space-y-4 mt-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Cargo Type:</span>
                      <span className="font-medium">{shipmentData.cargo.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Weight:</span>
                      <span className="font-medium">{shipmentData.cargo.weight}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Volume:</span>
                      <span className="font-medium">{shipmentData.cargo.volume}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Declared Value:</span>
                      <span className="font-medium">{shipmentData.cargo.value}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Total Packages:</span>
                      <span className="font-medium">{shipmentData.cargo.packages}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-4 rounded-lg bg-muted/50">
                  <p className="text-sm font-medium mb-1">Description:</p>
                  <p className="text-sm text-muted-foreground">{shipmentData.cargo.description}</p>
                </div>
              </TabsContent>

              <TabsContent value="route" className="space-y-4 mt-4">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-emerald-500" />
                        Origin
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="font-medium">{shipmentData.origin.location}</p>
                      <p className="text-sm text-muted-foreground">{shipmentData.origin.address}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{shipmentData.origin.departureDate} at {shipmentData.origin.departureTime}</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        Destination
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="font-medium">{shipmentData.destination.location}</p>
                      <p className="text-sm text-muted-foreground">{shipmentData.destination.address}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{shipmentData.destination.expectedArrival} at {shipmentData.destination.expectedTime}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                      <Truck className="h-4 w-4 text-primary" />
                      Carrier Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-2 md:grid-cols-2">
                    <div>
                      <p className="font-medium">{shipmentData.carrier.name}</p>
                      <p className="text-sm text-muted-foreground">License: {shipmentData.carrier.license}</p>
                    </div>
                    <div>
                      <p className="text-sm">{shipmentData.carrier.contact}</p>
                      <p className="text-sm text-muted-foreground">{shipmentData.carrier.email}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="mt-4">
                <div className="space-y-3">
                  {shipmentData.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">Uploaded: {doc.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className={getDocumentStatusColor(doc.status)}>
                          {doc.status}
                        </Badge>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="driver" className="mt-4">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <User className="h-4 w-4 text-primary" />
                        Driver Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="font-medium">{shipmentData.driver.name}</p>
                      <p className="text-sm text-muted-foreground">License: {shipmentData.driver.license}</p>
                      <p className="text-sm">{shipmentData.driver.phone}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Truck className="h-4 w-4 text-primary" />
                        Vehicle Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="font-medium">{shipmentData.driver.vehicle}</p>
                      <p className="text-sm text-muted-foreground">Plate: {shipmentData.driver.plateNumber}</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ShipmentDetails;
