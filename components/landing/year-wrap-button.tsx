"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import styles from "./year-wrap-button.module.css";

interface YearWrapButtonProps {
  imageAlt: string;
  imageHeight: number;
  imageScale?: number;
  imageFrameInset?: number;
  glassFrame?: boolean;
  imageSrc: string;
  imageWidth: number;
}

export function YearWrapButton({
  imageAlt,
  imageHeight,
  imageScale,
  imageFrameInset,
  glassFrame,
  imageSrc,
  imageWidth,
}: YearWrapButtonProps) {
  const hasInsetFrame = imageScale !== undefined && imageFrameInset !== undefined;
  const hasGlassFrame = hasInsetFrame || glassFrame === true;
  const frameStyle: CSSProperties | undefined = hasInsetFrame
    ? {
        height: `min(${imageHeight * imageScale + imageFrameInset * 2}px, calc((100dvh - 1rem) * ${imageScale} + ${imageFrameInset * 2}px))`,
        padding: imageFrameInset,
      }
    : undefined;
  const imageStyle: CSSProperties | undefined =
    imageScale !== undefined && !hasInsetFrame
      ? { width: imageWidth * imageScale }
      : undefined;

  return (
    <Dialog>
      <DialogTrigger className="inline-flex min-h-6 shrink-0 items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 text-[11px] font-medium leading-none text-primary transition-colors hover:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        Year Wrap 2026
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className={[
          "flex w-auto max-w-[calc(100vw-1rem)] items-center justify-center gap-0 p-2",
          hasGlassFrame ? styles.glassDialog : "",
          hasInsetFrame ? styles.portraitDialog : "",
        ].join(" ")}
        style={frameStyle}
      >
        <DialogTitle className="sr-only">{imageAlt}</DialogTitle>
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          sizes="(max-width: 640px) calc(100vw - 1rem), 1000px"
          style={imageStyle}
          className={
            hasInsetFrame
              ? "h-full w-full rounded-lg object-contain"
              : `${styles.naturalImage} rounded-lg`
          }
        />
      </DialogContent>
    </Dialog>
  );
}
