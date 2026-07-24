"use client";

import { Camera } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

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
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`photo-placeholder${loaded ? " is-image-loaded" : ""} ${className}`}>
      <Image
        className={`photo-placeholder__image${loaded ? " is-loaded" : ""}`}
        src={`/images/slots/${filename}`}
        alt={label}
        fill
        sizes="(max-width: 760px) 100vw, 50vw"
        unoptimized
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
      />
      <Camera aria-hidden="true" />
      <strong>{filename}</strong>
      <span>{label}</span>
    </div>
  );
}
