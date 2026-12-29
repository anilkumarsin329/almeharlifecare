"use client";

import { useRef, useState, type FormEvent } from "react";
import { useStore } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { isEmail, isIndianMobile } from "@/lib/validation";

type Field = "name" | "email" | "phone" | "message";
type Errors = Partial<Record<Field, string>>;

function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!isEmail(values.email)) {
    errors.email = "Enter an email address, such as name@example.com.";
  }
  if (values.phone && !isIndianMobile(values.phone)) {
    errors.phone = "Enter a 10-digit mobile number, or leave this blank.";
  }
  if (values.message.length < 10) {
    errors.message = "Tell us a little more, in at least 10 characters.";
  }
  return errors;
}

const control =
  "mt-2 w-full rounded-2xl border border-forest/30 bg-white px-4 text-base outline-none transition-colors focus:border-forest focus:ring-1 focus:ring-forest aria-invalid:border-danger";

export function ContactForm() {
  const { notify } = useStore();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: Field) => String(data.get(field) ?? "").trim();
    const found = validate({
      name: read("name"),
      email: read("email"),
      phone: read("phone"),
      message: read("message"),
    });
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
      return;
    }
    notify(
      "Your message looks complete, but this form isn’t connected yet. Please call or email us.",
      "info",
    );
  }

  const describe = (field: Field) => ({
    name: field,
    id: `contact-${field}`,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    onChange: () =>
      errors[field] &&
      setErrors((current) => ({ ...current, [field]: undefined })),
  });
  const error = (field: Field) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className="mt-1.5 text-sm text-danger">
        {errors[field]}
      </p>
    );

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="text-sm font-medium">
          Name
        </label>
        <input
          {...describe("name")}
          type="text"
          autoComplete="name"
          required
          className={`${control} h-12`}
        />
        {error("name")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="text-sm font-medium">
            Email
          </label>
          <input
            {...describe("email")}
            type="email"
            autoComplete="email"
            required
            className={`${control} h-12`}
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor="contact-phone" className="text-sm font-medium">
            Phone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            {...describe("phone")}
            type="tel"
            autoComplete="tel"
            className={`${control} h-12`}
          />
          {error("phone")}
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm font-medium">
          How can we help?
        </label>
        <textarea
          {...describe("message")}
          rows={6}
          required
          className={`${control} py-3`}
        />
        {error("message")}
      </div>
      <Button type="submit" className="w-full sm:w-auto">
        Check my message
      </Button>
      <p className="text-sm text-muted">
        Preview form: it checks what you type but doesn’t send it.
      </p>
    </form>
  );
}
