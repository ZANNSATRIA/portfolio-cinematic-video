import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {DarkBg, Drift} from '../components/Backgrounds';
import {DotSilhouette} from '../components/DotSilhouette';
import {MaskedText} from '../components/MaskedText';
import {WHIP_EASE, ease} from '../lib/motion';
import {C, FONT, useLayout} from '../lib/theme';
import {transitionFrames} from '../lib/timing';

/** Scene 1 — Hero Hook (00:00–00:04) */
export const Scene1: React.FC = () => {
	const {frame, fps, width, height, vertical, s} = useLayout();
	const T = transitionFrames(fps);
	const silH = vertical ? 1180 : 1020;
	const cx = vertical ? width * 0.56 : width * 0.7;
	const cy = vertical ? height * 0.34 : height * 0.5;

	const drift = ease(frame, [0, s(4)], [0, 1], Easing.inOut(Easing.sin));
	const whip = ease(frame, [s(3.62), s(4) + T], [0, 1], WHIP_EASE);
	const blur = Math.sin(whip * Math.PI) * 12;
	const glowPulse = 0.55 + 0.15 * Math.pow(Math.max(0, Math.cos(((frame / fps) * 120) / 60 * Math.PI * 2)), 8);
	const glowIn = ease(frame, [s(0.2), s(1.4)], [0, 1]);
	const textFade = ease(frame, [s(3.55), s(3.85)], [1, 0]);

	const big = vertical ? 112 : 118;
	return (
		<AbsoluteFill style={{background: C.dark, fontFamily: FONT, overflow: 'hidden'}}>
			<AbsoluteFill
				style={{
					transform: `scale(${1 + whip * 5})`,
					transformOrigin: `${cx}px ${cy}px`,
					filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
				}}
			>
				<Drift progress={drift} origin={`${cx}px ${cy}px`}>
					<DarkBg glowX="18%" glowY="22%" glow={0.55 * glowIn} />
					<AbsoluteFill
						style={{
							background: `radial-gradient(circle at ${cx}px ${cy - silH * 0.15}px, rgba(37,99,235,${glowPulse * glowIn}), rgba(29,78,216,${0.25 * glowIn}) 28%, rgba(7,11,20,0) 52%)`,
						}}
					/>
					<DotSilhouette cx={cx} cy={cy} silHeight={silH} start={s(0.05)} convergeSec={1.15} />
					{/* bottom fade so text stays legible */}
					<AbsoluteFill style={{background: vertical ? 'linear-gradient(180deg, rgba(7,11,20,0) 52%, rgba(7,11,20,0.92) 78%)' : 'linear-gradient(90deg, rgba(7,11,20,0.9) 0%, rgba(7,11,20,0.4) 48%, rgba(7,11,20,0) 62%)'}} />
				</Drift>
			</AbsoluteFill>

			<div
				style={{
					position: 'absolute',
					left: vertical ? 84 : 130,
					right: vertical ? 84 : undefined,
					width: vertical ? undefined : 980,
					top: vertical ? 1180 : 330,
					opacity: textFade,
					color: '#fff',
				}}
			>
				<MaskedText text="RELIABLE POWER." delay={s(0.85)} style={{fontSize: big, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1}} />
				<MaskedText
					text="SMART AUTOMATION."
					delay={s(1.25)}
					style={{fontSize: big, fontWeight: 900, letterSpacing: '-0.035em', lineHeight: 1, marginTop: 10}}
					wordStyle={() => ({color: C.sky, textShadow: '0 0 30px rgba(37,99,235,0.6)'})}
				/>
				<div style={{height: 4, width: ease(frame, [s(1.7), s(2.3)], [0, 180]), background: C.blue, borderRadius: 4, margin: '34px 0 26px', boxShadow: `0 0 18px ${C.blue}`}} />
				<MaskedText
					text="Electrical Engineering · Power Systems, Automation & IoT"
					delay={s(1.9)}
					stagger={3}
					style={{fontSize: vertical ? 40 : 38, fontWeight: 500, color: 'rgba(226,232,240,0.9)', lineHeight: 1.3}}
				/>
			</div>
		</AbsoluteFill>
	);
};
