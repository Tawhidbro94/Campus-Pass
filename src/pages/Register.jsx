import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, MailCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import AuthShell from "@/components/AuthShell";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { isInstitutionalEmail } from "@/lib/utils";

export default function Register() {
  const { user, register, friendlyError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!isInstitutionalEmail(email)) return setError("Only institutional email addresses ending in @ac.bd are allowed.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setBusy(true);
    try {
      await register(email, password);
      setDone(true);
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <AuthShell
        title="Check your inbox"
        subtitle="One more step before you can enter"
        footer={<Link to="/login" className="font-semibold text-primary hover:underline">Go to sign in</Link>}
      >
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-4 text-center">
          <div className="rounded-full bg-emerald-100 p-5 text-emerald-600"><MailCheck className="h-10 w-10" /></div>
          <p className="text-sm text-muted-foreground">
            We sent a verification link to <span className="font-semibold text-foreground">{email}</span>. Open it, then sign in.
            Only verified institutional emails can access the workspace.
          </p>
        </motion.div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Use your institutional @ac.bd email"
      footer={<>Already registered? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link></>}
    >
      <form onSubmit={submit} className="space-y-4">
        <AnimatePresence>{error && <Alert variant="destructive" key="err">{error}</Alert>}</AnimatePresence>
        <div>
          <Label htmlFor="email">Institutional email</Label>
          <Input id="email" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" autoComplete="new-password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="confirm">Confirm password</Label>
          <Input id="confirm" type="password" autoComplete="new-password" placeholder="Repeat password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        </div>
        <Button type="submit" className="w-full" disabled={busy}>
          {busy && <Loader2 className="h-4 w-4 animate-spin" />} Register
        </Button>
      </form>
    </AuthShell>
  );
}
