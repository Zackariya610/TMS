import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Award, Users, TrendingUp, Target, CheckCircle2, Globe, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const stats = [
  { icon: Award, value: "15+", label: "Years of Experience" },
  { icon: Users, value: "10,000+", label: "Satisfied Clients" },
  { icon: TrendingUp, value: "50,000+", label: "Successful Deliveries" },
  { icon: Globe, value: "50+", label: "Destinations Covered" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    description: "We deliver on our promises. Every shipment is treated with the utmost care and professionalism.",
  },
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in every aspect of our service, from pickup to delivery.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Our customers are at the heart of everything we do. Your satisfaction is our priority.",
  },
  {
    icon: Globe,
    title: "Innovation",
    description: "We continuously invest in technology and processes to improve our services.",
  },
];

const milestones = [
  { year: "2009", title: "Company Founded", description: "Started operations with a single truck in Lagos" },
  { year: "2012", title: "Regional Expansion", description: "Expanded to cover all major Nigerian cities" },
  { year: "2015", title: "Sierra Leone Route", description: "Launched dedicated Nigeria-Sierra Leone corridor" },
  { year: "2018", title: "Tech Upgrade", description: "Introduced GPS tracking and online booking" },
  { year: "2021", title: "Fleet Expansion", description: "Grew fleet to 50+ modern vehicles" },
  { year: "2024", title: "10K Clients", description: "Celebrated serving over 10,000 customers" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 hero-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/90 text-sm font-semibold mb-4">
                About Us
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
                Your Trusted Logistics Partner in West Africa
              </h1>
              <p className="text-primary-foreground/80 text-lg">
                For over 15 years, TransAfrica Logistics has been connecting businesses and communities between Nigeria and Sierra Leone.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-card border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-6">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-7 h-7 text-accent" />
                  </div>
                  <p className="text-3xl lg:text-4xl font-bold text-foreground mb-1">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
                  Our Story
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Building Bridges Across West Africa
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    TransAfrica Logistics was founded in 2009 with a simple mission: to provide reliable, 
                    affordable, and efficient cargo transportation between Nigeria and Sierra Leone.
                  </p>
                  <p>
                    What started as a small operation with a single truck has grown into one of the 
                    leading logistics providers in the region. Today, we operate a fleet of over 50 
                    modern vehicles and have served more than 10,000 satisfied customers.
                  </p>
                  <p>
                    Our success is built on our commitment to customer satisfaction, operational 
                    excellence, and continuous innovation. We understand the unique challenges of 
                    cross-border logistics in West Africa, and we've developed solutions that work.
                  </p>
                </div>
              </div>
              
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center p-8">
                  <div className="text-center text-primary-foreground">
                    <Award className="w-20 h-20 mx-auto mb-6 text-accent" />
                    <h3 className="text-3xl font-bold mb-2">Since 2009</h3>
                    <p className="text-primary-foreground/80">Connecting Nigeria & Sierra Leone</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 lg:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                What Drives Us
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our core values guide every decision we make and every shipment we handle.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div key={index} className="p-6 rounded-2xl bg-card border border-border text-center card-elevated">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-4">
                Our Journey
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Key Milestones
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="shrink-0">
                      <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground font-bold">{milestone.year}</span>
                      </div>
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="font-bold text-foreground mb-1">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Work With Us?
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Join thousands of satisfied customers who trust TransAfrica Logistics.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="accent" size="lg" asChild>
                  <Link to="/contact">Get Started</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/services">View Services</Link>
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

export default About;
