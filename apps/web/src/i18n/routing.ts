import { LOCALES } from "@lumora/types";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({ locales: LOCALES, defaultLocale: "id" });
