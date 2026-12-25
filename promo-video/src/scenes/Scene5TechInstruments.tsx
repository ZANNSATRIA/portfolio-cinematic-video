import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {Drift, LightBg} from '../components/Backgrounds';
import {ClampMeter, Multimeter, Oscilloscope, PowerSupply} from '../components/Instruments';
import {MaskedText} from '../components/MaskedText';
import {SNAPPY_SPRING, WHIP_EASE, ease, springAt} from '../lib/motion';
import {C, FONT, useLayout} from '../lib/theme';

const TOOLS = [
	{name: 'Arduino', icon: 'site/apps/arduino.svg', glow: '#00979C'},
	{name: 'Raspberry Pi', icon: 'site/apps/raspberrypi.svg', glow: '#C51A4A'},
	{name: 'PLC', icon: 'site/apps/plc.svg', glow: '#2584FF'},
	{name: 'SCADA', icon: 'site/apps/scada.svg', glow: '#00B4B4'},
	{name: 'HMI', icon: 'site/apps/hmi.svg', glow: '#3DCD58'},
	{name: 'MATLAB', icon: 'site/apps/matlab.svg', glow: '#F06E3E'},
	{name: 'Python', icon: 'site/apps/python.svg', glow: '#3776AB'},
	{name: 'OpenCV', icon: 'site/apps/opencv.svg', glow: '#128DFF'},
	{name: 'VS Code', icon: 'site/apps/vscode.svg', glow: '#007ACC'},
	{name: 'Photoshop', icon: 'site/apps/photoshop.svg', glow: '#31A8FF'},
	{name: 'CapCut', icon: 'site/apps/capcut.svg', glow: '#CBD5E1'},
	{name: 'Canva', icon: 'site/apps/canva.svg', glow: '#00C4CC'},
];

/** Scene 5 — Tech Stack & Instrumen Teknik (00:22–00:26) */
export const Scene5: React.FC = () => {
	const {frame, fps, vertical, s} = useLayout();
	const drift = ease(frame, [0, s(4)], [0, 1], Easing.inOut(Easing.sin));

	const cols = vertical ? 4 : 6;

	// Live electrical instrument readouts
	const meterP = ease(frame, [s(0.85), s(2.15)], [0, 1]);
	const voltageStr = `${(220.4 * meterP).toFixed(1)} V`;
	const dcStr = `${(24.0 * ease(frame, [s(1.05), s(2.25)], [0, 1])).toFixed(1)} V`;
	const ampStr = `${(12.6 * ease(frame, [s(1.2), s(2.4)], [0, 1])).toFixed(1)} A`;
	const oscPhase = (frame / fps) * 11;

	// Micro UI flash: View CV button + ID/EN language toggle switch
	const microIn = springAt(frame, fps, s(1.55), SNAPPY_SPRING);
	const langToId = ease(frame, [s(2.05), s(2.42)], [1, 0], WHIP_EASE);
	const langBackEn = ease(frame, [s(2.95), s(3.3)], [0, 1], WHIP_EASE);
	const langPos = frame < s(2.7) ? langToId : langBackEn;
	const cvPulse = 1 + 0.05 * Math.sin(ease(frame, [s(1.85), s(2.35)], [0, 1]) * Math.PI);

	const tileW = vertical ? 214 : 168;
	const tileH = vertical ? 210 : 172;

	return (
		<AbsoluteFill style={{fontFamily: FONT, overflow: 'hidden', background: C.light}}>
			<Drift progress={drift}>
				<LightBg seed={9.2} />
			</Drift>

			{/* Header + Micro UI Flash (View CV & ID/EN Toggle) */}
			<div
				style={{
					position: 'absolute',
					top: vertical ? 110 : 62,
					left: vertical ? 72 : 110,
					right: vertical ? 72 : 110,
					display: 'flex',
					flexDirection: vertical ? 'column' : 'row',
					alignItems: vertical ? 'center' : 'flex-end',
					justifyContent: 'space-between',
					gap: 24,
				}}
			>
				<div style={{textAlign: vertical ? 'center' : 'left'}}>
					<MaskedText
						text="ENGINEERING TOOLKIT"
						delay={s(0.04)}
						stagger={3}
						justify={vertical ? 'center' : 'flex-start'}
						style={{fontSize: 26, fontWeight: 800, letterSpacing: '0.24em', color: C.blue}}
					/>
					<MaskedText
						text="Tools, Software & Instruments"
						delay={s(0.14)}
						justify={vertical ? 'center' : 'flex-start'}
						style={{fontSize: vertical ? 68 : 64, fontWeight: 900, letterSpacing: '-0.035em', color: C.ink, marginTop: 8}}
					/>
				</div>

				{/* Micro UI bar: View CV button + ID / EN toggle */}
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 18,
						transform: `translateY(${(1 - microIn) * -36}px) scale(${0.9 + 0.1 * microIn})`,
						opacity: Math.min(1, microIn * 1.5),
					}}
				>
					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 12,
							padding: '16px 30px',
							borderRadius: 20,
							background: C.blueBrand,
							color: '#FFFFFF',
							fontSize: 26,
							fontWeight: 700,
							boxShadow: '0 14px 30px rgba(37,99,235,0.34)',
							transform: `scale(${cvPulse})`,
						}}
					>
						<svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="currentColor" strokeWidth="2.2">
							<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
							<polyline points="14 2 14 8 20 8" />
							<line x1="8" y1="13" x2="16" y2="13" />
							<line x1="8" y1="17" x2="13" y2="17" />
						</svg>
						<span>{langPos < 0.5 ? 'Lihat CV' : 'View CV'}</span>
					</div>

					<div
						style={{
							position: 'relative',
							width: 146,
							height: 62,
							borderRadius: 999,
							background: '#FFFFFF',
							border: `1.5px solid ${C.line}`,
							boxShadow: '0 10px 26px rgba(15,23,42,0.08)',
							display: 'flex',
							padding: 5,
							boxSizing: 'border-box',
						}}
					>
						<div
							style={{
								position: 'absolute',
								top: 5,
								left: 5 + langPos * 68,
								width: 68,
								height: 50,
								borderRadius: 999,
								background: C.blue,
								boxShadow: '0 6px 16px rgba(37,99,235,0.38)',
							}}
						/>
						{['ID', 'EN'].map((code, idx) => (
							<div
								key={code}
								style={{
									position: 'relative',
									flex: 1,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontSize: 22,
									fontWeight: 800,
									color: Math.round(langPos) === idx ? '#FFFFFF' : C.slate,
								}}
							>
								{code}
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Main Body: 12-Icon Diagonal Wave Bento Grid + 4 Live Electrical Instruments */}
			<div
				style={{
					position: 'absolute',
					top: vertical ? 430 : 225,
					left: vertical ? 64 : 110,
					right: vertical ? 64 : 110,
					bottom: vertical ? 110 : 72,
					display: 'flex',
					flexDirection: vertical ? 'column' : 'row',
					alignItems: 'center',
					justifyContent: 'space-between',
					gap: vertical ? 48 : 48,
				}}
			>
				{/* 12 Tools Bento Grid — Diagonal Staggered Pop-In */}
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: `repeat(${cols}, ${tileW}px)`,
						gap: vertical ? 26 : 22,
						justifyContent: 'center',
					}}
				>
					{TOOLS.map((tool, idx) => {
						const row = Math.floor(idx / cols);
						const col = idx % cols;
						const diag = row + col;
						const pop = springAt(frame, fps, s(0.14 + diag * 0.085), SNAPPY_SPRING);
						return (
							<div
								key={tool.name}
								style={{
									width: tileW,
									height: tileH,
									borderRadius: 34,
									background: '#0F172A',
									border: '1.5px solid rgba(148,163,184,0.22)',
									boxShadow: `0 20px 38px rgba(15,23,42,0.16), inset 0 1px 0 rgba(255,255,255,0.08)`,
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
									justifyContent: 'center',
									gap: 14,
									transform: `translateY(${(1 - pop) * 56}px) scale(${0.55 + 0.45 * pop})`,
									opacity: Math.min(1, pop * 1.6),
									position: 'relative',
									overflow: 'hidden',
								}}
							>
								<div
									style={{
										position: 'absolute',
										inset: 0,
										background: `radial-gradient(circle at 50% 38%, ${tool.glow}33, transparent 68%)`,
									}}
								/>
								<Img
									src={staticFile(tool.icon)}
									style={{
										width: vertical ? 92 : 76,
										height: vertical ? 92 : 76,
										objectFit: 'contain',
										position: 'relative',
									}}
								/>
								<div
									style={{
										fontSize: vertical ? 22 : 19,
										fontWeight: 700,
										color: '#E2E8F0',
										position: 'relative',
									}}
								>
									{tool.name}
								</div>
							</div>
						);
					})}
				</div>

				{/* 4 Vector Electrical Instruments Bento Cards */}
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(2, 1fr)',
						gap: vertical ? 24 : 22,
						width: vertical ? 934 : 560,
					}}
				>
					{[
						{
							label: 'Digital Multimeter',
							reading: voltageStr,
							delay: 0.72,
							el: <Multimeter size={vertical ? 124 : 112} value={voltageStr} needle={-42 + meterP * 42} />,
						},
						{
							label: 'Oscilloscope',
							reading: '50 Hz Sine',
							delay: 0.86,
							el: <Oscilloscope size={vertical ? 156 : 140} phase={oscPhase} amp={ease(frame, [s(0.86), s(1.5)], [0.2, 1])} />,
						},
						{
							label: 'DC Power Supply',
							reading: dcStr,
							delay: 1.0,
							el: <PowerSupply size={vertical ? 152 : 136} value={dcStr} />,
						},
						{
							label: 'Clamp Meter',
							reading: ampStr,
							delay: 1.14,
							el: <ClampMeter size={vertical ? 122 : 110} value={ampStr} needle={-35 + meterP * 35} />,
						},
					].map((inst) => {
						const p = springAt(frame, fps, s(inst.delay), SNAPPY_SPRING);
						return (
							<div
								key={inst.label}
								style={{
									borderRadius: 32,
									background: '#FFFFFF',
									border: `1.5px solid ${C.line}`,
									boxShadow: '0 22px 46px rgba(15,23,42,0.08)',
									padding: vertical ? '26px 24px' : '24px 20px',
									display: 'flex',
									flexDirection: vertical ? 'row' : 'column',
									alignItems: 'center',
									justifyContent: 'center',
									gap: vertical ? 22 : 12,
									transform: `translateY(${(1 - p) * 60}px) scale(${0.75 + 0.25 * p})`,
									opacity: Math.min(1, p * 1.5),
								}}
							>
								<div style={{flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
									{inst.el}
								</div>
								<div style={{textAlign: vertical ? 'left' : 'center'}}>
									<div style={{fontSize: vertical ? 23 : 20, fontWeight: 700, color: C.slate}}>
										{inst.label}
									</div>
									<div
										style={{
											fontSize: vertical ? 32 : 26,
											fontWeight: 900,
											color: C.blue,
											marginTop: 4,
											fontVariantNumeric: 'tabular-nums',
										}}
									>
										{inst.reading}
									</div>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</AbsoluteFill>
	);
};
