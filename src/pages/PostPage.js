
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import CommentList from "../components/CommentList";
import CommentForm from "../components/CommentForm";

export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedContent, setEditedContent] = useState('');
  const [editedImageUrl, setEditedImageUrl] = useState('');

  const fetchPost = async () => {
    const { data } = await supabase.from("posts").select("*").eq("id", id).single();
    setPost(data);
    if (data) {
      setEditedTitle(data.title);
      setEditedContent(data.content);
      setEditedImageUrl(data.image_url || '');
    }
  };

  const fetchComments = async () => {
    const { data } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", id)
      .order("created_at", { ascending: true });

    setComments(data || []);
  };

  const handleUpvote = async () => {
    await supabase.from("posts").update({ upvotes: post.upvotes + 1 }).eq("id", id);
    fetchPost();
  };

  const handleDelete = async () => {
    await supabase.from("posts").delete().eq("id", id);
    navigate("/");
  };

  const handleEditToggle = () => {
    setIsEditing(true);
  };

  const handleEditSubmit = async () => {
    await supabase
      .from("posts")
      .update({
        title: editedTitle,
        content: editedContent,
        image_url: editedImageUrl,
      })
      .eq("id", id);

    setIsEditing(false);
    fetchPost();
  };

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, []);

  if (!post) return <p>Loading...</p>;

 return (
  <div className="post-container">
    {isEditing ? (
      <div className="form-container">
        <input
          value={editedTitle}
          onChange={(e) => setEditedTitle(e.target.value)}
          placeholder="Title"
        />
        <textarea
          value={editedContent}
          onChange={(e) => setEditedContent(e.target.value)}
          placeholder="Content (Optional)"
        />
        <input
          value={editedImageUrl}
          onChange={(e) => setEditedImageUrl(e.target.value)}
          placeholder="Image URL (Optional)"
        />
        <button onClick={handleEditSubmit}>Save Changes</button>
        <button onClick={() => setIsEditing(false)}>Cancel</button>
      </div>
    ) : (
      <div className="post-detail">
      
        <h2 className="post-title">{post.title}</h2>
        <p className="post-content">{post.content}</p>
        {post.image_url && <img className="post-image" src={post.image_url} alt="Post" />}
        
        <div className="post-actions">
          <div className="upvote-section" onClick={handleUpvote}>
            👍 <span>{post.upvotes} upvotes</span>
          </div>
          <div className="post-buttons">
            <button onClick={handleEditToggle}>Edit</button>
            <button onClick={handleDelete}>Delete</button>
          </div>
        </div>

        <div className="comments-box">
          <h3>Comments</h3>
          <CommentList comments={comments} />
          <CommentForm postId={id} onCommentAdded={fetchComments} />
        </div>
      </div>
    )}
  </div>
);

}
