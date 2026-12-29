"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { MessagePage } from "@/components/ui/message-page";

export default function ErrorPage({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <MessagePage
      title="This page didn't load"
      text="Something went wrong on our side. Your cart is safe. Try again, or go back to the homepage."
    >
      <Button onClick={() => reset()}>Try again</Button>
      <ButtonLink href="/" variant="outline">
        Go to the homepage
      </ButtonLink>
    </MessagePage>
  );
}
