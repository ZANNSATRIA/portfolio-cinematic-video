import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {CinematicEffects} from './components/CinematicEffects';
import {SCENES} from './data/portfolioData';
import {Scene01Intro} from './scenes/Scene01Intro';
import {Scene02Identity} from './scenes/Scene02Identity';
import {Scene03Profile} from './scenes/Scene03Profile';
import {Scene04Projects} from './scenes/Scene04Projects';
import {Scene05Skills} from './scenes/Scene05Skills';
import {Scene06Closing} from './scenes/Scene06Closing';
import {CinemaStage} from './three/CinemaStage';

/**
 * Master 16:9 Full HD (1920×1080 · 30 FPS · 36.0s) Cinematic Motion Graphics Composition.
 * Architecture:
 *  Layer 1 — Persistent Cinema 4D Three.js WebGL Engine + Custom GLSL Shaders
 *  Layer 2 — 6 GSAP-Choreographed After Effects Scene Overlays
 *  Layer 3 — Optical Post-Processing (RGB Glitch Cuts, Anamorphic Flares, Vignette)
 *  Layer 4 — Synchronized 36s Hybrid Cinema Trailer Audio & SFX Score
 */
export const ShowcaseComposition: React.FC = () => {
	const {fps} = useVideoConfig();
	const f = (sec: number) => Math.round(sec * fps);

	return (
		<AbsoluteFill style={{backgroundColor: '#03060E'}}>
			{/* Persistent 3D Three.js + WebGL Shader World */}
			<CinemaStage />

			{/* Scene 01 — Cinematic Intro (00:00.0 – 00:05.5) */}
			<Sequence from={f(SCENES.intro.start)} durationInFrames={f(SCENES.intro.end - SCENES.intro.start)}>
				<Scene01Intro />
			</Sequence>

			{/* Scene 02 — Portfolio Identity (00:05.5 – 00:11.5) */}
			<Sequence from={f(SCENES.identity.start)} durationInFrames={f(SCENES.identity.end - SCENES.identity.start)}>
				<Scene02Identity />
			</Sequence>

			{/* Scene 03 — Professional Profile (00:11.5 – 00:17.5) */}
			<Sequence from={f(SCENES.profile.start)} durationInFrames={f(SCENES.profile.end - SCENES.profile.start)}>
				<Scene03Profile />
			</Sequence>

			{/* Scene 04 — 3D Project Showcase (00:17.5 – 00:26.5) */}
			<Sequence from={f(SCENES.projects.start)} durationInFrames={f(SCENES.projects.end - SCENES.projects.start)}>
				<Scene04Projects />
			</Sequence>

			{/* Scene 05 — Skills & Expertise (00:26.5 – 00:31.5) */}
			<Sequence from={f(SCENES.skills.start)} durationInFrames={f(SCENES.skills.end - SCENES.skills.start)}>
				<Scene05Skills />
			</Sequence>

			{/* Scene 06 — Cinematic Closing (00:31.5 – 00:36.0) */}
			<Sequence from={f(SCENES.closing.start)} durationInFrames={f(SCENES.closing.end - SCENES.closing.start)}>
				<Scene06Closing />
			</Sequence>

			{/* After Effects Optical Post-FX & Glitch Transitions */}
			<CinematicEffects />

			{/* Master 36s Synced Cinematic Trailer Score & SFX */}
			<Audio src={staticFile('audio/cinematic_score.mp3')} volume={0.92} />
		</AbsoluteFill>
	);
};
