import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ExtrudedTitle, HudTag} from '../components/ExtrudedTitle';
import {IDENTITY, INDUSTRY_EXPERIENCE} from '../data/portfolioData';
import {EASE_EXPO_OUT, EASE_WHIP, FONT_DISPLAY, FONT_SANS, easeRange, useGsapChoreography} from '../lib/gsapMotion';

const KINETIC_BEATS = [
	{start: 0.0, end: 0.78, kicker: 'DOMAIN 01 // AVIATION & ELECTRICAL', main: 'POWER SYSTEMS', sub: '& AIRCRAFT MRO'},
	{start: 0.78, end: 1.56, kicker: 'DOMAIN 02 // CONTROL ENGINEERING', main: 'INDUSTRIAL', sub: 'PLC · SCADA · HMI'},
	{start: 1.56, end: 2.34, kicker: 'DOMAIN 03 // HARDWARE & TELEMETRY', main: 'EMBEDDED & IoT', sub: 'CUSTOM PCB SYSTEMS'},
];

/** Scene 03 — Professional Profile: Kinetic Typography + 3D Rack-Focus Field Track Record (00:11.5 – 00:17.5) */
export const Scene03Profile: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;

	const anim = useGsapChoreography(
		{
			cardsIn: 0,
			focusIdx: 0,
			statsProgress: 0,
			exitRoll: 0,
		},
		(tl, s) => {
			tl.to(s, {cardsIn: 1, duration: 0.85, ease: 'power4.out'}, 2.28)
				.to(s, {focusIdx: 1, duration: 0.65, ease: 'expo.inOut'}, 3.45)
				.to(s, {focusIdx: 2, duration: 0.65, ease: 'expo.inOut'}, 4.55)
				.to(s, {statsProgress: 1, duration: 1.35, ease: 'power3.out'}, 2.45)
				.to(s, {exitRoll: 1, duration: 0.42, ease: 'expo.in'}, 5.56);
		},
		t,
	);

	const inKinetic = t < 2.36;
	const exitBlur = anim.exitRoll * 14;

	return (
		<AbsoluteFill
			style={{
				fontFamily: FONT_SANS,
				perspective: 1400,
				transform: `scale(${1 + anim.exitRoll * 0.25}) rotateZ(${anim.exitRoll * -4}deg)`,
				opacity: 1 - anim.exitRoll,
				filter: exitBlur > 0.2 ? `blur(${exitBlur.toFixed(1)}px)` : undefined,
			}}
		>
			{/* ACT 3A: Rapid After Effects 3D Kinetic Typography Slam Cuts (0.0 – 2.34s) */}
			{inKinetic &&
				KINETIC_BEATS.map((b) => {
					if (t < b.start || t >= b.end) return null;
					const lt = t - b.start;
					const dur = b.end - b.start;
					const enter = easeRange(lt, [0, 0.24], [0, 1], EASE_EXPO_OUT);
					const leave = easeRange(lt, [dur - 0.16, dur], [0, 1], EASE_WHIP);
					const mBlur = (1 - enter) * 14 + leave * 16;
					const z = (1 - enter) * -520 + leave * 380;

					return (
						<AbsoluteFill
							key={b.main}
							style={{
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								justifyContent: 'center',
								gap: 16,
								transform: `translateZ(${z.toFixed(1)}px) rotateX(${((1 - enter) * 14).toFixed(1)}deg)`,
								opacity: Math.min(1, enter * 2) * (1 - leave),
								filter: mBlur > 0.3 ? `blur(${mBlur.toFixed(1)}px)` : undefined,
							}}
						>
							<HudTag label={b.kicker} />
							<ExtrudedTitle text={b.main} fontSize={134} depth={14} tiltX={4} />
							<div
								style={{
									fontFamily: FONT_DISPLAY,
									fontSize: 54,
									fontWeight: 700,
									letterSpacing: '0.2em',
									color: '#38BDF8',
									textShadow: '0 0 36px rgba(56,189,248,0.75)',
								}}
							>
								{b.sub}
							</div>
						</AbsoluteFill>
					);
				})}

			{/* ACT 3B: 3D Parallax Rack-Focus Field Experience Monoliths (2.28 – 6.0s) */}
			{t >= 2.24 && (
				<AbsoluteFill>
					<div
						style={{
							position: 'absolute',
							top: 86,
							left: 0,
							right: 0,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							gap: 10,
							opacity: anim.cardsIn,
							transform: `translateY(${(1 - anim.cardsIn) * -36}px)`,
						}}
					>
						<HudTag label="02  //  PROFESSIONAL PROFILE & FIELD CREDENTIALS" />
						<ExtrudedTitle text="FIELD-PROVEN ENGINEERING" fontSize={64} depth={7} />
					</div>

					{/* 3D Depth-of-Field Cards with Sequential Camera Rack Focus */}
					<div
						style={{
							position: 'absolute',
							top: 280,
							left: 72,
							right: 72,
							height: 540,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 38,
							perspective: 1400,
						}}
					>
						{INDUSTRY_EXPERIENCE.map((item, idx) => {
							const dist = Math.abs(anim.focusIdx - idx);
							const focusAmt = Math.max(0, 1 - dist);
							const dofBlur = (1 - focusAmt) * 2.8;
							const zPush = -120 + focusAmt * 180;
							const rotY = (idx - 1) * -14 * (1 - focusAmt * 0.45);
							const cardEnter = easeRange(t, [2.28 + idx * 0.14, 2.95 + idx * 0.14], [0, 1], EASE_EXPO_OUT);

							return (
								<div
									key={item.org}
									style={{
										width: 550,
										height: 460,
										borderRadius: 30,
										padding: '34px 34px',
										boxSizing: 'border-box',
										background:
											focusAmt > 0.5
												? 'linear-gradient(150deg, rgba(15,23,42,0.92), rgba(30,58,138,0.52))'
												: 'linear-gradient(150deg, rgba(15,23,42,0.78), rgba(15,23,42,0.68))',
										border: `2px solid rgba(56,189,248,${(0.2 + focusAmt * 0.72).toFixed(2)})`,
										boxShadow: `0 34px 70px rgba(0,0,0,0.68), 0 0 ${(58 * focusAmt).toFixed(0)}px rgba(37,99,235,${(0.58 * focusAmt).toFixed(2)})`,
										backdropFilter: 'blur(14px)',
										transform: `translateY(${(1 - cardEnter) * 160}px) translateZ(${zPush.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${(0.92 + focusAmt * 0.08).toFixed(3)})`,
										opacity: cardEnter * (0.64 + focusAmt * 0.36),
										filter: dofBlur > 0.25 ? `blur(${dofBlur.toFixed(1)}px)` : undefined,
										display: 'flex',
										flexDirection: 'column',
										justifyContent: 'space-between',
										position: 'relative',
										overflow: 'hidden',
									}}
								>
									{/* Luminous active focus bar */}
									<div
										style={{
											position: 'absolute',
											top: 0,
											left: 0,
											right: 0,
											height: 5,
											background: `linear-gradient(90deg, #2563EB, ${item.accent})`,
											opacity: 0.25 + focusAmt * 0.75,
										}}
									/>

									<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
										<div
											style={{
												width: 88,
												height: 88,
												borderRadius: 22,
												background: '#FFFFFF',
												display: 'flex',
												alignItems: 'center',
												justifyContent: 'center',
												boxShadow: '0 12px 28px rgba(0,0,0,0.4)',
											}}
										>
											<Img src={staticFile(item.logo)} style={{width: 66, height: 66, objectFit: 'contain'}} />
										</div>
										<div
											style={{
												fontFamily: FONT_DISPLAY,
												fontSize: 48,
												fontWeight: 700,
												color: `rgba(56,189,248,${(0.25 + focusAmt * 0.7).toFixed(2)})`,
											}}
										>
											{item.code}
										</div>
									</div>

									<div>
										<div style={{fontSize: 15, fontWeight: 700, letterSpacing: '0.14em', color: '#38BDF8'}}>
											{item.role.toUpperCase()}
										</div>
										<div style={{fontSize: 38, fontWeight: 900, color: '#F8FAFC', marginTop: 6, letterSpacing: '-0.025em'}}>
											{item.org}
										</div>
										<div style={{fontSize: 22, fontWeight: 700, color: '#BAE6FD', marginTop: 10, lineHeight: 1.25}}>
											{item.headline}
										</div>
										<div style={{fontSize: 17, fontWeight: 500, color: '#CBD5E1', marginTop: 10, lineHeight: 1.42}}>
											{item.detail}
										</div>
									</div>

									<div style={{display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, fontWeight: 700, color: '#93C5FD', letterSpacing: '0.12em'}}>
										<span style={{width: 8, height: 8, borderRadius: '50%', background: focusAmt > 0.5 ? '#38BDF8' : '#475569'}} />
										<span>{focusAmt > 0.5 ? 'ACTIVE FOCUS // VERIFIED TRACK RECORD' : 'VERIFIED FIELD EXPERIENCE'}</span>
									</div>
								</div>
							);
						})}
					</div>

					{/* Verified Portfolio Metrics Strip (GSAP Animated Counters) */}
					<div
						style={{
							position: 'absolute',
							bottom: 74,
							left: 140,
							right: 140,
							display: 'grid',
							gridTemplateColumns: 'repeat(4, 1fr)',
							gap: 24,
							opacity: anim.cardsIn,
							transform: `translateY(${(1 - anim.cardsIn) * 40}px)`,
						}}
					>
						{IDENTITY.stats.map((st) => (
							<div
								key={st.label}
								style={{
									padding: '18px 26px',
									borderRadius: 20,
									background: 'rgba(15, 23, 42, 0.78)',
									border: '1px solid rgba(96, 165, 250, 0.28)',
									backdropFilter: 'blur(12px)',
									display: 'flex',
									alignItems: 'baseline',
									justifyContent: 'center',
									gap: 14,
								}}
							>
								<span
									style={{
										fontFamily: FONT_DISPLAY,
										fontSize: 44,
										fontWeight: 700,
										color: '#38BDF8',
										fontVariantNumeric: 'tabular-nums',
									}}
								>
									{Math.round(st.value * anim.statsProgress)}
								</span>
								<span style={{fontSize: 18, fontWeight: 700, color: '#E2E8F0', letterSpacing: '0.04em'}}>
									{st.label}
								</span>
							</div>
						))}
					</div>
				</AbsoluteFill>
			)}
		</AbsoluteFill>
	);
};
