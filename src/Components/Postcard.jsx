import React, { useEffect, useState } from "react";
import { doc, updateDoc, arrayUnion, arrayRemove, getDoc } from "firebase/firestore";
import { db } from "../Firebase/config";
import { useAuth } from "../Context/AuthContext";
import Comments from "../Components/Comments";

export default function PostCard({ post }) {
  const { currentUser } = useAuth();
  const [liked, setLiked] = useState(Boolean(post.likes?.includes(currentUser?.uid)));
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [author, setAuthor] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const d = await getDoc(doc(db, "users", post.userId));
        setAuthor(d.exists() ? d.data() : null);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [post.userId]);

  useEffect(() => {
    setLiked(Boolean(currentUser && post.likes?.includes(currentUser.uid)));
    setLikesCount(post.likes?.length || 0);
  }, [post.likes, currentUser]);

  const toggleLike = async () => {
    if (!currentUser) return alert("Please log in to like posts.");
    const postRef = doc(db, "posts", post.id);
    if (!liked) {
      await updateDoc(postRef, { likes: arrayUnion(currentUser.uid) });
      setLikesCount(c => c + 1);
      setLiked(true);
    } else {
      await updateDoc(postRef, { likes: arrayRemove(currentUser.uid) });
      setLikesCount(c => Math.max(0, c - 1));
      setLiked(false);
    }
  };

  return (
    <div className="post-card">
      <div className="post-header"><strong>{author?.name || "Unknown"}</strong></div>
      <img src={post.imageUrl} alt="post" className="post-image" />
      <div className="post-body">
        <p><strong>{likesCount}</strong> likes</p>
        <p className="caption"><strong>{author?.name}:</strong> {post.caption}</p>
        <div className="post-actions">
          <button onClick={toggleLike}>{liked ? "Unlike" : "Like"}</button>
        </div>
        <Comments postId={post.id} />
      </div>
    </div>
  );
}
