import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BellRing, Lock, QrCode, ShieldCheck, Sparkles, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import EventCard from "@/components/EventCard";
import { EVENTS } from "@/data/events";
import { useAuth } from "@/context/AuthContext";

const FEATURES = [
  { icon: ShieldCheck, title: "Institutional only", text: "Sign in with a verified @ac.bd email. No outsiders, no fake bookings." },
  { icon: Lock, title: "Private by design", text: "Your tickets are locked to your account with Firestore security rules." },
  { icon: BellRing, title: "Instant updates", text: "Book, edit or cancel and your list updates live on every device." },
];

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleBook = (event) => navigate(user ? `/notes?event=${event.id}` : "/login");

  const marquee = [...EVENTS, ...EVENTS];

  return (
    <div className="space-y-24">
      {/* Hero */}
      <section className="relative grid items-center gap-12 pt-6 lg:grid-cols-2">
        <div className="grid-bg pointer-events-none absolute inset-x-0 -top-10 h-[480px] -z-10" />
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" /> Campus events, one tap away
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-5 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl"
          >
            Book your seat at every <span className="gradient-text">campus moment</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-5 max-w-lg text-lg text-muted-foreground"
          >
            CampusPass is your private ticket workspace. Sign in with your institutional email, reserve seats for fests,
            hackathons and finals, and keep every booking in one place.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {user ? (
              <Button size="lg" asChild><Link to="/dashboard">Open dashboard <ArrowRight className="h-4 w-4" /></Link></Button>
            ) : (
              <>
                <Button size="lg" asChild><Link to="/register">Get started <ArrowRight className="h-4 w-4" /></Link></Button>
                <Button size="lg" variant="outline" asChild><Link to="/login">Sign in</Link></Button>
              </>
            )}
          </motion.div>
        </div>

        {/* Floating ticket illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, duration: 0.7, type: "spring" }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute inset-0 -z-10 translate-x-6 translate-y-6 rotate-6 rounded-2xl bg-gradient-to-br from-amber-300 to-rose-300 opacity-60 blur-sm" />
          <div className="animate-float">
            <div className="ticket shadow-soft" style={{ "--notch": "150px" }}>
              <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 p-6 text-white" style={{ height: 150 }}>
                <div className="flex items-start justify-between">
                  <Ticket className="h-7 w-7" />
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">ADMIT 2</span>
                </div>
                <p className="mt-5 text-xs uppercase tracking-widest text-white/70">Featured</p>
                <p className="font-display text-2xl font-bold">Tech Fest 2027</p>
              </div>
              <div className="perforation" />
              <div className="flex items-center justify-between p-6">
                <div className="space-y-1 text-sm">
                  <p className="font-semibold">22 Jan 2027 · 10:00 AM</p>
                  <p className="text-muted-foreground">Main Auditorium</p>
                  <p className="pt-2 font-mono text-xs tracking-widest text-muted-foreground">CP-0001-IIUC</p>
                </div>
                <QrCode className="h-16 w-16 text-foreground/80" />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Marquee */}
      <section aria-label="Upcoming events ticker" className="-mx-4 overflow-hidden border-y border-border/70 bg-white/60 py-3">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap px-6 text-sm font-medium text-muted-foreground">
          {marquee.map((e, i) => (
            <span key={i} className="flex items-center gap-2"><span>{e.emoji}</span>{e.title}<span className="text-primary">•</span></span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section>
        <div className="grid gap-5 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6 }}
            >
              <Card className="h-full p-6 hover:shadow-soft">
                <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary"><f.icon className="h-6 w-6" /></div>
                <h3 className="mb-1.5 text-lg font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.text}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Events */}
      <section>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Upcoming</p>
          <h2 className="mt-1 text-3xl font-bold">Pick your next event</h2>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((e, i) => (
            <EventCard key={e.id} event={e} index={i} onBook={handleBook} actionLabel={user ? "Book ticket" : "Sign in to book"} />
          ))}
        </div>
      </section>
    </div>
  );
}
