import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {HudTag, KineticMask} from '../components/ExtrudedTitle';
import {IDENTITY} from '../data/portfolioData';
import {FONT_DISPLAY, FONT_SANS, useGsapChoreography} from '../lib/gsapMotion';

/** Scene 01 — Cinematic Intro (00:00.0 – 00:05.5) */
export const Scene01Intro: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;

	const anim = useGsapChoreography(
		{
			tagIn: 0,
			lineW: 0,
			subIn: 0,
			metaIn: 0,
			exitZoom: 0,
		},
		(tl, s) => {
			tl.to(s, {tagIn: 1, duration: 0.9, ease: 'power4.out'}, 0.55)
				.to(s, {lineW: 1, duration: 1.0, ease: 'expo.out'}, 1.25)
				.to(s, {subIn: 1, duration: 0.95, ease: 'power4.out'}, 1.55)
				.to(s, {metaIn: 1, duration: 0.8, ease: 'power3.out'}, 2.15)
				.to(s, {exitZoom: 1, duration: 0.6, ease: 'expo.in'}, 4.85);
		},
		t,
	);

	const blur = anim.exitZoom * 14;

	return (
		<AbsoluteFill
			style={{
				pointerEvents: 'none',
				fontFamily: FONT_SANS,
				transform: `scale(${1 + anim.exitZoom * 0.45})`,
				opacity: 1 - anim.exitZoom,
				filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
			}}
		>
			{/* Top Eyebrow HUD — Center stage left open for Three.js 3D Extruded "SATRIA" */}
			<div
				style={{
					position: 'absolute',
					top: 108,
					left: 0,
					right: 0,
					display: 'flex',
					justifyContent: 'center',
					transform: `translateY(${(1 - anim.tagIn) * -32}px)`,
					opacity: anim.tagIn,
				}}
			>
				<HudTag label="PORTFOLIO SHOWREEL  //  ELECTRICAL ENGINEERING" />
			</div>

			{/* Bottom Kinetic Tagline Lockup */}
			<div
				style={{
					position: 'absolute',
					bottom: 108,
					left: 0,
					right: 0,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: 18,
				}}
			>
				<div
					style={{
						width: `${anim.lineW * 540}px`,
						height: 2,
						background: 'linear-gradient(90deg, transparent, #38BDF8, #2563EB, transparent)',
						boxShadow: '0 0 18px rgba(56,189,248,0.8)',
					}}
				/>

				<KineticMask progress={anim.subIn}>
					<div
						style={{
							fontFamily: FONT_DISPLAY,
							fontSize: 34,
							fontWeight: 700,
							letterSpacing: '0.26em',
							color: '#F8FAFC',
							textShadow: '0 0 28px rgba(37,99,235,0.65)',
							textAlign: 'center',
						}}
					>
						RELIABLE POWER <span style={{color: '#38BDF8', margin: '0 14px'}}>//</span> SMART AUTOMATION
					</div>
				</KineticMask>

				<div
					style={{
						fontSize: 18,
						fontWeight: 600,
						letterSpacing: '0.2em',
						color: 'rgba(186,230,253,0.78)',
						opacity: anim.metaIn,
						transform: `translateY(${(1 - anim.metaIn) * 14}px)`,
					}}
				>
					{IDENTITY.fullName.toUpperCase()} · {IDENTITY.location.toUpperCase()}
				</div>
			</div>
		</AbsoluteFill>
	);
};
