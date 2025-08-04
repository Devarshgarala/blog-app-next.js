'use client';

import { useState, useEffect } from 'react';
import BlogCard from '@/components/BlogCard';
import CreateBlogForm from '@/components/CreateBlogForm';
import { Blog } from '@/types/blog';

export default function Home() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await fetch('/api/blogs');
      const data = await response.json();
      
      if (data.success) {
        setBlogs(data.data);
      } else {
        setError('Failed to fetch blogs');
      }
    } catch (err) {
      setError('An error occurred while fetching blogs');
    } finally {
      setLoading(false);
    }
  };

  const seedData = async () => {
    try {
      const response = await fetch('/api/seed', { method: 'POST' });
      const data = await response.json();
      if (data.success) {
        alert('Sample data added successfully!');
        fetchBlogs();
      }
    } catch (error) {
      alert('Failed to seed data');
    }
  };

  const handleBlogCreated = () => {
    setShowCreateForm(false);
    fetchBlogs();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading blogs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={fetchBlogs}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Blog</h1>
          <p className="text-gray-600 text-lg mb-6">Welcome to our amazing blog platform</p>
          
          <div className="flex justify-center gap-4 flex-wrap">
            <button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 font-medium"
            >
              Create New Blog
            </button>
            <button 
              onClick={seedData}
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 font-medium"
            >
              Add Sample Data
            </button>
          </div>
        </header>

        <main className="max-w-4xl mx-auto">
          {blogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No blogs found. Create your first blog!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {blogs.map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
            </div>
          )}
        </main>
      </div>

      {showCreateForm && (
        <CreateBlogForm
          onBlogCreated={handleBlogCreated}
          onCancel={() => setShowCreateForm(false)}
        />
      )}
    </div>
  );
}