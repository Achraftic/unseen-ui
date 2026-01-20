import {
  defineDocs,
  defineCollections,
  defineConfig,
  frontmatterSchema,
} from "fumadocs-mdx/config";
import { z } from "zod";

export const docs = defineDocs({
  dir: "content/docs",
});

export const templates = defineCollections({
  type: "doc",
  dir: "content/templates",
  schema: frontmatterSchema.extend({
    image: z.string(),
    techStack: z.array(z.string()),
    githubUrl: z.string(),
    previewUrl: z.string().optional(),
  }),
});

export default defineConfig();
