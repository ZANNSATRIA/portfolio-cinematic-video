import React from 'react';

/* Electrical instruments — geometry copied from the site's "Electrical
   Engineering Instruments" section (#eeFloatStage), with live readouts. */

export const Multimeter: React.FC<{size: number; value: string; needle?: number}> = ({size, value, needle = 0}) => (
	<svg viewBox="0 0 88 104" width={size} height={(size * 104) / 88} fill="none">
		<rect x="14" y="6" width="60" height="88" rx="12" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
		<rect x="20" y="13" width="48" height="24" rx="5" fill="#1e3a8a" />
		<rect x="23" y="16" width="42" height="18" rx="3" fill="#dbeafe" />
		<text x="44" y="29" textAnchor="middle" fill="#1d4ed8" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="800">{value}</text>
		<circle cx="44" cy="56" r="15" fill="#1e293b" stroke="#3b82f6" strokeWidth="2.2" />
		<line x1="44" y1="56" x2="53" y2="47" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" style={{transformOrigin: '44px 56px', transform: `rotate(${needle}deg)`}} />
		<circle cx="28" cy="80" r="4.5" fill="#ef4444" />
		<circle cx="44" cy="80" r="4.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
		<circle cx="60" cy="80" r="4.5" fill="#3b82f6" />
	</svg>
);

export const Oscilloscope: React.FC<{size: number; phase: number; amp?: number}> = ({size, phase, amp = 1}) => {
	const pts: string[] = [];
	for (let i = 0; i <= 56; i++) {
		const x = 16 + i;
		const y = 42 - Math.sin(i * 0.225 + phase) * 16 * amp;
		pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`);
	}
	return (
		<svg viewBox="0 0 112 84" width={size} height={(size * 84) / 112} fill="none">
			<rect x="6" y="10" width="100" height="64" rx="11" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
			<rect x="14" y="18" width="60" height="48" rx="6" fill="#071329" stroke="#1d4ed8" strokeWidth="1.5" />
			<line x1="16" y1="42" x2="72" y2="42" stroke="rgba(96,165,250,0.22)" strokeWidth="1" />
			<line x1="44" y1="20" x2="44" y2="64" stroke="rgba(96,165,250,0.22)" strokeWidth="1" />
			<path d={pts.join(' ')} stroke="#38bdf8" strokeWidth="2.6" strokeLinecap="round" fill="none" style={{filter: 'drop-shadow(0 0 2px #38bdf8)'}} />
			<circle cx="88" cy="27" r="5" fill="#2563eb" />
			<circle cx="88" cy="43" r="5" fill="#334155" stroke="#60a5fa" strokeWidth="1.5" />
			<circle cx="88" cy="57" r="3.5" fill="#10b981" />
		</svg>
	);
};

export const PowerSupply: React.FC<{size: number; value: string}> = ({size, value}) => (
	<svg viewBox="0 0 108 86" width={size} height={(size * 86) / 108} fill="none">
		<rect x="8" y="14" width="92" height="58" rx="10" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
		<rect x="16" y="22" width="44" height="22" rx="4" fill="#071329" stroke="#2563eb" strokeWidth="1.4" />
		<text x="38" y="37" textAnchor="middle" fill="#60a5fa" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="800">{value}</text>
		<circle cx="78" cy="30" r="7" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.8" />
		<circle cx="78" cy="52" r="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
		<circle cx="23" cy="58" r="4.5" fill="#ef4444" />
		<circle cx="38" cy="58" r="4.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.8" />
		<circle cx="53" cy="58" r="4.5" fill="#10b981" />
	</svg>
);

export const ClampMeter: React.FC<{size: number; value: string; needle?: number}> = ({size, value, needle = 0}) => (
	<svg viewBox="0 0 90 104" width={size} height={(size * 104) / 90} fill="none">
		<path d="M32 38 C24 14, 66 14, 58 38" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" fill="none" />
		<rect x="24" y="36" width="42" height="58" rx="11" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
		<rect x="30" y="44" width="30" height="16" rx="3.5" fill="#dbeafe" />
		<text x="45" y="56" textAnchor="middle" fill="#1d4ed8" fontFamily="Inter,sans-serif" fontSize="9.5" fontWeight="800">{value}</text>
		<circle cx="45" cy="74" r="9" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
		<line x1="45" y1="74" x2="51" y2="69" stroke="#60a5fa" strokeWidth="2.2" strokeLinecap="round" style={{transformOrigin: '45px 74px', transform: `rotate(${needle}deg)`}} />
	</svg>
);
