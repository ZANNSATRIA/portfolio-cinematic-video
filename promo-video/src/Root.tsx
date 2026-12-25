import React from 'react';
import {Composition} from 'remotion';
import {DEFAULT_PROMO_PROPS, PromoComposition} from './PromoComposition';
import {TOTAL_FRAMES, VIDEO_FPS} from './lib/timing';

/**
 * Dual responsive compositions built from the exact same scene components:
 *  1. PortfolioVertical  (1080x1920, 9:16 — Reels / TikTok / YouTube Shorts)
 *  2. PortfolioLandscape (1920x1080, 16:9 — LinkedIn / YouTube / Website Embed)
 *
 * Total duration is strictly 30.0 seconds (1800 frames @ 60fps, or 900 frames @ 30fps).
 */
export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="PortfolioVertical"
				component={PromoComposition}
				durationInFrames={TOTAL_FRAMES}
				fps={VIDEO_FPS}
				width={1080}
				height={1920}
				defaultProps={DEFAULT_PROMO_PROPS}
			/>
			<Composition
				id="PortfolioLandscape"
				component={PromoComposition}
				durationInFrames={TOTAL_FRAMES}
				fps={VIDEO_FPS}
				width={1920}
				height={1080}
				defaultProps={DEFAULT_PROMO_PROPS}
			/>
		</>
	);
};
