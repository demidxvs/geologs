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
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`photo-placeholder${hasError ? " is-image-error" : " is-fallback-hidden"} ${className}`}
    >
      <Image
        className="photo-placeholder__image"
        src={`/images/slots/${filename}`}
        alt={label}
        fill
        sizes="(max-width: 760px) 100vw, 50vw"
        unoptimized
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        onError={() => setHasError(true)}
      />
      <Camera aria-hidden="true" />
      <strong>{filename}</strong>
      <span>{label}</span>
    </div>
  );
}
