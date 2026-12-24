"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="grid size-9 place-items-center rounded-xl border border-white/10 text-slate-400 transition-colors hover:border-acid/40 hover:text-acid"
      aria-label={copied ? "Email copied" : "Copy email address"}
    >
      {copied ? (
        <Check className="size-4 text-acid" />
      ) : (
        <Copy className="size-3.5" />
      )}
    </button>
  );
}
