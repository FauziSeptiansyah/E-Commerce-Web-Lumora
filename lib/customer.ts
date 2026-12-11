import type * as C from "@/data/contract/types";
import { meRequest } from "@/lib/session";

/** Profil pelanggan yang sedang masuk, atau null bila belum masuk. */
export const getProfile = () => meRequest<C.Customer>("");
