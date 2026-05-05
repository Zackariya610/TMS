import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Package, MapPin, Truck } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

const RequestShipment = () => {
  const { user } = useAuth();
  const [pickupDate, setPickupDate] = useState<Date>();
  const [deliveryDate, setDeliveryDate] = useState<Date>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    cargoDescription: "", cargoType: "", weight: "", quantity: "",
    pickupAddress: "", pickupCity: "", pickupCountry: "",
    deliveryAddress: "", deliveryCity: "", deliveryCountry: "",
    specialInstructions: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast({ title: "Not authenticated", description: "Please log in first.", variant: "destructive" }); return; }
    if (!formData.cargoDescription || !formData.cargoType || !formData.pickupAddress || !formData.deliveryAddress || !pickupDate) {
      toast({ title: "Missing Fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);

    const { data, error } = await supabase.from("shipment_requests").insert({
      user_id: user.id,
      cargo_description: formData.cargoDescription,
      cargo_type: formData.cargoType,
      weight: formData.weight ? parseFloat(formData.weight) : null,
      quantity: formData.quantity ? parseInt(formData.quantity) : null,
      pickup_address: formData.pickupAddress,
      pickup_city: formData.pickupCity || null,
      pickup_country: formData.pickupCountry || null,
      delivery_address: formData.deliveryAddress,
      delivery_city: formData.deliveryCity || null,
      delivery_country: formData.deliveryCountry || null,
      pickup_date: format(pickupDate, "yyyy-MM-dd"),
      delivery_date: deliveryDate ? format(deliveryDate, "yyyy-MM-dd") : null,
      special_instructions: formData.specialInstructions || null,
      tracking_number: "TEMP", // Will be overwritten by trigger
    }).select().single();

    setIsSubmitting(false);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }

    toast({ title: "Shipment Request Submitted!", description: `Tracking number: ${data.tracking_number}` });
    setFormData({ cargoDescription: "", cargoType: "", weight: "", quantity: "", pickupAddress: "", pickupCity: "", pickupCountry: "", deliveryAddress: "", deliveryCity: "", deliveryCountry: "", specialInstructions: "" });
    setPickupDate(undefined);
    setDeliveryDate(undefined);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Package className="h-5 w-5 text-primary" /> Cargo Details</CardTitle>
          <CardDescription>Describe the cargo you want to ship</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="cargoDescription">Cargo Description *</Label>
            <Textarea id="cargoDescription" placeholder="Describe your cargo..." value={formData.cargoDescription} onChange={e => handleChange("cargoDescription", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Cargo Type *</Label>
            <Select value={formData.cargoType} onValueChange={v => handleChange("cargoType", v)}>
              <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General Goods</SelectItem>
                <SelectItem value="perishable">Perishable</SelectItem>
                <SelectItem value="hazardous">Hazardous Materials</SelectItem>
                <SelectItem value="fragile">Fragile</SelectItem>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="vehicles">Vehicles</SelectItem>
                <SelectItem value="bulk">Bulk Cargo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="weight">Weight (kg)</Label>
            <Input id="weight" type="number" placeholder="e.g. 500" value={formData.weight} onChange={e => handleChange("weight", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity / Packages</Label>
            <Input id="quantity" type="number" placeholder="e.g. 10" value={formData.quantity} onChange={e => handleChange("quantity", e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" /> Pickup Location</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label>Address *</Label><Input placeholder="Street address" value={formData.pickupAddress} onChange={e => handleChange("pickupAddress", e.target.value)} /></div>
            <div className="space-y-2"><Label>City</Label><Input placeholder="City" value={formData.pickupCity} onChange={e => handleChange("pickupCity", e.target.value)} /></div>
            <div className="space-y-2">
              <Label>Country</Label>
              <Select value={formData.pickupCountry} onValueChange={v => handleChange("pickupCountry", v)}>
                <SelectTrigger><SelectValue placeholder="Select country" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="kenya">Kenya</SelectItem><SelectItem value="uganda">Uganda</SelectItem><SelectItem value="tanzania">Tanzania</SelectItem>
                  <SelectItem value="rwanda">Rwanda</SelectItem><SelectItem value="drc">DR Congo</SelectItem><SelectItem value="ethiopia">Ethiopia</SelectItem><SelectItem value="southsudan">South Sudan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Preferred Pickup Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !pickupDate && "text-muted-foreground")}>
                    <CalendarIcon className="mr-2 h-4 w-4" />{pickupDate ? format(pickupDate, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={pickupDate} onSelect={setPickupDate} disabled={d => d < new Date()} initialFocus className="p-3 pointer-events-auto" />
                </PopoverContent>
              </Popover>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5 text-destructive" /> Delivery Location</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label>Address *</Label><Input placeholder="Street address" value={formData.deliveryAddress} onChange={e => handleChange("deliveryAddress", e.target.value)} /></div>
            <div className="space-y-2"><Label>City</Label><Input placeholder="City" value={formData.deliveryCity} onChange={e => handleChange("deliveryCity", e.target.value)} /></div>
            <div className="space-y-2">
              <Label>Country</Label>
              <Select value={formData.deliveryCountry} onValueChange={v => handleChange("deliveryCountry", v)}>
                <SelectTrigger><SelectValue placeholder="Select country" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="kenya">Kenya</SelectItem><SelectItem value="uganda">Uganda</SelectItem><SelectItem value="tanzania">Tanzania</SelectItem>
                  <SelectItem value="rwanda">Rwanda</SelectItem><SelectItem value="drc">DR Congo</SelectItem><SelectItem value="ethiopia">Ethiopia</SelectItem><SelectItem value="southsudan">South Sudan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Preferred Delivery Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !deliveryDate && "text-muted-foreground")}>
                    <CalendarIcon className="mr-2 h-4 w-4" />{deliveryDate ? format(deliveryDate, "PPP") : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={deliveryDate} onSelect={setDeliveryDate} disabled={d => d < (pickupDate || new Date())} initialFocus className="p-3 pointer-events-auto" />
                </PopoverContent>
              </Popover>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Truck className="h-5 w-5 text-primary" /> Additional Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label>Special Instructions</Label>
            <Textarea placeholder="Any special handling, insurance, or delivery instructions..." value={formData.specialInstructions} onChange={e => handleChange("specialInstructions", e.target.value)} />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          <Package className="mr-2 h-4 w-4" /> {isSubmitting ? "Submitting..." : "Submit Shipment Request"}
        </Button>
      </div>
    </form>
  );
};

export default RequestShipment;
