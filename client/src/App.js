import React from "react";
import PostsList from "./features/posts/PostsList";

import './App.css';

function App() {
  return(
    <div className="App">
      <h1>Posts</h1>
        <PostsList/>
    </div>
  );
}

export default App;