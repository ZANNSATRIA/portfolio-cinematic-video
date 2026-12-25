import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {DarkBg, Drift, LightBg} from '../components/Backgrounds';
import {Cursor, PowerIcon} from '../components/Icons';
import {Navbar} from '../components/Navbar';
import {SNAPPY_SPRING, WHIP_EASE, ease, springAt} from '../lib/motion';
import {C, FONT, useLayout} from '../lib/theme';

const PROJECTS = [
	{
		badge: 'Course Project · Embedded & IoT',
		kicker: 'Telkom University · Purwokerto Campus',
		title: 'Tonara Smart Cane',
		desc: 'Smart assistive cane with GPS tracking, SOS emergency alert, and fall detection — custom PCB layout & IoT cloud telemetry.',
		date: 'Nov – Dec 2026',
		logo: 'site/logos/tonara-icon.png',
		logoBg: '#0F172A',
		pills: ['GPS + SOS Alert', 'Fall Detection', 'Custom PCB'],
	},
	{
		badge: 'Industrial Automation · PLC · HMI · SCADA',
		kicker: 'Telkom University · Purwokerto Campus',
		title: 'PLC Park Street Lighting Miniature',
		desc: 'Automated park street lighting built with Schneider PLC, Vijeo Designer HMI, and SCADA using PIR motion & LDR ambient sensors.',
		date: 'Dec 2026',
		logo: 'site/apps/plc.svg',
		logoBg: '#0F172A',
		pills: ['Schneider PLC', 'Vijeo HMI & SCADA', 'PIR + LDR'],
	},
	{
		badge: 'Research · Raspberry Pi & Web',
		kicker: 'Telkom University · Purwokerto Campus',
		title: 'Moist Track — 7-in-1 Corn Sensor',
		desc: 'Real-time agricultural monitoring system connecting a 7-in-1 soil sensor to Raspberry Pi and live web dashboard.',
		date: 'Sep 2026 – Present',
		logo: 'site/apps/raspberrypi.svg',
		logoBg: '#FFF1F2',
		pills: ['7-in-1 Soil Sensor', 'Raspberry Pi', 'Web Telemetry'],
	},
];

/** Scene 4 — Power Switch & Portfolio Reveal (00:16–00:22) */
export const Scene4: React.FC = () => {
	const {frame, fps, width, height, vertical, s} = useLayout();
	const drift = ease(frame, [0, s(6)], [0, 1], Easing.inOut(Easing.sin));

	// Giant "PR⏻JECT" geometry with exact known center (powerX, powerY) for the ⏻ button
	const wordFont = vertical ? 150 : 210;
	const iconSize = Math.round(wordFont * 0.84);
	// Offset slightly left of canvas midpoint because "PR" (2 chars) is narrower than "JECT" (4 chars)
	const powerX = Math.round(width / 2 - wordFont * 0.56);
	const powerY = Math.round(height / 2);

	const wordEnter = springAt(frame, fps, s(0.06), SNAPPY_SPRING);

	// Cursor travels smoothly to exact center of ⏻ and clicks at t = 1.18s
	const cursorMove = ease(frame, [s(0.32), s(1.08)], [0, 1]);
	const cursorStartX = powerX + (vertical ? 340 : 480);
	const cursorStartY = powerY + (vertical ? 420 : 340);
	const cursorX = cursorStartX + (powerX - cursorStartX) * cursorMove;
	const cursorY = cursorStartY + (powerY - cursorStartY) * cursorMove;

	const pressDown = ease(frame, [s(1.08), s(1.18)], [0, 1], WHIP_EASE);
	const pressUp = ease(frame, [s(1.18), s(1.34)], [0, 1]);
	const pressAmt = pressDown * (1 - pressUp);
	const powerScale = 1 - 0.16 * pressAmt;
	const powerGlow = 18 + 38 * ease(frame, [s(0.95), s(1.22)], [0, 1]);

	// Expanding circular clip-path wipe from (powerX, powerY): Dark Mode -> Light Mode
	const maxRadius = Math.hypot(Math.max(powerX, width - powerX), Math.max(powerY, height - powerY)) * 1.08;
	const wipeProgress = ease(frame, [s(1.18), s(1.92)], [0, 1], WHIP_EASE);
	const wipeRadius = wipeProgress * maxRadius;

	// Light mode UI animations after wipe begins
	const navIn = springAt(frame, fps, s(1.38), SNAPPY_SPRING);
	const headIn = springAt(frame, fps, s(1.48), SNAPPY_SPRING);
	// Carousel slides from card 0 spotlight toward card 1 spotlight with parallax depth
	const slideShift = ease(frame, [s(3.25), s(4.15)], [0, 1], WHIP_EASE);

	const cardW = vertical ? 860 : 720;
	const cardGap = vertical ? 56 : 64;
	const navScale = vertical ? 1.26 : 1.14;

	return (
		<AbsoluteFill style={{fontFamily: FONT, overflow: 'hidden', background: C.dark}}>
			{/* LAYER 1: DARK MODE PORTAL ("PR⏻JECT") */}
			<Drift progress={drift}>
				<DarkBg glowX={`${(powerX / width) * 100}%`} glowY="50%" glow={0.44} seed={6.1} />
				<AbsoluteFill>
					{/* Shockwave ring on click */}
					{frame >= s(1.14) && (
						<div
							style={{
								position: 'absolute',
								left: powerX,
								top: powerY,
								width: 140 + wipeProgress * 520,
								height: 140 + wipeProgress * 520,
								borderRadius: '50%',
								border: `3px solid rgba(96,165,250,${1 - wipeProgress})`,
								transform: 'translate(-50%, -50%)',
							}}
						/>
					)}

					<div
						style={{
							position: 'absolute',
							inset: 0,
							transform: `scale(${0.86 + 0.14 * wordEnter})`,
							opacity: Math.min(1, wordEnter * 1.5),
						}}
					>
						{/* "PR" right-aligned to left edge of ⏻ */}
						<div
							style={{
								position: 'absolute',
								right: width - powerX + iconSize * 0.54,
								top: powerY,
								transform: 'translateY(-52%)',
								fontSize: wordFont,
								fontWeight: 900,
								letterSpacing: '-0.045em',
								color: '#FFFFFF',
								lineHeight: 1,
							}}
						>
							PR
						</div>

						{/* Power icon ⏻ centered strictly at (powerX, powerY) */}
						<div
							style={{
								position: 'absolute',
								left: powerX,
								top: powerY,
								transform: `translate(-50%, -50%) scale(${powerScale})`,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
							}}
						>
							<PowerIcon size={iconSize} color={C.blue} glow={powerGlow} />
						</div>

						{/* "JECT" left-aligned to right edge of ⏻ */}
						<div
							style={{
								position: 'absolute',
								left: powerX + iconSize * 0.54,
								top: powerY,
								transform: 'translateY(-52%)',
								fontSize: wordFont,
								fontWeight: 900,
								letterSpacing: '-0.045em',
								color: '#FFFFFF',
								lineHeight: 1,
							}}
						>
							JECT
						</div>
					</div>
				</AbsoluteFill>
			</Drift>

			{/* Vector Cursor pressing ⏻ */}
			{wipeProgress < 0.45 && (
				<div
					style={{
						position: 'absolute',
						left: cursorX,
						top: cursorY,
						transform: `translate(-6px, -4px) scale(${1 - 0.15 * pressAmt})`,
						opacity: ease(frame, [s(0.24), s(0.45)], [0, 1]) * (1 - wipeProgress * 2.2),
						pointerEvents: 'none',
					}}
				>
					<Cursor size={vertical ? 66 : 62} />
				</div>
			)}

			{/* LAYER 2: LIGHT MODE PORTFOLIO REVEAL (Circular Clip-Path Wipe) */}
			{wipeProgress > 0.001 && (
				<AbsoluteFill
					style={{
						clipPath: `circle(${wipeRadius.toFixed(1)}px at ${powerX}px ${powerY}px)`,
						background: C.light,
					}}
				>
					<Drift progress={drift}>
						<LightBg seed={7.5} />
					</Drift>

					{/* Light Mode Floating Pill Navbar — Portfolio tab active */}
					<div
						style={{
							position: 'absolute',
							top: vertical ? 118 : 58,
							left: '50%',
							transform: `translate(-50%, ${(1 - navIn) * -140}px) scale(${navScale})`,
							transformOrigin: '50% 0%',
						}}
					>
						<Navbar theme="light" active={2} mascotHop={ease(frame, [s(1.4), s(2.0)], [0, 1])} />
					</div>

					{/* Section Title + Authentic 3-Tab Switcher Card */}
					<div
						style={{
							position: 'absolute',
							top: vertical ? 310 : 210,
							left: 0,
							right: 0,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							transform: `translateY(${(1 - headIn) * 50}px)`,
							opacity: Math.min(1, headIn * 1.4),
						}}
					>
						<div
							style={{
								fontSize: vertical ? 88 : 74,
								fontWeight: 900,
								color: C.ink,
								letterSpacing: '-0.035em',
							}}
						>
							Portfolio
						</div>

						<div
							style={{
								marginTop: vertical ? 28 : 20,
								width: vertical ? 900 : 820,
								height: vertical ? 108 : 92,
								borderRadius: 30,
								background: '#FFFFFF',
								border: `1.5px solid ${C.line}`,
								boxShadow: '0 18px 44px rgba(15,23,42,0.07)',
								padding: 10,
								boxSizing: 'border-box',
								display: 'flex',
								gap: 10,
							}}
						>
							{[
								{label: 'Projects', icon: '</>', active: true},
								{label: 'Certificates', icon: '★', active: false},
								{label: 'Leadership', icon: '♛', active: false},
							].map((tab) => (
								<div
									key={tab.label}
									style={{
										flex: 1,
										borderRadius: 22,
										background: tab.active ? C.blue : 'transparent',
										color: tab.active ? '#FFFFFF' : C.slate,
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										gap: 12,
										fontSize: vertical ? 30 : 27,
										fontWeight: 700,
										boxShadow: tab.active ? '0 10px 26px rgba(37,99,235,0.32)' : undefined,
									}}
								>
									<span style={{fontWeight: 800, opacity: tab.active ? 1 : 0.75}}>{tab.icon}</span>
									<span>{tab.label}</span>
								</div>
							))}
						</div>
					</div>

					{/* Parallax Project Carousel */}
					<div
						style={{
							position: 'absolute',
							top: vertical ? 660 : 455,
							left: 0,
							right: 0,
							height: vertical ? 980 : 540,
							perspective: 1200,
						}}
					>
						{PROJECTS.map((proj, idx) => {
							const cardIn = springAt(frame, fps, s(1.62 + idx * 0.16), SNAPPY_SPRING);
							// Relative slot: idx 0 starts at 0 and moves to -1; idx 1 starts at +1 and moves to 0
							const rel = idx - slideShift;
							const focus = Math.max(0, 1 - Math.abs(rel));
							const baseCenterX = vertical
								? width / 2 + rel * (cardW + cardGap)
								: width / 2 + (idx === 0 ? -395 : idx === 1 ? 395 : 1190) - slideShift * 120;
							const depthScale = vertical ? 0.9 + 0.1 * focus : 0.94 + 0.06 * (idx < 2 ? 1 : 0.5);
							const parallaxY = (1 - cardIn) * 140 + (vertical ? Math.abs(rel) * 26 : 0);
							const highlight = vertical ? focus : idx === 0 ? 1 - slideShift * 0.55 : idx === 1 ? 0.45 + slideShift * 0.55 : 0.2;

							return (
								<div
									key={proj.title}
									style={{
										position: 'absolute',
										left: baseCenterX - cardW / 2,
										top: vertical ? 40 : 16,
										width: cardW,
										borderRadius: 38,
										background: '#FFFFFF',
										padding: vertical ? 36 : 32,
										boxSizing: 'border-box',
										border: `2px solid ${highlight > 0.65 ? 'rgba(37,99,235,0.45)' : C.line}`,
										boxShadow:
											highlight > 0.65
												? '0 32px 70px rgba(37,99,235,0.16), 0 12px 28px rgba(15,23,42,0.06)'
												: '0 22px 48px rgba(15,23,42,0.07)',
										transform: `translateY(${parallaxY}px) scale(${depthScale * (0.9 + 0.1 * cardIn)})`,
										opacity: Math.min(1, cardIn * 1.4) * (vertical ? 0.45 + 0.55 * focus : idx < 2 ? 1 : 0.5),
									}}
								>
									{/* Inner subtle panel matching site card */}
									<div
										style={{
											borderRadius: 28,
											background: '#F8FAFC',
											border: `1.5px solid ${C.line}`,
											padding: vertical ? '36px 36px' : '28px 32px',
											display: 'flex',
											flexDirection: 'column',
											gap: vertical ? 24 : 16,
										}}
									>
										{/* Top row: Logo + Category Pill */}
										<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18}}>
											<div
												style={{
													width: vertical ? 104 : 84,
													height: vertical ? 104 : 84,
													borderRadius: 24,
													background: proj.logoBg,
													display: 'flex',
													alignItems: 'center',
													justifyContent: 'center',
													boxShadow: '0 10px 24px rgba(15,23,42,0.14)',
													flexShrink: 0,
												}}
											>
												<Img
													src={staticFile(proj.logo)}
													style={{width: vertical ? 68 : 56, height: vertical ? 68 : 56, objectFit: 'contain'}}
												/>
											</div>
											<div
												style={{
													padding: vertical ? '14px 24px' : '11px 20px',
													borderRadius: 999,
													background: C.blueTint,
													border: '1.5px solid rgba(37,99,235,0.22)',
													color: C.blueDeep,
													fontSize: vertical ? 24 : 21,
													fontWeight: 700,
													textAlign: 'right',
												}}
											>
												{proj.badge}
											</div>
										</div>

										{/* Kicker + Title + Description (parallax micro-offset) */}
										<div style={{transform: `translateX(${rel * -16}px)`}}>
											<div style={{fontSize: vertical ? 25 : 21, fontWeight: 700, color: C.blue}}>
												{proj.kicker}
											</div>
											<div
												style={{
													fontSize: vertical ? 50 : 40,
													fontWeight: 800,
													color: C.ink,
													letterSpacing: '-0.025em',
													lineHeight: 1.12,
													marginTop: 8,
												}}
											>
												{proj.title}
											</div>
											<div
												style={{
													fontSize: vertical ? 29 : 23,
													fontWeight: 500,
													color: C.slate,
													lineHeight: 1.42,
													marginTop: 12,
												}}
											>
												{proj.desc}
											</div>
										</div>

										{/* Tech metric chips */}
										<div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
											{proj.pills.map((pill) => (
												<span
													key={pill}
													style={{
														padding: vertical ? '10px 20px' : '8px 16px',
														borderRadius: 999,
														background: '#FFFFFF',
														border: `1.5px solid ${C.line}`,
														color: C.ink,
														fontSize: vertical ? 23 : 19,
														fontWeight: 600,
													}}
												>
													{pill}
												</span>
											))}
										</div>

										{/* Footer row */}
										<div
											style={{
												borderTop: `1.5px solid ${C.line}`,
												paddingTop: vertical ? 20 : 14,
												display: 'flex',
												alignItems: 'center',
												justifyContent: 'space-between',
												fontSize: vertical ? 26 : 22,
												fontWeight: 700,
											}}
										>
											<span style={{color: C.slate}}>{proj.date}</span>
											<span style={{color: C.blue}}>Details →</span>
										</div>
									</div>
								</div>
							);
						})}

						{/* Clean Carousel Indicator Dots + Nav Arrows below cards (zero text overlap) */}
						<div
							style={{
								position: 'absolute',
								bottom: vertical ? 20 : -8,
								left: '50%',
								transform: 'translateX(-50%)',
								display: 'flex',
								alignItems: 'center',
								gap: 22,
							}}
						>
							<div
								style={{
									width: 58,
									height: 58,
									borderRadius: '50%',
									background: C.blue,
									color: '#fff',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontSize: 30,
									fontWeight: 800,
									boxShadow: '0 10px 24px rgba(37,99,235,0.35)',
								}}
							>
								‹
							</div>
							<div style={{display: 'flex', gap: 10}}>
								{[0, 1, 2].map((d) => {
									const activeDot = vertical ? Math.round(slideShift) === d : d < 2;
									return (
										<div
											key={d}
											style={{
												width: activeDot ? 36 : 14,
												height: 14,
												borderRadius: 999,
												background: activeDot ? C.blue : '#CBD5E1',
											}}
										/>
									);
								})}
							</div>
							<div
								style={{
									width: 58,
									height: 58,
									borderRadius: '50%',
									background: C.blue,
									color: '#fff',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontSize: 30,
									fontWeight: 800,
									boxShadow: '0 10px 24px rgba(37,99,235,0.35)',
								}}
							>
								›
							</div>
						</div>
					</div>
				</AbsoluteFill>
			)}
		</AbsoluteFill>
	);
};
