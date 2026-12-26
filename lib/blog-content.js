import path from "path";
import { readFile } from "fs/promises";

export const BLOG_CONTENT_DIRECTORY = path.join(process.cwd(), "content", "blogs");

export async function readBlogMarkdown(contentFile) {
  if (!contentFile || path.basename(contentFile) !== contentFile) {
    return null;
  }

  try {
    return await readFile(path.join(BLOG_CONTENT_DIRECTORY, contentFile), "utf8");
  } catch (error) {
    if (error && (error.code === "ENOENT" || error.code === "ENOTDIR")) {
      return null;
    }
    throw error;
  }
}
