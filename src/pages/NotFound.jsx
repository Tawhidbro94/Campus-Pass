import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <motion.p
        initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="gradient-text font-display text-8xl font-extrabold"
      >
        404
      </motion.p>
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 text-2xl font-bold">
        This ticket leads nowhere
      </motion.h1>
      <p className="mb-6 mt-2 text-muted-foreground">The page you are looking for does not exist.</p>
      <Button asChild><Link to="/">Back to home</Link></Button>
    </div>
  );
}
