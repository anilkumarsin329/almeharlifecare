"use client";

import { useState, type FormEvent } from "react";
import { useStore } from "@/components/providers";
import { buttonClass } from "@/components/ui/button";
import { Sprig } from "@/components/ui/sprig";
import { isEmail } from "@/lib/validation";

export function Newsletter() {
  const { notify } = useStore();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.trim()) return setError("Enter your email address.");
    if (!isEmail(email)) {
      return setError("Enter a full address, such as name@example.com.");
    }
    setError(null);
    setEmail("");
    notify(
      "That address looks right. Sign-up isn’t connected yet, so nothing was sent.",
      "info",
    );
  }

  return (
    <section className="on-dark relative overflow-hidden bg-forest text-ivory">
      <Sprig className="absolute -bottom-24 -left-8 hidden h-[30rem] md:block rotate-12 text-gold/25" />
      <Sprig className="absolute -right-8 -top-24 hidden h-[30rem] md:block -rotate-[165deg] text-gold/25" />
      <div className="shell relative py-20 text-center lg:py-24">
        <h2 className="title-lg mx-auto max-w-[18ch]">
          Letters from the herb shelf
        </h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-[1.0625rem] text-ivory/85">
          Product news, offers and journal pieces from AL MEHAR LIFE CARE, by
          email.
        </p>
        <form
          noValidate
          onSubmit={onSubmit}
          className="mx-auto mt-9 max-w-xl text-left"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              placeholder="Your email address"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError(null);
              }}
              aria-invalid={error !== null}
              aria-describedby="newsletter-note"
              className="min-h-13 flex-1 rounded-full border border-ivory/40 bg-ivory/8 px-6 text-base text-ivory outline-none transition-colors placeholder:text-ivory/65 focus:border-gold aria-invalid:border-[#f0a793]"
            />
            <button type="submit" className={buttonClass("gold", "min-h-13")}>
              Subscribe
            </button>
          </div>
          <p
            id="newsletter-note"
            role={error ? "alert" : undefined}
            className={`mt-3 text-sm sm:pl-6 ${error ? "text-[#f6bfb0]" : "text-ivory/70"}`}
          >
            {error ?? "Unsubscribe whenever you like."}
          </p>
        </form>
      </div>
    </section>
  );
}
