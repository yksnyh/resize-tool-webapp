import { FFmpeg } from "@ffmpeg/ffmpeg";
import coreURL from "@ffmpeg/core?url";
import wasmURL from "@ffmpeg/core/wasm?url";
import { fetchFile, toBlobURL } from "@ffmpeg/util";

import type { VideoExtensions } from "../commons/fileconst";

let ffmpeg: FFmpeg | undefined;

export const getVideoSize = async (videoData: Blob): Promise<{ width: number, height: number }> => {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.src = URL.createObjectURL(videoData);
    video.addEventListener('progress', () => {
      resolve({
        width: video.videoWidth,
        height: video.videoHeight,
      });
    });
  });
}

export const resizeVideo = async (
  videoData: Blob,
  width: number | null,
  height: number | null,
  fps: number | null,
  ext: VideoExtensions,
  onProgress: (message: string, percent?: number) => void, 
): Promise<Blob | null> => {
  if (!width && !height && !fps) return videoData;

  const { width: beforeWidth, height: beforeHeight } = await getVideoSize(videoData);
  onProgress(`${beforeWidth}: ${beforeHeight}`);

  if (!fps) {
    if (beforeWidth === width && (beforeHeight === height || !height)) return videoData;
    if (beforeHeight === height && (beforeWidth === width || !width)) return videoData;
  }

  let afterWidth = width ? width : Math.floor((height || 0) * beforeWidth / beforeHeight);
  if (afterWidth % 2 !== 0) afterWidth += 1;
  let afterHeight = height ? height : Math.floor((width || 0) * (beforeHeight / beforeWidth));
  if (afterHeight % 2 !== 0) afterHeight += 1;

  try {
    ffmpeg ??= new FFmpeg();
    ffmpeg.on('log', ({ message: msg }) => {
      onProgress(msg);
    });

    if (!ffmpeg.loaded) {
      await ffmpeg.load({
        coreURL: await toBlobURL(coreURL, 'text/javascript'),
        wasmURL: await toBlobURL(wasmURL, 'application/wasm'),
      });
    }

    const inputFilename = 'tmp.' + ext;
    const outputFilename = 'tmp_output.mp4';
    let vfOpt = `scale=${afterWidth}:${afterHeight}`;
    if (afterWidth % 2 !== 0 || afterHeight % 2 !== 0) vfOpt = `${vfOpt},format=yuv444p`;
    if (fps) vfOpt = `${vfOpt},fps=${fps}`;
    // ffmpeg.FS('writeFile', name, await fetchFile(files[0]));
    await ffmpeg.writeFile(inputFilename, await fetchFile(videoData));
    const ret = await ffmpeg.exec(['-i', inputFilename, '-vf', vfOpt, outputFilename]);
    const data = await ffmpeg.readFile(outputFilename);
    await ffmpeg.deleteFile(outputFilename);
    if (typeof data === 'string') return null;
    return new Blob([new Uint8Array(data)], { type: 'video/mp4' });
  } catch (err) {
    console.error(err);
    return null;
  }
}
