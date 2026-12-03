"use client";

import type { AtlasColor, AvatarPreset } from "@/lib/packages";

const HALO_MAP: Record<string, string> = {
  blue: "rgba(37, 99, 235, 0.24)",
  purple: "rgba(147, 51, 234, 0.24)",
  pink: "rgba(236, 72, 153, 0.24)",
  green: "rgba(16, 185, 129, 0.24)",
  orange: "rgba(245, 158, 11, 0.24)",
  cyan: "rgba(6, 182, 212, 0.24)",
  teal: "rgba(13, 148, 136, 0.24)",
  red: "rgba(239, 68, 68, 0.22)",
  yellow: "rgba(234, 179, 8, 0.22)",
  coral: "rgba(244, 63, 94, 0.24)",
};

export default function AtlasAvatar({
  src,
  preset = "guide",
  name = "AtlasBot",
  color = "blue",
  size = 56,
  floating = false,
}: {
  src?: string;
  preset?: AvatarPreset | string;
  name?: string;
  color?: AtlasColor | string;
  size?: number;
  floating?: boolean;
}) {
  const safePreset = ["guide", "creator", "flow", "analyst", "builder", "shield"].includes(preset)
    ? preset
    : "guide";
  const halo = HALO_MAP[color] ?? HALO_MAP.blue;
  const imgSrc = src || `/avatars/${safePreset}.png`;

  return (
    <span
      className={`atlas-avatar ${floating ? "atlas-avatar-float" : ""}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 50% 60%, ${halo}, transparent 72%)`,
      }}
      title={name}
    >
      <img
        src={imgSrc}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
      />
    </span>
  );
}
