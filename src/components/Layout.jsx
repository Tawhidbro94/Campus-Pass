import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function Layout() {
  const location = useLocation();
  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Soft animated background blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-96 w-96 animate-blob rounded-full bg-indigo-300/30 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 animate-blob rounded-full bg-amber-200/40 blur-3xl [animation-delay:-5s]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 animate-blob rounded-full bg-violet-300/25 blur-3xl [animation-delay:-9s]" />
      </div>

      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-border/70 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} CampusPass · CSE-2340 Mini Project · IIUC
      </footer>
    </div>
  );
}
