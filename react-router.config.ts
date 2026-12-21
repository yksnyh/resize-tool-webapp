import type { Config } from "@react-router/dev/config";

const pagesBuild = process.env.CONVERT_MULTIMEDIA_PAGES === "1";
export const pagesBase = "/tools/convert-multimedia/";

export default {
  ssr: false,
  basename: pagesBuild ? pagesBase : "/",
  ...(pagesBuild && { buildDirectory: "build/pages-build", prerender: true }),
} satisfies Config;
