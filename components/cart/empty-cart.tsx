import { ArchOutline } from "@/components/ui/arch";
import { ButtonLink } from "@/components/ui/button";
import { Sprig } from "@/components/ui/sprig";

export function EmptyCart({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <div className="relative grid h-40 w-28 place-items-end justify-center">
        <ArchOutline className="inset-0 size-full text-gold" />
        <Sprig filled className="mb-1 h-28 text-forest/80" />
      </div>
      <h2 className="title-md mt-8 text-forest">Your cart is empty</h2>
      <p className="mt-3 max-w-[32ch] text-muted">
        Add something from the shop and it will wait for you here.
      </p>
      <ButtonLink href="/shop" onClick={onNavigate} className="mt-7">
        Browse all products
      </ButtonLink>
    </div>
  );
}
