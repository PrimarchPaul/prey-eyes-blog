interface Update {
  readonly id: string;
  readonly date: string;
  readonly content: string;
  readonly link?: string;
}

export const updates: readonly Update[] = [
  {
    id: '1',
    date: '2026-02-25',
    content: 'Launched my new personal blog! Check out my first posts.',
    link: '/blog'
  },
  {
    id: '2',
    date: '2026-02-22',
    content: 'Started learning about React Router and client-side navigation.',
  },
  {
    id: '3',
    date: '2026-02-18',
    content: 'Working on a new weather dashboard project using public APIs.',
    link: '/projects'
  },
  {
    id: '4',
    date: '2026-02-15',
    content: 'Published a blog post about why I love TypeScript.',
    link: '/blog'
  }
];
