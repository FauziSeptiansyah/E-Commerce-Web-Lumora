"use client";

import { useEffect } from "react";
import { markNotificationsRead } from "@/features/notifications/actions";

/** Menandai semua notifikasi terbaca begitu halaman dibuka; daftar yang tampil tidak berubah. */
export function MarkRead({ unread }: { unread: number }) {
  useEffect(() => {
    if (unread > 0) void markNotificationsRead();
  }, [unread]);
  return null;
}
