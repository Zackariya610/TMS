import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowRight, MapPin, Clock, Shield } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import heroTruck from "@/assets/hero-truck.jpg";
import heroCargo from "@/assets/hero-cargo.jpg";
import heroPort from "@/assets/hero-port.jpg";
import heroWarehouse from "@/assets/hero-warehouse.jpg";

const heroImages = [heroTruck, heroCargo, heroPort, heroWarehouse];

const HeroSection = () => {
  const [trackingId, setTrackingId] = useState("");
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) {
      navigate(`/track?id=${encodeURIComponent(trackingId.trim())}`);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] min-w-0 h-full relative"
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[5000ms] ease-out"
                style={{ 
                  backgroundImage: `url(${image})`,
                  transform: currentIndex === index ? 'scale(1.05)' : 'scale(1)'
                }}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 hero-gradient opacity-90" />
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? "bg-accent w-8"
                : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-16 lg:py-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse-slow" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              Nigeria → Sierra Leone Routes
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 animate-slide-up">
            Track Your Shipment from{" "}
            <span className="text-gradient">Nigeria to Sierra Leone</span>{" "}
            in Real Time
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Reliable, fast, and secure cargo transportation across West Africa. 
            Monitor your shipments 24/7 with our advanced tracking system.
          </p>

          {/* Tracking Form */}
          <form onSubmit={handleTrack} className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Enter your tracking number"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="pl-12 h-14 bg-card border-0 shadow-lg text-foreground"
                />
              </div>
              <Button type="submit" variant="hero" size="xl" className="shrink-0">
                Track Now
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </form>

          {/* Auth Buttons */}
          <div className="flex flex-wrap gap-4 mt-8 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="/login">Login to Dashboard</a>
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="/register">Create Account</a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-primary-foreground/20 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary-foreground">50+</p>
                <p className="text-sm text-primary-foreground/60">Destinations</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary-foreground">24/7</p>
                <p className="text-sm text-primary-foreground/60">Tracking</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-primary-foreground">100%</p>
                <p className="text-sm text-primary-foreground/60">Secure</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
