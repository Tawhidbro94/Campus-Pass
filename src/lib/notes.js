import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

// The ONLY collection in the project. Fields: title, content, userId, createdAt
const notesRef = collection(db, "notes");

export function subscribeToNotes(uid, onData, onError) {
  // Single where() clause, so no composite index is needed. Sorted on the client.
  const q = query(notesRef, where("userId", "==", uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      items.sort((a, b) => (b.createdAt?.toMillis?.() ?? Date.now()) - (a.createdAt?.toMillis?.() ?? Date.now()));
      onData(items);
    },
    onError
  );
}

export function addNote(uid, { title, content }) {
  return addDoc(notesRef, {
    title: title.trim(),
    content: content.trim(),
    userId: uid,
    createdAt: serverTimestamp(),
  });
}

export function updateNote(note, uid, { title, content }) {
  // createdAt is kept exactly as stored, userId must remain the owner's UID
  return updateDoc(doc(db, "notes", note.id), {
    title: title.trim(),
    content: content.trim(),
    userId: uid,
    createdAt: note.createdAt,
  });
}

export function removeNote(id) {
  return deleteDoc(doc(db, "notes", id));
}
