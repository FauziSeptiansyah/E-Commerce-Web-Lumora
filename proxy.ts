import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "@/i18n/routing";

const intl = createMiddleware(routing);

// Halaman server tidak tahu alamat yang sedang dibuka; diteruskan lewat header supaya setelah masuk
// pelanggan bisa dikembalikan ke halaman itu (lib/sign-in.ts).
export default function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-pathname", request.nextUrl.pathname + request.nextUrl.search);
  return intl(new NextRequest(request, { headers }));
}

export const config = { matcher: "/((?!api|_next|.*\\..*).*)" };
