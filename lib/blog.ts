import fs from "fs"
import path from "path"
import matter from "gray-matter"
import type { BlogPost, BlogPostFrontmatter } from "@/lib/blog-utils"

export type { BlogPost, BlogPostFrontmatter } from "@/lib/blog-utils"
export { formatBlogDate } from "@/lib/blog-utils"

const BLOG_DIR = path.join(process.cwd(), "content/blog")

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
}

export function getPostBySlug(slug: string): BlogPost {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`)
  const raw = fs.readFileSync(filePath, "utf8")
  const { data, content } = matter(raw)

  return {
    slug,
    frontmatter: data as BlogPostFrontmatter,
    content,
  }
}

export function getAllPosts(): BlogPost[] {
  return getPostSlugs()
    .map(getPostBySlug)
    .sort((a, b) => (a.frontmatter.date < b.frontmatter.date ? 1 : -1))
}

export function getCategories(): string[] {
  return Array.from(new Set(getAllPosts().map((post) => post.frontmatter.category)))
}
