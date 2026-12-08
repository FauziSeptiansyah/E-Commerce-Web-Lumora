import Image from "next/image";
import type { ReactNode } from "react";
import photo from "@/assets/images/campaigns/campaign-4.webp";

/** Form on the right; from md up a photo fills the left half. */
export function AuthSplit({ children }: { children: ReactNode }) {
  return (
    <div className="-mx-4 -my-8 md:-my-14 md:grid md:min-h-[calc(100dvh-4.5rem)] md:grid-cols-2">
      <div className="relative hidden md:block">
        <Image src={photo} alt="" fill priority sizes="50vw" className="object-cover object-top" />
      </div>
      <div className="flex flex-col justify-center gap-10 px-4 py-10 md:px-12">{children}</div>
    </div>
  );
}
