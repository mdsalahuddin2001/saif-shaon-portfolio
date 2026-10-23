"use client";

import { CircleCheck, LoaderCircle, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type FormEvent, type ReactNode } from "react";

import { contact } from "@/content/home";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent";

const field =
  "peer w-full rounded-xl border border-line bg-surface-2 px-4 pt-6 pb-2 text-base tracking-normal text-fg transition-colors outline-none placeholder:text-transparent focus:border-accent [&:user-invalid]:border-accent/70";
// Floating label: sits inside the field, shrinks to the top edge on focus or once filled.
const label =
  "pointer-events-none absolute top-4 left-4 origin-left text-base tracking-normal text-muted transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs";

function Field({ id, text, children }: { id: string; text: string; children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <label htmlFor={id} className={label}>
        {text}
      </label>
    </div>
  );
}

/** Project enquiry form. No delivery yet: submitting validates, shows a short "sending" state, then a confirmation. */
export function ContactForm({ className }: { className?: string }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setTimeout(() => {
      form.reset();
      setStatus("sent");
    }, 900);
  };

  return (
    <form onSubmit={onSubmit} className={cn("relative flex flex-col gap-4", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${id}-name`} text="Your name">
          <input id={`${id}-name`} name="name" required autoComplete="name" placeholder=" " className={field} />
        </Field>
        <Field id={`${id}-email`} text="Email address">
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder=" " className={field} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <select id={`${id}-type`} name="type" required defaultValue="" className={cn(field, "appearance-none pt-6")}>
            <option value="" disabled>
              Select…
            </option>
            {contact.projectTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <label htmlFor={`${id}-type`} className="pointer-events-none absolute top-2 left-4 text-xs tracking-normal text-muted">
            Project type
          </label>
        </div>
        <div className="relative">
          <select id={`${id}-budget`} name="budget" defaultValue="" className={cn(field, "appearance-none pt-6")}>
            <option value="">Prefer not to say</option>
            {contact.budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <label htmlFor={`${id}-budget`} className="pointer-events-none absolute top-2 left-4 text-xs tracking-normal text-muted">
            Budget (optional)
          </label>
        </div>
      </div>
      <Field id={`${id}-message`} text="Tell me about your project">
        <textarea
          id={`${id}-message`}
          name="message"
          required
          minLength={10}
          rows={5}
          placeholder=" "
          className={cn(field, "resize-none pt-7")}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-2 inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-accent bg-accent px-6 text-base font-medium tracking-normal text-white transition-colors hover:bg-white hover:text-accent dark:hover:border-white"
      >
        {status === "sending" ? (
          <LoaderCircle className="size-5 animate-spin" />
        ) : (
          <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      <AnimatePresence>
        {status === "sent" && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-base tracking-normal"
          >
            <CircleCheck className="mt-0.5 size-5 shrink-0 text-emerald-500" />
            <p className="flex-1">{contact.success}</p>
            <button type="button" aria-label="Dismiss" onClick={() => setStatus("idle")} className="text-muted hover:text-fg">
              <X className="size-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
