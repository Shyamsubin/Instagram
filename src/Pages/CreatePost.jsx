import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../Firebase/config";
import { Button, Form, Container, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const [imageUrl, setImageUrl] = useState("");
  const [caption, setCaption] = useState("");
  const navigate = useNavigate();

  const handlePostUpload = async (e) => {
    e.preventDefault();

    if (!imageUrl) {
      alert("Please enter an image URL");
      return;
    }

    try {
      await addDoc(collection(db, "posts"), {
        caption,
        imageUrl,
        userId: auth.currentUser?.uid || "",
        createdAt: serverTimestamp(),
      });

      alert("Post Uploaded Successfully!");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Failed to upload post: " + error.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <Container style={{ maxWidth: "550px" }}>
        <Card
          className="shadow-lg p-4 rounded-4"
          style={{
            background: "rgba(255,255,255,0.20)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.4)",
            animation: "fadeIn 0.7s ease-in-out",
          }}
        >
          <h3 className="text-center fw-bold mb-4 text-dark">
            Create New Post ✨
          </h3>

          <Form onSubmit={handlePostUpload}>

            {/* Image URL Input */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Image URL</Form.Label>
              <Form.Control
                type="text"
                placeholder="Paste image URL here (https://...)"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="form-control"
              />
            </Form.Group>

            {/* Caption Input */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Caption</Form.Label>
              <Form.Control
                type="text"
                placeholder="Write something..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="form-control"
              />
            </Form.Group>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-100 fw-bold py-2"
              variant="dark"
            >
              Upload Post 🚀
            </Button>
          </Form>
        </Card>
      </Container>

      {/* Animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

export default CreatePost;
