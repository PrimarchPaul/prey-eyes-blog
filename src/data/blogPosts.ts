import type { BlogPost } from '@types';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'getting-started-with-react',
    title: 'Getting Started with React',
    date: '2026-02-20',
    excerpt: 'My journey learning React and building my first components.',
    content: 'React has been an amazing framework to learn. Here are my thoughts on getting started...',
    tags: ['react', 'javascript', 'learning']
  },
  {
    id: '2',
    slug: 'why-i-love-typescript',
    title: 'Why I Love TypeScript',
    date: '2026-02-15',
    excerpt: 'Type safety makes development so much easier and more predictable.',
    content: 'TypeScript brings type safety to JavaScript, which has transformed how I write code...',
    tags: ['typescript', 'javascript']
  },
  {
    id: '3',
    slug: 'building-a-personal-blog',
    title: 'Building a Personal Blog',
    date: '2026-02-10',
    excerpt: 'The process of creating this blog from scratch using Vite and React.',
    content: 'I decided to build my own blog instead of using a platform. Here\'s why and how...',
    tags: ['react', 'vite', 'web development']
  }
];
