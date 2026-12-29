import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { MessagePage } from "@/components/ui/message-page";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <MessagePage
      title="We can’t find that page"
      text="The link may be old, or the address may have a typing mistake. The shop is a good place to start again."
    >
      <ButtonLink href="/shop">Go to the shop</ButtonLink>
      <ButtonLink href="/" variant="outline">
        Go to the homepage
      </ButtonLink>
    </MessagePage>
  );
}
