// Panggilan ke backend Lumora (lumora-api). Dipakai di server saja.
import type { ImageAsset } from "@/types";

export const API_URL = process.env.API_URL ?? "http://127.0.0.1:8080";

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

/** GET publik; hasil disimpan 60 detik. Membuka `data` dari amplop `{ data }`. */
export async function apiGet<T>(path: string, revalidate = 60): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/v1/${path}`, { next: { revalidate } });
  } catch {
    throw new ApiError(`API tidak bisa dihubungi di ${API_URL}. Jalankan backend lebih dulu.`, 0);
  }
  if (!response.ok) throw new ApiError(`API menjawab ${response.status} untuk ${path}.`, response.status);
  return ((await response.json()) as { data: T }).data;
}

type MediaAsset = { path: string; width: number; height: number };

/** Ukuran gambar dari /v1/media-assets, supaya next/image tahu rasio tanpa menebak. */
export async function mediaIndex() {
  const assets = await apiGet<MediaAsset[]>("media-assets", 300);
  return new Map(assets.map((a) => [a.path, a]));
}

export function toImage(index: Map<string, MediaAsset>, path: string | null | undefined): ImageAsset {
  const asset = path ? index.get(path) : undefined;
  return { src: `/media/${path ?? ""}`, width: asset?.width ?? 1200, height: asset?.height ?? 1600 };
}
