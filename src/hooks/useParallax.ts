import { useTransform, MotionValue } from "framer-motion";

/**
 * Maps scroll progress (0 to 1) to a pixel translation range.
 */
export function useParallax(value: MotionValue<number>, distance: number) {
  return useTransform(value, [0, 1], [-distance, distance]);
}
