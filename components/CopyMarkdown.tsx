"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export default function CopyMarkdown({
  markdown,
  label = "Copiar Prompt Chefe de Gabinete",
  variant = "primary",
}: {
  markdown: string;
  label?: string;
  variant?: "primary" | "secondary";
}) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      className={`btn btn-${variant}`}
      onClick={() => {
        void navigator.clipboard.writeText(markdown).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2400);
        });
      }}
    >
      {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span>{copied ? "Copiado! Cole no seu Chefe de Gabinete" : label}</span>
    </button>
  );
}
