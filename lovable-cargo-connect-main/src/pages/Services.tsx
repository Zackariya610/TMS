import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Truck, Package, Clock, ShieldCheck, MapPin, Headphones, Ship, Plane, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const allServices = [
  {
    icon: Truck,
    title: "Road Freight",
    description: "Reliable road transportation across West Africa with our modern fleet of trucks and experienced drivers.",
    features: ["GPS Tracking", "Temperature Control", "Flexible Scheduling"],
  },
  {
    icon: Ship,
    title: "Sea Freight",
    description: "Cost-effective shipping solutions for large cargo via sea routes connecting Nigerian ports to Freetown.",
    features: ["Container Shipping", "Bulk Cargo", "Port-to-Port"],
  },
  {
    icon: Plane,
    title: "Air Freight",
    description: "Express air cargo services for time-sensitive shipments requiring fast delivery.",
    features: ["Same-Day Options", "Secure Handling", "Priority Delivery"],
  },
  {
    icon: Package,
    title: "Express Delivery",
    description: "Fast and reliable express shipping for urgent packages with guaranteed delivery timelines.",
    features: ["2-3 Day Delivery", "Real-Time Updates", "Insurance Included"],
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    description: "Secure storage facilities in Lagos and Freetown for your goods with inventory management.",
    features: ["24/7 Security", "Inventory Tracking", "Climate Control"],
  },
  {
    icon: ShieldCheck,
    title: "Customs Clearance",
    description: "Expert customs brokerage services to ensure smooth border crossings and compliance.",
    features: ["Documentation", "Duty Optimization", "Regulatory Compliance"],
  },
  {
    icon: MapPin,
    title: "Door-to-Door",
    description: "Complete pickup and delivery service from your location in Nigeria to anywhere in Sierra Leone.",
    features: ["Pickup Service", "Last Mile Delivery", "Signature Confirmation"],
  },
  {
    icon: Clock,
    title: "Real-Time Tracking",
    description: "Monitor your shipments 24/7 with our advanced GPS tracking and notification system.",
    features: ["Live Updates", "SMS/Email Alerts", "Mobile App"],
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our dedicated team is always available to assist you with any queries or concerns.",
    features: ["Phone Support", "Live Chat", "Email Response"],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 hero-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/90 text-sm font-semibold mb-4">
                Our Services
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
                Comprehensive Logistics Solutions
              </h1>
              <p className="text-primary-foreground/80 text-lg">
                From road freight to express delivery, we offer a complete range of services to meet all your shipping needs.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {allServices.map((service, index) => (
                <div
                  key={service.title}
                  className="group p-6 lg:p-8 rounded-2xl bg-card border border-border card-elevated"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Ship?
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Get a quote today and experience reliable logistics services from Nigeria to Sierra Leone.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="accent" size="lg" asChild>
                  <Link to="/contact">Get a Quote</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/track">Track Shipment</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
