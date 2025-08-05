import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function CommentForm({ postId, onCommentAdded }) {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    await supabase.from("comments").insert([{ post_id: postId, content }]);
    setContent("");
    onCommentAdded();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Add a comment..." 
        value={content} 
        onChange={(e) => setContent(e.target.value)} 
        required 
      />
      <button type="submit">Comment</button>
    </form>
  );
}
