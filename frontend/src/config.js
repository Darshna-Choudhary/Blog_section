// API configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Default pagination settings
export const DEFAULT_PAGE_SIZE = 9;
export const DEFAULT_RECENT_BLOGS_COUNT = 5;

// Date formatting
export const DATE_FORMAT_OPTIONS = {
  year: 'numeric',
  month: 'long',
  day: 'numeric'
};

// Read time calculation
export const WORDS_PER_MINUTE = 200;
