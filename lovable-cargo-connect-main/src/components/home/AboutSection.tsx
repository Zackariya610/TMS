import { CheckCircle2, Award, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const highlights = [
  "Licensed and insured logistics provider",
  "15+ years of experience in West Africa",
  "Modern fleet with GPS tracking",
  "Dedicated customer support team",
  "Customs clearance assistance",
  "Competitive pricing guaranteed",
];

const stats = [
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Users, value: "10K+", label: "Happy Clients" },
  { icon: TrendingUp, value: "50K+", label: "Deliveries" },
];

const AboutSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image/Stats */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center">
                <div className="text-center text-primary-foreground p-8">
                  <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                    <Award className="w-12 h-12 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Trusted Partner</h3>
                  <p className="text-primary-foreground/80">Since 2009</p>
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <div className="absolute -bottom-6 left-4 right-4 flex justify-center gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="flex-1 p-4 rounded-xl bg-card border border-border shadow-lg text-center"
                >
                  <stat.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Content */}
          <div className="pt-8 lg:pt-0">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Your Trusted Logistics Partner in West Africa
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              TransAfrica Logistics has been connecting businesses and communities 
              between Nigeria and Sierra Leone for over 15 years. We pride ourselves 
              on reliability, safety, and exceptional customer service.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>

            <Button variant="accent" size="lg" asChild>
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
