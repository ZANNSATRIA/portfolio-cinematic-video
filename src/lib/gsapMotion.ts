import {loadFont} from '@remotion/google-fonts/Inter';
import {loadFont as loadSpaceGrotesk} from '@remotion/google-fonts/SpaceGrotesk';
import gsap from 'gsap';
import {useMemo} from 'react';
import {Easing, interpolate} from 'remotion';

export const {fontFamily: FONT_SANS} = loadFont('normal', {
	weights: ['400', '500', '600', '700', '800', '900'],
	subsets: ['latin'],
});

export const {fontFamily: FONT_DISPLAY} = loadSpaceGrotesk('normal', {
	weights: ['500', '600', '700'],
	subsets: ['latin'],
});

export const EASE_EXPO_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_WHIP = Easing.bezier(0.83, 0, 0.17, 1);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const easeRange = (
	t: number,
	inRange: [number, number],
	outRange: [number, number],
	easing: (x: number) => number = EASE_EXPO_OUT,
): number =>
	interpolate(t, inRange, outRange, {
		easing,
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

/**
 * Deterministic GSAP timeline evaluator synced to Remotion's frame clock.
 * Builds a paused GSAP timeline once, scrubs it to `timeSec`, and returns a
 * clean state snapshot for the current frame.
 */
export function useGsapChoreography<T extends Record<string, number>>(
	initial: T,
	build: (tl: gsap.core.Timeline, state: T) => void,
	timeSec: number,
): T {
	const {tl, state} = useMemo(() => {
		const s = {...initial};
		const timeline = gsap.timeline({paused: true});
		build(timeline, s);
		return {tl: timeline, state: s};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	tl.time(Math.max(0, timeSec), true);
	return {...state};
}
