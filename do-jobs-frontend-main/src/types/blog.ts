export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
    role?: string;
  };
  publishedDate: string;
  readTime: number;
  category: string;
  tags: string[];
  featuredImage?: string;
  likes?: number;
  views?: number;
}

export interface BlogCategory {
  id: string;
  name: string;
  icon: string;
  count: number;
}
