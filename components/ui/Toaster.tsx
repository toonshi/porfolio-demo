"use client";

import { Toaster as SonnerToaster } from "sonner";

/**
 * The page's one toast outlet (Sonner, unstyled so toasts are our own pills).
 * Bottom centre keeps toasts clear of the motion toggle at the bottom right.
 */
export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-center"
      offset={24}
      mobileOffset={16}
      // Sonner sets a system font on its container (unlayered, so utilities can't win); use the page's Lora.
      style={{ fontFamily: "var(--font-work-sans), Arial, sans-serif" }}
      toastOptions={{ unstyled: true, classNames: { toast: "flex w-full justify-center" } }}
    />
  );
}
