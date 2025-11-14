import React, { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../Firebase/config";
import { useAuth } from "../Context/AuthContext";
import PostCard from "../Components/Postcard";

export default function ProfilePage() {
  const { currentUser } = useAuth();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (!currentUser?.uid) return;

    const q = query(
      collection(db, "posts"),
      where("userId", "==", currentUser.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      setPosts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return unsubscribe;
  }, [currentUser?.uid]);

  // 🔥 Delete Post Instantly (No Reload Needed)
  const deletePost = async (id) => {
    const confirmDelete = window.confirm("Do you want to delete this post?");
    if (!confirmDelete) return;

    // 1️⃣ Instantly remove from UI
    setPosts((prev) => prev.filter((p) => p.id !== id));

    // 2️⃣ Delete from Firestore
    await deleteDoc(doc(db, "posts", id));
  };

  return (
    <div
      className="min-vh-100"
      style={{
        background: "linear-gradient(135deg, #1f2937, #4b5563, #6b7280)",
        padding: "60px 0",
      }}
    >
      <div className="container">

        {/* Profile Card */}
        <div
          className="card shadow-lg text-center p-4 mb-5 mx-auto animate__animated animate__fadeInDown"
          style={{
            maxWidth: "650px",
            borderRadius: "25px",
            background: "rgba(255,255,255,0.15)",
            color: "white",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          <img
            src={
              currentUser.photoURL ||
              "https://smileyworldz.com/wp-content/uploads/2023/12/28_Profile-Pic-www.smileyworldz.com_-1024x1024.jpg"
            }
            alt="Avatar"
            className="rounded-circle shadow mb-3"
            style={{
              width: "135px",
              height: "135px",
              objectFit: "cover",
              border: "4px solid white",
            }}
          />

          <h3 className="fw-bold">
            {currentUser.displayName || currentUser.email}
          </h3>

          <p className="text-light">Your personal space ✨</p>

          <div className="d-flex justify-content-center gap-5 mt-4">
            <div>
              <h4 className="fw-bold">{posts.length}</h4>
              <p className="text-light small">Posts</p>
            </div>
            <div>
              <h4 className="fw-bold">1022</h4>
              <p className="text-light small">Followers</p>
            </div>
            <div>
              <h4 className="fw-bold">629</h4>
              <p className="text-light small">Following</p>
            </div>
          </div>
        </div>

        {/* Posts Section */}
        <div className="container animate__animated animate__fadeInUp">
          <h3 className="text-white fw-bold mb-4 text-center">Your Posts</h3>

          {posts.length === 0 ? (
            <p className="text-center text-white fs-5">
              You haven't posted anything yet 😔
            </p>
          ) : (
            <div className="row g-4 justify-content-center">
              {posts.map((p) => (
                <div
                  className="col-12 col-md-6 col-lg-4 animate__animated animate__zoomIn"
                  key={p.id}
                >
                  <div className="shadow-lg rounded-4 overflow-hidden bg-white position-relative">

                    {/* ❌ Delete Button */}
                    <button
                      onClick={() => deletePost(p.id)}
                      className="btn btn-danger position-absolute"
                      style={{
                        top: "8px",
                        right: "8px",
                        padding: "2px 8px",
                        borderRadius: "8px",
                        zIndex: 10,
                      }}
                    >
                      ✖
                    </button>

                    <PostCard post={p} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
      />
    </div>
  );
}
