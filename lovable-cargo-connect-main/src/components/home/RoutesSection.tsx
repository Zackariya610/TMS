import { MapPin, ArrowRight, Clock, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const routes = [
  {
    from: "Lagos",
    to: "Freetown",
    duration: "3-5 days",
    type: "Express",
  },
  {
    from: "Port Harcourt",
    to: "Freetown",
    duration: "4-6 days",
    type: "Standard",
  },
  {
    from: "Abuja",
    to: "Freetown",
    duration: "5-7 days",
    type: "Economy",
  },
  {
    from: "Kano",
    to: "Freetown",
    duration: "6-8 days",
    type: "Standard",
  },
];

const RoutesSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
              Our Routes
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Nigeria to Sierra Leone Transport Routes
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We operate reliable shipping routes connecting major cities in Nigeria 
              to Sierra Leone. Choose from express, standard, or economy options based 
              on your needs.
            </p>
            
            {/* Route Map Illustration */}
            <div className="relative p-8 rounded-2xl bg-card border border-border mb-8">
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🇳🇬</span>
                  </div>
                  <p className="font-bold text-foreground">Nigeria</p>
                  <p className="text-sm text-muted-foreground">Origin</p>
                </div>
                
                <div className="flex-1 mx-4 relative">
                  <div className="h-1 bg-accent/20 rounded-full">
                    <div className="h-full w-2/3 bg-accent rounded-full animate-pulse-slow" />
                  </div>
                  <Truck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-accent bg-card p-1 rounded-full" />
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🇸🇱</span>
                  </div>
                  <p className="font-bold text-foreground">Sierra Leone</p>
                  <p className="text-sm text-muted-foreground">Destination</p>
                </div>
              </div>
            </div>

            <Button variant="accent" size="lg" asChild>
              <Link to="/routes">
                View All Routes
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          {/* Right - Routes List */}
          <div className="space-y-4">
            {routes.map((route, index) => (
              <div
                key={index}
                className="p-5 rounded-xl bg-card border border-border card-elevated flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-foreground font-semibold">
                    <span>{route.from}</span>
                    <ArrowRight className="w-4 h-4 text-accent" />
                    <span>{route.to}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {route.duration}
                    </span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      route.type === "Express" 
                        ? "bg-accent/10 text-accent" 
                        : route.type === "Standard"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {route.type}
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/routes">Details</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoutesSection;
