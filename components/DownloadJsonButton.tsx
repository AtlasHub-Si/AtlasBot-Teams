"use client";

import { Download } from "lucide-react";

export default function DownloadJsonButton({
  filename,
  jsonContent,
}: {
  filename: string;
  jsonContent: string;
}) {
  return (
    <button
      type="button"
      className="btn btn-secondary"
      onClick={() => {
        const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }}
    >
      <Download size={16} aria-hidden="true" />
      <span>Baixar .atlasteam.json</span>
    </button>
  );
}
