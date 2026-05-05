import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Truck, Mail, Lock, Eye, EyeOff, User, Phone, CheckCircle2, Shield, Users, Car, Briefcase, Building2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

type UserRole = "admin" | "manager" | "driver" | "client" | "border_official";

const roleOptions = [
  { id: "admin" as UserRole, label: "System Administrator", description: "Full system access and configuration", icon: <Shield className="w-5 h-5" />, restricted: true },
  { id: "manager" as UserRole, label: "Transport Manager", description: "Manage fleet and logistics operations", icon: <Briefcase className="w-5 h-5" />, restricted: true },
  { id: "driver" as UserRole, label: "Driver", description: "Transport and delivery operations", icon: <Car className="w-5 h-5" />, restricted: false },
  { id: "client" as UserRole, label: "Client", description: "Ship and track packages", icon: <Users className="w-5 h-5" />, restricted: false },
  { id: "border_official" as UserRole, label: "Border Official", description: "Customs and border management", icon: <Building2 className="w-5 h-5" />, restricted: false },
];

const getRoleBenefits = (role: UserRole | null) => {
  switch (role) {
    case "admin": return ["Full system configuration access", "User management capabilities", "Analytics and reporting dashboard", "System security controls"];
    case "manager": return ["Fleet management dashboard", "Route optimization tools", "Driver assignment controls", "Real-time tracking access"];
    case "driver": return ["Delivery task management", "Route navigation assistance", "Status update capabilities", "Earnings tracking"];
    case "client": return ["Track all your shipments in one place", "Get instant notifications", "Access exclusive discounts", "Manage multiple addresses"];
    case "border_official": return ["Customs document verification", "Shipment inspection logs", "Border crossing approvals", "Compliance reporting"];
    default: return ["Track all your shipments in one place", "Get instant notifications", "Access exclusive discounts", "Manage multiple addresses"];
  }
};

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) { toast.error("Please select a role"); return; }
    if (formData.password !== formData.confirmPassword) { toast.error("Passwords do not match"); return; }
    if (formData.password.length < 6) { toast.error("Password must be at least 6 characters"); return; }

    setIsLoading(true);

    const { data: signUpData, error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          full_name: formData.name,
          phone: formData.phone,
          role: selectedRole,
        },
      },
    });

    if (error) {
      toast.error(error.message);
      setIsLoading(false);
      return;
    }

    // With auto-confirm, user is immediately signed in
    if (signUpData.user) {
      // Wait briefly for the trigger to create the role
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const roleRedirects: Record<string, string> = {
        admin: "/admin",
        manager: "/manager",
        driver: "/driver",
        client: "/client",
        border_official: "/border-official",
      };
      const redirect = roleRedirects[selectedRole] || "/client";
      toast.success("Account created successfully!");
      navigate(redirect);
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 min-h-screen flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                <Truck className="w-6 h-6 text-accent-foreground" />
              </div>
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Create Account</h1>
            <p className="text-muted-foreground">Join TransAfrica Logistics today</p>
          </div>

          <div className="p-6 lg:p-8 rounded-2xl bg-card border border-border shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Select Your Role</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {roleOptions.map((role) => (
                    <button key={role.id} type="button" onClick={() => setSelectedRole(role.id)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        selectedRole === role.id ? "border-accent bg-accent/10" : "border-border hover:border-accent/50 bg-background"
                      }`}>
                      <div className={`mb-2 ${selectedRole === role.id ? "text-accent" : "text-muted-foreground"}`}>{role.icon}</div>
                      <h3 className="font-semibold text-sm text-foreground">{role.label}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{role.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="name" placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="pl-12" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="you@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="pl-12" required />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input id="phone" type="tel" placeholder="+234 XXX XXX XXXX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="pl-12" required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="pl-12 pr-12" required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="confirmPassword" type={showPassword ? "text" : "password"} placeholder="••••••••" value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} className="pl-12" required />
                  </div>
                </div>
              </div>

              <Button type="submit" variant="accent" size="lg" className="w-full" disabled={isLoading || !selectedRole}>
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-accent font-semibold hover:underline">Sign in</Link>
              </p>
            </div>
          </div>

          <div className="mt-8 p-6 rounded-xl bg-secondary/50">
            <h3 className="font-semibold text-foreground mb-4">
              {selectedRole ? `${roleOptions.find(r => r.id === selectedRole)?.label} Benefits:` : "Account Benefits:"}
            </h3>
            <ul className="space-y-2">
              {getRoleBenefits(selectedRole).map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Register;
