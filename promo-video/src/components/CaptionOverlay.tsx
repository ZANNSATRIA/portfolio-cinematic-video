import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CAPTION_CUES, CaptionLang} from '../data/captions';
import {ease} from '../lib/motion';
import {C, FONT, useLayout} from '../lib/theme';

/** Optional broadcast subtitle bar (hidden by default until VO is attached). */
export const CaptionOverlay: React.FC<{show: boolean; lang: CaptionLang}> = ({show, lang}) => {
	const {frame, fps, vertical} = useLayout();
	if (!show) return null;

	const t = frame / fps;
	const cue = CAPTION_CUES.find((c) => t >= c.startSec && t <= c.endSec);
	if (!cue) return null;

	const fadeIn = ease(frame, [cue.startSec * fps, (cue.startSec + 0.2) * fps], [0, 1]);
	const fadeOut = ease(frame, [(cue.endSec - 0.2) * fps, cue.endSec * fps], [1, 0]);
	const opacity = fadeIn * fadeOut;

	return (
		<AbsoluteFill style={{pointerEvents: 'none', fontFamily: FONT}}>
			<div
				style={{
					position: 'absolute',
					left: vertical ? 64 : 260,
					right: vertical ? 64 : 260,
					bottom: vertical ? 110 : 54,
					display: 'flex',
					justifyContent: 'center',
					opacity,
					transform: `translateY(${(1 - opacity) * 14}px)`,
				}}
			>
				<div
					style={{
						padding: vertical ? '20px 34px' : '16px 32px',
						borderRadius: 24,
						background: 'rgba(7, 11, 20, 0.82)',
						border: `1.5px solid rgba(96, 165, 250, 0.4)`,
						backdropFilter: 'blur(12px)',
						boxShadow: '0 16px 36px rgba(0, 0, 0, 0.35)',
						color: '#F8FAFC',
						fontSize: vertical ? 33 : 30,
						fontWeight: 600,
						lineHeight: 1.35,
						textAlign: 'center',
						maxWidth: vertical ? 920 : 1280,
					}}
				>
					<span style={{color: C.sky, fontWeight: 800, marginRight: 10}}>●</span>
					{cue[lang]}
				</div>
			</div>
		</AbsoluteFill>
	);
};
