/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EffectType = 'snowflakes' | 'balloons' | null;

export interface Particle {
  id: string;
  xPercentage: number; // 0 to 100 for horizontal distribution
  delay: number;       // Staggered delay (0 to 5 seconds)
  duration: number;    // Animation duration for movement (seconds)
  scale: number;       // Natural size multiplier
  opacity: number;     // Aesthetic transparency
  swayDistance: number;// Pixels of left-to-right movement
  color?: string;      // Specific color (used for balloons)
  rotationSpeed?: number; // Custom rotation for snowflakes
}
