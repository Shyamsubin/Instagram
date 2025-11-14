import React, { useEffect, useState } from "react";
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "../Firebase/config";
import { useAuth } from "../Context/AuthContext";


export default function Comments({ postId }) {
  const { currentUser } = useAuth();
  const [text, setText] = useState("");
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "posts", postId, "comments"), orderBy("timestamp", "asc"));
    const unsub = onSnapshot(q, snap => setComments(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
    return unsub;
  }, [postId]);

  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (!currentUser) return alert("Please log in to comment.");
    await addDoc(collection(db, "posts", postId, "comments"), {
      userId: currentUser.uid,
      text: text.trim(),
      timestamp: serverTimestamp()
    });
    setText("");
  };

  return (
    <div className="comments">
      <div className="comments-list">
        {comments.map(c => <div key={c.id} className="comment"><small><strong>{c.userId}</strong> {c.text}</small></div>)}
      </div>
      {currentUser && (
        <form onSubmit={submit} className="comment-form">
          <input value={text} onChange={e => setText(e.target.value)} placeholder="Add a comment..." />
          <button type="submit">Post</button>
        </form>
      )}
    </div>
  );
}
