import type { ReactNode } from "react";
import { ArchOutline } from "./arch";
import { Sprig } from "./sprig";

/** Centred layout shared by the not-found and error screens. */
export function MessagePage({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="shell flex flex-col items-center py-20 text-center lg:py-28">
      <div className="relative grid h-48 w-36 place-items-end justify-center">
        <ArchOutline className="inset-0 size-full text-gold" />
        <Sprig filled className="mb-1 h-36 text-forest/80" />
      </div>
      <h1 className="title-lg mt-9 text-forest">{title}</h1>
      <p className="mt-4 max-w-[46ch] text-[1.0625rem] text-muted">{text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}
