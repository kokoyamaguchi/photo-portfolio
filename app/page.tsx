import { getLandingVideoUrl } from "@/lib/landing-video-url";
import { HomeClient } from "@/components/home-client";

export default async function Home() {
  const videoUrl = await getLandingVideoUrl();
  return <HomeClient videoUrl={videoUrl} />;
}
