import { Link } from "react-router";

import type { Route } from "./+types/video";
import { VideoPage } from "../pages/VideoPage";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Resize Video" },
    { name: "description", content: "Upload and resize your video files specifying width, height, and FPS." },
  ];
}

export default function Video() {
  return (
    <>
      <VideoPage />
      <p lang="ja" className="mx-auto mt-4 text-center text-sm text-muted-foreground">
        動画の変換には FFmpeg を使用しています。{" "}
        <Link to="/licenses#ffmpeg" className="underline underline-offset-4">
          ライセンスとソースコード
        </Link>
      </p>
    </>
  );
}
