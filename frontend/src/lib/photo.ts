import sizes from "@/data/image-sizes.json";

const SIZES = sizes as unknown as Record<string, [number, number]>;

/** Natural width and height. Photos added later through the admin screen get a sensible guess. */
export const sizeOf = (src = ""): [number, number] => SIZES[src] ?? [1000, 667];
