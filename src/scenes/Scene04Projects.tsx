import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ExtrudedTitle, HudTag} from '../components/ExtrudedTitle';
import {PROJECTS} from '../data/portfolioData';
import {EASE_EXPO_OUT, EASE_WHIP, FONT_DISPLAY, FONT_SANS, easeRange} from '../lib/gsapMotion';

/** Scene 04 — 3D Camera Orbit Project Showcase (00:17.5 – 00:26.5, 3 Acts × 3.0s) */
export const Scene04Projects: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps; // local 0..9.0s

	const act = t < 3.0 ? 0 : t < 6.0 ? 1 : 2;
	const lt = t - act * 3.0; // local 0..3.0s inside each act
	const enter = easeRange(lt, [0.02, 0.58], [0, 1], EASE_EXPO_OUT);
	const leave = easeRange(lt, [2.62, 2.98], [0, 1], EASE_WHIP);
	const blur = (1 - enter) * 10 + leave * 12;

	// Live Fall-Detection Accelerometer Waveform for Act 4A (Tonara)
	const accelPts: string[] = [];
	for (let i = 0; i <= 48; i++) {
		const x = i * 10;
		const spike = Math.exp(-Math.pow((i - 28) / 3.2, 2)) * 28 * Math.sin(i * 1.4 + lt * 8);
		const base = Math.sin(i * 0.45 + lt * 9) * 5;
		accelPts.push(`${i === 0 ? 'M' : 'L'}${x} ${(34 - base - spike).toFixed(1)}`);
	}

	// Live PLC SCADA state synced with Three.js 3D park lamps in Act 4B
	const plcStage = lt < 0.9 ? 'DUSK · 1 LAMP ON' : lt < 1.8 ? 'NIGHT · ALL DIM (30%)' : 'PIR MOTION · BRIGHT 100%';
	const plcBrightness = lt < 0.9 ? 35 : lt < 1.8 ? 30 : 100;

	return (
		<AbsoluteFill
			style={{
				fontFamily: FONT_SANS,
				perspective: 1500,
				opacity: Math.min(1, enter * 1.8) * (1 - leave),
				filter: blur > 0.25 ? `blur(${blur.toFixed(1)}px)` : undefined,
			}}
		>
			{/* Top persistent Project Showcase indicator */}
			<div
				style={{
					position: 'absolute',
					top: 72,
					left: 88,
					right: 88,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
				}}
			>
				<HudTag label={`03  //  PROJECT SHOWCASE  ·  0${act + 1} / 03`} />
				<div style={{display: 'flex', gap: 10}}>
					{[0, 1, 2].map((i) => (
						<div
							key={i}
							style={{
								width: i === act ? 48 : 16,
								height: 6,
								borderRadius: 999,
								background: i === act ? '#38BDF8' : 'rgba(148,163,184,0.32)',
								boxShadow: i === act ? '0 0 14px #38BDF8' : undefined,
							}}
						/>
					))}
				</div>
			</div>

			{/* ================================================================ */}
			{/* ACT 4A (0..3s): TONARA SMART CANE — 3D PCB ORBIT + HUD OVERLAY    */}
			{/* ================================================================ */}
			{act === 0 && (
				<>
					{/* Floating 3D HUD Callout Annotations anchored over the left 3D PCB */}
					<div
						style={{
							position: 'absolute',
							left: 96,
							bottom: 112,
							display: 'flex',
							gap: 14,
							transform: `translateY(${(1 - enter) * 40}px)`,
						}}
					>
						{['3D CUSTOM PCB', 'GPS + SOS TRACKING', 'FALL DETECTION IMU'].map((chip) => (
							<div
								key={chip}
								style={{
									padding: '10px 18px',
									borderRadius: 12,
									background: 'rgba(7, 11, 20, 0.78)',
									border: '1px solid rgba(56, 189, 248, 0.4)',
									color: '#BAE6FD',
									fontSize: 14,
									fontWeight: 700,
									letterSpacing: '0.12em',
									backdropFilter: 'blur(10px)',
								}}
							>
								● {chip}
							</div>
						))}
					</div>

					{/* Right Floating 3D Glass Technical Brief */}
					<div
						style={{
							position: 'absolute',
							right: 88,
							top: 162,
							width: 820,
							padding: '38px 40px',
							borderRadius: 34,
							background: 'linear-gradient(150deg, rgba(15,23,42,0.88), rgba(15,23,42,0.68))',
							border: '1.5px solid rgba(56,189,248,0.45)',
							backdropFilter: 'blur(16px)',
							boxShadow: '0 36px 80px rgba(0,0,0,0.68), 0 0 50px rgba(37,99,235,0.28)',
							transform: `translateX(${(1 - enter) * 140}px) rotateY(${(-9 + lt * 1.2).toFixed(2)}deg)`,
							display: 'flex',
							flexDirection: 'column',
							gap: 22,
						}}
					>
						<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
							<div style={{display: 'flex', alignItems: 'center', gap: 18}}>
								<div
									style={{
										width: 78,
										height: 78,
										borderRadius: 20,
										background: '#0F172A',
										border: '1px solid rgba(96,165,250,0.45)',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
									}}
								>
									<Img src={staticFile(PROJECTS.tonara.logo)} style={{width: 58, height: 58, objectFit: 'contain'}} />
								</div>
								<div>
									<div style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#38BDF8'}}>
										{PROJECTS.tonara.category}
									</div>
									<div style={{fontSize: 16, fontWeight: 600, color: '#94A3B8', marginTop: 3}}>
										{PROJECTS.tonara.year} · {PROJECTS.tonara.role}
									</div>
								</div>
							</div>
						</div>

						<ExtrudedTitle text={PROJECTS.tonara.title.toUpperCase()} fontSize={56} depth={6} />

						<div style={{fontSize: 20, fontWeight: 500, color: '#CBD5E1', lineHeight: 1.48}}>
							{PROJECTS.tonara.summary}
						</div>

						{/* Live Fall-Detection & SOS Telemetry Strip */}
						<div
							style={{
								padding: '16px 20px',
								borderRadius: 20,
								background: 'rgba(3, 7, 18, 0.78)',
								border: '1px solid rgba(56, 189, 248, 0.28)',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'space-between',
								gap: 20,
							}}
						>
							<div>
								<div style={{fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', color: '#38BDF8'}}>
									IMU FALL-DETECTION WAVEFORM
								</div>
								<div style={{fontSize: 15, fontWeight: 600, color: '#E2E8F0', marginTop: 4}}>
									GPS Lock: Active · SOS Telemetry Ready
								</div>
							</div>
							<svg width="260" height="68" viewBox="0 0 480 68" fill="none">
								<line x1="0" y1="34" x2="480" y2="34" stroke="rgba(148,163,184,0.2)" strokeWidth="1" />
								<path
									d={accelPts.join(' ')}
									stroke="#38BDF8"
									strokeWidth="3"
									strokeLinecap="round"
									style={{filter: 'drop-shadow(0 0 6px #38BDF8)'}}
								/>
							</svg>
						</div>

						<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14}}>
							{PROJECTS.tonara.metrics.map((m) => (
								<div
									key={m.value}
									style={{
										padding: '16px 18px',
										borderRadius: 18,
										background: 'rgba(37,99,235,0.16)',
										border: '1px solid rgba(96,165,250,0.34)',
									}}
								>
									<div style={{fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 700, color: '#F8FAFC'}}>
										{m.value}
									</div>
									<div style={{fontSize: 14, fontWeight: 600, color: '#93C5FD', marginTop: 4}}>{m.label}</div>
								</div>
							))}
						</div>
					</div>
				</>
			)}

			{/* ================================================================ */}
			{/* ACT 4B (3..6s): PLC PARK STREET LIGHTING — 3D RIG + LIVE SCADA    */}
			{/* ================================================================ */}
			{act === 1 && (
				<>
					{/* Bottom-left live PLC state indicator under 3D street-lamp model */}
					<div
						style={{
							position: 'absolute',
							left: 96,
							bottom: 110,
							padding: '14px 24px',
							borderRadius: 16,
							background: 'rgba(7, 11, 20, 0.84)',
							border: `1.5px solid ${lt >= 1.8 ? '#38BDF8' : 'rgba(96,165,250,0.4)'}`,
							boxShadow: lt >= 1.8 ? '0 0 32px rgba(56,189,248,0.45)' : undefined,
							display: 'flex',
							alignItems: 'center',
							gap: 16,
						}}
					>
						<span
							style={{
								width: 12,
								height: 12,
								borderRadius: '50%',
								background: lt >= 1.8 ? '#38BDF8' : '#22C55E',
								boxShadow: `0 0 14px ${lt >= 1.8 ? '#38BDF8' : '#22C55E'}`,
							}}
						/>
						<span style={{fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 700, color: '#F8FAFC', letterSpacing: '0.1em'}}>
							LIVE PLC STATE: {plcStage}
						</span>
					</div>

					{/* Right Floating 3D Holographic SCADA / HMI Brief */}
					<div
						style={{
							position: 'absolute',
							right: 88,
							top: 156,
							width: 820,
							padding: '38px 40px',
							borderRadius: 34,
							background: 'linear-gradient(150deg, rgba(15,23,42,0.88), rgba(15,23,42,0.68))',
							border: '1.5px solid rgba(56,189,248,0.45)',
							backdropFilter: 'blur(16px)',
							boxShadow: '0 36px 80px rgba(0,0,0,0.68), 0 0 50px rgba(37,99,235,0.28)',
							transform: `translateX(${(1 - enter) * 140}px) rotateY(${(-9 + lt * 1.2).toFixed(2)}deg)`,
							display: 'flex',
							flexDirection: 'column',
							gap: 20,
						}}
					>
						<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
							<div style={{display: 'flex', gap: 12}}>
								{['assets/apps/plc.svg', 'assets/apps/hmi.svg', 'assets/apps/scada.svg'].map((ico) => (
									<div
										key={ico}
										style={{
											width: 64,
											height: 64,
											borderRadius: 16,
											background: '#0F172A',
											border: '1px solid rgba(96,165,250,0.35)',
											display: 'flex',
											alignItems: 'center',
											justifyContent: 'center',
										}}
									>
										<Img src={staticFile(ico)} style={{width: 44, height: 44, objectFit: 'contain'}} />
									</div>
								))}
							</div>
							<div style={{textAlign: 'right'}}>
								<div style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#38BDF8'}}>
									{PROJECTS.plcLighting.category}
								</div>
								<div style={{fontSize: 16, fontWeight: 600, color: '#94A3B8', marginTop: 4}}>
									{PROJECTS.plcLighting.year} · Telkom University Purwokerto
								</div>
							</div>
						</div>

						<ExtrudedTitle text="PLC PARK STREET LIGHTING" fontSize={52} depth={6} />

						<div style={{fontSize: 19, fontWeight: 500, color: '#CBD5E1', lineHeight: 1.46}}>
							{PROJECTS.plcLighting.summary}
						</div>

						{/* Live SCADA Brightness & Sensor Matrix */}
						<div
							style={{
								padding: '18px 22px',
								borderRadius: 20,
								background: 'rgba(3, 7, 18, 0.82)',
								border: '1px solid rgba(56, 189, 248, 0.3)',
								display: 'flex',
								flexDirection: 'column',
								gap: 12,
							}}
						>
							<div style={{display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 700, letterSpacing: '0.12em'}}>
								<span style={{color: '#38BDF8'}}>SCADA ADAPTIVE OUTPUT</span>
								<span style={{color: '#F8FAFC', fontVariantNumeric: 'tabular-nums'}}>{plcBrightness}% LUMEN</span>
							</div>
							<div style={{height: 10, borderRadius: 99, background: 'rgba(148,163,184,0.2)', overflow: 'hidden'}}>
								<div
									style={{
										width: `${plcBrightness}%`,
										height: '100%',
										borderRadius: 99,
										background: 'linear-gradient(90deg, #2563EB, #38BDF8)',
										boxShadow: '0 0 18px #38BDF8',
									}}
								/>
							</div>
						</div>

						<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14}}>
							{PROJECTS.plcLighting.metrics.map((m) => (
								<div
									key={m.value}
									style={{
										padding: '16px 18px',
										borderRadius: 18,
										background: 'rgba(37,99,235,0.16)',
										border: '1px solid rgba(96,165,250,0.34)',
									}}
								>
									<div style={{fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 700, color: '#F8FAFC'}}>
										{m.value}
									</div>
									<div style={{fontSize: 14, fontWeight: 600, color: '#93C5FD', marginTop: 4}}>{m.label}</div>
								</div>
							))}
						</div>
					</div>
				</>
			)}

			{/* ================================================================ */}
			{/* ACT 4C (6..9s): MOIST TRACK 7-IN-1 & SMART SOLAR WATER PUMP HKI   */}
			{/* ================================================================ */}
			{act === 2 && (
				<div
					style={{
						position: 'absolute',
						top: 170,
						left: 84,
						right: 84,
						bottom: 92,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
						perspective: 1400,
					}}
				>
					{/* Left Angled 3D Glass Slab: Moist Track — 7-in-1 Soil Monitoring */}
					<div
						style={{
							width: 720,
							padding: '34px 36px',
							borderRadius: 32,
							background: 'linear-gradient(150deg, rgba(15,23,42,0.9), rgba(15,23,42,0.72))',
							border: '1.5px solid rgba(56,189,248,0.42)',
							backdropFilter: 'blur(16px)',
							boxShadow: '0 32px 72px rgba(0,0,0,0.65)',
							transform: `translateX(${(1 - enter) * -120}px) rotateY(10deg)`,
							display: 'flex',
							flexDirection: 'column',
							gap: 18,
						}}
					>
						<div style={{display: 'flex', alignItems: 'center', gap: 16}}>
							<div style={{width: 68, height: 68, borderRadius: 18, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								<Img src={staticFile(PROJECTS.moistTrack.logo)} style={{width: 52, height: 52, objectFit: 'contain'}} />
							</div>
							<div>
								<div style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#38BDF8'}}>
									{PROJECTS.moistTrack.category}
								</div>
								<div style={{fontSize: 16, fontWeight: 600, color: '#94A3B8', marginTop: 2}}>
									{PROJECTS.moistTrack.year}
								</div>
							</div>
						</div>

						<ExtrudedTitle text="MOIST TRACK" fontSize={50} depth={5} />
						<div style={{fontSize: 19, color: '#CBD5E1', lineHeight: 1.45}}>{PROJECTS.moistTrack.summary}</div>

						{/* 7-in-1 Soil Telemetry Bars */}
						<div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, padding: '16px 14px', borderRadius: 18, background: 'rgba(3,7,18,0.75)', border: '1px solid rgba(56,189,248,0.25)'}}>
							{['MOIST', 'TEMP', 'EC', 'pH', 'N', 'P', 'K'].map((param, k) => {
								const hPct = 42 + 46 * Math.abs(Math.sin(lt * 1.4 + k * 0.9));
								return (
									<div key={param} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
										<div style={{width: 24, height: 74, borderRadius: 8, background: 'rgba(148,163,184,0.16)', display: 'flex', alignItems: 'flex-end', overflow: 'hidden'}}>
											<div style={{width: '100%', height: `${hPct.toFixed(0)}%`, background: 'linear-gradient(180deg, #38BDF8, #2563EB)', borderRadius: 8}} />
										</div>
										<span style={{fontSize: 12, fontWeight: 700, color: '#93C5FD'}}>{param}</span>
									</div>
								);
							})}
						</div>

						<div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
							{PROJECTS.moistTrack.metrics.map((m) => (
								<span key={m} style={{padding: '8px 16px', borderRadius: 999, background: 'rgba(37,99,235,0.22)', border: '1px solid rgba(96,165,250,0.4)', color: '#E0F2FE', fontSize: 15, fontWeight: 700}}>
									{m}
								</span>
							))}
						</div>
					</div>

					{/* Right Angled 3D Glass Showcase: Smart Solar Water Pump (HKI) with Real Field Photo */}
					<div
						style={{
							width: 720,
							padding: '30px 32px',
							borderRadius: 32,
							background: 'linear-gradient(150deg, rgba(15,23,42,0.9), rgba(15,23,42,0.72))',
							border: '1.5px solid rgba(56,189,248,0.42)',
							backdropFilter: 'blur(16px)',
							boxShadow: '0 32px 72px rgba(0,0,0,0.65)',
							transform: `translateX(${(1 - enter) * 120}px) rotateY(-10deg)`,
							display: 'flex',
							flexDirection: 'column',
							gap: 16,
						}}
					>
						{/* Real Windujaya Village field photo suspended in glowing glass viewport */}
						<div style={{position: 'relative', height: 270, borderRadius: 22, overflow: 'hidden', border: '1px solid rgba(56,189,248,0.45)', boxShadow: '0 16px 36px rgba(0,0,0,0.5)'}}>
							<Img
								src={staticFile(PROJECTS.solarPump.photo)}
								style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${(1.02 + lt * 0.025).toFixed(3)})`}}
							/>
							<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(3,7,18,0) 45%, rgba(3,7,18,0.84) 100%)'}} />
							<div style={{position: 'absolute', left: 18, bottom: 14, fontSize: 14, fontWeight: 800, letterSpacing: '0.14em', color: '#38BDF8'}}>
								★ LISTED HKI CONTRIBUTOR · WINDUJAYA VILLAGE
							</div>
						</div>

						<div style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#38BDF8'}}>
							{PROJECTS.solarPump.category} · {PROJECTS.solarPump.year}
						</div>
						<ExtrudedTitle text="SMART SOLAR WATER PUMP" fontSize={40} depth={5} />
						<div style={{fontSize: 18, color: '#CBD5E1', lineHeight: 1.44}}>{PROJECTS.solarPump.summary}</div>

						<div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
							{PROJECTS.solarPump.metrics.map((m) => (
								<span key={m} style={{padding: '8px 16px', borderRadius: 999, background: 'rgba(37,99,235,0.22)', border: '1px solid rgba(96,165,250,0.4)', color: '#E0F2FE', fontSize: 15, fontWeight: 700}}>
									{m}
								</span>
							))}
						</div>
					</div>
				</div>
			)}
		</AbsoluteFill>
	);
};
