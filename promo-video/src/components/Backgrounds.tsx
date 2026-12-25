import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C} from '../lib/theme';
import {Topo} from './Topo';

export const DarkBg: React.FC<{glowX?: string; glowY?: string; glow?: number; seed?: number}> = ({
	glowX = '50%',
	glowY = '45%',
	glow = 0.35,
	seed = 0,
}) => (
	<AbsoluteFill style={{background: C.dark}}>
		<Topo stroke="rgba(148,163,184,0.22)" seed={seed} />
		<AbsoluteFill
			style={{background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(37,99,235,${glow}), rgba(37,99,235,0) 55%)`}}
		/>
		<AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(7,11,20,0) 55%, rgba(7,11,20,0.75) 100%)'}} />
	</AbsoluteFill>
);

export const LightBg: React.FC<{seed?: number}> = ({seed = 3}) => (
	<AbsoluteFill style={{background: C.light}}>
		<Topo stroke="rgba(100,116,139,0.13)" seed={seed} />
		<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 30%, rgba(37,99,235,0.07), rgba(37,99,235,0) 60%)'}} />
	</AbsoluteFill>
);

/** Slow camera drift wrapper (1.00 → 1.04) for "always alive" frames. */
export const Drift: React.FC<{progress: number; children: React.ReactNode; origin?: string}> = ({progress, children, origin = '50% 50%'}) => (
	<AbsoluteFill style={{transform: `scale(${1 + 0.04 * progress})`, transformOrigin: origin}}>{children}</AbsoluteFill>
);
