import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomeFeed from './pages/HomeFeed';
import CreatePost from './pages/CreatePost';
import PostPage from './pages/PostPage';

import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomeFeed />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/post/:id" element={<PostPage />} />
      
      </Routes>
    </Router>
  );
}

export default App;
