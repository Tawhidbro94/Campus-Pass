import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Clock, ShieldCheck, Ticket } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/lib/useNotes";
import PageHeading from "@/components/PageHeading";
import SummaryCard from "@/components/SummaryCard";
import EventCard from "@/components/EventCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EVENTS } from "@/data/events";
import { formatDate } from "@/lib/utils";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { notes, loading, error } = useNotes(user.uid);

  const name = user.email.split("@")[0];
  const latest = notes[0];

  return (
    <div>
      <PageHeading
        eyebrow="Dashboard"
        title={<>Welcome back, <span className="gradient-text">{name}</span> 👋</>}
        subtitle="Here is a quick look at your ticket workspace."
      >
        <Button asChild><Link to="/notes">Manage tickets <ArrowRight className="h-4 w-4" /></Link></Button>
      </PageHeading>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard index={0} icon={Ticket} label="Tickets booked" value={loading ? 0 : notes.length} hint={error || "Stored privately in your account"} />
        <SummaryCard index={1} icon={Clock} label="Latest booking" value={latest ? latest.title : "None yet"} hint={latest ? formatDate(latest.createdAt) : "Book your first event below"} tone="from-amber-500 to-orange-400" />
        <SummaryCard index={2} icon={ShieldCheck} label="Account status" value="Verified" hint={user.email} tone="from-emerald-500 to-teal-400" />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle className="flex items-center gap-2"><CalendarCheck className="h-5 w-5 text-primary" /> Recent tickets</CardTitle></CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-12" />)}</div>
            ) : notes.length === 0 ? (
              <p className="text-sm text-muted-foreground">No tickets yet. Pick an event to get started.</p>
            ) : (
              <ul className="space-y-2">
                {notes.slice(0, 4).map((n, i) => (
                  <motion.li key={n.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                    className="flex items-center justify-between rounded-md bg-muted/70 px-3.5 py-3 text-sm">
                    <span className="truncate font-medium">{n.title}</span>
                    <span className="ml-2 shrink-0 text-xs text-muted-foreground">{formatDate(n.createdAt).split(",")[0]}</span>
                  </motion.li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <h2 className="mb-4 text-xl font-semibold">Trending events</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {EVENTS.slice(0, 2).map((e, i) => (
              <EventCard key={e.id} event={e} index={i} onBook={(ev) => navigate(`/notes?event=${ev.id}`)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
