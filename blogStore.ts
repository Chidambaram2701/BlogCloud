
import { BlogPost, PostCategory } from './types';
import { MOCK_POSTS } from './constants';

const STORE_KEY = 'cloudblog_posts_v1';

const getInitialData = (): BlogPost[] => {
  const stored = localStorage.getItem(STORE_KEY);
  if (stored) return JSON.parse(stored);
  
  // Initialize with mock data if empty
  const initial = MOCK_POSTS.map(post => ({
    ...post,
    views: Math.floor(Math.random() * 5000) + 100,
    status: 'published' as const
  }));
  localStorage.setItem(STORE_KEY, JSON.stringify(initial));
  return initial;
};

export const blogStore = {
  getAll: (): BlogPost[] => getInitialData(),
  
  getById: (id: string): BlogPost | undefined => {
    return blogStore.getAll().find(p => p.id === id);
  },

  save: (post: Partial<BlogPost>): BlogPost => {
    const posts = blogStore.getAll();
    const newPost: BlogPost = {
      id: post.id || Math.random().toString(36).substr(2, 9),
      title: post.title || 'Untitled',
      excerpt: post.excerpt || '',
      content: post.content || '',
      category: post.category || PostCategory.TECHNOLOGY,
      date: post.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: post.readTime || '5 min read',
      image: post.image || 'https://picsum.photos/800/600',
      author: post.author || { name: 'Anonymous', role: 'Guest', avatar: 'https://i.pravatar.cc/150' },
      likes: post.likes || 0,
      comments: post.comments || 0,
      views: post.views || 0,
      status: post.status || 'published'
    };

    const index = posts.findIndex(p => p.id === newPost.id);
    if (index >= 0) {
      posts[index] = newPost;
    } else {
      posts.unshift(newPost);
    }

    localStorage.setItem(STORE_KEY, JSON.stringify(posts));
    return newPost;
  },

  incrementView: (id: string) => {
    const posts = blogStore.getAll();
    const index = posts.findIndex(p => p.id === id);
    if (index >= 0) {
      posts[index].views += 1;
      localStorage.setItem(STORE_KEY, JSON.stringify(posts));
    }
  },

  delete: (id: string) => {
    const posts = blogStore.getAll().filter(p => p.id !== id);
    localStorage.setItem(STORE_KEY, JSON.stringify(posts));
  }
};
