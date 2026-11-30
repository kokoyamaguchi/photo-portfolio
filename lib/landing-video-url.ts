import "server-only";
import { head } from "@vercel/blob";

const BLOB_PATHNAME = "landing-video.mov";

export async function getLandingVideoUrl(): Promise<string | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const blob = await head(BLOB_PATHNAME);
    return blob.url;
  } catch {
    return null;
  }
}
