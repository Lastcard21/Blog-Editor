import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Editor from "./components/Editor";
import SavedPosts from "./components/SavedPosts";

interface BlogPost {
  id: number;
  title: string;
  content: string;
}

function App() {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  const addPost = (title: string, content: string) => {
    const newPost: BlogPost = {
      id: Date.now(),
      title,
      content,
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                      Blog Editor
                    </h1>
                    <p className="text-gray-600">Create your blog posts</p>
                  </div>

                  <div className="mb-8">
                    <Editor onAddPost={addPost} />
                  </div>

                  <div className="text-center">
                    <Link
                      to="/saved"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200"
                    >
                      Check Saved Posts
                    </Link>
                  </div>
                </>
              }
            />

            <Route path="/saved" element={<SavedPosts posts={posts} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
