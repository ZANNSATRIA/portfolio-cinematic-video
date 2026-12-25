import {TransitionSeries, springTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {AudioLayer} from './components/AudioLayer';
import {CaptionOverlay} from './components/CaptionOverlay';
import {AudioMode, CaptionLang} from './data/captions';
import {C} from './lib/theme';
import {sceneFrames, transitionFrames} from './lib/timing';
import {Scene1} from './scenes/Scene1Hero';
import {Scene2} from './scenes/Scene2Identity';
import {Scene3} from './scenes/Scene3Credibility';
import {Scene4} from './scenes/Scene4PowerPortfolio';
import {Scene5} from './scenes/Scene5TechInstruments';
import {Scene6} from './scenes/Scene6Outro';

export type PromoProps = {
	audioMode: AudioMode;
	showCaptions: boolean;
	captionLang: CaptionLang;
};

export const DEFAULT_PROMO_PROPS: PromoProps = {
	audioMode: 'vo-ready-bed',
	showCaptions: false,
	captionLang: 'id',
};

export const PromoComposition: React.FC<PromoProps> = ({
	audioMode = 'vo-ready-bed',
	showCaptions = false,
	captionLang = 'id',
}) => {
	const {fps} = useVideoConfig();
	const T = transitionFrames(fps);
	const durations = sceneFrames(fps);
	const timing = springTiming({config: {damping: 200}, durationInFrames: T});

	return (
		<AbsoluteFill style={{backgroundColor: C.dark}}>
			<TransitionSeries>
				<TransitionSeries.Sequence durationInFrames={durations[0]}>
					<Scene1 />
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition presentation={fade()} timing={timing} />

				<TransitionSeries.Sequence durationInFrames={durations[1]}>
					<Scene2 />
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={timing} />

				<TransitionSeries.Sequence durationInFrames={durations[2]}>
					<Scene3 />
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition presentation={fade()} timing={timing} />

				<TransitionSeries.Sequence durationInFrames={durations[3]}>
					<Scene4 />
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={timing} />

				<TransitionSeries.Sequence durationInFrames={durations[4]}>
					<Scene5 />
				</TransitionSeries.Sequence>

				<TransitionSeries.Transition presentation={fade()} timing={timing} />

				<TransitionSeries.Sequence durationInFrames={durations[5]}>
					<Scene6 />
				</TransitionSeries.Sequence>
			</TransitionSeries>

			<CaptionOverlay show={showCaptions} lang={captionLang} />
			<AudioLayer audioMode={audioMode} />
		</AbsoluteFill>
	);
};
