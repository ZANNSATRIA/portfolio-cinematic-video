import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ExtrudedTitle, HudTag, KineticMask} from '../components/ExtrudedTitle';
import {CORE_SKILLS, TOOLS} from '../data/portfolioData';
import {EASE_EXPO_OUT, FONT_DISPLAY, FONT_SANS, easeRange, useGsapChoreography} from '../lib/gsapMotion';

/** Scene 05 — Skills, Tools & Engineering Telemetry (00:26.5 – 00:31.5) */
export const Scene05Skills: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps; // local 0..5.0s

	const anim = useGsapChoreography(
		{
			headIn: 0,
			meterRamp: 0,
			sweepX: -30,
			exitZoom: 0,
		},
		(tl, s) => {
			tl.to(s, {headIn: 1, duration: 0.75, ease: 'power4.out'}, 0.1)
				.to(s, {meterRamp: 1, duration: 1.5, ease: 'expo.out'}, 0.65)
				.to(s, {sweepX: 140, duration: 1.4, ease: 'power2.inOut'}, 1.65)
				.to(s, {exitZoom: 1, duration: 0.42, ease: 'expo.in'}, 4.58);
		},
		t,
	);

	// Live animated 50 Hz oscilloscope waveform
	const oscPts: string[] = [];
	for (let i = 0; i <= 40; i++) {
		const x = i * 4.5;
		const y = 24 - Math.sin(i * 0.42 + t * 11) * 14;
		oscPts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
	}

	const blur = anim.exitZoom * 14;

	return (
		<AbsoluteFill
			style={{
				fontFamily: FONT_SANS,
				perspective: 1500,
				transform: `scale(${1 + anim.exitZoom * 0.25})`,
				opacity: 1 - anim.exitZoom,
				filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
			}}
		>
			{/* LEFT COLUMN: Anchored over/below the Three.js 3D Polyhedral Core */}
			<div
				style={{
					position: 'absolute',
					left: 84,
					top: 86,
					width: 580,
					display: 'flex',
					flexDirection: 'column',
					gap: 14,
				}}
			>
				<div style={{opacity: anim.headIn}}>
					<HudTag label="04  //  SKILLS & TECHNICAL STACK" />
				</div>
				<KineticMask progress={anim.headIn}>
					<ExtrudedTitle text="SKILLS &" fontSize={68} depth={7} />
				</KineticMask>
				<KineticMask progress={anim.headIn}>
					<ExtrudedTitle text="EXPERTISE" fontSize={68} depth={7} accent="#38BDF8" style={{color: '#93C5FD'}} />
				</KineticMask>
			</div>

			{/* Bottom-Left Core Engineering Domains (Authentic site keywords) */}
			<div
				style={{
					position: 'absolute',
					left: 84,
					bottom: 84,
					width: 580,
					display: 'flex',
					flexWrap: 'wrap',
					gap: 10,
				}}
			>
				{CORE_SKILLS.map((sk, idx) => {
					const p = easeRange(t, [0.45 + idx * 0.08, 1.05 + idx * 0.08], [0, 1], EASE_EXPO_OUT);
					return (
						<div
							key={sk}
							style={{
								padding: '10px 18px',
								borderRadius: 999,
								background: 'rgba(15, 23, 42, 0.82)',
								border: '1px solid rgba(56, 189, 248, 0.36)',
								color: '#E0F2FE',
								fontSize: 16,
								fontWeight: 700,
								backdropFilter: 'blur(10px)',
								transform: `translateY(${(1 - p) * 26}px)`,
								opacity: p,
							}}
						>
							{sk}
						</div>
					);
				})}
			</div>

			{/* RIGHT 2/3: 3D Curved Perspective Wall of All 12 Authentic Tools + Live Electrical Instruments */}
			<div
				style={{
					position: 'absolute',
					left: 710,
					right: 78,
					top: 112,
					bottom: 84,
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					transform: `rotateY(-8deg) translateZ(20px)`,
					transformStyle: 'preserve-3d',
				}}
			>
				{/* 4×3 Diagonal Wave 3D Tool Matrix */}
				<div
					style={{
						position: 'relative',
						display: 'grid',
						gridTemplateColumns: 'repeat(4, 1fr)',
						gap: 20,
						overflow: 'hidden',
						padding: 6,
					}}
				>
					{TOOLS.map((tool, idx) => {
						const row = Math.floor(idx / 4);
						const col = idx % 4;
						const diag = row + col;
						const pop = easeRange(t, [0.18 + diag * 0.09, 0.78 + diag * 0.09], [0, 1], EASE_EXPO_OUT);
						return (
							<div
								key={tool.name}
								style={{
									height: 196,
									borderRadius: 26,
									background: 'linear-gradient(150deg, rgba(15,23,42,0.9), rgba(15,23,42,0.7))',
									border: '1.5px solid rgba(96,165,250,0.3)',
									boxShadow: `0 24px 44px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12)`,
									backdropFilter: 'blur(14px)',
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
									justifyContent: 'center',
									gap: 14,
									position: 'relative',
									overflow: 'hidden',
									transform: `translateY(${(1 - pop) * 70}px) translateZ(${(pop - 1) * 120}px) scale(${0.75 + 0.25 * pop})`,
									opacity: pop,
								}}
							>
								<div
									style={{
										position: 'absolute',
										inset: 0,
										background: `radial-gradient(circle at 50% 38%, ${tool.glow}38, transparent 70%)`,
									}}
								/>
								<Img
									src={staticFile(tool.icon)}
									style={{width: 80, height: 80, objectFit: 'contain', position: 'relative'}}
								/>
								<div style={{fontSize: 20, fontWeight: 800, color: '#F1F5F9', position: 'relative'}}>
									{tool.name}
								</div>
							</div>
						);
					})}

					{/* Sweeping specular Cinema 4D highlight beam across the 12-tool wall */}
					<div
						style={{
							position: 'absolute',
							top: -40,
							bottom: -40,
							width: 200,
							left: `${anim.sweepX}%`,
							transform: 'skewX(-22deg)',
							background:
								'linear-gradient(90deg, rgba(56,189,248,0) 0%, rgba(186,230,253,0.22) 50%, rgba(56,189,248,0) 100%)',
							pointerEvents: 'none',
						}}
					/>
				</div>

				{/* Live Electrical Engineering Telemetry Strip (Multimeter, Oscilloscope, DC Supply, Clamp Meter) */}
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(4, 1fr)',
						gap: 18,
					}}
				>
					{[
						{label: 'MULTIMETER', val: `${(220.4 * anim.meterRamp).toFixed(1)} V`, sub: 'AC Mains Calibration'},
						{label: 'OSCILLOSCOPE', val: '50 Hz', sub: 'Live Sine Wave', isOsc: true},
						{label: 'DC POWER SUPPLY', val: `${(24.0 * anim.meterRamp).toFixed(1)} V`, sub: 'Industrial PLC Rail'},
						{label: 'CLAMP METER', val: `${(12.6 * anim.meterRamp).toFixed(1)} A`, sub: 'Phase Load Audit'},
					].map((inst, idx) => {
						const p = easeRange(t, [0.75 + idx * 0.1, 1.35 + idx * 0.1], [0, 1], EASE_EXPO_OUT);
						return (
							<div
								key={inst.label}
								style={{
									padding: '18px 20px',
									borderRadius: 22,
									background: 'rgba(15, 23, 42, 0.86)',
									border: '1px solid rgba(56, 189, 248, 0.36)',
									boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
									transform: `translateY(${(1 - p) * 40}px)`,
									opacity: p,
								}}
							>
								<div style={{fontSize: 12, fontWeight: 700, letterSpacing: '0.16em', color: '#94A3B8'}}>
									{inst.label}
								</div>
								{inst.isOsc ? (
									<svg width="180" height="46" viewBox="0 0 180 46" fill="none" style={{marginTop: 4}}>
										<line x1="0" y1="24" x2="180" y2="24" stroke="rgba(148,163,184,0.22)" strokeWidth="1" />
										<path d={oscPts.join(' ')} stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" style={{filter: 'drop-shadow(0 0 5px #38BDF8)'}} />
									</svg>
								) : (
									<div
										style={{
											fontFamily: FONT_DISPLAY,
											fontSize: 34,
											fontWeight: 700,
											color: '#38BDF8',
											marginTop: 6,
											fontVariantNumeric: 'tabular-nums',
											textShadow: '0 0 18px rgba(56,189,248,0.45)',
										}}
									>
										{inst.val}
									</div>
								)}
								<div style={{fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginTop: 4}}>{inst.sub}</div>
							</div>
						);
					})}
				</div>
			</div>
		</AbsoluteFill>
	);
};
