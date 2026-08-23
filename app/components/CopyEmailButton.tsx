"use client";

import { CheckCircle2, Copy } from "lucide-react";
import { useState } from "react";

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("kaunghtikes726@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:kaunghtikes726@gmail.com";
    }
  }

  return (
    <button className="pill-button pill-button--secondary" onClick={copyEmail} type="button">
      {copied ? <><CheckCircle2 aria-hidden="true" size={20} />Copied</> : <><span>Copy Email</span><Copy aria-hidden="true" size={19} /></>}
    </button>
  );
}
