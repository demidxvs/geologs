"use client";

import { Camera } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type ImageStatus = "loading" | "loaded" | "error";

export function PhotoPlaceholder({
  label,
  filename,
  priority = false,
  className = "",
}: {
  label: string;
  filename: string;
  priority?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<ImageStatus>("loading");
  const loaded = status === "loaded";
  const hideFallback = loaded || (priority && status === "loading");

  return (
    <div className={`photo-placeholder${hideFallback ? " is-fallback-hidden" : ""} ${className}`}>
      <Image
        className={`photo-placeholder__image${loaded ? " is-loaded" : ""}`}
        src={`/images/slots/${filename}`}
        alt={label}
        fill
        sizes="(max-width: 760px) 100vw, 50vw"
        unoptimized
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
      />
      <Camera aria-hidden="true" />
      <strong>{filename}</strong>
      <span>{label}</span>
    </div>
  );
}
