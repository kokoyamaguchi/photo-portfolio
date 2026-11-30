/**
 * One-time script to upload public/landing-video.mov to Vercel Blob.
 * Run from project root with: node --env-file=.env.local scripts/upload-landing-video.mjs
 * (Or ensure BLOB_READ_WRITE_TOKEN is in your environment.)
 * The app fetches the video URL from blob storage at runtime using BLOB_READ_WRITE_TOKEN.
 */

import { readFileSync, existsSync } from "node:fs";
import { createReadStream } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { put } from "@vercel/blob";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, "..");
const envPath = join(projectRoot, ".env.local");

if (existsSync(envPath)) {
  const content = readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq > 0) {
      const key = trimmed.slice(0, eq).trim();
      let val = trimmed.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'")))
        val = val.slice(1, -1);
      process.env[key] = val;
    }
  }
}

const videoPath = join(projectRoot, "public", "landing-video.mov");

if (!existsSync(videoPath)) {
  console.error("Video not found at public/landing-video.mov");
  process.exit(1);
}

if (!process.env.BLOB_READ_WRITE_TOKEN) {
  console.error("BLOB_READ_WRITE_TOKEN is not set. Add it to .env.local or run with --env-file=.env.local");
  process.exit(1);
}

console.log("Uploading landing-video.mov to Vercel Blob (multipart for large file)...");
const stream = createReadStream(videoPath);

const blob = await put("landing-video.mov", stream, {
  access: "public",
  multipart: true,
  contentType: "video/quicktime",
  addRandomSuffix: false,
});

console.log("\nUpload complete. The app will fetch the video from blob storage using BLOB_READ_WRITE_TOKEN.");
console.log("\nYou can remove public/landing-video.mov from the repo and stop tracking it with: git rm --cached public/landing-video.mov");
