import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://junndung.github.io',
  base: '/cplus-cheat-sheet',
  integrations: [
    starlight({
      title: 'C++ Cheat Sheet',
      description: 'Tra cứu nhanh cú pháp, STL, idioms và snippets C++ hiện đại.',
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
      },
      sidebar: [
        {
          label: 'Start',
          items: [
            { label: 'Introduction', slug: 'introduction' },
            { label: 'Basic Syntax', slug: 'basic-syntax' },
          ],
        },
        {
          label: 'Core Language',
          items: [
            { label: 'Variables & Data Types', slug: 'variables-data-types' },
            { label: 'Input / Output', slug: 'input-output' },
            { label: 'Operators', slug: 'operators' },
            { label: 'Conditions', slug: 'conditions' },
            { label: 'Loops', slug: 'loops' },
            { label: 'Functions', slug: 'functions' },
            { label: 'Arrays', slug: 'arrays' },
            { label: 'Strings', slug: 'strings' },
            { label: 'Pointers', slug: 'pointers' },
            { label: 'References', slug: 'references' },
            { label: 'Dynamic Memory', slug: 'dynamic-memory' },
            { label: 'Struct', slug: 'struct' },
            { label: 'Enum', slug: 'enum' },
          ],
        },
        {
          label: 'Modern C++',
          items: [
            { label: 'OOP', slug: 'oop' },
            { label: 'Templates', slug: 'templates' },
            { label: 'Lambda', slug: 'lambda' },
            { label: 'Smart Pointers', slug: 'smart-pointers' },
            { label: 'Exception Handling', slug: 'exception-handling' },
            { label: 'File Handling', slug: 'file-handling' },
            { label: 'Modern C++', slug: 'modern-cpp' },
          ],
        },
        {
          label: 'STL',
          items: [
            { label: 'STL Containers', slug: 'stl-containers' },
            { label: 'STL Algorithms', slug: 'stl-algorithms' },
          ],
        },
        {
          label: 'Practice',
          items: [
            { label: 'Competitive Programming', slug: 'competitive-programming' },
            { label: 'Interview Questions', slug: 'interview-questions' },
            { label: 'Common Snippets', slug: 'common-snippets' },
          ],
        },
      ],
    }),
  ],
});
