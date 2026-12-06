import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare"

// Подключаем Cloudflare (D1, R2) только для локального npm run dev,
// чтобы не запускать лишнее при сборке и деплое
if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev()
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig