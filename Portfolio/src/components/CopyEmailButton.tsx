"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** One-click clipboard copy for visitors without a configured mail client. */
export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable (e.g. non-secure context): silently ignore.
    }
  };

  return (
    <button type="button" className="btn" onClick={handleCopy} aria-live="polite">
      {copied ? (
        <>
          Copied <Check size={16} aria-hidden="true" />
        </>
      ) : (
        <>
          Copy email <Copy size={16} aria-hidden="true" />
        </>
      )}
    </button>
  );
}
