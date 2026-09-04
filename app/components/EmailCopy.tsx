"use client";

import { useState } from "react";
import { CopyIcon, Check } from "./Icons";

export default function EmailCopy({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <button className="email-copy" onClick={copy} aria-label="Copy email address">
      {copied ? <Check width={15} height={15} /> : <CopyIcon width={15} height={15} />}
      <span>{copied ? "copied ✓" : email}</span>
    </button>
  );
}
