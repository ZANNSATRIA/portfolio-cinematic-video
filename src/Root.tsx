import React from 'react';
import {Composition} from 'remotion';
import {ShowcaseComposition} from './ShowcaseComposition';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './data/portfolioData';

export const RemotionRoot: React.FC = () => {
	return (
		<Composition
			id="PortfolioShowcase"
			component={ShowcaseComposition}
			durationInFrames={TOTAL_FRAMES}
			fps={FPS}
			width={WIDTH}
			height={HEIGHT}
		/>
	);
};
