import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function Blog() {
  const [posts, setPosts] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // In a real environment, this would hit the backend.
    // fetch('http://localhost:5000/api/posts') ...

    const fetchPosts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/posts");
        if (!response.ok) {
           throw new Error("Failed to fetch posts");
        }
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
        setError("Could not load blog posts. Please ensure the backend server is running.");

        // Fallback for demo purposes if backend isn't running
        setPosts([
            {
              _id: "1",
              title: "Understanding React 19's New Features",
              summary: "A deep dive into the latest updates in React 19, including the Compiler and Server Actions.",
              content: "React 19 brings some massive changes to the ecosystem. One of the most anticipated features is the React Compiler, which automatically optimizes re-renders, reducing the need for manual memoization with useMemo and useCallback. Additionally, Server Actions allow for seamless data mutations directly from components, simplifying the full-stack React story.",
              createdAt: new Date().toISOString()
            },
            {
              _id: "2",
              title: "Optimizing Three.js for Web Performance",
              summary: "How to make your 3D portfolio load faster using lazy loading and compression.",
              content: "3D on the web is heavy. To ensure your portfolio is performant, you should always compress your GLTF models (using Draco compression) and lazy load your Canvas components. In this site, I implemented code splitting for the Avatar component, ensuring the main thread isn't blocked during the initial load.",
              createdAt: new Date().toISOString()
            },
             {
              _id: "3",
              title: "Building Scalable APIs with Node.js & Express",
              summary: "Best practices for structuring your backend code for maintainability.",
              content: "When building APIs, folder structure matters. Separating routes, controllers, and models is key to scalability. Middleware like CORS and Helmet help secure your app, while Mongoose provides a robust schema-based solution for modeling your application data.",
              createdAt: new Date().toISOString()
            }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <motion.div
      className="w-full max-w-4xl mx-auto p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h2 className="text-4xl font-semibold text-teal-400 mb-8 text-center">
        Blog
      </h2>

      {loading && <p className="text-center text-gray-400">Loading posts...</p>}

      {/* Show error message but still show fallback posts if available */}
      {error && <p className="text-center text-yellow-500 mb-4 text-sm">{error} (Showing cached data)</p>}

      <div className="space-y-6">
        {posts.map((post) => (
          <motion.div
            key={post._id}
            layout
            onClick={() => toggleExpand(post._id)}
            className={`bg-gray-800 rounded-lg p-6 cursor-pointer hover:bg-gray-750 transition-colors shadow-lg ${
              expandedId === post._id ? "ring-2 ring-teal-500" : ""
            }`}
          >
            <motion.div layout className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-100">{post.title}</h3>
                <p className="text-sm text-gray-400 mt-1">
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
              </div>
              <motion.span
                animate={{ rotate: expandedId === post._id ? 180 : 0 }}
                className="text-teal-400 text-2xl"
              >
                ↓
              </motion.span>
            </motion.div>

            <motion.p className="text-gray-300 mt-3">
              {post.summary}
            </motion.p>

            {expandedId === post._id && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="mt-4 pt-4 border-t border-gray-700 text-gray-200 leading-relaxed"
              >
                {post.content}
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default Blog;
