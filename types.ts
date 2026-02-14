
export interface Author {
  name: string;
  role: string;
  avatar: string;
  bio?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: Author;
  likes: number;
  comments: number;
  views: number;
  status: 'draft' | 'published';
}

export enum PostCategory {
  TECHNOLOGY = 'Technology',
  ARCHITECTURE = 'Architecture',
  DEVOPS = 'DevOps',
  SECURITY = 'Security',
  DATA = 'Data',
  ENGINEERING = 'Engineering',
  PRODUCTIVITY = 'Productivity',
  DESIGN = 'Design'
}
