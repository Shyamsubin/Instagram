import React, { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../Firebase/config";
import PostCard from "../Components/Postcard";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // FIXED: Correct Firestore field -> createdAt
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));

    const unsub = onSnapshot(q, (snap) => {
      setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return unsub;
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "50px 0",
      }}
    >
      {/* Centered Feed Container */}
      <div className="container d-flex justify-content-center">
        <div
          className="p-4 rounded-4 shadow-lg"
          style={{
            width: "100%",
            maxWidth: "700px",
            background: "rgba(255,255,255,0.20)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.3)",
            animation: "fadeIn 0.8s ease-in-out",
          }}
        >
          {/* Title */}
          <h1 className="text-center text-white fw-bold mb-4">
            Explore Feed 🌟
          </h1>

          {/* Posts */}
          {posts.length ? (
            posts.map((p) => (
              <div className="mb-4" key={p.id}>
                <div className="card shadow rounded-3 border-0">
                  <PostCard post={p} />
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-white fs-4">No posts available…</p>
          )}
        </div>
      </div>

      {/* Animation Style */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}
