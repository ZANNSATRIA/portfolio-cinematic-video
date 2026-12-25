import {Easing, interpolate, spring, SpringConfig} from 'remotion';

/** After-Effects style motion presets (no linear easing on UI/text). */
export const SNAPPY_SPRING: Partial<SpringConfig> = {damping: 16, stiffness: 180, mass: 0.8};
export const OVERSHOOT_SPRING: Partial<SpringConfig> = {damping: 9, stiffness: 170, mass: 0.9};
export const SOFT_SPRING: Partial<SpringConfig> = {damping: 200};

export const SMOOTH_EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const WHIP_EASE = Easing.bezier(0.83, 0, 0.17, 1);
export const INOUT_EASE = Easing.bezier(0.65, 0, 0.35, 1);

/** Clamped eased interpolation. */
export const ease = (
	frame: number,
	range: [number, number],
	out: [number, number],
	easing: (t: number) => number = SMOOTH_EASE,
): number =>
	interpolate(frame, range, out, {
		easing,
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

/** Spring starting at `delay` frames. */
export const springAt = (
	frame: number,
	fps: number,
	delay: number,
	config: Partial<SpringConfig> = SNAPPY_SPRING,
): number => spring({frame: frame - delay, fps, config});

/** Smooth 0→1→0 bump used for highlights. */
export const bump = (frame: number, start: number, peakLen: number, fade: number): number =>
	ease(frame, [start, start + fade], [0, 1]) * ease(frame, [start + fade + peakLen, start + 2 * fade + peakLen], [1, 0]);
