import type { Route } from "./+types/home";
import { HomePage } from "../pages/HomePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "画像と動画の変換ツール | Convert!" },
    {
      name: "description",
      content: "ブラウザで動画や画像のサイズ変更、画像形式の変換、Base64からの画像復元ができます。",
    },
  ];
}

export default function Home() {
  return <HomePage />;
}
