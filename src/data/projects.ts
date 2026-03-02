import type { Project } from '@types';

export const projects: Project[] = [
  {
    id: '1',
    name: 'Personal Blog',
    description: 'A minimalist blog built with React and TypeScript featuring a 2010s aesthetic.',
    technologies: ['React', 'TypeScript', 'Vite'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: '2',
    name: 'Todo App',
    description: 'A simple todo application with local storage persistence.',
    technologies: ['React', 'CSS'],
    demoUrl: '#'
  },
  {
    id: '3',
    name: 'Weather Dashboard',
    description: 'Real-time weather information using a public API.',
    technologies: ['JavaScript', 'API Integration', 'HTML/CSS'],
    demoUrl: '#',
    githubUrl: '#'
  }
];
