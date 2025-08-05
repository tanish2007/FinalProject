import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>Sports Reddit</h1>
      {/* <input type="text" placeholder="Search" /> */}
      <div>
        <Link to="/">Home</Link>
        <Link to="/create">Create New Post</Link>
      </div>
    </nav>
  );
}
