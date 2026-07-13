"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { PLACEHOLDER_IMAGES } from "@/constants/placeholders";
import { cn } from "@/lib/utils";

const FALLBACK_IMAGE = PLACEHOLDER_IMAGES.growth;

interface CardImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function CardImage({ src, alt, className, priority = false }: CardImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={imgSrc}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        onError={() => setImgSrc(FALLBACK_IMAGE)}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090E24]/75 via-[#090E24]/25 to-[#090E24]/10" />
    </div>
  );
}
