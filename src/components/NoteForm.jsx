import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

/**
 * Reusable form for creating and editing a ticket (stored as a `notes` document).
 * Props: initial values, submit label, submit handler, optional cancel handler.
 */
export default function NoteForm({ initialTitle = "", initialContent = "", submitLabel = "Save", onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);

  // Allows the parent to prefill the form (e.g. when an event is picked)
  useEffect(() => setTitle(initialTitle), [initialTitle]);
  useEffect(() => setContent(initialContent), [initialContent]);

  const handle = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const ok = await onSubmit({ title, content });
      if (ok !== false && !onCancel) {
        setTitle("");
        setContent("");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handle} className="space-y-4">
      <div>
        <Label htmlFor="title">Event / ticket title</Label>
        <Input id="title" value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Tech Fest 2027" required />
      </div>
      <div>
        <Label htmlFor="content">Booking details</Label>
        <Textarea id="content" value={content} maxLength={2000} onChange={(e) => setContent(e.target.value)} placeholder="Date, venue, seats, personal reminder..." />
      </div>
      <div className="flex justify-end gap-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button type="submit" disabled={saving || !title.trim()}>
          {saving && <Loader2 className="h-4 w-4 animate-spin" />} {submitLabel}
        </Button>
      </div>
    </form>
  );
}
