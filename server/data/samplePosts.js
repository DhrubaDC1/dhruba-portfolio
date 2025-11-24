const samplePosts = [
  {
    title: "Understanding React 19's New Features",
    summary: "A deep dive into the latest updates in React 19, including the Compiler and Server Actions.",
    content: "React 19 brings some massive changes to the ecosystem. One of the most anticipated features is the React Compiler, which automatically optimizes re-renders, reducing the need for manual memoization with useMemo and useCallback. Additionally, Server Actions allow for seamless data mutations directly from components, simplifying the full-stack React story.",
    createdAt: new Date().toISOString()
  },
  {
    title: "Optimizing Three.js for Web Performance",
    summary: "How to make your 3D portfolio load faster using lazy loading and compression.",
    content: "3D on the web is heavy. To ensure your portfolio is performant, you should always compress your GLTF models (using Draco compression) and lazy load your Canvas components. In this site, I implemented code splitting for the Avatar component, ensuring the main thread isn't blocked during the initial load.",
    createdAt: new Date().toISOString()
  },
  {
    title: "Building Scalable APIs with Node.js & Express",
    summary: "Best practices for structuring your backend code for maintainability.",
    content: "When building APIs, folder structure matters. Separating routes, controllers, and models is key to scalability. Middleware like CORS and Helmet help secure your app, while Mongoose provides a robust schema-based solution for modeling your application data.",
    createdAt: new Date().toISOString()
  }
];

module.exports = samplePosts;
