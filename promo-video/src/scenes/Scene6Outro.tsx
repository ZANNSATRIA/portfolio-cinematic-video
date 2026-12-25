import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {Drift, LightBg} from '../components/Backgrounds';
import {Mascot} from '../components/Icons';
import {OVERSHOOT_SPRING, SNAPPY_SPRING, ease, springAt} from '../lib/motion';
import {C, FONT, useLayout} from '../lib/theme';

const CONTACTS = [
	{
		badge: 'in',
		bg: '#2563EB',
		title: "Let's Connect",
		sub: 'linkedin.com/in/muhammadsatriaputrarismaya',
	},
	{
		badge: 'WA',
		bg: '#22C55E',
		title: 'WhatsApp',
		sub: '+62 8146-0428-210',
	},
	{
		badge: '@',
		bg: '#0F172A',
		title: 'Email',
		sub: 'muhammadsatriaputrarismaya@gmail.com',
	},
];

/** Scene 6 — Brand Outro & CTA (00:26–00:30) */
export const Scene6: React.FC = () => {
	const {frame, fps, vertical, s} = useLayout();
	const drift = ease(frame, [0, s(4)], [0, 1], Easing.inOut(Easing.sin));

	// Find Me card + blue profile photo appearance
	const cardIn = springAt(frame, fps, s(0.08), SNAPPY_SPRING);

	// Giant footer wordmark "MUHAMMAD SATRIA" with spring overshoot on tilted blue "D" and "A"
	const word1In = springAt(frame, fps, s(0.72), SNAPPY_SPRING);
	const word2In = springAt(frame, fps, s(0.9), SNAPPY_SPRING);
	const dSpring = springAt(frame, fps, s(0.96), OVERSHOOT_SPRING);
	const aSpring = springAt(frame, fps, s(1.12), OVERSHOOT_SPRING);

	// Subtle continuous float matching site's @keyframes footerFloatD & footerFloatA
	const t = frame / fps;
	const floatD = Math.sin(t * 2.4) * 5;
	const floatA = Math.cos(t * 2.2) * 5;

	// URL pill + light sweep + waving mascot
	const pillIn = springAt(frame, fps, s(1.38), SNAPPY_SPRING);
	const mascotIn = springAt(frame, fps, s(1.56), OVERSHOOT_SPRING);
	const sweep = ease(frame, [s(1.8), s(2.85)], [-0.4, 1.4]);
	const mascotWave = Math.sin(t * 8.5) * 9 * ease(frame, [s(1.6), s(2.0)], [0, 1]);

	const wordSize = vertical ? 118 : 142;

	return (
		<AbsoluteFill style={{fontFamily: FONT, overflow: 'hidden', background: C.light}}>
			<Drift progress={drift}>
				<LightBg seed={11.4} />
			</Drift>

			<AbsoluteFill
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'space-between',
					padding: vertical ? '130px 68px 150px' : '64px 120px 72px',
					boxSizing: 'border-box',
				}}
			>
				{/* Upper Card: Authentic Find Me Panel + Blue-Backdrop Side Profile Photo */}
				<div
					style={{
						width: vertical ? 920 : 1240,
						borderRadius: 38,
						background: '#FFFFFF',
						border: `1.5px solid ${C.line}`,
						boxShadow: '0 28px 64px rgba(15,23,42,0.09)',
						padding: vertical ? 36 : 30,
						boxSizing: 'border-box',
						display: 'flex',
						flexDirection: vertical ? 'column' : 'row',
						alignItems: 'center',
						gap: vertical ? 30 : 38,
						transform: `translateY(${(1 - cardIn) * 60}px) scale(${0.92 + 0.08 * cardIn})`,
						opacity: Math.min(1, cardIn * 1.5),
					}}
				>
					{/* Authentic side-profile photo on electric blue backdrop */}
					<div
						style={{
							width: vertical ? 848 : 370,
							height: vertical ? 390 : 280,
							borderRadius: 28,
							overflow: 'hidden',
							flexShrink: 0,
							boxShadow: '0 16px 36px rgba(37,99,235,0.24)',
							background: C.blue,
						}}
					>
						<Img
							src={staticFile('site/findme-profile-blue.jpg')}
							style={{
								width: '100%',
								height: '100%',
								objectFit: 'cover',
								objectPosition: '50% 34%',
							}}
						/>
					</div>

					{/* Find Me rows */}
					<div style={{flex: 1, width: '100%', display: 'flex', flexDirection: 'column', gap: vertical ? 18 : 14}}>
						<div
							style={{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'space-between',
								marginBottom: 4,
							}}
						>
							<span style={{fontSize: vertical ? 38 : 34, fontWeight: 900, color: C.ink, letterSpacing: '-0.02em'}}>
								Find Me
							</span>
							<span
								style={{
									padding: '8px 18px',
									borderRadius: 999,
									background: C.blueTint,
									color: C.blue,
									fontSize: 20,
									fontWeight: 700,
								}}
							>
								Open for Internship · Automation & Power
							</span>
						</div>

						{CONTACTS.map((c, idx) => {
							const rowP = springAt(frame, fps, s(0.24 + idx * 0.12), SNAPPY_SPRING);
							return (
								<div
									key={c.title}
									style={{
										display: 'flex',
										alignItems: 'center',
										gap: 20,
										padding: vertical ? '14px 18px' : '10px 16px',
										borderRadius: 22,
										background: '#F8FAFC',
										border: `1px solid ${C.line}`,
										transform: `translateX(${(1 - rowP) * 50}px)`,
										opacity: Math.min(1, rowP * 1.6),
									}}
								>
									<div
										style={{
											width: vertical ? 62 : 52,
											height: vertical ? 62 : 52,
											borderRadius: 16,
											background: c.bg,
											color: '#FFFFFF',
											display: 'flex',
											alignItems: 'center',
											justifyContent: 'center',
											fontSize: vertical ? 25 : 21,
											fontWeight: 800,
											flexShrink: 0,
										}}
									>
										{c.badge}
									</div>
									<div style={{minWidth: 0, flex: 1}}>
										<div style={{fontSize: vertical ? 26 : 22, fontWeight: 800, color: C.ink}}>
											{c.title}
										</div>
										<div
											style={{
												fontSize: vertical ? 23 : 20,
												fontWeight: 500,
												color: C.slate,
												whiteSpace: 'nowrap',
												overflow: 'hidden',
												textOverflow: 'ellipsis',
											}}
										>
											{c.sub}
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>

				{/* Centerpiece Wordmark: MUHAMMAD SATRIA with slanted floating blue D & A */}
				<div
					style={{
						display: 'flex',
						flexDirection: vertical ? 'column' : 'row',
						alignItems: 'center',
						justifyContent: 'center',
						gap: vertical ? 6 : 36,
						textAlign: 'center',
						marginTop: vertical ? 10 : 6,
					}}
				>
					<div
						style={{
							display: 'inline-flex',
							alignItems: 'baseline',
							fontSize: wordSize,
							fontWeight: 900,
							letterSpacing: '-0.045em',
							lineHeight: 0.96,
							color: '#09090B',
							transform: `translateY(${(1 - word1In) * 65}px)`,
							opacity: Math.min(1, word1In * 1.5),
						}}
					>
						<span>MUHAMMA</span>
						<span
							style={{
								display: 'inline-block',
								color: C.blue,
								transform: `translateY(${(1 - dSpring) * -130 - 18 + floatD}px) rotate(${(1 - dSpring) * -28 + 6}deg) scale(${0.5 + 0.5 * dSpring})`,
								filter: 'drop-shadow(0 16px 22px rgba(37,99,235,0.3))',
								marginLeft: 2,
							}}
						>
							D
						</span>
					</div>

					<div
						style={{
							display: 'inline-flex',
							alignItems: 'baseline',
							fontSize: wordSize,
							fontWeight: 900,
							letterSpacing: '-0.045em',
							lineHeight: 0.96,
							color: '#09090B',
							transform: `translateY(${(1 - word2In) * 65}px)`,
							opacity: Math.min(1, word2In * 1.5),
						}}
					>
						<span>SATRI</span>
						<span
							style={{
								display: 'inline-block',
								color: C.blue,
								transform: `translateY(${(1 - aSpring) * -130 - 16 + floatA}px) rotate(${(1 - aSpring) * 28 - 6}deg) scale(${0.5 + 0.5 * aSpring})`,
								filter: 'drop-shadow(0 16px 22px rgba(37,99,235,0.3))',
								marginLeft: 2,
							}}
						>
							A
						</span>
					</div>
				</div>

				{/* CTA URL Pill + Light Sweep + Waving Electro-Aero Bot Mascot */}
				<div
					style={{
						position: 'relative',
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						marginTop: vertical ? 24 : 18,
					}}
				>
					{/* Waving mascot perched above pill */}
					<div
						style={{
							marginBottom: -10,
							zIndex: 2,
							transform: `translateY(${(1 - mascotIn) * 45}px) scale(${mascotIn})`,
							opacity: Math.min(1, mascotIn * 1.6),
						}}
					>
						<Mascot size={vertical ? 88 : 78} wave={mascotWave} />
					</div>

					{/* URL Pill with glossy light sweep */}
					<div
						style={{
							position: 'relative',
							overflow: 'hidden',
							padding: vertical ? '26px 64px' : '22px 58px',
							borderRadius: 999,
							background: `linear-gradient(135deg, ${C.ink} 0%, #1E293B 100%)`,
							border: '2px solid rgba(96,165,250,0.55)',
							boxShadow: '0 24px 54px rgba(37,99,235,0.28), 0 8px 20px rgba(15,23,42,0.16)',
							display: 'flex',
							alignItems: 'center',
							gap: 18,
							transform: `translateY(${(1 - pillIn) * 50}px) scale(${0.86 + 0.14 * pillIn})`,
							opacity: Math.min(1, pillIn * 1.5),
						}}
					>
						<span
							style={{
								width: 16,
								height: 16,
								borderRadius: '50%',
								background: '#38BDF8',
								boxShadow: '0 0 16px #38BDF8',
							}}
						/>
						<span
							style={{
								fontSize: vertical ? 44 : 40,
								fontWeight: 800,
								color: '#FFFFFF',
								letterSpacing: '-0.015em',
							}}
						>
							muhammadsatria.web.app
						</span>
						<span style={{fontSize: vertical ? 36 : 34, fontWeight: 800, color: C.sky}}>↗</span>

						{/* Light sweep highlight */}
						<div
							style={{
								position: 'absolute',
								top: -40,
								bottom: -40,
								width: 190,
								left: `${sweep * 100}%`,
								transform: 'skewX(-24deg)',
								background:
									'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.45) 50%, rgba(255,255,255,0) 100%)',
								pointerEvents: 'none',
							}}
						/>
					</div>

					<div
						style={{
							marginTop: 18,
							fontSize: vertical ? 24 : 21,
							fontWeight: 600,
							color: C.slate,
							opacity: Math.min(1, pillIn),
						}}
					>
						© 2026 Muhammad Satria Putra Rismaya · Electrical Engineering & Automation
					</div>
				</div>
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
