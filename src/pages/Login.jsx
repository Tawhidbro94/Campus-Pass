import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import AuthShell from "@/components/AuthShell";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { isInstitutionalEmail } from "@/lib/utils";

export default function Login() {
  const { user, login, loginWithGoogle, resendVerification, friendlyError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState(location.state?.message || "");
  const [needsVerify, setNeedsVerify] = useState(false);

  if (user) return <Navigate to={location.state?.from || "/dashboard"} replace />;

  const go = () => navigate(location.state?.from || "/dashboard", { replace: true });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setNeedsVerify(false);
    if (!isInstitutionalEmail(email)) {
      setError("Only institutional email addresses ending in @ac.bd are allowed.");
      return;
    }
    setBusy(true);
    try {
      await login(email, password);
      go();
    } catch (err) {
      setError(friendlyError(err));
      setNeedsVerify(Boolean(err.unverified));
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError("");
    setBusy(true);
    try {
      await loginWithGoogle();
      go();
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    setBusy(true);
    try {
      await resendVerification(email, password);
      setError("");
      setNeedsVerify(false);
      setInfo("Verification email sent again. Check your inbox (and spam folder).");
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in with your institutional email"
      footer={<>New here? <Link to="/register" className="font-semibold text-primary hover:underline">Create an account</Link></>}
    >
      <form onSubmit={submit} className="space-y-4">
        <AnimatePresence>
          {info && <Alert variant="success" key="info">{info}</Alert>}
          {error && (
            <Alert variant="destructive" key="err">
              {error}
              {needsVerify && (
                <button type="button" onClick={resend} className="mt-1 block font-semibold underline">Resend verification email</button>
              )}
            </Alert>
          )}
        </AnimatePresence>
        <div>
          <Label htmlFor="email">Institutional email</Label>
          <Input id="email" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" autoComplete="current-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <Button type="submit" className="w-full" disabled={busy}>
          {busy && <Loader2 className="h-4 w-4 animate-spin" />} Sign in
        </Button>
        <div className="relative py-1 text-center text-xs text-muted-foreground">
          <span className="relative z-10 bg-card px-3">or</span>
          <span className="absolute inset-x-0 top-1/2 -z-0 border-t border-border" />
        </div>
        <Button type="button" variant="outline" className="w-full" onClick={google} disabled={busy}>
          Continue with Google
        </Button>
      </form>
    </AuthShell>
  );
}
