import Link from 'next/link';

interface BlogCardProps {
  blog: {
    _id: string;
    title: string;
    author: string;
    excerpt: string;
    createdAt: string;
  };
}

const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow duration-300">
      <h2 className="text-2xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors">
        {blog.title}
      </h2>
      
      <div className="flex items-center text-gray-600 mb-4 space-x-4">
        <span className="font-medium">By {blog.author}</span>
        <span className="text-gray-400">•</span>
        <span>{formatDate(blog.createdAt)}</span>
      </div>
      
      <p className="text-gray-700 mb-4 leading-relaxed">
        {blog.excerpt}
      </p>
      
      <Link 
        href={`/blog/${blog._id}`}
        className="inline-block bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
      >
        Read More
      </Link>
    </div>
  );
};

export default BlogCard;