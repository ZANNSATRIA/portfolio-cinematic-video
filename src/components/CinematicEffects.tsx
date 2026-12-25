import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {TRANSITION_TIMES} from '../data/portfolioData';
import {EASE_CINEMA, easeRange} from '../lib/gsapMotion';

/**
 * After Effects-style Optical Post-Processing Layer:
 *  - Glitch & RGB Chromatic Aberration slices at scene cuts
 *  - Anamorphic horizontal electric-blue lens flare streaks
 *  - Cinematic vignette + subtle 2.39:1 / 16:9 optical framing & scanlines
 *  - Clean fade-in from black (0.0–0.4s) & fade-out to black (35.3–36.0s)
 */
export const CinematicEffects: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;

	// Compute proximity to any scene transition boundary for glitch + optical flash
	let glitchIntensity = 0;
	let activeCutIdx = 0;
	for (let i = 0; i < TRANSITION_TIMES.length; i++) {
		const dist = Math.abs(t - TRANSITION_TIMES[i]);
		if (dist < 0.26) {
			const g = Math.pow(1 - dist / 0.26, 1.8);
			if (g > glitchIntensity) {
				glitchIntensity = g;
				activeCutIdx = i;
			}
		}
	}

	// Deterministic pseudo-random slice jitter during glitch window
	const j1 = Math.sin(frame * 47.3 + activeCutIdx * 11) * 100;
	const j2 = Math.cos(frame * 61.9 + activeCutIdx * 7) * 100;
	const j3 = Math.sin(frame * 83.1 + activeCutIdx * 19) * 100;

	// Anamorphic blue lens flare breathing slowly across highlights
	const flareOpacity = 0.2 + 0.14 * Math.sin(t * 1.15) + glitchIntensity * 0.55;
	const flareY = 26 + 38 * (0.5 + 0.5 * Math.sin(t * 0.45));

	// Master cinema fade in & fade out
	const fadeIn = easeRange(t, [0, 0.42], [1, 0], EASE_CINEMA);
	const fadeOut = easeRange(t, [35.25, 36.0], [0, 1], EASE_CINEMA);
	const blackout = Math.max(fadeIn, fadeOut);

	return (
		<AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
			{/* Anamorphic horizontal light streak */}
			<div
				style={{
					position: 'absolute',
					left: -120,
					right: -120,
					top: `${flareY}%`,
					height: 4 + glitchIntensity * 14,
					background:
						'linear-gradient(90deg, rgba(37,99,235,0) 0%, rgba(56,189,248,0.55) 28%, rgba(224,242,254,0.95) 50%, rgba(37,99,235,0.55) 72%, rgba(37,99,235,0) 100%)',
					filter: `blur(${6 + glitchIntensity * 10}px)`,
					opacity: flareOpacity,
					mixBlendMode: 'screen',
				}}
			/>

			{/* Glitch / Distortion + RGB Chromatic Split Transition Burst */}
			{glitchIntensity > 0.04 && (
				<AbsoluteFill style={{mixBlendMode: 'screen'}}>
					{/* Chromatic RGB horizontal displacement bands */}
					{[
						{top: 12, h: 9, shift: j1 * 0.9 * glitchIntensity, col: 'rgba(56,189,248,0.42)'},
						{top: 31, h: 14, shift: j2 * 1.2 * glitchIntensity, col: 'rgba(37,99,235,0.48)'},
						{top: 56, h: 7, shift: j3 * 1.1 * glitchIntensity, col: 'rgba(244,63,94,0.34)'},
						{top: 74, h: 11, shift: -j1 * 0.85 * glitchIntensity, col: 'rgba(96,165,250,0.42)'},
					].map((b, idx) => (
						<div
							key={idx}
							style={{
								position: 'absolute',
								left: 0,
								right: 0,
								top: `${b.top}%`,
								height: `${b.h}%`,
								transform: `translateX(${b.shift}px) skewX(${(b.shift * 0.14).toFixed(1)}deg)`,
								background: `linear-gradient(90deg, transparent 5%, ${b.col} 35%, rgba(255,255,255,${0.28 * glitchIntensity}) 50%, ${b.col} 70%, transparent 95%)`,
								filter: `blur(${2 + glitchIntensity * 5}px)`,
							}}
						/>
					))}

					{/* Optical flash & directional streak on exact cut */}
					<AbsoluteFill
						style={{
							background: `radial-gradient(ellipse at 50% 50%, rgba(186,230,253,${glitchIntensity * 0.42}), rgba(37,99,235,${glitchIntensity * 0.24}) 45%, transparent 78%)`,
						}}
					/>
				</AbsoluteFill>
			)}

			{/* Subtle CRT/Optical precision scanlines */}
			<AbsoluteFill
				style={{
					backgroundImage:
						'repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 4px)',
					opacity: 0.45 + glitchIntensity * 0.55,
				}}
			/>

			{/* Deep optical vignette */}
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse at 50% 50%, rgba(3,6,14,0) 56%, rgba(2,4,10,0.68) 100%)',
				}}
			/>

			{/* Minimal cinema top/bottom hairline frame + live timecode HUD */}
			<div
				style={{
					position: 'absolute',
					top: 26,
					left: 44,
					right: 44,
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
					fontSize: 13,
					fontWeight: 600,
					letterSpacing: '0.22em',
					color: 'rgba(148,163,184,0.58)',
					fontVariantNumeric: 'tabular-nums',
				}}
			>
				<span>MSPR // SHOWREEL 2026</span>
				<span>REC ● 1920×1080 · 30FPS · {t.toFixed(2).padStart(5, '0')}S</span>
			</div>

			{/* Subtle Cinema Progress Rail */}
			<div
				style={{
					position: 'absolute',
					bottom: 24,
					left: 44,
					right: 44,
					height: 2,
					background: 'rgba(148,163,184,0.16)',
				}}
			>
				<div
					style={{
						width: `${Math.min(100, (t / 36) * 100)}%`,
						height: '100%',
						background: 'linear-gradient(90deg, #2563EB, #38BDF8)',
						boxShadow: '0 0 12px #38BDF8',
					}}
				/>
			</div>

			{/* Fade in / fade out */}
			{blackout > 0.001 && <AbsoluteFill style={{backgroundColor: '#000000', opacity: blackout}} />}
		</AbsoluteFill>
	);
};
