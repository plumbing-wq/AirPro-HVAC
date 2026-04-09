import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, MessageSquare, Calendar, Users, RefreshCw } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

const statusColors: Record<string, string> = {
  new: "bg-blue-500/10 text-blue-600 border-blue-200",
  read: "bg-muted text-muted-foreground",
  replied: "bg-green-500/10 text-green-600 border-green-200",
  pending: "bg-yellow-500/10 text-yellow-600 border-yellow-200",
  confirmed: "bg-green-500/10 text-green-600 border-green-200",
  completed: "bg-primary/10 text-primary border-primary/20",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

const Admin = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [contacts, setContacts] = useState<Tables<"contact_submissions">[]>([]);
  const [appointments, setAppointments] = useState<Tables<"appointments">[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) {
      navigate("/");
    }
  }, [authLoading, user, isAdmin, navigate]);

  const fetchData = async () => {
    setLoading(true);
    const [contactRes, appointmentRes] = await Promise.all([
      supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }),
      supabase.from("appointments").select("*").order("created_at", { ascending: false }),
    ]);
    if (contactRes.data) setContacts(contactRes.data);
    if (appointmentRes.data) setAppointments(appointmentRes.data);
    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) fetchData();
  }, [isAdmin]);

  const updateContactStatus = async (id: string, status: string) => {
    await supabase.from("contact_submissions").update({ status }).eq("id", id);
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    toast({ title: "Status updated" });
  };

  const updateAppointmentStatus = async (id: string, status: string) => {
    await supabase.from("appointments").update({ status }).eq("id", id);
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    toast({ title: "Status updated" });
  };

  if (authLoading || !isAdmin) return null;

  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate("/")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage inquiries & appointments</p>
            </div>
          </div>
          <Button variant="outline" onClick={fetchData} disabled={loading}>
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: MessageSquare, label: "Contact Messages", count: contacts.length, color: "text-blue-500" },
            { icon: Calendar, label: "Appointments", count: appointments.length, color: "text-green-500" },
            { icon: Users, label: "Pending", count: appointments.filter((a) => a.status === "pending").length, color: "text-yellow-500" },
          ].map(({ icon: Icon, label, count, color }) => (
            <div key={label} className="glass rounded-xl p-5 shadow-card">
              <div className="flex items-center gap-3">
                <Icon className={color} size={24} />
                <div>
                  <p className="text-2xl font-bold text-foreground">{count}</p>
                  <p className="text-sm text-muted-foreground">{label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Tabs defaultValue="contacts">
          <TabsList className="mb-6">
            <TabsTrigger value="contacts">Contact Messages</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
          </TabsList>

          <TabsContent value="contacts">
            <div className="space-y-4">
              {contacts.length === 0 && <p className="text-muted-foreground text-center py-12">No contact submissions yet.</p>}
              {contacts.map((c) => (
                <div key={c.id} className="glass rounded-xl p-5 shadow-card">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">{c.name}</h3>
                        <Badge variant="outline" className={statusColors[c.status] || ""}>{c.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{c.email} {c.phone && `• ${c.phone}`}</p>
                      <p className="text-foreground mt-2">{c.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">{new Date(c.created_at).toLocaleString()}</p>
                    </div>
                    <Select value={c.status} onValueChange={(v) => updateContactStatus(c.id, v)}>
                      <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="read">Read</SelectItem>
                        <SelectItem value="replied">Replied</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="appointments">
            <div className="space-y-4">
              {appointments.length === 0 && <p className="text-muted-foreground text-center py-12">No appointments yet.</p>}
              {appointments.map((a) => (
                <div key={a.id} className="glass rounded-xl p-5 shadow-card">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">{a.customer_name}</h3>
                        <Badge variant="outline" className={statusColors[a.status] || ""}>{a.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{a.customer_email} • {a.customer_phone}</p>
                      <div className="flex flex-wrap gap-3 mt-2 text-sm">
                        <span className="flex items-center gap-1 text-foreground"><Calendar size={14} /> {a.preferred_date}</span>
                        <span className="text-foreground">🕐 {a.preferred_time}</span>
                        <Badge variant="secondary">{a.service_type}</Badge>
                      </div>
                      {a.notes && <p className="text-muted-foreground mt-2 text-sm">{a.notes}</p>}
                      <p className="text-xs text-muted-foreground mt-2">{new Date(a.created_at).toLocaleString()}</p>
                    </div>
                    <Select value={a.status} onValueChange={(v) => updateAppointmentStatus(a.id, v)}>
                      <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
