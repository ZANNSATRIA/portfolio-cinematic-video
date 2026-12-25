/**
 * Global timing. Final export = 60 fps (1800 frames). For quick cloud tests set
 * REMOTION_FPS=30 (900 frames). All animation timings are written in seconds,
 * so both frame rates produce the identical 30.0 s video.
 */
export const VIDEO_FPS: number = process.env.REMOTION_FPS === '30' ? 30 : 60;
export const DURATION_SECONDS = 30;
export const TOTAL_FRAMES = DURATION_SECONDS * VIDEO_FPS;

/** Nominal scene lengths (seconds) — must sum to 30. */
export const SCENE_SECONDS = [4, 6, 6, 6, 4, 4] as const;
/** Absolute nominal start time of each scene (seconds). */
export const SCENE_STARTS = SCENE_SECONDS.reduce<number[]>((acc, _s, i) => {
	acc.push(i === 0 ? 0 : acc[i - 1] + SCENE_SECONDS[i - 1]);
	return acc;
}, []);

/** Transition overlap: 14 frames @60fps (scaled for other fps). */
export const transitionFrames = (fps: number) => Math.round((14 * fps) / 60);

/**
 * TransitionSeries total = Σ sequences − Σ transitions.
 * Each scene that is followed by a transition is extended by T so that the
 * final length stays exactly 30.0 s and every scene still *starts* on its
 * nominal timestamp (00:04, 00:10, …).
 */
export const sceneFrames = (fps: number): number[] => {
	const T = transitionFrames(fps);
	return SCENE_SECONDS.map((s, i) => Math.round(s * fps) + (i < SCENE_SECONDS.length - 1 ? T : 0));
};
