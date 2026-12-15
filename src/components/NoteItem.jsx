import { motion } from "framer-motion";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

const COLORS = ["from-indigo-500 to-violet-500", "from-rose-500 to-orange-400", "from-emerald-500 to-teal-400", "from-sky-500 to-cyan-400", "from-fuchsia-500 to-pink-400"];

export default function NoteItem({ note, index = 0, onEdit, onDelete }) {
  const color = COLORS[index % COLORS.length];
  const serial = note.id.slice(0, 6).toUpperCase();

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -60, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      whileHover={{ y: -4 }}
      className="ticket shadow-sm transition-shadow hover:shadow-soft"
      style={{ "--notch": "56px" }}
    >
      <div className={`flex h-14 items-center justify-between bg-gradient-to-r ${color} px-5 text-white`}>
        <h3 className="truncate pr-3 font-semibold">{note.title}</h3>
        <span className="shrink-0 rounded-full bg-white/25 px-2.5 py-0.5 font-mono text-[11px] tracking-wider">#{serial}</span>
      </div>
      <div className="perforation" />
      <div className="p-5">
        <p className="min-h-[3rem] whitespace-pre-line text-sm text-muted-foreground">{note.content || "No extra details."}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{formatDate(note.createdAt)}</span>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => onEdit(note)} aria-label="Edit ticket">
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9 text-destructive hover:bg-red-50" onClick={() => onDelete(note)} aria-label="Delete ticket">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.li>
  );
}
