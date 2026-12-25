import React, {useEffect, useState} from 'react';
import {Audio, Sequence, continueRender, delayRender, staticFile, useVideoConfig} from 'remotion';
import {AudioMode, CAPTION_CUES} from '../data/captions';
import {ease} from '../lib/motion';

interface SfxEvent {
	sec: number;
	file: 'whoosh.wav' | 'click.wav' | 'power-on.wav' | 'pop.wav' | 'chime.wav';
	volume: number;
}

/** Frame-accurate SFX cue list synced to visual beats across Scenes 1–6. */
export const SFX_EVENTS: SfxEvent[] = [
	// Scene 1: particle converge & whip-zoom exit
	{sec: 0.08, file: 'whoosh.wav', volume: 0.42},
	{sec: 0.86, file: 'pop.wav', volume: 0.3},
	{sec: 3.64, file: 'whoosh.wav', volume: 0.55},

	// Scene 2: navbar drop, mascot spring hop, 3 focus badge slides
	{sec: 4.3, file: 'pop.wav', volume: 0.34},
	{sec: 5.05, file: 'pop.wav', volume: 0.42},
	{sec: 6.5, file: 'pop.wav', volume: 0.3},
	{sec: 6.8, file: 'pop.wav', volume: 0.3},
	{sec: 7.1, file: 'pop.wav', volume: 0.3},
	{sec: 9.88, file: 'whoosh.wav', volume: 0.45},

	// Scene 3: 3D cards & glassmorphic folder fan-out + verified badges
	{sec: 10.28, file: 'pop.wav', volume: 0.3},
	{sec: 13.05, file: 'whoosh.wav', volume: 0.48},
	{sec: 14.05, file: 'pop.wav', volume: 0.36},
	{sec: 14.25, file: 'pop.wav', volume: 0.38},
	{sec: 15.88, file: 'whoosh.wav', volume: 0.44},

	// Scene 4: cursor click on ⏻ + Light Mode power-on wipe + carousel slide
	{sec: 17.12, file: 'click.wav', volume: 0.62},
	{sec: 17.18, file: 'power-on.wav', volume: 0.64},
	{sec: 19.28, file: 'whoosh.wav', volume: 0.4},
	{sec: 21.88, file: 'whoosh.wav', volume: 0.44},

	// Scene 5: diagonal bento wave pops + micro UI click/toggle
	{sec: 22.18, file: 'pop.wav', volume: 0.32},
	{sec: 22.44, file: 'pop.wav', volume: 0.32},
	{sec: 22.7, file: 'pop.wav', volume: 0.32},
	{sec: 24.05, file: 'click.wav', volume: 0.46},
	{sec: 24.95, file: 'click.wav', volume: 0.44},
	{sec: 25.88, file: 'whoosh.wav', volume: 0.44},

	// Scene 6: MUHAMMAD SATRIA spring overshoot & URL light sweep chime
	{sec: 26.96, file: 'pop.wav', volume: 0.38},
	{sec: 27.14, file: 'chime.wav', volume: 0.48},
	{sec: 27.85, file: 'chime.wav', volume: 0.42},
];

/**
 * Safely mounts `public/audio/vo.mp3` ONLY if the file actually exists,
 * so rendering never errors before the project owner uploads their VO track.
 */
const OptionalVoTrack: React.FC = () => {
	const [handle] = useState(() => delayRender('Checking optional vo.mp3'));
	const [exists, setExists] = useState(false);
	const voUrl = staticFile('audio/vo.mp3');

	useEffect(() => {
		let cancelled = false;
		fetch(voUrl, {method: 'HEAD'})
			.then((res) => {
				const ct = res.headers.get('content-type') || '';
				if (!cancelled && res.ok && !ct.includes('text/html')) {
					setExists(true);
				}
			})
			.catch(() => {
				// Optional VO file not uploaded yet — render continues without error.
			})
			.finally(() => {
				if (!cancelled) continueRender(handle);
			});
		return () => {
			cancelled = true;
		};
	}, [handle, voUrl]);

	if (!exists) return null;
	return <Audio src={voUrl} volume={1} />;
};

export const AudioLayer: React.FC<{audioMode: AudioMode}> = ({audioMode}) => {
	const {fps} = useVideoConfig();

	const bgmVolume = (f: number) => {
		// Global 0.5s fade-in and 1.5s fade-out over the 30.0s timeline
		const fadeIn = ease(f, [0, 0.5 * fps], [0, 1]);
		const fadeOut = ease(f, [28.5 * fps, 30.0 * fps], [1, 0]);
		const masterEnv = fadeIn * fadeOut;

		if (audioMode === 'full-music') {
			return 0.52 * masterEnv;
		}

		if (audioMode === 'vo-ready-bed') {
			// 0.36 on intro/outro, smoothly lowered to 0.16 during 00:01–00:28
			const duckIn = ease(f, [0.75 * fps, 1.25 * fps], [0, 1]);
			const duckOut = ease(f, [27.75 * fps, 28.25 * fps], [1, 0]);
			const bed = 0.36 - (0.36 - 0.16) * (duckIn * duckOut);
			return bed * masterEnv;
		}

		// 'with-vo': dynamic ducking (0.14 while VO cue is active, 0.38 in pauses)
		let voActivity = 0;
		for (const cue of CAPTION_CUES) {
			const att = ease(f, [(cue.startSec - 0.22) * fps, (cue.startSec + 0.08) * fps], [0, 1]);
			const rel = ease(f, [(cue.endSec - 0.08) * fps, (cue.endSec + 0.28) * fps], [1, 0]);
			voActivity = Math.max(voActivity, att * rel);
		}
		const ducked = 0.38 - (0.38 - 0.14) * voActivity;
		return ducked * masterEnv;
	};

	return (
		<>
			{/* 30-second Background Music */}
			<Audio src={staticFile('audio/bgm.mp3')} volume={bgmVolume} />

			{/* Optional Voice Over track (only mounted in 'with-vo' mode if vo.mp3 exists) */}
			{audioMode === 'with-vo' && <OptionalVoTrack />}

			{/* Synced Motion Graphics SFX */}
			{SFX_EVENTS.map((ev, idx) => (
				<Sequence key={`${ev.file}-${idx}`} from={Math.round(ev.sec * fps)} layout="none">
					<Audio src={staticFile(`audio/sfx/${ev.file}`)} volume={ev.volume} />
				</Sequence>
			))}
		</>
	);
};
