import { defineCollection, z } from "astro:content";
import { fetchWPGraphQL } from "./lib/wpgraphql";

const postSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  content: z.string().optional(),
  excerpt: z.string().optional(), // 1. Added optional excerpt field
  date: z.string(),
});

// TODO: Add cursor pagination; posts(first: 100) silently loses posts beyond 100.

const postsCollection = defineCollection({
  loader: async () => {
    const data = await fetchWPGraphQL(`
      query GetAllPosts {
        posts(first: 100) { 
          nodes {
            id
            title
            slug
            content
            excerpt  # 2. Added excerpt to GraphQL query
            date
          }
        }
      }
    `);

    if (!data || !data.posts || !data.posts.nodes) return [];

    return data.posts.nodes.map((post: any) => ({
      id: post.slug,
      title: post.title,
      slug: post.slug,
      content: post.content,
      excerpt: post.excerpt, // 3. Map excerpt to collection item
      date: post.date,
    }));
  },
  schema: postSchema,
});

export const collections = {
  posts: postsCollection,
};
