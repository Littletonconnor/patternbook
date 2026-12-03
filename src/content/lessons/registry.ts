import type { MDXContent } from "mdx/types";

import type { LessonSlug } from "@/content/catalog";

type LessonModule = { default: MDXContent };

export const lessonSources: Partial<Record<LessonSlug, () => Promise<LessonModule>>> = {
  "what-happens-when-you-type-a-url": () => import("./what-happens-when-you-type-a-url/index.mdx"),
  dns: () => import("./dns/index.mdx"),
  "tcp-ports-and-tls": () => import("./tcp-ports-and-tls/index.mdx"),
  "http-requests-and-responses": () => import("./http-requests-and-responses/index.mdx"),
  "how-the-browser-renders-a-page": () => import("./how-the-browser-renders-a-page/index.mdx"),
};
