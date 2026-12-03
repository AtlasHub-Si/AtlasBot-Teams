"use client";

import { useState } from "react";

const LOCAL_ICONS: Record<string, string> = {
  "atlasdesk-suite": "/brand/atlashub-icon.png",
  atlashq: "/brand/logo-mark.png",
  atlasbot: "/brand/mascot-icon.png",
};

const CONNECTOR_DOMAINS: Record<string, string> = {
  discord: "discord.com",
  email: "gmail.com",
  github: "github.com",
  gmail: "gmail.com",
  "google-analytics": "analytics.google.com",
  "google-search-console": "search.google.com",
  googlecalendar: "calendar.google.com",
  googledocs: "docs.google.com",
  googledrive: "drive.google.com",
  googlesheets: "sheets.google.com",
  hotmart: "hotmart.com",
  instagram: "instagram.com",
  notion: "notion.so",
  slack: "slack.com",
  stripe: "stripe.com",
  telegram: "telegram.org",
  whatsapp: "whatsapp.com",
  whop: "whop.com",
  x: "x.com",
  youtube: "youtube.com",
};

export default function ConnectorIcon({
  slug,
  label,
  size = "small",
}: {
  slug: string;
  label: string;
  size?: "small" | "medium";
}) {
  const localSrc = LOCAL_ICONS[slug];
  const domain = CONNECTOR_DOMAINS[slug];
  const [failed, setFailed] = useState(!localSrc && !domain);
  const px = size === "small" ? 18 : 22;

  return (
    <span className={`connector-icon connector-icon-${size}`} title={label} aria-label={label}>
      {failed ? (
        <span aria-hidden="true">{label.slice(0, 1).toUpperCase()}</span>
      ) : (
        <img
          src={localSrc ?? `https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
          alt=""
          width={px}
          height={px}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
