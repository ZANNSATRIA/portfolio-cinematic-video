import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ElectroBot, HudTag} from '../components/ExtrudedTitle';
import {IDENTITY} from '../data/portfolioData';
import {FONT_DISPLAY, FONT_SANS, useGsapChoreography} from '../lib/gsapMotion';

/** Scene 06 — Cinematic Closing (00:31.5 – 00:36.0) */
export const Scene06Closing: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps; // local 0..4.5s

	const anim = useGsapChoreography(
		{
			cardIn: 0,
			ctaIn: 0,
			sweep: -35,
			contactIn: 0,
		},
		(tl, s) => {
			tl.to(s, {cardIn: 1, duration: 1.0, ease: 'power4.out'}, 0.25)
				.to(s, {ctaIn: 1, duration: 0.9, ease: 'back.out(1.3)'}, 0.75)
				.to(s, {sweep: 135, duration: 1.35, ease: 'power2.inOut'}, 1.45)
				.to(s, {contactIn: 1, duration: 0.85, ease: 'power3.out'}, 1.15);
		},
		t,
	);

	return (
		<AbsoluteFill style={{fontFamily: FONT_SANS, perspective: 1400}}>
			{/* Top Left Eyebrow — Upper-left/center hosts the massive Three.js 3D Extruded "MUHAMMAD SATRIA" */}
			<div
				style={{
					position: 'absolute',
					top: 86,
					left: 110,
					opacity: anim.cardIn,
					transform: `translateY(${(1 - anim.cardIn) * -20}px)`,
				}}
			>
				<HudTag label="05  //  CONNECT & EXPLORE FULL PORTFOLIO" />
			</div>

			{/* Right Suspended 3D Glass Portrait Prism (Authentic Side-Profile Blue Photo) */}
			<div
				style={{
					position: 'absolute',
					right: 112,
					top: 138,
					width: 390,
					padding: 18,
					borderRadius: 32,
					background: 'linear-gradient(155deg, rgba(15,23,42,0.88), rgba(30,58,138,0.38))',
					border: '1.5px solid rgba(56,189,248,0.48)',
					backdropFilter: 'blur(16px)',
					boxShadow: '0 34px 80px rgba(0,0,0,0.72), 0 0 55px rgba(37,99,235,0.38)',
					transform: `translateX(${(1 - anim.cardIn) * 120}px) rotateY(${(-12 + t * 1.4).toFixed(2)}deg)`,
					opacity: anim.cardIn,
				}}
			>
				<div style={{position: 'relative', height: 390, borderRadius: 22, overflow: 'hidden', background: '#2563EB'}}>
					<Img
						src={staticFile('assets/site/findme-profile-blue.jpg')}
						style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 34%'}}
					/>
					<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 58%, rgba(3,7,18,0.85) 100%)'}} />
					<div style={{position: 'absolute', right: 16, top: 16}}>
						<ElectroBot size={48} />
					</div>
					<div style={{position: 'absolute', left: 18, bottom: 16}}>
						<div style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#38BDF8'}}>
							TELKOM UNIVERSITY PURWOKERTO
						</div>
						<div style={{fontSize: 19, fontWeight: 800, color: '#FFFFFF', marginTop: 2}}>
							Electrical Engineering (S.T.)
						</div>
					</div>
				</div>
			</div>

			{/* Lower Cinematic CTA Lockup + Sweeping Light Streak Capsule */}
			<div
				style={{
					position: 'absolute',
					left: 110,
					right: 110,
					bottom: 96,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'flex-start',
					gap: 20,
				}}
			>
				{/* Luminous URL Capsule */}
				<div
					style={{
						position: 'relative',
						overflow: 'hidden',
						display: 'inline-flex',
						alignItems: 'center',
						gap: 20,
						padding: '22px 46px',
						borderRadius: 999,
						background: 'linear-gradient(135deg, rgba(15,23,42,0.92), rgba(30,58,138,0.68))',
						border: '2px solid rgba(56,189,248,0.65)',
						boxShadow: '0 24px 60px rgba(37,99,235,0.45), inset 0 1px 0 rgba(255,255,255,0.28)',
						transform: `translateY(${(1 - anim.ctaIn) * 44}px) scale(${0.9 + 0.1 * anim.ctaIn})`,
						opacity: anim.ctaIn,
					}}
				>
					<span style={{width: 14, height: 14, borderRadius: '50%', background: '#38BDF8', boxShadow: '0 0 18px #38BDF8'}} />
					<span style={{fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.02em'}}>
						{IDENTITY.website}
					</span>
					<span style={{fontSize: 34, fontWeight: 700, color: '#38BDF8'}}>↗</span>

					{/* Sweeping optical gleam */}
					<div
						style={{
							position: 'absolute',
							top: -30,
							bottom: -30,
							width: 170,
							left: `${anim.sweep}%`,
							transform: 'skewX(-24deg)',
							background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.48), transparent)',
						}}
					/>
				</div>

				{/* Verified Direct Contact Bar */}
				<div
					style={{
						display: 'flex',
						flexWrap: 'wrap',
						alignItems: 'center',
						gap: 28,
						fontSize: 19,
						fontWeight: 600,
						color: '#CBD5E1',
						opacity: anim.contactIn,
						transform: `translateY(${(1 - anim.contactIn) * 20}px)`,
					}}
				>
					<span>
						<strong style={{color: '#38BDF8'}}>LinkedIn</strong> · {IDENTITY.linkedin}
					</span>
					<span style={{color: '#475569'}}>|</span>
					<span>
						<strong style={{color: '#38BDF8'}}>WhatsApp</strong> · {IDENTITY.whatsapp}
					</span>
					<span style={{color: '#475569'}}>|</span>
					<span>
						<strong style={{color: '#38BDF8'}}>Email</strong> · {IDENTITY.email}
					</span>
				</div>
			</div>
		</AbsoluteFill>
	);
};
