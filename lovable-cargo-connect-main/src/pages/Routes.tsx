import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { MapPin, ArrowRight, Clock, Truck, Ship, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const allRoutes = [
  {
    from: "Lagos",
    fromCountry: "Nigeria",
    to: "Freetown",
    toCountry: "Sierra Leone",
    duration: "3-5 days",
    distance: "1,200 km",
    type: "Express",
    modes: ["Road", "Sea"],
    price: "From $150",
    features: ["Direct Route", "Daily Departures", "Door-to-Door"],
  },
  {
    from: "Port Harcourt",
    fromCountry: "Nigeria",
    to: "Freetown",
    toCountry: "Sierra Leone",
    duration: "4-6 days",
    distance: "1,400 km",
    type: "Standard",
    modes: ["Road", "Sea"],
    price: "From $130",
    features: ["Bi-weekly Departures", "Customs Support"],
  },
  {
    from: "Abuja",
    fromCountry: "Nigeria",
    to: "Freetown",
    toCountry: "Sierra Leone",
    duration: "5-7 days",
    distance: "1,600 km",
    type: "Economy",
    modes: ["Road"],
    price: "From $100",
    features: ["Weekly Departures", "Consolidated Shipping"],
  },
  {
    from: "Kano",
    fromCountry: "Nigeria",
    to: "Freetown",
    toCountry: "Sierra Leone",
    duration: "6-8 days",
    distance: "1,900 km",
    type: "Standard",
    modes: ["Road"],
    price: "From $120",
    features: ["Weekly Departures", "Large Cargo Capacity"],
  },
  {
    from: "Lagos",
    fromCountry: "Nigeria",
    to: "Bo",
    toCountry: "Sierra Leone",
    duration: "4-6 days",
    distance: "1,350 km",
    type: "Standard",
    modes: ["Road"],
    price: "From $140",
    features: ["Bi-weekly Departures", "Inland Delivery"],
  },
  {
    from: "Lagos",
    fromCountry: "Nigeria",
    to: "Kenema",
    toCountry: "Sierra Leone",
    duration: "5-7 days",
    distance: "1,400 km",
    type: "Economy",
    modes: ["Road"],
    price: "From $110",
    features: ["Weekly Departures", "Remote Delivery"],
  },
];

const Routes = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 hero-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/90 text-sm font-semibold mb-4">
                Our Routes
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
                Nigeria to Sierra Leone Routes
              </h1>
              <p className="text-primary-foreground/80 text-lg">
                Explore our shipping routes connecting major cities across Nigeria to Sierra Leone.
              </p>
            </div>
          </div>
        </section>

        {/* Route Map */}
        <section className="py-12 bg-secondary/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="p-8 rounded-2xl bg-card border border-border shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mx-auto mb-3">
                      <span className="text-3xl">🇳🇬</span>
                    </div>
                    <p className="font-bold text-lg text-foreground">Nigeria</p>
                    <p className="text-sm text-muted-foreground">Lagos • Abuja • PH • Kano</p>
                  </div>
                  
                  <div className="flex-1 mx-6 relative">
                    <div className="h-2 bg-accent/20 rounded-full">
                      <div className="h-full w-2/3 bg-accent rounded-full animate-pulse-slow" />
                    </div>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-sm text-muted-foreground">
                      <Truck className="w-5 h-5 text-accent" />
                      <span>1,200 - 1,900 km</span>
                    </div>
                    <Truck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-accent bg-card p-1.5 rounded-full shadow-lg" />
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center mx-auto mb-3">
                      <span className="text-3xl">🇸🇱</span>
                    </div>
                    <p className="font-bold text-lg text-foreground">Sierra Leone</p>
                    <p className="text-sm text-muted-foreground">Freetown • Bo • Kenema</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Routes List */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Available Routes</h2>
              <p className="text-muted-foreground">Choose the route that best fits your shipping needs</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allRoutes.map((route, index) => (
                <div key={index} className="p-6 rounded-2xl bg-card border border-border card-elevated">
                  {/* Route Header */}
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-foreground font-bold">
                        <span>{route.from}</span>
                        <ArrowRight className="w-4 h-4 text-accent" />
                        <span>{route.to}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{route.fromCountry} → {route.toCountry}</p>
                    </div>
                  </div>

                  {/* Route Details */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Duration</p>
                      <p className="font-semibold text-foreground flex items-center gap-1">
                        <Clock className="w-4 h-4 text-accent" />
                        {route.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Distance</p>
                      <p className="font-semibold text-foreground">{route.distance}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Starting From</p>
                      <p className="font-bold text-accent text-lg">{route.price}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Type</p>
                      <span className={`inline-block text-xs font-medium px-2 py-1 rounded-full ${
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

                  {/* Transport Modes */}
                  <div className="flex gap-2 mb-4">
                    {route.modes.map((mode) => (
                      <span key={mode} className="flex items-center gap-1 text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground">
                        {mode === "Road" ? <Truck className="w-3 h-3" /> : <Ship className="w-3 h-3" />}
                        {mode}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-4">
                    {route.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button variant="outline" className="w-full" asChild>
                    <Link to="/contact">Get Quote</Link>
                  </Button>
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
                Need a Custom Route?
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Contact us for special routes, bulk shipments, or customized logistics solutions.
              </p>
              <Button variant="accent" size="lg" asChild>
                <Link to="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Routes;
