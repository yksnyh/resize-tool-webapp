export function meta() {
  return [{ title: "OSSライセンス | Convert!" }];
}

export default function Licenses() {
  const ossUrl = `${import.meta.env.BASE_URL}oss/`;

  return (
    <article lang="ja" className="mx-auto max-w-3xl space-y-8 py-8">
      <h1 className="text-3xl font-bold">OSSライセンス</h1>

      <section id="ffmpeg" className="scroll-mt-20 space-y-3 border-t pt-6">
        <h2 className="text-xl font-semibold">FFmpeg（動画リサイズ）</h2>
        <p className="leading-relaxed">
          このサイトは動画の変換に <code>@ffmpeg/core</code> 0.12.10 を使用しています。
          配信している WebAssembly 版のライセンスは GPL-2.0-or-later です。
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <a
              href={`${ossUrl}ffmpeg-core-0.12.10-source.zip`}
              download
              className="underline underline-offset-4"
            >
              対応ソースをダウンロード（ZIP、約89 MiB）
            </a>
          </li>
          <li>
            <a href={`${ossUrl}GPL-2.0.txt`} className="underline underline-offset-4">
              GPL v2 ライセンス全文
            </a>
          </li>
          <li>
            <a
              href="https://github.com/ffmpegwasm/ffmpeg.wasm/releases/tag/v12.15"
              className="underline underline-offset-4"
            >
              ffmpeg.wasm 上流リリース（v12.15）
            </a>
          </li>
        </ul>
      </section>

      <section className="space-y-3 border-t pt-6">
        <h2 className="text-xl font-semibold">その他のライブラリ</h2>
        <p className="leading-relaxed">
          React、ImageMagick WASM などのライセンス、著作権表示、NOTICE をまとめています。
        </p>
        <a href={`${ossUrl}third-party-notices.txt`} className="underline underline-offset-4">
          サードパーティのライセンスと著作権表示（テキスト）
        </a>
      </section>
    </article>
  );
}
