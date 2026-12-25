import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import heroPortrait from '../data/heroPortrait.json';
import {SMOOTH_EASE, ease} from '../lib/motion';

type Portrait = {w: number; h: number; d: [number, number, number][]};
const DATA = heroPortrait as unknown as Portrait;

/**
 * The hero dot-matrix silhouette, drawn from the site's own
 * `hero-portrait-data.js` (11 624 dots). Dots converge from random
 * positions ("particle converge").
 */
export const DotSilhouette: React.FC<{
	cx: number;
	cy: number;
	silHeight: number;
	start: number;
	convergeSec?: number;
}> = ({cx, cy, silHeight, start, convergeSec = 1.1}) => {
	const ref = useRef<HTMLCanvasElement>(null);
	const frame = useCurrentFrame();
	const {width, height, fps} = useVideoConfig();

	const seeds = useMemo(
		() =>
			DATA.d.map((_, k) => ({
				sx: random(`sx${k}`) * width,
				sy: random(`sy${k}`) * height,
				delay: random(`dl${k}`) * 0.55,
			})),
		[width, height],
	);

	useLayoutEffect(() => {
		const ctx = ref.current?.getContext('2d');
		if (!ctx) return;
		ctx.clearRect(0, 0, width, height);
		const cs = silHeight / DATA.h;
		const ox = cx - (DATA.w * cs) / 2;
		const oy = cy - silHeight / 2;
		ctx.fillStyle = '#FFFFFF';
		for (let k = 0; k < DATA.d.length; k++) {
			const [x, y, v] = DATA.d[k];
			const sd = seeds[k];
			const s0 = start + sd.delay * fps;
			const p = ease(frame, [s0, s0 + convergeSec * fps], [0, 1], SMOOTH_EASE);
			if (p <= 0) continue;
			const tx = ox + x * cs;
			const ty = oy + y * cs;
			const px = sd.sx + (tx - sd.sx) * p;
			const py = sd.sy + (ty - sd.sy) * p;
			const r = cs * 0.46 * (0.3 + (0.7 * (v - 2)) / 7);
			ctx.globalAlpha = Math.min(1, p * 1.4) * (0.55 + (0.45 * v) / 9);
			ctx.beginPath();
			ctx.arc(px, py, Math.max(0.6, r * (0.6 + 0.4 * p)), 0, Math.PI * 2);
			ctx.fill();
		}
	}, [frame, fps, width, height, cx, cy, silHeight, start, convergeSec, seeds]);

	return (
		<AbsoluteFill>
			<canvas ref={ref} width={width} height={height} style={{width: '100%', height: '100%'}} />
		</AbsoluteFill>
	);
};
