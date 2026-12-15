import { motion } from "framer-motion";
import { Ticket } from "lucide-react";

export function Loader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <motion.div
        animate={{ rotate: [0, -12, 12, 0], y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        className="rounded-2xl bg-gradient-to-br from-indigo-500 to-amber-400 p-4 text-white shadow-soft"
      >
        <Ticket className="h-8 w-8" />
      </motion.div>
    </div>
  );
}
