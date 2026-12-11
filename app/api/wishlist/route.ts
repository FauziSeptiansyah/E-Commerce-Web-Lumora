// Wishlist pelanggan untuk komponen klien. Token ada di cookie httpOnly, jadi diteruskan lewat sini.
import { getToken, meRequest } from "@/lib/session";

type Row = { productId: string };

async function ids() {
  return ((await meRequest<Row[]>("/wishlist?limit=200")) ?? []).map((r) => r.productId);
}

export async function GET() {
  if (!(await getToken())) return Response.json({ signedIn: false, ids: [] });
  return Response.json({ signedIn: true, ids: await ids() });
}

export async function POST(request: Request) {
  const { productId, on } = (await request.json()) as { productId?: string; on?: boolean };
  if (!productId || !/^[0-9a-f-]{36}$/.test(productId)) return Response.json({ error: "productId tidak valid" }, { status: 400 });
  if (!(await getToken())) return Response.json({ signedIn: false, ids: [] }, { status: 401 });
  await meRequest(`/wishlist/${productId}`, { method: on ? "PUT" : "DELETE" }).catch(() => null);
  return Response.json({ signedIn: true, ids: await ids() });
}
