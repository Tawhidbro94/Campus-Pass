import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EventCard({ event, index = 0, onBook, actionLabel = "Book ticket" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 3) * 0.1, duration: 0.5 }}
      whileHover={{ y: -8, rotate: -0.6 }}
      className="ticket group shadow-sm transition-shadow hover:shadow-soft"
      style={{ "--notch": "92px" }}
    >
      <div className={`relative flex h-[92px] items-center justify-between overflow-hidden bg-gradient-to-r ${event.gradient} px-5 text-white`}>
        <div className="absolute -right-4 -top-8 h-28 w-28 rounded-full bg-white/15 transition-transform duration-500 group-hover:scale-150" />
        <div className="relative">
          <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider">
            {event.tag}
          </span>
          <h3 className="mt-1.5 text-lg font-bold leading-tight">{event.title}</h3>
        </div>
        <span className="relative text-4xl transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12">
          {event.emoji}
        </span>
      </div>
      <div className="perforation" />
      <div className="space-y-3 p-5">
        <p className="text-sm text-muted-foreground">{event.blurb}</p>
        <div className="space-y-1.5 text-sm">
          <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" /> {event.date}</p>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {event.venue}</p>
        </div>
        <div className="flex items-center justify-between pt-1">
          <p className="font-display text-xl font-bold">{event.price === 0 ? "Free" : `৳${event.price}`}</p>
          <Button size="sm" onClick={() => onBook(event)}>{actionLabel}</Button>
        </div>
      </div>
    </motion.div>
  );
}
