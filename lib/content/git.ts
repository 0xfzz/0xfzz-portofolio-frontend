import { execSync } from "child_process";

/**
 * Returns the ISO-8601 commit date of the content submodule, used as a
 * stable freshness signal for pages not backed by a dated markdown file.
 */
export function getContentLastModified(): string | undefined {
  try {
    const output = execSync("git -C content log -1 --format=%cI", {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (!output) return undefined;
    const date = new Date(output);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
  } catch {
    return undefined;
  }
}
