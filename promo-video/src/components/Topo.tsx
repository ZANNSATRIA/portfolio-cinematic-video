import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

// Marching-squares segment table. Corner bits: tl=8, tr=4, br=2, bl=1.
// Edges: 0 top, 1 right, 2 bottom, 3 left.
const TABLE: number[][][] = [
	[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]],
	[[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], [],
];

/**
 * Animated topographic contour lines (re-creation of the site's WebGL
 * `.topo-dark` / `.topo-light` background). Lines breathe with the tempo.
 */
export const Topo: React.FC<{
	stroke: string;
	opacity?: number;
	bpm?: number;
	seed?: number;
	lineWidth?: number;
}> = ({stroke, opacity = 1, bpm = 120, seed = 0, lineWidth = 1.5}) => {
	const ref = useRef<HTMLCanvasElement>(null);
	const frame = useCurrentFrame();
	const {width, height, fps} = useVideoConfig();

	useLayoutEffect(() => {
		const ctx = ref.current?.getContext('2d');
		if (!ctx) return;
		ctx.clearRect(0, 0, width, height);
		const t = frame / fps;
		const beat = Math.pow(Math.max(0, Math.cos(((t * bpm) / 60) * Math.PI * 2)), 10);
		const cell = Math.round(Math.min(width, height) / 54);
		const cols = Math.ceil(width / cell) + 1;
		const rows = Math.ceil(height / cell) + 1;
		const sc = 1 / (Math.min(width, height) / 3.4);
		const f = (x: number, y: number) => {
			const X = x * sc + seed;
			const Y = y * sc + seed * 0.7;
			return (
				Math.sin(X * 1.1 + t * 0.12) * Math.cos(Y * 0.9 - t * 0.08) +
				0.55 * Math.sin(X * 2.3 - Y * 1.7 + 1.3 + t * 0.05) +
				0.35 * Math.cos(X * 0.6 + Y * 2.6 - t * 0.1) +
				0.18 * Math.sin((X + Y) * 4.1 + 2)
			);
		};
		const g = new Float32Array(cols * rows);
		for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) g[j * cols + i] = f(i * cell, j * cell);

		ctx.strokeStyle = stroke;
		ctx.lineWidth = lineWidth * (1 + beat * 0.5);
		ctx.globalAlpha = opacity * (0.78 + 0.22 * beat);
		ctx.lineJoin = 'round';
		ctx.beginPath();
		for (let L = -1.9; L <= 1.9; L += 0.19) {
			const lv = L + beat * 0.012;
			for (let j = 0; j < rows - 1; j++) {
				for (let i = 0; i < cols - 1; i++) {
					const a = g[j * cols + i];
					const b = g[j * cols + i + 1];
					const c = g[(j + 1) * cols + i + 1];
					const d = g[(j + 1) * cols + i];
					const idx = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0);
					if (idx === 0 || idx === 15) continue;
					const x = i * cell;
					const y = j * cell;
					const pt = (e: number): [number, number] => {
						switch (e) {
							case 0: return [x + (cell * (lv - a)) / (b - a), y];
							case 1: return [x + cell, y + (cell * (lv - b)) / (c - b)];
							case 2: return [x + (cell * (lv - d)) / (c - d), y + cell];
							default: return [x, y + (cell * (lv - a)) / (d - a)];
						}
					};
					for (const [e1, e2] of TABLE[idx]) {
						const p = pt(e1);
						const q = pt(e2);
						ctx.moveTo(p[0], p[1]);
						ctx.lineTo(q[0], q[1]);
					}
				}
			}
		}
		ctx.stroke();
	}, [frame, fps, width, height, stroke, opacity, bpm, seed, lineWidth]);

	return (
		<AbsoluteFill>
			<canvas ref={ref} width={width} height={height} style={{width: '100%', height: '100%'}} />
		</AbsoluteFill>
	);
};
