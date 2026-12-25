import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {ease} from '../lib/motion';

/** Word-by-word masked slide-up reveal (overflow hidden + translateY 110% → 0). */
export const MaskedText: React.FC<{
	text: string;
	delay: number; // frames
	stagger?: number; // frames @60fps
	durationSec?: number;
	style?: React.CSSProperties;
	wordStyle?: (word: string, i: number) => React.CSSProperties | undefined;
	justify?: React.CSSProperties['justifyContent'];
}> = ({text, delay, stagger = 4, durationSec = 0.6, style, wordStyle, justify = 'flex-start'}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const st = (stagger * fps) / 60;
	const words = text.split(' ');
	return (
		<div style={{display: 'flex', flexWrap: 'wrap', columnGap: '0.24em', justifyContent: justify, ...style}}>
			{words.map((w, i) => {
				const s0 = delay + i * st;
				const p = ease(frame, [s0, s0 + durationSec * fps], [0, 1]);
				return (
					<span key={i} style={{overflow: 'hidden', display: 'inline-block', padding: '0.06em 0.02em 0.1em', margin: '-0.06em -0.02em -0.1em'}}>
						<span style={{display: 'inline-block', transform: `translateY(${(1 - p) * 110}%)`, ...wordStyle?.(w, i)}}>{w}</span>
					</span>
				);
			})}
		</div>
	);
};
