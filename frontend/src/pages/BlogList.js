import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BlogCard from '../components/BlogCard';
import Header from '../components/Header';
import styles from './BlogList.module.css';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [allTags, setAllTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const API_BASE_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchBlogs();
    fetchAllTags();
  }, [currentPage, selectedTag, searchQuery]);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      let endpoint = `${API_BASE_URL}/blogs`;
      const params = { page: currentPage, limit: 9 };
      
      // If there's a search query or tag filter, use search endpoint
      if (searchQuery || selectedTag) {
        endpoint = `${API_BASE_URL}/search`;
        if (searchQuery) {
          params.title = searchQuery; // Backend expects 'title' parameter
        }
        if (selectedTag) {
          params.tag = selectedTag;
        }
      }
      
      const response = await axios.get(endpoint, { params });
      setBlogs(response.data.blogs);
      setTotalPages(response.data.total_pages);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching blogs:', error);
      setLoading(false);
    }
  };

  const fetchAllTags = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/blogs`, {
        params: { page: 1, limit: 100, sort: 'latest' }
      });
      extractTags(response.data.blogs);
    } catch (error) {
      console.error('Error fetching tags:', error);
    }
  };

  const extractTags = (blogs) => {
    const tagsSet = new Set();
    blogs.forEach(blog => {
      if (blog.tags && Array.isArray(blog.tags)) {
        blog.tags.forEach(tag => tagsSet.add(tag));
      }
    });
    setAllTags(Array.from(tagsSet));
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
    setCurrentPage(1);
    setSelectedTag(null); // Clear tag filter when searching
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchInput('');
    setCurrentPage(1);
  };

  const handleTagClick = (tag) => {
    setSelectedTag(tag);
    setCurrentPage(1);
    setSearchQuery(''); // Clear search when filtering by tag
    setSearchInput('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearTagFilter = () => {
    setSelectedTag(null);
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles['blog-list-page']}>
      <Header />
      
      <main className={styles['main-content']}>
        <div className={styles.container}>
          {/* Search Bar Section */}
          <div className={styles['search-section']}>
            <form onSubmit={handleSearch} className={styles['search-form']}>
              <div className={styles['search-input-wrapper']}>
                <i className="fas fa-search search-icon"></i>
                <input
                  type="text"
                  placeholder="Search blogs by title, content, or tags..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className={styles['search-input']}
                />
                {searchInput && (
                  <button 
                    type="button" 
                    onClick={clearSearch} 
                    className={styles['clear-search-btn']}
                    aria-label="Clear search"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                )}
              </div>
              <button type="submit" className={styles['search-submit-btn']}>
                Search
              </button>
            </form>
            {searchQuery && (
              <div className={styles['search-result-info']}>
                <span>Search results for: "{searchQuery}"</span>
                <button className={styles['clear-filter-btn']} onClick={clearSearch}>
                  <i className="fas fa-times"></i> Clear Search
                </button>
              </div>
            )}
          </div>

          <section className={styles['latest-articles']}>
            <h2 className={styles['section-title']}>
              <span className={styles['title-bar']}></span> 
              {searchQuery ? 'SEARCH RESULTS' : selectedTag ? `BLOGS TAGGED: ${selectedTag.toUpperCase()}` : 'LATEST ARTICLES'}
            </h2>
            {selectedTag && (
              <div className={styles['filter-info']}>
                <span>Showing blogs tagged with "{selectedTag}"</span>
                <button className={styles['clear-filter-btn']} onClick={clearTagFilter}>
                  <i className="fas fa-times"></i> Clear Filter
                </button>
              </div>
            )}
            {loading ? (
              <div className={styles.loading}>Loading blogs...</div>
            ) : blogs.length === 0 ? (
              <div className={styles['no-blogs']}>
                <p>No blogs found {selectedTag ? `with tag "${selectedTag}"` : ''}.</p>
                {selectedTag && (
                  <button className={styles['clear-filter-btn']} onClick={clearTagFilter}>
                    View All Blogs
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className={styles['blog-grid']}>
                  {blogs.map((blog) => (
                    <BlogCard key={blog._id} blog={blog} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className={styles.pagination}>
                    <button className={styles['page-btn']} disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>
                      <i className="fas fa-chevron-left"></i>
                    </button>
                    {[...Array(totalPages)].map((_, index) => (
                      <button key={index + 1} className={`${styles['page-btn']} ${currentPage === index + 1 ? styles.active : ''}`} onClick={() => handlePageChange(index + 1)}>
                        {index + 1}
                      </button>
                    ))}
                    <button className={styles['page-btn']} disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)}>
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
          <aside className={styles.sidebar}>
            {allTags.length > 0 && (
              <div className={`${styles['sidebar-box']} ${styles['tags-box']}`}>
                <h3 className={styles['sidebar-title']}>tags</h3>
                <div className={styles['tags-container']}>
                  {allTags.map((tag, index) => (
                    <span key={index} className={`${styles.tag} ${selectedTag === tag ? styles['tag-active'] : ''}`} onClick={() => handleTagClick(tag)}>
                      {tag}
                    </span>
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

export default BlogList;
