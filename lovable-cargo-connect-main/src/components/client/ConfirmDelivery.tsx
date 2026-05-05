import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle, Package, MapPin, Calendar, Star, Truck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ConfirmDelivery = () => {
  const [selectedShipment, setSelectedShipment] = useState<string | null>(null);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [conditionGood, setConditionGood] = useState(false);
  const [allItemsReceived, setAllItemsReceived] = useState(false);
  const { toast } = useToast();

  const pendingDeliveries = [
    { 
      id: "SHP-2024-004", 
      origin: "Lagos, Nigeria", 
      destination: "Freetown, Sierra Leone", 
      deliveryDate: "Jan 16, 2024",
      carrier: "TransAfric Logistics",
      cargoType: "Consumer Goods",
      packages: 45,
      weight: "1,500 kg"
    },
    { 
      id: "SHP-2024-005", 
      origin: "Kano, Nigeria", 
      destination: "Kenema, Sierra Leone", 
      deliveryDate: "Jan 15, 2024",
      carrier: "Sahel Transport",
      cargoType: "Agricultural Products",
      packages: 120,
      weight: "4,000 kg"
    },
  ];

  const handleConfirmDelivery = () => {
    if (!selectedShipment) {
      toast({
        title: "Error",
        description: "Please select a shipment to confirm",
        variant: "destructive",
      });
      return;
    }

    if (!conditionGood || !allItemsReceived) {
      toast({
        title: "Confirmation Required",
        description: "Please confirm that items are in good condition and all items were received",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Delivery Confirmed",
      description: `Shipment ${selectedShipment} has been confirmed as delivered. Thank you for your feedback!`,
    });

    setSelectedShipment(null);
    setRating(0);
    setFeedback("");
    setConditionGood(false);
    setAllItemsReceived(false);
  };

  const selectedDelivery = pendingDeliveries.find(d => d.id === selectedShipment);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-primary" />
            Pending Delivery Confirmations
          </CardTitle>
        </CardHeader>
        <CardContent>
          {pendingDeliveries.length === 0 ? (
            <div className="py-12 text-center">
              <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
              <p className="text-muted-foreground">No pending deliveries to confirm</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {pendingDeliveries.map((delivery) => (
                <Card 
                  key={delivery.id}
                  className={`cursor-pointer transition-all ${
                    selectedShipment === delivery.id 
                      ? "border-primary ring-2 ring-primary/20" 
                      : "hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedShipment(delivery.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-foreground">{delivery.id}</p>
                        <p className="text-sm text-muted-foreground">{delivery.cargoType}</p>
                      </div>
                      <Badge className="bg-amber-100 text-amber-800">
                        Awaiting Confirmation
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{delivery.origin} → {delivery.destination}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Delivered: {delivery.deliveryDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Truck className="h-4 w-4" />
                        <span>{delivery.carrier}</span>
                      </div>
                      <div className="flex gap-4 mt-2">
                        <span className="text-muted-foreground">{delivery.packages} packages</span>
                        <span className="text-muted-foreground">{delivery.weight}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {selectedDelivery && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              Confirm Delivery for {selectedDelivery.id}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 p-4 rounded-lg bg-muted/30">
              <div>
                <p className="text-sm text-muted-foreground">Carrier</p>
                <p className="font-medium">{selectedDelivery.carrier}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cargo Type</p>
                <p className="font-medium">{selectedDelivery.cargoType}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Packages</p>
                <p className="font-medium">{selectedDelivery.packages}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Weight</p>
                <p className="font-medium">{selectedDelivery.weight}</p>
              </div>
            </div>

            <div className="space-y-4">
              <Label className="text-base font-medium">Delivery Checklist</Label>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Checkbox 
                    id="condition" 
                    checked={conditionGood}
                    onCheckedChange={(checked) => setConditionGood(checked as boolean)}
                  />
                  <label htmlFor="condition" className="text-sm">
                    All items are in good condition with no visible damage
                  </label>
                </div>
                <div className="flex items-center space-x-3">
                  <Checkbox 
                    id="items" 
                    checked={allItemsReceived}
                    onCheckedChange={(checked) => setAllItemsReceived(checked as boolean)}
                  />
                  <label htmlFor="items" className="text-sm">
                    All items listed in the packing list have been received
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-base font-medium">Rate Your Experience</Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="focus:outline-none"
                  >
                    <Star 
                      className={`h-8 w-8 ${
                        star <= rating 
                          ? "fill-amber-400 text-amber-400" 
                          : "text-muted-foreground"
                      }`} 
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Additional Feedback (Optional)</Label>
              <Textarea
                placeholder="Share your experience with this delivery..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={4}
              />
            </div>

            <div className="flex gap-3">
              <Button 
                onClick={handleConfirmDelivery} 
                className="flex-1"
                disabled={!conditionGood || !allItemsReceived}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Confirm Delivery
              </Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setSelectedShipment(null);
                  setRating(0);
                  setFeedback("");
                  setConditionGood(false);
                  setAllItemsReceived(false);
                }}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ConfirmDelivery;
