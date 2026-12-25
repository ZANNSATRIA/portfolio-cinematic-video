import {loadFont} from '@remotion/google-fonts/Inter';
import {useCurrentFrame, useVideoConfig} from 'remotion';

// Same font as muhammadsatria.web.app (styles.css → --font-sans: "Inter")
export const {fontFamily: FONT} = loadFont('normal', {
	weights: ['400', '500', '600', '700', '800', '900'],
	subsets: ['latin'],
});

// Palette taken from the site's styles.css (#2563eb, #0f172a, #f8fafc, #64748b, #3c84f6 …)
export const C = {
	dark: '#070B14',
	dark2: '#0B1220',
	blue: '#2563EB',
	blueDeep: '#1D4ED8',
	blueBrand: '#3C84F6',
	sky: '#60A5FA',
	skySoft: '#93C5FD',
	light: '#F8FAFC',
	card: '#FFFFFF',
	ink: '#0F172A',
	slate: '#64748B',
	slate2: '#94A3B8',
	line: '#E2E8F0',
	blueTint: '#EFF6FF',
};

export const useLayout = () => {
	const {width, height, fps} = useVideoConfig();
	const frame = useCurrentFrame();
	const vertical = height > width;
	const s = (sec: number) => Math.round(sec * fps);
	return {width, height, fps, frame, vertical, s};
};
