import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Статический экспорт: сайт = набор файлов в out/, раздаётся
  // reverse-proxy на tools-prod-tw (спека bbm-kb-design §6).
  output: 'export',
  // При статическом экспорте нет сервера оптимизации картинок: без этого
  // <img> из Markdown ссылаются на /_next/image?url=…, которого в out/ нет,
  // и все картинки в статьях не грузятся. Отдаём файлы как есть.
  images: { unoptimized: true },
};

export default withMDX(config);
