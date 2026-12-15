import { useEffect, useState } from "react";
import { subscribeToNotes } from "@/lib/notes";

/** Live list of the signed-in user's notes (real-time Firestore listener). */
export function useNotes(uid) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) return;
    setLoading(true);
    const unsub = subscribeToNotes(
      uid,
      (items) => {
        setNotes(items);
        setError("");
        setLoading(false);
      },
      () => {
        setError("Could not load your tickets. Check your connection and Firestore rules.");
        setLoading(false);
      }
    );
    return unsub;
  }, [uid]);

  return { notes, loading, error };
}
