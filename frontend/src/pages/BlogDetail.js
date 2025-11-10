import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import styles from './BlogDetail.module.css';

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [allTags, setAllTags] = useState([]);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [liked, setLiked] = useState(false);

  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchBlog();
    fetchRecentBlogs();
    fetchAllTags();
    
    // Check if user has already liked this specific blog
    const likedBlogs = JSON.parse(localStorage.getItem('likedBlogs') || '[]');
    if (likedBlogs.includes(id)) {
      setLiked(true);
    } else {
      setLiked(false); // Reset liked state if this blog hasn't been liked
    }
  }, [id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/blogs/${id}`);
      setBlog(response.data);
      
      // Increment view count when blog is loaded
      axios.patch(`${API_BASE_URL}/blogs/${id}/view`).catch(err => {
        console.error('Error updating view count:', err);
      });
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching blog:', error);
      setLoading(false);
    }
  };

  const fetchRecentBlogs = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/blogs`, {
        params: { page: 1, limit: 5, sort: 'latest' }
      });
      setRecentBlogs(response.data.blogs.filter(b => b._id !== id));
    } catch (error) {
      console.error('Error fetching recent blogs:', error);
    }
  };

  const fetchAllTags = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/blogs`, {
        params: { page: 1, limit: 50 }
      });
      const tagsSet = new Set();
      response.data.blogs.forEach(blog => {
        if (blog.tags) blog.tags.forEach(tag => tagsSet.add(tag));
      });
      setAllTags(Array.from(tagsSet));
    } catch (error) {
      console.error('Error fetching tags:', error);
    }
  };

  const handleLike = async () => {
    // Check if already liked
    if (liked) {
      alert('You have already liked this blog!');
      return;
    }

    try {
      const response = await axios.patch(`${API_BASE_URL}/blogs/${id}/like`);
      setLiked(true);
      
      // Store in localStorage
      const likedBlogs = JSON.parse(localStorage.getItem('likedBlogs') || '[]');
      likedBlogs.push(id);
      localStorage.setItem('likedBlogs', JSON.stringify(likedBlogs));
      
      // Update the blog state with new likes count without full reload
      setBlog(prevBlog => ({
        ...prevBlog,
        likes: response.data.likes
      }));
    } catch (error) {
      console.error('Error liking blog:', error);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/blogs/${id}/comment`, {
        username: commentName,
        comment: commentText
      });
      setCommentName('');
      setCommentText('');
      fetchBlog(); // Refresh to show new comment
      alert('Comment added successfully!');
    } catch (error) {
      console.error('Error adding comment:', error);
      alert('Failed to add comment');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateReadTime = (content) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min read`;
  };

  if (loading) {
    return (
      <div className={styles['blog-detail-page']}>
        <Header />
        <div className={styles.loading}>Loading blog...</div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className={styles['blog-detail-page']}>
        <Header />
        <div className={styles.error}>Blog not found</div>
      </div>
    );
  }

  return (
    <div className={styles['blog-detail-page']}>
      <Header />
      {/* Breadcrumb */}
      <div className={styles.breadcrumb}>
        <div className={styles['container-breadcrumb']}>
          <a href="/">Home</a> {' > '}
          <a href="#">{blog.category}</a> {' > '}
          <span>{blog.title}</span>
        </div>
      </div>

      <main className={styles['blog-detail-content']}>
        <div className={styles['container-detail']}>
          <article className={styles['blog-article']}>
            <div className={styles['blog-header']}>
              <h1 className={styles['blog-title']}>{blog.title}</h1>
              <div className={styles['blog-meta']}>
                <span>
                  <i className="far fa-calendar"></i> Posted on {formatDate(blog.created_at)}
                </span>
                <span>
                  <i className="far fa-clock"></i> {calculateReadTime(blog.content)}
                </span>
                <span className={styles['likes-count']}>
                  <i className="far fa-heart"></i> {blog.likes || 0}
                </span>
              </div>
            </div>

            {blog.image_url && (
              <div className={styles['blog-image']}>
                <img
                  src={`${API_BASE_URL}/uploads/${blog.image_url}`}
                  alt={blog.title}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
            )}

            <div className={styles['blog-body']}>
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />
            </div>

            <div className={styles['blog-footer']}>
              {blog.tags && blog.tags.length > 0 && (
                <div className={styles['blog-tags']}>
                  <strong>Tags: </strong>
                  {blog.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              )}

              <div className={styles['blog-actions']}>
                <button
                  className={`${styles['like-btn']} ${liked ? styles.liked : ''}`}
                  onClick={handleLike}
                  disabled={liked}
                  title={liked ? 'You already liked this blog' : 'Like this blog'}
                >
                  <i className={liked ? 'fas fa-heart' : 'far fa-heart'}></i> {liked ? 'Liked' : 'Like'}
                </button>
                <button className={styles['share-btn']}>
                  <i className="fas fa-share-alt"></i> Share
                </button>
              </div>
            </div>

            {/* Comments Section */}
            <section className={styles['comments-section']}>
              <h3>Comments ({blog.comments ? blog.comments.length : 0})</h3>

              <div className={styles['add-comment']}>
                <h4>Leave a Comment</h4>
                <form onSubmit={handleCommentSubmit}>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    required
                  />
                  <textarea
                    placeholder="Your Comment"
                    rows="4"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    required
                  />
                  <button type="submit" className={styles['submit-btn']}>Post Comment</button>
                </form>
              </div>

              <div className={styles['comments-list']}>
                {blog.comments && blog.comments.map((comment, index) => (
                  <div key={index} className={styles['comment-item']}>
                    <div className={styles['comment-header']}>
                      <strong>{comment.username}</strong>
                      <span className={styles['comment-date']}>
                        {formatDate(comment.timestamp)}
                      </span>
                    </div>
                    <p className={styles['comment-text']}>{comment.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Sidebar */}
          <aside className={styles['blog-sidebar']}>
            <div className={`${styles['sidebar-box']} ${styles['recent-blogs-box']}`}>
              <h3 className={styles['sidebar-title']}>recent Blogs</h3>
              <div className={styles['recent-blogs-list']}>
                {recentBlogs.slice(0, 5).map((recentBlog) => (
                  <a
                    key={recentBlog._id}
                    href={`/blog/${recentBlog._id}`}
                    className={styles['recent-blog-item']}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/blog/${recentBlog._id}`);
                    }}
                  >
                    {recentBlog.image_url && (
                      <img
                        src={`${API_BASE_URL}/uploads/${recentBlog.image_url}`}
                        alt={recentBlog.title}
                        onError={(e) => e.target.style.display = 'none'}
                      />
                    )}
                    <div className={styles['recent-blog-info']}>
                      <p className={styles['recent-blog-title']}>{recentBlog.title}</p>
                      <span className={styles['recent-blog-date']}>
                        {new Date(recentBlog.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {allTags.length > 0 && (
              <div className={`${styles['sidebar-box']} ${styles['tags-box']}`}>
                <h3 className={styles['sidebar-title']}>tags</h3>
                <div className={styles['tags-container']}>
                  {allTags.slice(0, 20).map((tag, index) => (
                    <span key={index} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
};

export default BlogDetail;
