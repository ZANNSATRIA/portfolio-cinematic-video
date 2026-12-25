import React from 'react';
import {AbsoluteFill, Easing, Img, staticFile} from 'remotion';
import {DarkBg, Drift} from '../components/Backgrounds';
import {MaskedText} from '../components/MaskedText';
import {SNAPPY_SPRING, WHIP_EASE, bump, ease, springAt} from '../lib/motion';
import {C, FONT, useLayout} from '../lib/theme';

const XP = [
	{logo: 'site/logos/gmf-aeroasia-icon.png', org: 'GMF AeroAsia', role: 'Boeing 747-400 Aircraft Electrical Maintenance', tag: 'Mechanic Assistant Intern'},
	{logo: 'site/logos/tni-au.svg', org: 'Skatek 043 TNI AU', role: 'Relay-Contactor Motor Control', tag: 'Lanud Adisutjipto'},
	{logo: 'site/logos/sleman.svg', org: 'Kominfo Sleman', role: 'Electrical Panel Auditing', tag: '50+ MCBs & Phase Imbalance'},
];

const FOLDERS = [
	{n: '5', label: 'Projects'},
	{n: '4', label: 'Certificates', badges: ['Competent 2024', 'Verified 2026']},
	{n: '6', label: 'Leadership & Org'},
];

/** Scene 3 — Industry credibility + folder stack (00:10–00:16) */
export const Scene3: React.FC = () => {
	const {frame, fps, vertical, s} = useLayout();
	const drift = ease(frame, [0, s(6)], [0, 1], Easing.inOut(Easing.sin));
	const out = ease(frame, [s(3.0), s(3.45)], [0, 1], WHIP_EASE);
	const outBlur = Math.sin(out * Math.PI) * 10;

	const cardW = vertical ? 920 : 540;
	const cardH = vertical ? 270 : 400;

	return (
		<AbsoluteFill style={{fontFamily: FONT, overflow: 'hidden', color: '#fff'}}>
			<Drift progress={drift}>
				<DarkBg glow={0.3} seed={4.2} />
			</Drift>

			{/* Heading */}
			<div style={{position: 'absolute', top: vertical ? 250 : 90, left: 0, right: 0, textAlign: 'center'}}>
				<MaskedText text="FIELD-PROVEN EXPERIENCE" delay={s(0.05)} stagger={3} justify="center" style={{fontSize: 30, letterSpacing: '0.28em', fontWeight: 700, color: C.sky}} />
				<MaskedText text="Industry & Projects" delay={s(0.2)} justify="center" style={{fontSize: vertical ? 84 : 76, fontWeight: 800, letterSpacing: '-0.03em', marginTop: 14}} />
			</div>

			{/* Part A — 3D cards */}
			<AbsoluteFill
				style={{
					perspective: 1200,
					display: 'flex',
					flexDirection: vertical ? 'column' : 'row',
					alignItems: 'center',
					justifyContent: 'center',
					gap: vertical ? 40 : 46,
					paddingTop: vertical ? 120 : 110,
					transform: `translateY(${out * -700}px)`,
					opacity: 1 - out,
					filter: outBlur > 0.3 ? `blur(${outBlur}px)` : undefined,
				}}
			>
				{XP.map((x, i) => {
					const p = springAt(frame, fps, s(0.25 + i * 0.22), SNAPPY_SPRING);
					const hl = bump(frame, s(0.95 + i * 0.62), s(0.32), s(0.2));
					return (
						<div
							key={x.org}
							style={{
								width: cardW,
								height: cardH,
								borderRadius: 32,
								padding: vertical ? '34px 40px' : '44px 40px',
								boxSizing: 'border-box',
								display: 'flex',
								flexDirection: vertical ? 'row' : 'column',
								alignItems: vertical ? 'center' : 'flex-start',
								gap: 30,
								background: `linear-gradient(145deg, rgba(30,41,59,0.92), rgba(15,23,42,0.92))`,
								border: `2px solid rgba(${hl > 0.05 ? '96,165,250' : '148,163,184'},${0.22 + hl * 0.7})`,
								boxShadow: `0 30px 60px rgba(0,0,0,0.5), 0 0 ${60 * hl}px rgba(37,99,235,${0.6 * hl})`,
								transform: `translateZ(${(1 - p) * -500 + hl * 60}px) rotate${vertical ? 'X' : 'Y'}(${(1 - p) * 35 + (vertical ? 8 : (i - 1) * -10)}deg)`,
								opacity: Math.min(1, p * 1.4),
								position: 'relative',
								overflow: 'hidden',
							}}
						>
							<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: C.blue, opacity: 0.35 + hl * 0.65}} />
							<div style={{width: 120, height: 120, borderRadius: 26, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
								<Img src={staticFile(x.logo)} style={{width: 92, height: 92, objectFit: 'contain'}} />
							</div>
							<div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
								<div style={{fontSize: 24, fontWeight: 700, color: C.sky, letterSpacing: '0.04em'}}>0{i + 1} · {x.tag}</div>
								<div style={{fontSize: vertical ? 46 : 44, fontWeight: 800, letterSpacing: '-0.02em'}}>{x.org}</div>
								<div style={{fontSize: vertical ? 30 : 29, fontWeight: 500, color: '#CBD5E1', lineHeight: 1.3}}>{x.role}</div>
							</div>
						</div>
					);
				})}
			</AbsoluteFill>

			{/* Part B — glassmorphic folders fan-out */}
			<AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: vertical ? 160 : 140}}>
				{FOLDERS.map((f, i) => {
					const p = springAt(frame, fps, s(3.3), {damping: 13, stiffness: 120, mass: 0.9});
					const fan = springAt(frame, fps, s(3.55 + i * 0.06), {damping: 12, stiffness: 110, mass: 0.9});
					const fw = vertical ? 300 : 420;
					const fh = vertical ? 400 : 440;
					const spread = vertical ? 318 : 470;
					const rot = (i - 1) * 9 * fan;
					return (
						<div
							key={f.label}
							style={{
								position: 'absolute',
								width: fw,
								height: fh,
								transform: `translate(${(i - 1) * spread * fan}px, ${(1 - p) * 500 + Math.abs(i - 1) * 30 * fan}px) rotate(${rot}deg) scale(${0.8 + 0.2 * p})`,
								opacity: Math.min(1, p * 1.6),
								zIndex: i === 1 ? 3 : 1,
							}}
						>
							{/* Back folder plate + tab */}
							<div style={{position: 'absolute', top: 0, left: 0, width: fw * 0.44, height: 50, borderRadius: '20px 20px 0 0', background: 'rgba(30,58,138,0.65)', border: '1.5px solid rgba(147,197,253,0.4)', borderBottom: 'none'}} />
							<div style={{position: 'absolute', top: 34, left: 0, right: 0, bottom: 16, borderRadius: '0 26px 26px 26px', background: 'rgba(15,23,42,0.72)', border: '1px solid rgba(148,163,184,0.22)'}} />

							{/* Fanned white document cards peeking out from inside the folder pocket */}
							{[0, 1, 2].map((sheet) => (
								<div
									key={sheet}
									style={{
										position: 'absolute',
										top: 26 + sheet * 14 - fan * (22 - sheet * 6),
										left: 18 + sheet * 4,
										right: 18 + (2 - sheet) * 4,
										height: 120,
										borderRadius: 18,
										background: sheet === 2 ? '#FFFFFF' : sheet === 1 ? '#F1F5F9' : '#E2E8F0',
										boxShadow: '0 -6px 18px rgba(0,0,0,0.24)',
										transform: `rotate(${(sheet - 1) * 2.6 * fan}deg)`,
										border: '1px solid rgba(255,255,255,0.85)',
									}}
								/>
							))}

							{/* Front frosted glass pocket */}
							<div
								style={{
									position: 'absolute',
									top: 86,
									left: 0,
									right: 0,
									bottom: 0,
									borderRadius: '22px 28px 28px 28px',
									background: 'linear-gradient(160deg, rgba(30,41,59,0.84), rgba(37,99,235,0.26))',
									border: '1.5px solid rgba(191,219,254,0.45)',
									backdropFilter: 'blur(18px)',
									boxShadow: '0 30px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.28)',
									padding: '26px 28px',
									boxSizing: 'border-box',
									display: 'flex',
									flexDirection: 'column',
									justifyContent: 'flex-end',
								}}
							>
								<div style={{fontSize: vertical ? 104 : 118, fontWeight: 900, lineHeight: 0.95, letterSpacing: '-0.04em'}}>{f.n}</div>
								<div style={{fontSize: vertical ? 30 : 34, fontWeight: 700, marginTop: 10, paddingRight: 52}}>{f.label}</div>

								{/* Authentic site "ooo" corner pill button */}
								<div
									style={{
										position: 'absolute',
										right: 22,
										bottom: 24,
										width: 52,
										height: 44,
										borderRadius: 14,
										background: 'rgba(15,23,42,0.58)',
										border: '1px solid rgba(148,163,184,0.32)',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										gap: 4,
									}}
								>
									{[0, 1, 2].map((d) => (
										<span key={d} style={{width: 7, height: 7, borderRadius: 99, border: '1.5px solid #E2E8F0'}} />
									))}
								</div>

								{f.badges ? (
									<div style={{display: 'flex', flexDirection: 'column', gap: 9, position: 'absolute', top: 20, left: 22}}>
										{f.badges.map((b, k) => {
											const bp = springAt(frame, fps, s(4.05 + k * 0.2), {damping: 10, stiffness: 180});
											return (
												<div key={b} style={{transform: `scale(${bp})`, transformOrigin: 'left center', padding: '8px 16px', borderRadius: 999, background: C.blue, fontSize: vertical ? 21 : 23, fontWeight: 700, boxShadow: '0 6px 20px rgba(37,99,235,0.55)', whiteSpace: 'nowrap'}}>
													✓ {b}
												</div>
											);
										})}
									</div>
								) : null}
							</div>
						</div>
					);
				})}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};
