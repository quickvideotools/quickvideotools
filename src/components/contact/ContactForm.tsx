"use client";

import { Info } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

/**
 * Contact form — UI only for this phase.
 * Submission is intentionally disabled; no messages are sent or stored.
 */
export function ContactForm() {
  return (
    <div className="glass rounded-3xl border border-border-soft p-6 sm:p-8">
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-cyan/25 bg-cyan/[0.06] p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-bright" aria-hidden />
        <p className="text-sm text-muted">
          Contact submission will be available soon. This form is a preview —
          messages are not delivered yet.
        </p>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-fg">
              Name
            </label>
            <Input id="name" name="name" type="text" placeholder="Your name" disabled />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-fg">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              disabled
            />
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="mb-2 block text-sm font-medium text-fg">
            Subject
          </label>
          <Input
            id="subject"
            name="subject"
            type="text"
            placeholder="What's this about?"
            disabled
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-fg">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            disabled
            placeholder="Write your message…"
            className="w-full rounded-xl border border-border bg-base-2/60 px-4 py-3 text-fg placeholder:text-muted-dim transition-colors focus:border-cyan/60 focus:bg-base-2 focus-visible:outline-none disabled:opacity-70"
          />
        </div>

        <Button type="submit" disabled aria-disabled className="w-full sm:w-auto">
          Send message
        </Button>
      </form>
    </div>
  );
}
