import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { isInstitutionalEmail } from "@/lib/utils";

const AuthContext = createContext(null);

const DOMAIN_ERROR = "Only institutional email addresses ending in @ac.bd are allowed.";

function friendlyError(err) {
  const code = err?.code || "";
  if (err?.message === DOMAIN_ERROR || err?.userMessage) return err.message;
  const map = {
    "auth/email-already-in-use": "This email is already registered. Try signing in instead.",
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/wrong-password": "Incorrect email or password.",
    "auth/user-not-found": "Incorrect email or password.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/too-many-requests": "Too many attempts. Please wait a moment and try again.",
    "auth/network-request-failed": "Network error. Check your connection.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/invalid-api-key": "Firebase is not configured. Check your .env file.",
  };
  return map[code] || "Something went wrong. Please try again.";
}

const domainError = () => Object.assign(new Error(DOMAIN_ERROR), { userMessage: true });

export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Keeps the user signed in across refreshes (Firebase persists the session itself)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setFirebaseUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  // A user may enter private pages only when email is verified AND institutional
  const user = useMemo(
    () => (firebaseUser && firebaseUser.emailVerified && isInstitutionalEmail(firebaseUser.email) ? firebaseUser : null),
    [firebaseUser]
  );

  const register = useCallback(async (email, password) => {
    if (!isInstitutionalEmail(email)) throw domainError();
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await sendEmailVerification(cred.user);
    // Block private access until verified
    await signOut(auth);
  }, []);

  const login = useCallback(async (email, password) => {
    if (!isInstitutionalEmail(email)) throw domainError();
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    await cred.user.reload();
    if (!cred.user.emailVerified) {
      const err = new Error("Please verify your email first. Check your inbox for the verification link.");
      err.userMessage = true;
      err.unverified = true;
      throw err;
    }
    setFirebaseUser(auth.currentUser);
    return cred.user;
  }, []);

  const resendVerification = useCallback(async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    if (!cred.user.emailVerified) await sendEmailVerification(cred.user);
    await signOut(auth);
  }, []);

  const loginWithGoogle = useCallback(async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    const email = cred.user.email || "";
    if (!isInstitutionalEmail(email) || !cred.user.emailVerified) {
      await signOut(auth);
      const err = new Error(
        !isInstitutionalEmail(email)
          ? DOMAIN_ERROR
          : "Your Google account email is not verified."
      );
      err.userMessage = true;
      throw err;
    }
    setFirebaseUser(auth.currentUser);
  }, []);

  const logout = useCallback(() => signOut(auth), []);

  const value = useMemo(
    () => ({ user, loading, register, login, loginWithGoogle, resendVerification, logout, friendlyError }),
    [user, loading, register, login, loginWithGoogle, resendVerification, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
