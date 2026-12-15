import { motion } from "framer-motion";
import { Ticket } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center pt-4">
      <motion.div
        initial={{ scale: 0, rotate: -40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 16 }}
        className="mb-5 rounded-2xl bg-gradient-to-br from-indigo-600 to-amber-400 p-3.5 text-white shadow-soft"
      >
        <Ticket className="h-7 w-7" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="w-full"
      >
        <Card className="p-7 shadow-soft">
          <h1 className="text-center text-2xl font-bold">{title}</h1>
          <p className="mb-6 mt-1.5 text-center text-sm text-muted-foreground">{subtitle}</p>
          {children}
        </Card>
        <div className="mt-5 text-center text-sm text-muted-foreground">{footer}</div>
      </motion.div>
    </div>
  );
}
