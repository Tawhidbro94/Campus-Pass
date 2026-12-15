import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Inbox } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/lib/useNotes";
import { addNote, removeNote, updateNote } from "@/lib/notes";
import { buildBookingDetails, EVENTS } from "@/data/events";
import PageHeading from "@/components/PageHeading";
import NoteForm from "@/components/NoteForm";
import NoteItem from "@/components/NoteItem";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function Notes() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);
  const [params, setParams] = useSearchParams();

  const [flash, setFlash] = useState(null); // { type, text }
  const [prefill, setPrefill] = useState({ title: "", content: "" });
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [seats, setSeats] = useState(1);
  const [selected, setSelected] = useState(null);

  // Auto-hide feedback messages
  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 3500);
    return () => clearTimeout(t);
  }, [flash]);

  const pick = (event, count = seats) => {
    setSelected(event.id);
    setPrefill({ title: event.title, content: buildBookingDetails(event, count) });
  };

  // Arriving from an event card: /notes?event=techfest
  useEffect(() => {
    const id = params.get("event");
    const event = EVENTS.find((e) => e.id === id);
    if (event) {
      pick(event, 1);
      setSeats(1);
      setParams({}, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeSeats = (n) => {
    const next = Math.min(10, Math.max(1, n));
    setSeats(next);
    const event = EVENTS.find((e) => e.id === selected);
    if (event) pick(event, next);
  };

  const run = async (fn, okText) => {
    try {
      await fn();
      setFlash({ type: "success", text: okText });
      return true;
    } catch {
      setFlash({ type: "destructive", text: "Action failed. You may not have permission, or you are offline." });
      return false;
    }
  };

  const handleAdd = async (data) => {
    const ok = await run(() => addNote(user.uid, data), "Ticket booked successfully!");
    if (ok) {
      setPrefill({ title: "", content: "" });
      setSelected(null);
    }
    return ok;
  };

  const handleEdit = async (data) => {
    const ok = await run(() => updateNote(editing, user.uid, data), "Ticket updated.");
    if (ok) setEditing(null);
    return ok;
  };

  const handleDelete = async () => {
    await run(() => removeNote(deleting.id), "Ticket cancelled.");
    setDeleting(null);
  };

  const quickPicks = useMemo(() => EVENTS, []);

  return (
    <div>
      <PageHeading eyebrow="My Tickets" title="Your ticket bookings" subtitle="Add, view, edit and remove your personal bookings. Only you can see them." />

      <div className="mb-5 min-h-[3.25rem]">
        <AnimatePresence mode="wait">
          {flash && <Alert key={flash.text} variant={flash.type}>{flash.text}</Alert>}
          {error && !flash && <Alert key="err" variant="destructive">{error}</Alert>}
        </AnimatePresence>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
          <Card className="lg:sticky lg:top-24">
            <CardHeader>
              <CardTitle>Book a new ticket</CardTitle>
              <CardDescription>Pick an event to prefill, or write your own.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {quickPicks.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => pick(e)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all hover:-translate-y-0.5 ${
                      selected === e.id ? "border-primary bg-primary text-white shadow-md" : "border-border bg-white hover:border-primary/50"
                    }`}
                  >
                    {e.emoji} {e.title}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between rounded-md bg-muted/70 px-4 py-2.5">
                <span className="text-sm font-medium">Seats</span>
                <div className="flex items-center gap-3">
                  <Button type="button" size="icon" variant="outline" className="h-8 w-8" onClick={() => changeSeats(seats - 1)} aria-label="Fewer seats">−</Button>
                  <motion.span key={seats} initial={{ scale: 1.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-5 text-center font-display font-bold">{seats}</motion.span>
                  <Button type="button" size="icon" variant="outline" className="h-8 w-8" onClick={() => changeSeats(seats + 1)} aria-label="More seats">+</Button>
                </div>
              </div>

              <NoteForm
                initialTitle={prefill.title}
                initialContent={prefill.content}
                submitLabel="Book ticket"
                onSubmit={handleAdd}
              />
            </CardContent>
          </Card>
        </motion.div>

        <div className="lg:col-span-3">
          {loading ? (
            <div className="space-y-4">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-36" />)}</div>
          ) : notes.length === 0 ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center rounded-lg border-2 border-dashed border-border bg-white/60 py-16 text-center">
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }} className="rounded-full bg-muted p-5">
                <Inbox className="h-8 w-8 text-muted-foreground" />
              </motion.div>
              <p className="mt-4 font-semibold">No tickets yet</p>
              <p className="text-sm text-muted-foreground">Book your first event using the form.</p>
            </motion.div>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {notes.map((n, i) => (
                  <NoteItem key={n.id} note={n} index={i} onEdit={setEditing} onDelete={setDeleting} />
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>

      {/* Edit dialog */}
      <Dialog open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit ticket</DialogTitle>
            <DialogDescription>Update the title or details of this booking.</DialogDescription>
          </DialogHeader>
          {editing && (
            <NoteForm
              key={editing.id}
              initialTitle={editing.title}
              initialContent={editing.content}
              submitLabel="Save changes"
              onSubmit={handleEdit}
              onCancel={() => setEditing(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <Dialog open={Boolean(deleting)} onOpenChange={(o) => !o && setDeleting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel this ticket?</DialogTitle>
            <DialogDescription>
              “{deleting?.title}” will be permanently removed. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setDeleting(null)}>Keep it</Button>
            <Button variant="destructive" onClick={handleDelete}>Yes, delete</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
