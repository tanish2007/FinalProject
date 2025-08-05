
import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Link } from 'react-router-dom';

export default function HomeFeed() {
  const [posts, setPosts] = useState([]);
  const [sortBy, setSortBy] = useState('created_at');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPosts();
  }, [sortBy, search]);

  async function fetchPosts() {
    const { data } = await supabase
      .from('posts')
      .select('*')
      .ilike('title', `%${search}%`)
      .order(sortBy, { ascending: false });
    setPosts(data);
  }

  return (
    <div>
      <label>Search</label>
      <input
            type="text"
            placeholder="Search by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
             padding: '6px 10px',
             margin:'10px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              marginRight: '10px',
              flex: '1',
            }}
          />
      {posts.length > 0 && (
        <div className="sort-buttons">
          
          <button onClick={() => setSortBy('created_at')}>Newest</button>
          <button onClick={() => setSortBy('upvotes')}>Most Popular</button>
        </div>
      )}
      {posts.length > 0 ? (
        posts.map((post) => (
          <Link key={post.id} to={`/post/${post.id}`}>
            <div className="post-summary">
              <p><strong>{post.title}</strong></p>
              <small>{new Date(post.created_at).toLocaleString()}</small>
              <p>{post.upvotes} upvotes</p>
            </div>
          </Link>
        ))
      ) : (
        <p style={{ textAlign: 'center', marginTop: '30px' }}>No posts found.</p>
      )}
    </div>
  );
}
