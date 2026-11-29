"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import clsx from "clsx";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import type { emailCopy } from "@/lib/content/about";

const TOAST_MS = 2500;

type Status = "idle" | "copied" | "failed";

// Contextual icon swap: both icons stay mounted and cross-fade with
// opacity, scale (0.25 to 1) and blur (4px to 0).
const iconBase = "size-[18px] transition-[opacity,scale,filter] duration-300 ease-swift";
const iconShown = "scale-100 opacity-100 blur-[0px]";
const iconHidden = "scale-[0.25] opacity-0 blur-[4px]";

/**
 * Copies Mike's address. Success swaps Copy for Check and shows a Sonner toast
 * (Sonner's own live region announces it). If the Clipboard API is
 * missing or rejects, the address is revealed in a read-only field, focused
 * and selected, with a mailto link beside it.
 */
export function EmailButton({ email, copy }: { email: string; copy: typeof emailCopy }) {
  const [status, setStatus] = useState<Status>("idle");
  const [announcement, setAnnouncement] = useState("");
  const [failures, setFailures] = useState(0);
  const resetTimer = useRef<number | undefined>(undefined);
  const announceTimer = useRef<number | undefined>(undefined);
  const fieldRef = useRef<HTMLInputElement>(null);
  const hintId = useId();
  const fieldId = useId();

  useEffect(
    () => () => {
      window.clearTimeout(resetTimer.current);
      window.clearTimeout(announceTimer.current);
    },
    [],
  );

  // Each failure puts the address in the visitor's hands, ready to copy.
  useEffect(() => {
    if (failures === 0) return;
    fieldRef.current?.focus();
    fieldRef.current?.select();
  }, [failures]);

  // Clear first, then write, so repeating the same message is announced again.
  function announce(message: string) {
    window.clearTimeout(announceTimer.current);
    setAnnouncement("");
    announceTimer.current = window.setTimeout(() => setAnnouncement(message), 60);
  }

  async function copyAddress() {
    window.clearTimeout(resetTimer.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      setAnnouncement("");
      toast.custom(
        () => (
          <div className="inline-flex h-11 items-center gap-2 rounded-pill bg-ink pr-5 pl-4 text-[0.9375rem] leading-none whitespace-nowrap text-paper shadow-[0_12px_32px_-12px_rgb(0_0_0/0.7),0_2px_6px_rgb(0_0_0/0.3)]">
            <Check aria-hidden strokeWidth={1.5} className="size-[18px]" />
            {copy.copied}
          </div>
        ),
        { id: "email-copied", duration: TOAST_MS },
      );
      resetTimer.current = window.setTimeout(() => setStatus("idle"), TOAST_MS);
    } catch {
      setStatus("failed");
      setFailures((n) => n + 1);
      announce(copy.failed);
    }
  }

  const copied = status === "copied";

  return (
    <>
      <Button
        variant="solid"
        onClick={copyAddress}
        aria-describedby={hintId}
        className="w-full min-h-14! pr-6 pl-[1.375rem] text-[1.0625rem]! sm:w-[min(100%,26rem)]"
        leadingIcon={
          <span className="relative flex size-[18px] items-center justify-center">
            <Copy strokeWidth={1.5} className={clsx(iconBase, copied ? iconHidden : iconShown)} />
            <Check strokeWidth={1.5} className={clsx("absolute inset-0", iconBase, copied ? iconShown : iconHidden)} />
          </span>
        }
      >
        {copy.button}
      </Button>
      <span id={hintId} hidden>
        {copy.hint}
      </span>

      {status === "failed" ? (
        <div className="mt-7 flex w-full flex-col items-center gap-3 text-center sm:w-[min(100%,26rem)]">
          <label htmlFor={fieldId} className="text-ink-muted t-small">
            {copy.manualLabel}
          </label>
          <input
            ref={fieldRef}
            id={fieldId}
            type="text"
            readOnly
            value={email}
            spellCheck={false}
            autoComplete="off"
            onFocus={(e) => e.currentTarget.select()}
            onClick={(e) => e.currentTarget.select()}
            // Inline so the global :focus-visible radius cannot square off the pill.
            style={{ borderRadius: "var(--radius-pill)" }}
            className="h-12 w-full rounded-pill bg-chip px-5 text-center font-serif text-[1.0625rem] text-ink"
          />
          <a
            href={`mailto:${email}`}
            className="inline-flex min-h-11 items-center text-ink underline decoration-rule t-small transition-[text-decoration-color] duration-(--dur-fast) ease-swift hover:decoration-ink"
          >
            {copy.mailto}
          </a>
        </div>
      ) : null}

      {/* Failure announcements only; Sonner announces the success toast itself. */}
      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
