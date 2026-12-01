"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { AnalyticsEvents, trackEvent } from "@/lib/analytics";
import { CONTACT_EMAIL } from "@/lib/constants";
import {
  messageStubForInquiry,
  parseInquiryValue,
  productInquiryValue,
  serviceInquiryValue,
  type InquiryKind,
  type InquiryTopicOption,
} from "@/lib/leads/inquiry";
import { cn } from "@/lib/utils";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

type ContactFormProps = {
  topicOptions?: InquiryTopicOption[];
};

function SendIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="h-6 w-6 text-brand-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    </svg>
  );
}

function readUtmFields(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const fields: Record<string, string> = {};
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ]) {
    const value = params.get(key);
    if (value) fields[key] = value.slice(0, 200);
  }
  return fields;
}

function ContactSuccess({
  inquiryKind,
  inquirySlug,
}: {
  inquiryKind?: InquiryKind;
  inquirySlug?: string;
}) {
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;
    trackEvent(AnalyticsEvents.contactSubmit, {
      inquiry_kind: inquiryKind ?? "general",
      inquiry_slug: inquirySlug ?? "general",
    });
  }, [inquiryKind, inquirySlug]);

  return (
    <Card className="border-brand-200/80 bg-gradient-to-br from-brand-50/80 to-white p-8 sm:p-10">
      <div className="flex items-start gap-4" role="status">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100">
          <CheckIcon />
        </div>
        <div>
          <p className="font-serif text-2xl text-navy-900">Thank you</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Your message is on its way. We typically respond within two business
            days. If you requested a specific service, we&apos;ll follow up with
            next steps for that option.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button href="/services" variant="outline" size="sm">
              Browse services
            </Button>
            <Button href="/checklist" variant="ghost" size="sm">
              Get the free checklist
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function ContactForm({ topicOptions = [] }: ContactFormProps) {
  const searchParams = useSearchParams();
  const [state, handleSubmit] = useForm(FORMSPREE_ID ?? "");
  const [topic, setTopic] = useState("general");
  const [message, setMessage] = useState("");
  const [utmFields, setUtmFields] = useState<Record<string, string>>({});
  const [initialized, setInitialized] = useState(false);

  const options = useMemo(() => {
    const general: InquiryTopicOption = {
      kind: "general",
      slug: "general",
      label: "General question",
      value: "general",
    };
    return [general, ...topicOptions];
  }, [topicOptions]);

  const selected = options.find((option) => option.value === topic);

  useEffect(() => {
    if (initialized) return;

    const service = searchParams.get("service");
    const product = searchParams.get("product");
    const topicParam = searchParams.get("topic");

    let nextValue = "general";
    if (service) nextValue = serviceInquiryValue(service);
    else if (product) nextValue = productInquiryValue(product);
    else if (topicParam) nextValue = topicParam;

    const match = options.find((option) => option.value === nextValue);
    if (match) {
      setTopic(match.value);
      const parsed = parseInquiryValue(match.value);
      if (parsed && (parsed.kind === "service" || parsed.kind === "product")) {
        setMessage(
          messageStubForInquiry({
            kind: parsed.kind,
            title: match.label,
          }),
        );
      }
    }

    setUtmFields(readUtmFields());
    setInitialized(true);
  }, [initialized, options, searchParams]);

  if (!FORMSPREE_ID) {
    return (
      <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Contact form is not configured yet. Email us at{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium underline underline-offset-2"
        >
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    );
  }

  if (state.succeeded) {
    return (
      <ContactSuccess
        inquiryKind={selected?.kind}
        inquirySlug={selected?.slug}
      />
    );
  }

  return (
    <Card className="overflow-hidden border-slate-200/80 p-0 shadow-md shadow-slate-900/[0.06]">
      <div className="border-b border-brand-200/60 bg-gradient-to-r from-brand-50/90 via-white to-brand-50/40 px-6 py-5 sm:px-8 sm:py-6">
        <h2 className="font-serif text-xl text-navy-900 sm:text-2xl">
          Send us a message
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {selected && selected.kind !== "general"
            ? `Inquiring about ${selected.label}. Adjust the topic anytime.`
            : "Fill out the form below and we'll get back to you soon."}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 px-6 py-6 sm:space-y-6 sm:px-8 sm:py-8"
        noValidate
      >
        <input
          type="text"
          name="_gotcha"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
        />

        {Object.entries(utmFields).map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}
        <input type="hidden" name="page_path" value="/contact" />
        {selected ? (
          <>
            <input type="hidden" name="inquiry_kind" value={selected.kind} />
            <input type="hidden" name="inquiry_slug" value={selected.slug} />
            <input type="hidden" name="inquiry_label" value={selected.label} />
          </>
        ) : null}

        <div>
          <label
            htmlFor="topic"
            className="block text-sm font-medium text-slate-700"
          >
            What do you need help with?
          </label>
          <select
            id="topic"
            name="topic"
            value={topic}
            onChange={(event) => {
              const next = event.target.value;
              setTopic(next);
              const match = options.find((option) => option.value === next);
              const parsed = parseInquiryValue(next);
              if (
                match &&
                parsed &&
                (parsed.kind === "service" || parsed.kind === "product") &&
                !message.trim()
              ) {
                setMessage(
                  messageStubForInquiry({
                    kind: parsed.kind,
                    title: match.label,
                  }),
                );
              }
            }}
            disabled={state.submitting}
            className={cn(
              "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm transition-colors",
              "focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20",
              "disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400",
            )}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.kind === "service"
                  ? `Service: ${option.label}`
                  : option.kind === "product"
                    ? `Product: ${option.label}`
                    : option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          <div>
            <Input
              label="Name"
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              disabled={state.submitting}
            />
            <ValidationError
              prefix="Name"
              field="name"
              errors={state.errors}
              className="mt-1 block text-sm text-red-600"
            />
          </div>

          <div>
            <Input
              label="Email"
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              disabled={state.submitting}
            />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
              className="mt-1 block text-sm text-red-600"
            />
          </div>
        </div>

        <div>
          <Input
            label="Phone (optional)"
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(555) 555-5555"
            disabled={state.submitting}
          />
          <ValidationError
            prefix="Phone"
            field="phone"
            errors={state.errors}
            className="mt-1 block text-sm text-red-600"
          />
        </div>

        <div>
          <Textarea
            label="Message"
            id="message"
            name="message"
            required
            rows={5}
            placeholder="How can we help?"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            disabled={state.submitting}
            className="min-h-[8rem] resize-y"
          />
          <ValidationError
            prefix="Message"
            field="message"
            errors={state.errors}
            className="mt-1 block text-sm text-red-600"
          />
        </div>

        <ValidationError
          errors={state.errors}
          className="block text-sm text-red-600"
        />

        <div className="border-t border-slate-100 pt-6">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={state.submitting}
            className="w-full shadow-lg shadow-[var(--brand-primary)]/30 sm:w-auto sm:min-w-[11rem]"
          >
            {state.submitting ? (
              "Sending…"
            ) : (
              <>
                Send message
                <SendIcon />
              </>
            )}
          </Button>
        </div>
      </form>
    </Card>
  );
}
