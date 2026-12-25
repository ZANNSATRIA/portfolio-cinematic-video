import React from 'react';
import {FONT_DISPLAY, FONT_SANS} from '../lib/gsapMotion';

/**
 * Multi-layer physical 3D extruded headline with realistic depth shadows,
 * metallic face gradient, and optional light sweep gleam (After Effects / C4D look).
 */
export const ExtrudedTitle: React.FC<{
	text: string;
	fontSize: number;
	depth?: number;
	accent?: string;
	tiltX?: number;
	tiltY?: number;
	letterSpacing?: string;
	style?: React.CSSProperties;
}> = ({
	text,
	fontSize,
	depth = 10,
	accent = '#1D4ED8',
	tiltX = 0,
	tiltY = 0,
	letterSpacing = '-0.035em',
	style,
}) => {
	const shadows: string[] = [];
	for (let i = 1; i <= depth; i++) {
		const ratio = i / depth;
		const r = Math.round(37 * (1 - ratio * 0.55));
		const g = Math.round(99 * (1 - ratio * 0.65));
		const b = Math.round(235 * (1 - ratio * 0.48));
		shadows.push(`${(i * 0.65).toFixed(1)}px ${(i * 1.05).toFixed(1)}px 0px rgb(${r},${g},${b})`);
	}
	shadows.push(`0px ${depth + 14}px 32px rgba(2,6,23,0.85)`);
	shadows.push(`0px 0px 28px ${accent}66`);

	return (
		<div
			style={{
				fontFamily: FONT_DISPLAY,
				fontSize,
				fontWeight: 700,
				lineHeight: 0.96,
				letterSpacing,
				color: '#F8FAFC',
				textShadow: shadows.join(', '),
				transform: `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
				transformStyle: 'preserve-3d',
				...style,
			}}
		>
			{text}
		</div>
	);
};

/** Sharp masked kinetic text line reveal */
export const KineticMask: React.FC<{
	progress: number;
	children: React.ReactNode;
	fromY?: number;
	style?: React.CSSProperties;
}> = ({progress, children, fromY = 115, style}) => (
	<div style={{overflow: 'hidden', padding: '4px 0', ...style}}>
		<div
			style={{
				transform: `translateY(${(1 - progress) * fromY}%)`,
				opacity: Math.min(1, progress * 1.6),
			}}
		>
			{children}
		</div>
	</div>
);

/** Reusable technical HUD badge pill */
export const HudTag: React.FC<{label: string; dotColor?: string}> = ({label, dotColor = '#38BDF8'}) => (
	<div
		style={{
			display: 'inline-flex',
			alignItems: 'center',
			gap: 10,
			padding: '9px 18px',
			borderRadius: 999,
			background: 'rgba(15, 23, 42, 0.72)',
			border: '1px solid rgba(56, 189, 248, 0.38)',
			backdropFilter: 'blur(12px)',
			fontFamily: FONT_SANS,
			fontSize: 15,
			fontWeight: 700,
			letterSpacing: '0.18em',
			color: '#BAE6FD',
			boxShadow: '0 8px 24px rgba(2, 6, 23, 0.45)',
		}}
	>
		<span
			style={{
				width: 8,
				height: 8,
				borderRadius: '50%',
				background: dotColor,
				boxShadow: `0 0 12px ${dotColor}`,
			}}
		/>
		<span>{label}</span>
	</div>
);

/** Authentic Electro-Aero Bot vector emblem from muhammadsatria.web.app */
export const ElectroBot: React.FC<{size: number}> = ({size}) => (
	<svg viewBox="0 0 48 48" width={size} height={size} fill="none">
		<path d="M25.2 1.5 L21.4 7.4 H24.6 L23.2 12 L27.6 5.8 H24.4 L25.2 1.5 Z" fill="#3C84F6" />
		<path d="M8 21 L2.5 24.5 L8 27.5 Z" fill="#60A5FA" />
		<path d="M40 21 L45.5 24.5 L40 27.5 Z" fill="#60A5FA" />
		<rect x="8" y="11" width="32" height="24" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.6" />
		<rect x="12.5" y="15.5" width="23" height="14" rx="7" fill="#0F172A" />
		<ellipse cx="19" cy="21.5" rx="2" ry="2.4" fill="#60A5FA" />
		<ellipse cx="29" cy="21.5" rx="2" ry="2.4" fill="#60A5FA" />
		<path d="M21.2 25.5c1.4 1.3 4.2 1.3 5.6 0" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
		<rect x="21" y="38" width="6" height="6" rx="1.2" transform="rotate(45 24 41)" fill="#FFFFFF" />
	</svg>
);
