
export default function CommentList({ comments }) {
  if (!comments.length) return <p>No comments yet.</p>;

  return (
    <ul>
      {comments.map(c => (
        <li key={c.id}>
          {c.content} - {new Date(c.created_at).toLocaleString()}
        </li>
      ))}
    </ul>
  );
}
