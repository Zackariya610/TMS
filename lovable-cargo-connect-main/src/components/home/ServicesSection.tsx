import { Truck, Package, Clock, ShieldCheck, MapPin, Headphones } from "lucide-react";

const services = [
  {
    icon: Truck,
    title: "Freight Forwarding",
    description: "Comprehensive freight solutions for cargo of all sizes, ensuring safe delivery across West Africa.",
  },
  {
    icon: Package,
    title: "Express Delivery",
    description: "Fast and reliable express shipping for urgent packages with guaranteed delivery timelines.",
  },
  {
    icon: Clock,
    title: "Real-Time Tracking",
    description: "Monitor your shipments 24/7 with our advanced GPS tracking and notification system.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Handling",
    description: "Your cargo is protected with comprehensive insurance and professional handling procedures.",
  },
  {
    icon: MapPin,
    title: "Door-to-Door",
    description: "Complete pickup and delivery service from your location in Nigeria to anywhere in Sierra Leone.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our dedicated team is always available to assist you with any queries or concerns.",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Comprehensive Logistics Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            We offer a full range of transportation and logistics services to meet your shipping needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-6 lg:p-8 rounded-2xl bg-card border border-border card-elevated"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
