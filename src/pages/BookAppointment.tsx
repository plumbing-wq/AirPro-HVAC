import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Calendar, Clock, Wrench } from "lucide-react";

const services = [
  "AC Installation",
  "AC Repair",
  "Heating Installation",
  "Heating Repair",
  "Maintenance & Tune-Up",
  "Duct Cleaning",
  "Indoor Air Quality",
  "Emergency Service",
];

const timeSlots = [
  "8:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 2:00 PM",
  "2:00 PM - 4:00 PM",
  "4:00 PM - 6:00 PM",
];

const BookAppointment = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    customer_phone: "",
    service_type: "",
    preferred_date: "",
    preferred_time: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from("appointments").insert({
      ...form,
      user_id: user?.id || null,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Appointment Booked!", description: "We'll confirm your appointment shortly." });
      navigate("/");
    }
    setLoading(false);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="container mx-auto max-w-2xl">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to home
        </button>

        <div className="glass rounded-2xl p-8 shadow-elevated">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground mx-auto mb-4">
              <Calendar size={24} />
            </div>
            <h1 className="text-3xl font-bold text-foreground">Book an Appointment</h1>
            <p className="text-muted-foreground mt-2">Schedule your HVAC service today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input placeholder="John Doe" value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" placeholder="you@email.com" value={form.customer_email} onChange={(e) => setForm({ ...form, customer_email: e.target.value })} required />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Phone Number</Label>
              <Input type="tel" placeholder="(555) 123-4567" value={form.customer_phone} onChange={(e) => setForm({ ...form, customer_phone: e.target.value })} required />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Wrench size={14} /> Service Type</Label>
              <Select value={form.service_type} onValueChange={(v) => setForm({ ...form, service_type: v })}>
                <SelectTrigger><SelectValue placeholder="Select a service" /></SelectTrigger>
                <SelectContent>
                  {services.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Calendar size={14} /> Preferred Date</Label>
                <Input type="date" min={today} value={form.preferred_date} onChange={(e) => setForm({ ...form, preferred_date: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Clock size={14} /> Preferred Time</Label>
                <Select value={form.preferred_time} onValueChange={(v) => setForm({ ...form, preferred_time: v })}>
                  <SelectTrigger><SelectValue placeholder="Select time" /></SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Additional Notes</Label>
              <Textarea placeholder="Describe your issue or any special requests..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={4} />
            </div>

            <Button type="submit" className="w-full gradient-primary border-0 btn-glow text-lg py-6" disabled={loading}>
              {loading ? "Booking..." : "Book Appointment"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
