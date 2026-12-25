import React from 'react';
import {C} from '../lib/theme';

/** "Electro-Aero Bot" navbar mascot — SVG copied 1:1 from index.html (#navGhost). */
export const Mascot: React.FC<{size: number; wave?: number; style?: React.CSSProperties}> = ({size, wave = 0, style}) => (
	<svg viewBox="0 0 48 48" width={size} height={size} fill="none" style={{overflow: 'visible', ...style}}>
		<g style={{transformOrigin: '24px 40px', transform: `rotate(${wave}deg)`}}>
			<path d="M25.2 1.5 L21.4 7.4 H24.6 L23.2 12 L27.6 5.8 H24.4 L25.2 1.5 Z" fill={C.blueBrand} />
			<path d="M8 21 L2.5 24.5 L8 27.5 Z" fill={C.sky} style={{transformOrigin: '8px 24px', transform: `rotate(${-wave * 2}deg)`}} />
			<path d="M40 21 L45.5 24.5 L40 27.5 Z" fill={C.sky} style={{transformOrigin: '40px 24px', transform: `rotate(${wave * 2.5}deg)`}} />
			<rect x="8" y="11" width="32" height="24" rx="12" fill="#FFFFFF" stroke="#0f172a" strokeWidth="1.6" />
			<rect x="12.5" y="15.5" width="23" height="14" rx="7" fill="#0f172a" />
			<ellipse cx="19" cy="21.5" rx="2" ry="2.4" fill={C.sky} />
			<ellipse cx="29" cy="21.5" rx="2" ry="2.4" fill={C.sky} />
			<path d="M21.2 25.5c1.4 1.3 4.2 1.3 5.6 0" stroke={C.skySoft} strokeWidth="1.5" strokeLinecap="round" />
		</g>
		<rect x="21" y="38" width="6" height="6" rx="1.2" transform="rotate(45 24 41)" fill="#FFFFFF" />
	</svg>
);

/** Power symbol used in the site's "PR⏻JECT" banner. */
export const PowerIcon: React.FC<{size: number; color?: string; glow?: number}> = ({size, color = C.blue, glow = 0}) => (
	<svg viewBox="0 0 100 100" width={size} height={size} style={{overflow: 'visible', filter: glow ? `drop-shadow(0 0 ${glow}px ${color})` : undefined}}>
		<path d="M30 22 A38 38 0 1 0 70 22" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" />
		<line x1="50" y1="8" x2="50" y2="46" stroke={color} strokeWidth="14" strokeLinecap="round" />
	</svg>
);

export const Cursor: React.FC<{size: number}> = ({size}) => (
	<svg viewBox="0 0 32 32" width={size} height={size} style={{filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))'}}>
		<path d="M5 3 L5 25 L11 19.5 L15 28.5 L19 26.8 L15.2 18 L23 18 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
	</svg>
);
