/**
 * Zero-re-render telemetry bus coupling the persistent WebGL2 Prairie World,
 * the Sticky Horizontal Timeline, the An × Ye Interactive Tension Stage,
 * and the Trail-Running Orbling companion at 60fps.
 */
export interface PrairieBusState {
  /** 0..1: how open the reading veil should be during sticky horizontal timeline */
  timelineOpen: number;
  /** 0..1: progress along the sticky horizontal timeline (drives extra forward grass stride!) */
  timelineProgress: number;
  /** 0..1: interactive An (0 = serene anchor) <-> Ye (1 = wild wind) dial balance */
  wildBalance: number;
  /** Transient wind gust impulse (decays naturally in WebGL2 render loop) */
  windImpulse: number;
}

export const prairieBus: PrairieBusState = {
  timelineOpen: 0,
  timelineProgress: 0,
  wildBalance: 0.72,
  windImpulse: 0,
};

export function triggerPrairieGust(strength = 0.85) {
  prairieBus.windImpulse = Math.min(1.8, Math.max(prairieBus.windImpulse, strength));
}

export function setWildBalance(val: number) {
  const clamped = Math.max(0, Math.min(1, val));
  const delta = Math.abs(clamped - prairieBus.wildBalance);
  prairieBus.wildBalance = clamped;
  if (delta > 0.02) {
    triggerPrairieGust(0.35 + clamped * 0.65);
  }
}
