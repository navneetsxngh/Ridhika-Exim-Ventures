import type { CSSProperties, ImgHTMLAttributes } from "react";

/**
 * Drop-in replacement for `next/image`.
 *
 * Supports the subset of the next/image API used in this project:
 *  - `fill`     → image absolutely fills its (relatively positioned) parent
 *  - `priority` → eager loading (above-the-fold); otherwise lazy
 *  - `sizes`    → forwarded to the native `sizes` attribute
 *  - `width` / `height` → forwarded for intrinsic-sized images
 *
 * Rendering is a plain <img> so the output is 100% static — no image
 * optimization server is required (matches the previous `images.unoptimized`
 * Next.js config).
 */
export interface ImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "width" | "height"> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
}

export default function Image({
  src,
  alt,
  width,
  height,
  fill = false,
  priority = false,
  sizes,
  className,
  style,
  ...rest
}: ImageProps) {
  const fillStyle: CSSProperties | undefined = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style }
    : style;

  return (
    <img
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      // eslint-disable-next-line jsx-a11y/no-redundant-roles
      className={className}
      style={fillStyle}
      {...rest}
    />
  );
}
