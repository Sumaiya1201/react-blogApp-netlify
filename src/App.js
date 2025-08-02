import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

import Header from './Header';
import Nav from './Nav';
import Footer from './Footer';
import Home from './Home';
import NewPost from './NewPost';
import PostPage from './PostPage';
import About from './About';
import Missing from './Missing';

function App() {
  const [posts, setPosts] = useState([
  {
    id: 1,
    title: 'Exploring the Streets of Paris',
    datetime: 'July 28, 2025 09:30:00 AM',
    body: 'Wandering through Montmartre, sipping coffee at a quaint café, and watching the city wake up – Paris truly is magical.'
  },
  {
    id: 2,
    title: 'A Rainy Day in Kurseong',
    datetime: 'July 27, 2025 04:15:00 PM',
    body: 'The mist rolled in as we walked hand in hand past tea gardens. The sound of raindrops and the distant whistle of the toy train – unforgettable.'
  },
  {
    id: 3,
    title: 'Sunsets in Santorini',
    datetime: 'July 25, 2025 07:45:00 PM',
    body: 'The golden hues melting into the Aegean Sea made me fall in love with travel all over again. Pure bliss!'
  },
  {
    id: 4,
    title: 'Lost in the Alleys of Varanasi',
    datetime: 'July 23, 2025 10:05:00 AM',
    body: 'Ancient temples, the smell of incense, and sacred chants echoing through the ghats – Varanasi stirred my soul.'
  },
]);

  

  const [search, setSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const filteredResults = posts.filter(post =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.body.toLowerCase().includes(search.toLowerCase())
    );

    setSearchResults(filteredResults.reverse());
  }, [posts, search]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = posts.length ? posts[posts.length - 1].id + 1 : 1;
    const datetime = format(new Date(), 'MMMM dd, yyyy pp');
    const newPost = { id, title: postTitle, datetime, body: postBody };
    const allPosts = [...posts, newPost];
    setPosts(allPosts);
    setPostTitle('');
    setPostBody('');
    navigate('/');
  };

  const handleDelete = (id) => {
    const postsList = posts.filter(post => post.id !== id);
    setPosts(postsList);
    navigate('/');
  };

  return (
    <div className="App">
      <Header title="React JS Blog" />
      <Nav search={search} setSearch={setSearch} />

      <Routes>
        <Route path="/" element={<Home posts={searchResults} />} />
        
        <Route path="/post" element={
          <NewPost
            handleSubmit={handleSubmit}
            postTitle={postTitle}
            setPostTitle={setPostTitle}
            postBody={postBody}
            setPostBody={setPostBody}
          />
        } />

        <Route path="/post/:id" element={<PostPage posts={posts} handleDelete={handleDelete} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Missing />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
