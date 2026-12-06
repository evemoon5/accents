import { getCloudflareContext } from "@opennextjs/cloudflare"
import { NextResponse } from "next/server"

export async function GET() {
  const { env } = getCloudflareContext()
  const db = env.DB as D1Database

  const { results } = await db
    .prepare("SELECT id, name, description, price, category, photo_key, sold_out, created_at FROM products ORDER BY sold_out ASC, created_at DESC")
    .all()

  // Адрес хранилища фото: на Cloudflare берём из wrangler.toml, локально из .env.local
  const publicPhotoUrl = process.env.R2_PUBLIC_URL || process.env.NEXT_PUBLIC_R2_PUBLIC_URL

  const products = results.map((row: any) => ({
    id: row.id,
    name: row.name,
    description: row.description,
    price: row.price,
    category: row.category,
    soldOut: row.sold_out === 1,
    image: row.photo_key ? `${publicPhotoUrl}/${row.photo_key}` : null,
  }))

  return NextResponse.json(products)
}
