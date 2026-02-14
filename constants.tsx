
import { BlogPost, PostCategory } from './types';

export const MOCK_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Serverless Computing: Beyond Functionality',
    excerpt: 'How serverless architectures are evolving to handle complex state management and massive data pipelines in 2024.',
    content: 'Full article content about serverless...',
    category: PostCategory.TECHNOLOGY,
    date: 'Oct 12, 2024',
    readTime: '6 min read',
    image: 'https://picsum.photos/800/600?random=1',
    author: {
      name: 'Alex Rivers',
      role: 'Senior Systems Architect',
      avatar: 'https://i.pravatar.cc/150?u=alex',
      bio: 'Senior Systems Architect with 15+ years of experience in building large-scale distributed systems.'
    },
    likes: 1240,
    comments: 84,
    // Add missing properties for BlogPost interface
    views: 5200,
    status: 'published'
  },
  {
    id: '2',
    title: 'Optimizing Your Workflow in 2024: A Cloud-First Approach',
    excerpt: 'The essential tools and methodologies for staying productive in a hybrid remote-working world with cloud sync.',
    content: 'Full article content about workflow...',
    category: PostCategory.PRODUCTIVITY,
    date: 'Oct 10, 2024',
    readTime: '4 min read',
    image: 'https://picsum.photos/800/600?random=2',
    author: {
      name: 'Sarah Chen',
      role: 'Technical Writer',
      avatar: 'https://i.pravatar.cc/150?u=sarah'
    },
    likes: 850,
    comments: 42,
    // Add missing properties for BlogPost interface
    views: 3400,
    status: 'published'
  },
  {
    id: '3',
    title: 'Designing for the Modern Web: Aesthetic Meets Performance',
    excerpt: 'Balancing high-quality visual elements with core web vitals and modern browser capabilities for 2024.',
    content: 'Full article content about design...',
    category: PostCategory.DESIGN,
    date: 'Oct 08, 2024',
    readTime: '8 min read',
    image: 'https://picsum.photos/800/600?random=3',
    author: {
      name: 'Marcus Wright',
      role: 'Creative Director',
      avatar: 'https://i.pravatar.cc/150?u=marcus'
    },
    likes: 2100,
    comments: 112,
    // Add missing properties for BlogPost interface
    views: 8900,
    status: 'published'
  },
  {
    id: '4',
    title: 'Microservices vs. Serverless: Choosing Your Path',
    excerpt: 'A deep dive into architectural decisions that impact scalability and cost for modern application development teams.',
    content: 'Full content...',
    category: PostCategory.ARCHITECTURE,
    date: 'Oct 22, 2023',
    readTime: '10 min read',
    image: 'https://picsum.photos/800/600?random=4',
    author: {
      name: 'Jordan Smith',
      role: 'Lead Developer',
      avatar: 'https://i.pravatar.cc/150?u=jordan'
    },
    likes: 1540,
    comments: 67,
    // Add missing properties for BlogPost interface
    views: 4100,
    status: 'published'
  }
];
