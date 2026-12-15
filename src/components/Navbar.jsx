import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, Menu, Ticket, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function NavItem({ to, children, onClick }) {
  return (
    <NavLink to={to} end={to === "/"} onClick={onClick} className="relative px-3 py-2 text-sm font-medium">
      {({ isActive }) => (
        <>
          <span className={cn("relative z-10 transition-colors", isActive ? "text-primary" : "text-muted-foreground hover:text-foreground")}>
            {children}
          </span>
          {isActive && (
            <motion.span
              layoutId="nav-active"
              className="absolute inset-0 rounded-md bg-primary/10"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
        </>
      )}
    </NavLink>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const handleLogout = async () => {
    close();
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="glass sticky top-0 z-40 border-b border-border/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2.5" onClick={close}>
          <motion.span
            whileHover={{ rotate: -12, scale: 1.1 }}
            className="rounded-lg bg-gradient-to-br from-indigo-600 to-amber-400 p-1.5 text-white shadow-md"
          >
            <Ticket className="h-5 w-5" />
          </motion.span>
          <span className="font-display text-lg font-bold">CampusPass</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          <NavItem to="/">Home</NavItem>
          {user && <NavItem to="/dashboard">Dashboard</NavItem>}
          {user && <NavItem to="/notes">My Tickets</NavItem>}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="max-w-[200px] truncate rounded-full bg-muted px-3 py-1.5 text-xs font-medium" title={user.email}>
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" /> Sign out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild><Link to="/login">Sign in</Link></Button>
              <Button size="sm" asChild><Link to="/register">Register</Link></Button>
            </>
          )}
        </div>

        <button
          className="rounded-md p-2 hover:bg-muted md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <div className="flex flex-col gap-1 p-4">
              <NavItem to="/" onClick={close}>Home</NavItem>
              {user ? (
                <>
                  <NavItem to="/dashboard" onClick={close}>Dashboard</NavItem>
                  <NavItem to="/notes" onClick={close}>My Tickets</NavItem>
                  <p className="truncate px-3 py-2 text-xs text-muted-foreground">{user.email}</p>
                  <Button variant="outline" onClick={handleLogout}><LogOut className="h-4 w-4" /> Sign out</Button>
                </>
              ) : (
                <>
                  <NavItem to="/login" onClick={close}>Sign in</NavItem>
                  <NavItem to="/register" onClick={close}>Register</NavItem>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
