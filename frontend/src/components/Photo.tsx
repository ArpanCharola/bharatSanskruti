import Image from "next/image";
import { ViewTransition } from "react";

type Props = { src: string; alt: string; sizes: string; eager?: boolean; move?: string; className?: string };

/** A photo that fills its frame. `move` names it, so it travels to the next page instead of blinking. */
export function Photo({ src, alt, sizes, eager = false, move, className = "" }: Props) {
  if (!src) return null;
  const image = (
    <Image src={src} alt={alt} fill sizes={sizes} quality={72} loading={eager ? "eager" : "lazy"} className={`object-cover ${className}`} />
  );
  if (!move) return image;
  return (
    <ViewTransition name={move} share="photo-move" default="none">
      {image}
    </ViewTransition>
  );
}
