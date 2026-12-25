import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {DarkBg, Drift} from '../components/Backgrounds';
import {MaskedText} from '../components/MaskedText';
import {Navbar} from '../components/Navbar';
import {SNAPPY_SPRING, ease, springAt} from '../lib/motion';
import {C, FONT, useLayout} from '../lib/theme';

const BADGES = ['Power Systems & MRO', 'Embedded Systems & IoT', 'UI/UX & Media Design'];

/** Scene 2 — Personal Identity & Navbar (00:04–00:10) */
export const Scene2: React.FC = () => {
	const {frame, fps, width, vertical, s} = useLayout();
	const drift = ease(frame, [0, s(6)], [0, 1], Easing.inOut(Easing.sin));

	// match-cut: photo resolves out of the zoomed silhouette
	const enter = ease(frame, [0, s(0.8)], [0, 1]);
	const photoScale = 1.35 - 0.35 * enter;
	const photoBlur = (1 - enter) * 14;

	const navDrop = springAt(frame, fps, s(0.25), SNAPPY_SPRING);
	const toAbout = springAt(frame, fps, s(1.0), {damping: 14, stiffness: 120, mass: 0.9});

	const photoW = vertical ? 760 : 760;
	const navScale = vertical ? 1.3 : 1.15;

	return (
		<AbsoluteFill style={{fontFamily: FONT, overflow: 'hidden'}}>
			<Drift progress={drift}>
				<DarkBg glowX={vertical ? '50%' : '30%'} glowY={vertical ? '32%' : '55%'} glow={0.4} seed={1.7} />
				<div
					style={{
						position: 'absolute',
						left: vertical ? (width - photoW) / 2 : 150,
						top: vertical ? 210 : 120,
						width: photoW,
						transform: `scale(${photoScale})`,
						transformOrigin: '50% 35%',
						filter: photoBlur > 0.3 ? `blur(${photoBlur}px)` : undefined,
						opacity: ease(frame, [0, s(0.35)], [0, 1]),
					}}
				>
					<Img src={staticFile('site/about-person-base.png')} style={{width: '100%', display: 'block', WebkitMaskImage: 'linear-gradient(180deg, #000 70%, transparent 96%)'}} />
				</div>
			</Drift>

			<div
				style={{
					position: 'absolute',
					top: vertical ? 120 : 64,
					left: '50%',
					transform: `translate(-50%, ${(1 - navDrop) * -260}px) scale(${navScale})`,
					transformOrigin: '50% 0%',
				}}
			>
				<Navbar theme="dark" active={toAbout} mascotHop={toAbout} />
			</div>

			<div
				style={{
					position: 'absolute',
					left: vertical ? 70 : 980,
					right: vertical ? 70 : 110,
					top: vertical ? 1150 : 360,
					textAlign: vertical ? 'center' : 'left',
					color: '#fff',
				}}
			>
				<MaskedText text="Hi, I'm" delay={s(1.0)} justify={vertical ? 'center' : 'flex-start'} style={{fontSize: 56, fontWeight: 800, color: C.blueBrand}} />
				<MaskedText
					text="Muhammad Satria Putra Rismaya"
					delay={s(1.2)}
					justify={vertical ? 'center' : 'flex-start'}
					style={{fontSize: vertical ? 84 : 82, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, marginTop: 8}}
				/>
				<MaskedText
					text="Electrical Engineering (S.T.) · Telkom University Purwokerto"
					delay={s(1.8)}
					stagger={3}
					justify={vertical ? 'center' : 'flex-start'}
					style={{fontSize: vertical ? 36 : 34, fontWeight: 500, color: 'rgba(203,213,225,0.95)', marginTop: 24, lineHeight: 1.35}}
				/>
				<div style={{display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 40, justifyContent: vertical ? 'center' : 'flex-start'}}>
					{BADGES.map((b, i) => {
						const p = springAt(frame, fps, s(2.5 + i * 0.3));
						return (
							<div
								key={b}
								style={{
									transform: `translateX(${(1 - p) * (i % 2 ? -160 : 160)}px)`,
									opacity: Math.min(1, p * 1.5),
									padding: '16px 28px',
									borderRadius: 999,
									border: `1.5px solid rgba(96,165,250,0.55)`,
									background: 'rgba(37,99,235,0.16)',
									color: '#DBEAFE',
									fontSize: 30,
									fontWeight: 600,
									boxShadow: '0 0 24px rgba(37,99,235,0.25)',
								}}
							>
								{b}
							</div>
						);
					})}
				</div>
			</div>
		</AbsoluteFill>
	);
};
