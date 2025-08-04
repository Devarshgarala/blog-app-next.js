import dbConnect from './mongodb';
import Blog from '@/models/Blog';

const sampleBlogs = [
  {
    title: "Getting Started with Next.js 14",
    author: "John Doe",
    excerpt: "Learn the basics of Next.js 14 with App Router and discover why it's the future of React development.",
    content: `Next.js 14 introduces groundbreaking features that revolutionize how we build React applications. The new App Router provides a more intuitive way to structure your applications with nested layouts, server components, and streaming.

Key features include:
- Improved performance with Turbopack
- Enhanced developer experience
- Better SEO with server-side rendering
- Simplified data fetching

In this comprehensive guide, we'll explore each feature in detail and show you how to leverage them in your projects. Whether you're a beginner or an experienced developer, Next.js 14 offers tools that will boost your productivity and create better user experiences.

The App Router represents a paradigm shift in how we think about routing in React applications. Unlike the traditional Pages Router, the App Router allows for more granular control over layouts and provides better support for streaming and Suspense.

Let's dive deeper into these concepts and see how they can transform your development workflow.`
  },
  {
    title: "MongoDB Best Practices for Modern Apps",
    author: "Jane Smith",
    excerpt: "Discover essential MongoDB practices that will help you build scalable and efficient database solutions.",
    content: `MongoDB has become one of the most popular NoSQL databases, powering applications from startups to enterprise-level solutions. Understanding best practices is crucial for building maintainable and scalable applications.

Essential practices include:
- Proper schema design
- Effective indexing strategies
- Connection pooling
- Data validation
- Security considerations

Schema design in MongoDB requires a different mindset compared to relational databases. Instead of normalizing data, we often denormalize to optimize for read performance. This means embedding related data within documents when it makes sense.

Indexing is crucial for query performance. Without proper indexes, MongoDB will perform collection scans, which become inefficient as your data grows. Always analyze your query patterns and create indexes accordingly.

Connection pooling helps manage database connections efficiently, especially in high-traffic applications. Modern drivers handle this automatically, but understanding the configuration options can help optimize performance.

Security should never be an afterthought. Always use authentication, enable SSL/TLS, and follow the principle of least privilege when setting up user permissions.`
  },
  {
    title: "React Hooks: A Complete Guide",
    author: "Mike Johnson",
    excerpt: "Master React Hooks with practical examples and learn how they can simplify your component logic.",
    content: `React Hooks revolutionized how we write React components by allowing us to use state and lifecycle features in functional components. This guide covers everything you need to know about hooks.

Popular hooks include:
- useState for state management
- useEffect for side effects
- useContext for context consumption
- useReducer for complex state logic
- Custom hooks for reusable logic

The useState hook is the most fundamental hook, allowing functional components to have local state. Unlike class components, you can have multiple useState calls, each managing a piece of state independently.

useEffect combines the functionality of componentDidMount, componentDidUpdate, and componentWillUnmount from class components. The dependency array controls when the effect runs, and the cleanup function handles resource cleanup.

Custom hooks are perhaps the most powerful feature, allowing you to extract component logic into reusable functions. They follow the same rules as built-in hooks and can use other hooks internally.

Understanding the rules of hooks is essential: only call hooks at the top level and only call hooks from React functions. These rules ensure hooks work correctly and consistently.`
  }
];

export async function seedDatabase() {
  try {
    await dbConnect();
    
    // Clear existing blogs
    await Blog.deleteMany({});
    
    // Insert sample blogs
    await Blog.insertMany(sampleBlogs);
    
    console.log('Sample data seeded successfully!');
    return { success: true, message: 'Sample data seeded successfully!' };
  } catch (error) {
    console.error('Error seeding database:', error);
    return { success: false, error: 'Failed to seed database' };
  }
}