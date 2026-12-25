import React from 'react';
import {C, FONT} from '../lib/theme';
import {Mascot} from './Icons';

const LINKS = ['Home', 'About', 'Portfolio', 'Contact'];
const W = [116, 116, 150, 136];
const H = 64;
const PAD = 8;
const LANG_W = 128;

const centerOf = (idx: number) => {
	const i = Math.max(0, Math.min(LINKS.length - 1, idx));
	const lo = Math.floor(i);
	const hi = Math.min(LINKS.length - 1, lo + 1);
	const t = i - lo;
	const c = (k: number) => PAD + W.slice(0, k).reduce((a, b) => a + b, 0) + W[k] / 2;
	const w = W[lo] + (W[hi] - W[lo]) * t;
	return {x: c(lo) + (c(hi) - c(lo)) * t, w};
};

export const NAV_WIDTH = PAD * 2 + W.reduce((a, b) => a + b, 0) + LANG_W + 12;

/**
 * Floating pill navbar replica (Home | About | Portfolio | Contact | ID/EN),
 * with the sliding active pill and the hopping mascot.
 */
export const Navbar: React.FC<{
	theme: 'dark' | 'light';
	active: number; // fractional index for sliding pill
	mascotHop?: number; // 0..1 arc progress
	lang?: number; // 0 = ID, 1 = EN
	mascotWave?: number;
}> = ({theme, active, mascotHop = 0, lang = 1, mascotWave = 0}) => {
	const dark = theme === 'dark';
	const {x, w} = centerOf(active);
	const hop = Math.sin(Math.PI * Math.min(1, Math.max(0, mascotHop))) * 46;
	const langX = PAD + W.reduce((a, b) => a + b, 0) + 8;
	return (
		<div
			style={{
				position: 'relative',
				width: NAV_WIDTH,
				height: H + PAD * 2,
				borderRadius: 999,
				background: dark ? 'rgba(15,23,42,0.62)' : 'rgba(255,255,255,0.9)',
				border: `1.5px solid ${dark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.08)'}`,
				boxShadow: dark ? '0 18px 40px rgba(0,0,0,0.45)' : '0 18px 40px rgba(15,23,42,0.12)',
				backdropFilter: 'blur(14px)',
				fontFamily: FONT,
			}}
		>
			<div
				style={{
					position: 'absolute',
					top: PAD,
					left: x - w / 2,
					width: w,
					height: H,
					borderRadius: 999,
					background: C.blueBrand,
					boxShadow: `0 8px 26px rgba(37,99,235,0.55)`,
				}}
			/>
			<div style={{position: 'absolute', left: x - 30, top: -62 - hop}}>
				<Mascot size={60} wave={mascotWave} />
			</div>
			{LINKS.map((l, i) => {
				const isActive = Math.abs(active - i) < 0.5;
				return (
					<div
						key={l}
						style={{
							position: 'absolute',
							top: PAD,
							left: PAD + W.slice(0, i).reduce((a, b) => a + b, 0),
							width: W[i],
							height: H,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 25,
							fontWeight: 600,
							color: isActive ? '#fff' : dark ? '#E2E8F0' : C.ink,
						}}
					>
						{l}
					</div>
				);
			})}
			<div
				style={{
					position: 'absolute',
					top: PAD + 6,
					left: langX,
					width: LANG_W,
					height: H - 12,
					borderRadius: 999,
					background: dark ? 'rgba(30,41,59,0.85)' : '#E2E8F0',
					display: 'flex',
				}}
			>
				<div
					style={{
						position: 'absolute',
						top: 4,
						left: 4 + lang * (LANG_W / 2 - 4),
						width: LANG_W / 2 - 4,
						height: H - 20,
						borderRadius: 999,
						background: C.blueBrand,
					}}
				/>
				{['ID', 'EN'].map((t, i) => (
					<div
						key={t}
						style={{
							position: 'relative',
							flex: 1,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 21,
							fontWeight: 700,
							color: Math.round(lang) === i ? '#fff' : dark ? C.slate2 : C.slate,
						}}
					>
						{t}
					</div>
				))}
			</div>
		</div>
	);
};
