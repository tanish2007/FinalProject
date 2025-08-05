import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const navigate = useNavigate();

  async function handleSubmit() {
    await supabase.from('posts').insert([{ title, content, image_url: imageUrl, upvotes: 0 }]);
    navigate('/');
  }

  return (
    <div className="form-container">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Content (Optional)" />
      <input value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="Image URL (Optional)" />
      <button onClick={handleSubmit}>Create Post</button>
    </div>
  );
}
