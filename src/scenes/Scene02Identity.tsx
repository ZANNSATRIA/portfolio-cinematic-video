import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ElectroBot, ExtrudedTitle, HudTag, KineticMask} from '../components/ExtrudedTitle';
import {IDENTITY} from '../data/portfolioData';
import {FONT_SANS, useGsapChoreography} from '../lib/gsapMotion';

/** Scene 02 — Portfolio Identity (00:05.5 – 00:11.5) */
export const Scene02Identity: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;

	const anim = useGsapChoreography(
		{
			tagIn: 0,
			name1In: 0,
			name2In: 0,
			portraitReveal: 0,
			card1In: 0,
			card2In: 0,
			pillIn: 0,
			exitWhip: 0,
		},
		(tl, s) => {
			tl.to(s, {tagIn: 1, duration: 0.7, ease: 'power4.out'}, 0.15)
				.to(s, {name1In: 1, duration: 0.85, ease: 'power4.out'}, 0.35)
				.to(s, {name2In: 1, duration: 0.85, ease: 'power4.out'}, 0.55)
				.to(s, {portraitReveal: 1, duration: 1.35, ease: 'expo.inOut'}, 1.35)
				.to(s, {card1In: 1, duration: 0.8, ease: 'power4.out'}, 1.3)
				.to(s, {card2In: 1, duration: 0.8, ease: 'power4.out'}, 1.65)
				.to(s, {pillIn: 1, duration: 0.75, ease: 'back.out(1.4)'}, 2.3)
				.to(s, {exitWhip: 1, duration: 0.45, ease: 'expo.in'}, 5.5);
		},
		t,
	);

	const blur = anim.exitWhip * 16;
	const portraitRotY = 14 - t * 2.2;

	return (
		<AbsoluteFill
			style={{
				fontFamily: FONT_SANS,
				perspective: 1400,
				transform: `translateX(${anim.exitWhip * -240}px) scale(${1 + anim.exitWhip * 0.14})`,
				opacity: 1 - anim.exitWhip,
				filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : undefined,
			}}
		>
			{/* LEFT STAGE: 3D Beveled Glass Portrait Monolith revealing smoothly over the 3D Point-Cloud */}
			<div
				style={{
					position: 'absolute',
					left: 118,
					top: 122,
					width: 590,
					height: 820,
					transformStyle: 'preserve-3d',
					transform: `rotateY(${portraitRotY.toFixed(2)}deg) rotateX(2deg) translateZ(${(anim.portraitReveal - 1) * 120}px)`,
					opacity: anim.portraitReveal,
				}}
			>
				{/* Beveled obsidian-glass frame with volumetric edge rim */}
				<div
					style={{
						position: 'relative',
						width: '100%',
						height: '100%',
						borderRadius: 34,
						overflow: 'hidden',
						background: 'linear-gradient(155deg, rgba(15,23,42,0.52) 0%, rgba(30,58,138,0.28) 55%, rgba(2,6,23,0.82) 100%)',
						border: '1.5px solid rgba(96,165,250,0.45)',
						boxShadow:
							'0 36px 90px rgba(0,0,0,0.72), 0 0 55px rgba(37,99,235,0.34), inset 0 1px 0 rgba(255,255,255,0.25)',
						clipPath: `inset(${((1 - anim.portraitReveal) * 100).toFixed(1)}% 0% 0% 0% round 34px)`,
					}}
				>
					{/* Volumetric backlight behind portrait */}
					<div
						style={{
							position: 'absolute',
							inset: 0,
							background: 'radial-gradient(circle at 50% 35%, rgba(37,99,235,0.52), rgba(7,11,20,0) 68%)',
						}}
					/>

					<Img
						src={staticFile('assets/site/about-person-base.png')}
						style={{
							position: 'absolute',
							bottom: 0,
							left: '50%',
							transform: 'translateX(-50%) scale(1.03)',
							height: '95%',
							objectFit: 'contain',
							filter: 'drop-shadow(0 0 26px rgba(56,189,248,0.32))',
						}}
					/>

					{/* Bottom glass nameplate overlay */}
					<div
						style={{
							position: 'absolute',
							left: 24,
							right: 24,
							bottom: 24,
							padding: '16px 20px',
							borderRadius: 20,
							background: 'rgba(7, 11, 20, 0.78)',
							border: '1px solid rgba(96,165,250,0.3)',
							backdropFilter: 'blur(12px)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'space-between',
						}}
					>
						<div>
							<div style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.18em', color: '#38BDF8'}}>
								ELECTRICAL ENGINEERING · S.T.
							</div>
							<div style={{fontSize: 20, fontWeight: 800, color: '#F8FAFC', marginTop: 2}}>
								{IDENTITY.location}
							</div>
						</div>
						<ElectroBot size={44} />
					</div>
				</div>

				{/* Glowing laser scan bar at the reveal edge */}
				{anim.portraitReveal > 0.02 && anim.portraitReveal < 0.98 && (
					<div
						style={{
							position: 'absolute',
							left: -14,
							right: -14,
							top: `${(1 - anim.portraitReveal) * 100}%`,
							height: 5,
							background: 'linear-gradient(90deg, transparent, #38BDF8, #FFFFFF, #38BDF8, transparent)',
							boxShadow: '0 0 26px #38BDF8',
						}}
					/>
				)}
			</div>

			{/* RIGHT STAGE: Extruded 3D Identity Typography + Verified Education Dossier */}
			<div
				style={{
					position: 'absolute',
					left: 785,
					right: 96,
					top: 135,
					display: 'flex',
					flexDirection: 'column',
					gap: 24,
					transform: `rotateY(-5deg) translateZ(20px)`,
				}}
			>
				<div style={{opacity: anim.tagIn, transform: `translateY(${(1 - anim.tagIn) * -20}px)`}}>
					<HudTag label="01  //  PORTFOLIO IDENTITY" />
				</div>

				<div>
					<KineticMask progress={anim.name1In}>
						<ExtrudedTitle text="MUHAMMAD SATRIA" fontSize={82} depth={9} tiltY={-4} />
					</KineticMask>
					<KineticMask progress={anim.name2In} style={{marginTop: 4}}>
						<ExtrudedTitle
							text="PUTRA RISMAYA"
							fontSize={82}
							depth={9}
							accent="#38BDF8"
							tiltY={-4}
							style={{color: '#93C5FD'}}
						/>
					</KineticMask>
				</div>

				{/* Verified Academic & Aviation Foundation Cards */}
				<div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 10}}>
					{[
						{
							p: anim.card1In,
							logo: 'assets/logos/telkom-univ.png',
							kicker: '2024 – PRESENT  ·  BACHELOR OF ENGINEERING (S.T.)',
							title: 'Telkom University — Purwokerto Campus Directorate',
							sub: 'Undergraduate Electrical Engineering · 5th Semester (Control Systems, Microcontrollers, Instrumentation)',
						},
						{
							p: anim.card2In,
							logo: 'assets/logos/smk-penerbangan-aag.png',
							kicker: '2021 – 2024  ·  AVIATION VOCATIONAL SPECIALIZATION',
							title: 'SMKS Penerbangan AAG Adisutjipto',
							sub: 'Aircraft Electricity · Wiring Schematics, Avionics Instruments & Relay Motor Control',
						},
					].map((edu) => (
						<div
							key={edu.title}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 22,
								padding: '22px 26px',
								borderRadius: 24,
								background: 'linear-gradient(135deg, rgba(15,23,42,0.82), rgba(30,41,59,0.58))',
								border: '1px solid rgba(96,165,250,0.32)',
								backdropFilter: 'blur(14px)',
								boxShadow: '0 22px 46px rgba(2,6,23,0.55)',
								transform: `translateX(${(1 - edu.p) * 90}px)`,
								opacity: edu.p,
							}}
						>
							<div
								style={{
									width: 74,
									height: 74,
									borderRadius: 18,
									background: '#FFFFFF',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									flexShrink: 0,
									boxShadow: '0 8px 22px rgba(0,0,0,0.35)',
								}}
							>
								<Img src={staticFile(edu.logo)} style={{width: 56, height: 56, objectFit: 'contain'}} />
							</div>
							<div>
								<div style={{fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#38BDF8'}}>
									{edu.kicker}
								</div>
								<div style={{fontSize: 25, fontWeight: 800, color: '#F8FAFC', marginTop: 4}}>
									{edu.title}
								</div>
								<div style={{fontSize: 17, fontWeight: 500, color: '#CBD5E1', marginTop: 4, lineHeight: 1.35}}>
									{edu.sub}
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Focus / Internship Readiness Banner */}
				<div
					style={{
						marginTop: 6,
						padding: '16px 24px',
						borderRadius: 18,
						background: 'linear-gradient(90deg, rgba(37,99,235,0.28), rgba(56,189,248,0.12))',
						border: '1px solid rgba(56,189,248,0.45)',
						color: '#E0F2FE',
						fontSize: 18,
						fontWeight: 700,
						display: 'flex',
						alignItems: 'center',
						gap: 12,
						transform: `scale(${0.92 + 0.08 * anim.pillIn})`,
						opacity: anim.pillIn,
					}}
				>
					<span style={{width: 10, height: 10, borderRadius: '50%', background: '#38BDF8', boxShadow: '0 0 14px #38BDF8'}} />
					<span>{IDENTITY.seeking}</span>
				</div>
			</div>
		</AbsoluteFill>
	);
};
