import React from 'react';
import { useNavigate } from 'react-router-dom';
import './BlogCard.css';

const BlogCard = ({ blog }) => {
  const navigate = useNavigate();
  const API_BASE_URL = 'http://localhost:5000';

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const truncateText = (text, maxLength) => {
    if (!text) return 'No content available';
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
  };

  const handleReadMore = () => {
    navigate(`/blog/${blog._id}`);
  };

  return (
    <div className="blog-card" onClick={handleReadMore}>
      <div className="blog-card-image">
        {blog.image_url ? (
          <img 
            src={`${API_BASE_URL}/uploads/${blog.image_url}`} 
            alt={blog.title || 'Blog'}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300?text=Blog+Image';
            }}
          />
        ) : (
          <img src="https://via.placeholder.com/400x300?text=Blog+Image" alt={blog.title || 'Blog'} />
        )}
        {blog.category && (
          <span className="blog-category-badge">{blog.category.toUpperCase()}</span>
        )}
      </div>
      <div className="blog-card-content">
        <h3 className="blog-card-title">{truncateText(blog.title, 60)}</h3>
        <p className="blog-card-date">{formatDate(blog.created_at)}</p>
        <p className="blog-card-excerpt">
          {truncateText(blog.content ? blog.content.replace(/<[^>]*>/g, '') : '', 120)}
        </p>
        <button className="read-more-btn" onClick={(e) => { e.stopPropagation(); handleReadMore(); }}>
          Read More <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default BlogCard;
