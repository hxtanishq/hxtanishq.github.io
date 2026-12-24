import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per case study. Client names are left out of every story.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Shown in search results. Falls back to the summary.
    description: z.string().optional(),
    client: z.string(),
    kind: z.string(),
    role: z.string(),
    tools: z.array(z.string()),
    status: z.enum(['In production', 'Delivered', 'Built and tested']),
    result: z.string(),
    // For the storyline on the home page: when it happened, the post held then, and the story in two lines.
    when: z.string().optional(),
    post: z.string().optional(),
    problem: z.string().optional(),
    fix: z.string().optional(),
    // The moving drawing shown beside the result. One of the scenes in src/scripts/scenes.js.
    scene: z.enum(['docs', 'print', 'site', 'reader', 'reports', 'runs', 'move', 'chat', 'voice', 'inbox']).optional(),
    order: z.number(),
  }),
});

export const collections = { projects };
