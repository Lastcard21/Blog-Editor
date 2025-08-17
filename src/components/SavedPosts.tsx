import React from "react";
import { Link } from "react-router-dom";
import PostViewer from "./Postviewer";

interface BlogPost {
  id: number;
  title: string;
  content: string;
}

interface SavedPostsProps {
  posts: BlogPost[];
}

const SavedPosts: React.FC<SavedPostsProps> = ({ posts }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Saved Posts</h2>
        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </span>
      </div>

      <div className="mb-6 text-center">
        <Link
          to="/"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200"
        >
          Back to Editor
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-500 text-center mt-12">No posts saved yet.</p>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <PostViewer key={post.id} title={post.title} content={post.content} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedPosts;
