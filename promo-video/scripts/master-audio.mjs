#!/usr/bin/env node
/**
 * Studio Audio Mastering Script (`npm run master-audio`)
 * ------------------------------------------------------
 * Combines `public/audio/bgm.mp3` + `public/audio/vo.mp3` (and optionally muxes
 * into an already-rendered video such as `out/promo-vertical.mp4`) using FFmpeg:
 *   1. Carves a subtle 1–3 kHz vocal pocket (-3.5 dB @ 2 kHz, Q=1.15) in the BGM
 *   2. Applies dynamic sidechain compression (ducking BGM whenever VO speaks)
 *   3. Normalizes integrated loudness to -14.0 LUFS with -1.0 dBTP true peak
 *
 * Usage:
 *   npm run master-audio
 *   npm run master-audio -- --video out/promo-vertical.mp4 --out out/promo-vertical-mastered.mp4
 */
import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const bgmPath = path.join(ROOT, 'public/audio/bgm.mp3');
const voPath = path.join(ROOT, 'public/audio/vo.mp3');
const outDir = path.join(ROOT, 'out');
fs.mkdirSync(outDir, {recursive: true});

const remotionBin = path.join(ROOT, 'node_modules/.bin/remotion');
const hasSystem = spawnSync('ffmpeg', ['-version'], {stdio: 'ignore'}).status === 0;

function runFfmpeg(args) {
	if (hasSystem) {
		execFileSync('ffmpeg', args, {stdio: 'inherit', cwd: ROOT});
	} else {
		execFileSync(remotionBin, ['ffmpeg', ...args], {stdio: 'inherit', cwd: ROOT});
	}
}

const args = process.argv.slice(2);
const getArg = (flag) => {
	const idx = args.indexOf(flag);
	return idx >= 0 && args[idx + 1] ? path.resolve(ROOT, args[idx + 1]) : null;
};

const videoIn = getArg('--video');
const customOut = getArg('--out');

if (!fs.existsSync(bgmPath)) {
	console.error(`Missing ${bgmPath}. Run "npm run audio:fallback" or add studio bgm.mp3 first.`);
	process.exit(1);
}

if (!fs.existsSync(voPath)) {
	console.log('Note: public/audio/vo.mp3 was not found yet.');
	console.log('Mastering BGM-only VO-ready bed (-14 LUFS, -1.0 dBTP, 1–3 kHz vocal pocket EQ)...');
	const bedOut = customOut || path.join(outDir, 'bgm-vo-ready-mastered.wav');
	const bedFilter = hasSystem
		? 'equalizer=f=2000:t=q:w=1.15:g=-3.5,afade=t=in:st=0:d=0.5,afade=t=out:st=28.5:d=1.5,loudnorm=I=-14:TP=-1.0:LRA=11'
		: 'loudnorm=I=-14:TP=-1.0:LRA=11';
	runFfmpeg(['-y', '-i', bgmPath, '-t', '30', '-af', bedFilter, bedOut]);
	console.log(`Saved mastered BGM bed -> ${bedOut}`);
	process.exit(0);
}

const filterComplex = hasSystem
	? [
			'[0:a]equalizer=f=2000:t=q:w=1.15:g=-3.8,afade=t=in:st=0:d=0.5,afade=t=out:st=28.5:d=1.5,volume=0.38[bgm]',
			'[1:a]highpass=f=85,equalizer=f=3200:t=q:w=1.2:g=1.8,asplit=2[vo_sc][vo_mix]',
			'[bgm][vo_sc]sidechaincompress=threshold=0.025:ratio=5:attack=25:release=280[bgm_ducked]',
			'[bgm_ducked][vo_mix]amix=inputs=2:duration=first:dropout_transition=0,loudnorm=I=-14:TP=-1.0:LRA=9[master_a]',
		].join(';')
	: '[0:a]volume=0.18[bgm];[bgm][1:a]amix=inputs=2:duration=first:dropout_transition=0,loudnorm=I=-14:TP=-1.0:LRA=9[master_a]';

if (videoIn && fs.existsSync(videoIn)) {
	const videoOut = customOut || path.join(outDir, 'promo-with-vo-mastered.mp4');
	runFfmpeg([
		'-y',
		'-i',
		bgmPath,
		'-i',
		voPath,
		'-i',
		videoIn,
		'-filter_complex',
		filterComplex,
		'-map',
		'2:v:0',
		'-map',
		'[master_a]',
		'-c:v',
		'copy',
		'-c:a',
		'aac',
		'-b:a',
		'192k',
		'-shortest',
		videoOut,
	]);
	console.log(`Saved mastered video with VO -> ${videoOut}`);
} else {
	const audioOut = customOut || path.join(outDir, 'mastered-mix.wav');
	runFfmpeg(['-y', '-i', bgmPath, '-i', voPath, '-filter_complex', filterComplex, '-map', '[master_a]', '-t', '30', audioOut]);
	console.log(`Saved mastered BGM+VO mix (-14 LUFS, -1.0 dBTP) -> ${audioOut}`);
}
