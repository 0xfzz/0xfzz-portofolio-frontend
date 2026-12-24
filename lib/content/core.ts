import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

// In an NPM module, this could be configured via an initialization function.
// For Next.js, we default to the local content directory.
export const DEFAULT_CONTENT_DIR = path.resolve(process.cwd(), "content");

const isProduction = process.env.NODE_ENV === "production";
const jsonFileCache = new Map<string, Promise<unknown>>();
const markdownFilesCache = new Map<string, Promise<unknown>>();
const markdownBySlugCache = new Map<string, Promise<unknown>>();

function memoize<T>(
  cache: Map<string, Promise<unknown>>,
  key: string,
  load: () => Promise<T>
): Promise<T> {
  if (!isProduction) return load();

  const cached = cache.get(key);
  if (cached) return cached as Promise<T>;

  const promise = load().catch((error) => {
    cache.delete(key);
    throw error;
  });
  cache.set(key, promise);
  return promise;
}

export function validateSlug(slug: string): boolean {
  const safeRegex = /^[a-z0-9-_]+$/i;
  return safeRegex.test(slug);
}

export function isPathContained(targetPath: string, baseDir: string = DEFAULT_CONTENT_DIR): boolean {
  const resolvedPath = path.resolve(targetPath);
  return resolvedPath.startsWith(baseDir);
}

export async function getJsonFile<T>(filename: string, baseDir: string = DEFAULT_CONTENT_DIR): Promise<T> {
  const filePath = path.join(/*turbopackIgnore: true*/ baseDir, filename);
  if (!isPathContained(filePath, baseDir)) {
    throw new Error(`Security violation: Path traversal detected for ${filename}`);
  }

  return memoize(jsonFileCache, `${baseDir}:${filename}`, async () => {
    try {
      const content = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf-8");
      return JSON.parse(content) as T;
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && (error as { code: string }).code === "ENOENT") {
        throw new Error(`Content file not found: ${filename}. Please ensure it exists in the content directory.`);
      }
      throw new Error(`Failed to parse content file ${filename}: ${(error as Error).message}`);
    }
  });
}

export async function getMarkdownFiles<T>(directory: string, baseDir: string = DEFAULT_CONTENT_DIR): Promise<T[]> {
  const dirPath = path.join(/*turbopackIgnore: true*/ baseDir, directory);
  if (!isPathContained(dirPath, baseDir)) {
    throw new Error("Security violation: Path traversal detected.");
  }

  return memoize(markdownFilesCache, `${baseDir}:${directory}`, async () => {
    const files = await fs.readdir(/*turbopackIgnore: true*/ dirPath);

    return Promise.all(
      files
        .filter((file) => file.endsWith(".md"))
        .map(async (file) => {
          const filePath = path.join(/*turbopackIgnore: true*/ dirPath, file);
          const fileContent = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf-8");
          const { data, content: body } = matter(fileContent);
          return { ...data, body, slug: file.replace(/\.md$/, "") } as T;
        })
    );
  });
}

export async function getMarkdownBySlug<T>(directory: string, slug: string, baseDir: string = DEFAULT_CONTENT_DIR): Promise<T | null> {
  if (!validateSlug(slug)) {
    console.warn(`Blocked potentially malicious slug attempt: ${slug}`);
    return null;
  }

  return memoize(markdownBySlugCache, `${baseDir}:${directory}:${slug}`, async () => {
    try {
      const filePath = path.join(/*turbopackIgnore: true*/ baseDir, directory, `${slug}.md`);
      if (!isPathContained(filePath, baseDir)) {
        console.warn(`Blocked out-of-bounds path access: ${filePath}`);
        return null;
      }

      const fileContent = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf-8");
      const { data, content: body } = matter(fileContent);
      return { ...data, body } as T;
    } catch (error) {
      console.error(`Error processing markdown for ${slug}:`, error);
      return null;
    }
  });
}
