import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { Card, CardHeader } from "~/components/ui/card";

const tools = [
  {
    path: "/video",
    title: "動画のサイズ・FPS変更",
    description: "動画の幅または高さ、フレームレートを変更できます。",
  },
  {
    path: "/image",
    title: "画像のサイズ変更",
    description: "幅または高さを指定して、縦横比を保ったまま画像をリサイズできます。",
  },
  {
    path: "/imageconvert",
    title: "画像形式の変換",
    description: "画像を JPEG、PNG、WebP、AVIF などの形式に変換できます。",
  },
  {
    path: "/base64image",
    title: "Base64から画像に変換",
    description: "Base64文字列を貼り付けて、画像をプレビュー・保存できます。",
  },
];

export function HomePage() {
  return (
    <div lang="ja" className="mx-auto max-w-4xl space-y-8 py-8 sm:py-12">
      <header className="max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          画像と動画を、ブラウザで変換
        </h1>
        <p className="leading-relaxed">
          動画や画像のサイズ変更、画像形式の変換、Base64からの画像復元ができます。
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          ファイルや入力したデータはブラウザ内で処理され、サーバーには送信されません。
        </p>
      </header>

      <nav aria-label="ツール一覧">
        <ul className="grid gap-4 sm:grid-cols-2">
          {tools.map(({ path, title, description }) => (
            <li key={path}>
              <Link
                to={path}
                className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <Card className="h-full transition-colors group-hover:border-primary/40 group-hover:bg-muted/50">
                  <CardHeader className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <h2 className="text-lg font-semibold">{title}</h2>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </p>
                    </div>
                    <ArrowRight aria-hidden="true" className="mt-1 size-5 shrink-0" />
                  </CardHeader>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
