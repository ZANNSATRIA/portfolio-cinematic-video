#!/usr/bin/env node
/**
 * 36.0-Second Hybrid Cinema Trailer Score & Synced SFX Generator
 * --------------------------------------------------------------
 * Synthesizes a multi-layered electronic cinema showreel score synced directly
 * to the 6 scene cut timestamps (5.5s, 11.5s, 17.5s, 20.5s, 23.5s, 26.5s, 31.5s):
 *   - Deep Cinema Sub-Impact / Braaam on Intro & major transitions
 *   - 120 BPM hybrid dark-tech chord progression (Dm9 -> Bbmaj7 -> Fmaj9 -> Csus4)
 *   - Driving sidechained bass pulse, muted 16th arpeggio & brushed hi-hat
 *   - Pre-transition bandpass pink-noise risers + glitch digital bursts at exact cuts
 *   - Warm FM crystalline chime resolving across Scene 06 Closing
 *   - Mastered with FFmpeg loudnorm (-14 LUFS, -1.0 dBTP) into MP3 192 kbps
 */
import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'public/audio');
fs.mkdirSync(AUDIO_DIR, {recursive: true});

const SR = 48000;
const DUR = 36.0;
const N = Math.floor(DUR * SR);
const L = new Float32Array(N);
const R = new Float32Array(N);

const CUTS = [5.5, 11.5, 17.5, 20.5, 23.5, 26.5, 31.5];

let rng = 0x2468ace1;
function rand() {
	rng ^= rng << 13;
	rng ^= rng >>> 17;
	rng ^= rng << 5;
	return ((rng >>> 0) / 0xffffffff) * 2 - 1;
}

function makePink() {
	let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
	return () => {
		const w = rand();
		b0 = 0.99886 * b0 + w * 0.0555179;
		b1 = 0.99332 * b1 + w * 0.0750759;
		b2 = 0.96900 * b2 + w * 0.1538520;
		b3 = 0.86650 * b3 + w * 0.3104856;
		b4 = 0.55000 * b4 + w * 0.5329522;
		b5 = -0.7616 * b5 - w * 0.0168980;
		const p = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
		b6 = w * 0.115926;
		return p;
	};
}

function makeSvf() {
	let lp = 0, bp = 0;
	return (x, cutoffHz, q = 1.6) => {
		const f = 2 * Math.sin(Math.PI * Math.min(0.42, cutoffHz / SR));
		const damp = 1 / Math.max(0.5, q);
		lp += f * bp;
		const hp = x - lp - damp * bp;
		bp += f * hp;
		return {lp, bp, hp};
	};
}

const pinkL = makePink();
const pinkR = makePink();
const padLpL = makeSvf();
const padLpR = makeSvf();
const hatHpL = makeSvf();
const hatHpR = makeSvf();
const riserSvfL = makeSvf();
const riserSvfR = makeSvf();

// Dm9 -> Bbmaj7 -> Fmaj9 -> Csus4 (epic modern dark cinema tech)
const chords = [
	{sub: 36.71, pad: [146.83, 220.0, 261.63, 329.63, 349.23], arp: [293.66, 349.23, 440.0, 523.25]},
	{sub: 58.27, pad: [116.54, 174.61, 220.0, 293.66, 349.23], arp: [233.08, 293.66, 349.23, 440.0]},
	{sub: 43.65, pad: [174.61, 220.0, 261.63, 329.63, 392.0], arp: [349.23, 440.0, 523.25, 659.25]},
	{sub: 65.41, pad: [130.81, 196.0, 261.63, 293.66, 392.0], arp: [261.63, 293.66, 392.0, 523.25]},
];

const beatSec = 0.5; // 120 BPM
const dlyN = Math.floor(0.375 * SR);
const dlyL = new Float32Array(dlyN);
const dlyR = new Float32Array(dlyN);
let dIdx = 0;

for (let i = 0; i < N; i++) {
	const t = i / SR;
	const ch = chords[Math.floor(t / 4.0) % chords.length];

	// Dynamic energy arc: atmospheric Intro -> driving middle showcase -> majestic closing resolve
	const drive = t < 5.2 ? 0.32 : t < 31.5 ? 1.0 : Math.max(0.18, 1.0 - (t - 31.5) * 0.25);

	// Quarter-note sidechain pump
	const beatPos = (t % beatSec) / beatSec;
	const sidechain = 1.0 - drive * 0.42 * Math.exp(-beatPos * 7.5);

	// 1. Rich Stereo Cinema Pad
	let pL = 0, pR = 0;
	for (let v = 0; v < ch.pad.length; v++) {
		const f = ch.pad[v];
		const det = 0.0028 * (v % 2 ? 1 : -1);
		pL += (Math.sin(2 * Math.PI * f * (1 - det) * t) + 0.4 * Math.sin(4 * Math.PI * f * (1 - det) * t) + 0.16 * Math.sin(6 * Math.PI * f * t)) * 0.095;
		pR += (Math.sin(2 * Math.PI * f * (1 + det) * t + 0.5) + 0.4 * Math.sin(4 * Math.PI * f * (1 + det) * t) + 0.16 * Math.sin(6 * Math.PI * f * t)) * 0.095;
	}
	const cutoff = 720 + 780 * drive + 260 * Math.sin(t * 0.6);
	const padL = padLpL(pL, cutoff, 0.9).lp * sidechain;
	const padR = padLpR(pR, cutoff * 1.03, 0.9).lp * sidechain;

	// 2. Driving Sub-Bass Pulse & Punchy Trailer Kick (scenes 2–5)
	const eighth = t % 0.25;
	const subEnv = Math.min(1, eighth / 0.01) * Math.exp(-eighth * 5.8);
	const sub = Math.sin(2 * Math.PI * ch.sub * 2 * t) * subEnv * (0.22 + 0.18 * drive);

	const kickT = t % beatSec;
	const kickFreq = 42 + 115 * Math.exp(-kickT * 42);
	const kick = t >= 5.5 && t < 31.5 ? Math.sin(2 * Math.PI * kickFreq * kickT) * Math.exp(-kickT * 14) * 0.34 : 0;

	// 3. Muted 16th-Note Tech Pluck Arpeggio with Ping-Pong Stereo Delay
	const stepIdx = Math.floor(t / 0.125);
	const stepT = t - stepIdx * 0.125;
	const arpPat = [0, 2, 1, 3, 2, 3, 1, 0];
	const af = ch.arp[arpPat[stepIdx % arpPat.length]];
	const aVel = (t >= 2.0 && t < 32.0 ? 1 : 0.2) * (stepIdx % 4 === 0 ? 0.14 : 0.085) * drive;
	const pluck =
		Math.min(1, stepT / 0.004) *
		Math.exp(-stepT * 24) *
		(Math.sin(2 * Math.PI * af * stepT) + 0.3 * Math.sin(4 * Math.PI * af * stepT) * Math.exp(-stepT * 50)) *
		aVel;
	const fbL = dlyL[dIdx];
	const fbR = dlyR[dIdx];
	dlyL[dIdx] = pluck * 0.72 + fbR * 0.38;
	dlyR[dIdx] = pluck * 0.42 + fbL * 0.38;
	dIdx = (dIdx + 1) % dlyN;

	// 4. Crisp Brushed 16th Tech Shaker
	const hatEnv = t >= 5.5 && t < 31.5 ? Math.exp(-stepT * 62) * (stepIdx % 4 === 2 ? 0.08 : 0.032) : 0;
	const hatL = hatHpL(pinkL(), 6500, 0.9).hp * hatEnv;
	const hatR = hatHpR(pinkR(), 6800, 0.9).hp * hatEnv;

	// 5. Cinema Intro Braaam Impact (0.05s) + Synced Cut Impacts, Risers & Digital Glitch Bursts
	let sfxL = 0, sfxR = 0;
	if (t < 2.2) {
		const bt = Math.max(0, t - 0.05);
		const env = Math.min(1, bt / 0.04) * Math.exp(-bt * 1.45);
		const br = (Math.sin(2 * Math.PI * 55 * bt) * 0.55 + Math.sin(2 * Math.PI * 110.2 * bt) * 0.3 + Math.sin(2 * Math.PI * 165 * bt) * 0.15) * env * 0.52;
		sfxL += br;
		sfxR += br;
	}

	for (const c of CUTS) {
		// Pre-cut riser sweep (0.6s before cut)
		const dtPre = c - t;
		if (dtPre > 0 && dtPre < 0.6) {
			const u = 1 - dtPre / 0.6;
			const cutHz = 280 + 3600 * u * u;
			const env = u * u * 0.55;
			sfxL += riserSvfL(pinkL(), cutHz, 2.5).bp * env;
			sfxR += riserSvfR(pinkR(), cutHz * 1.04, 2.5).bp * env;
		}
		// Exact cut sub-drop + digital glitch transient
		const dtPost = t - c;
		if (dtPost >= 0 && dtPost < 0.55) {
			const fSub = 44 + 88 * Math.exp(-dtPost * 18);
			const subHit = Math.sin(2 * Math.PI * fSub * dtPost) * Math.exp(-dtPost * 6.5) * 0.45;
			const glitch = dtPost < 0.14 ? Math.sin(2 * Math.PI * (1800 + 900 * Math.floor(dtPost * 90)) * dtPost) * Math.exp(-dtPost * 28) * 0.18 : 0;
			sfxL += subHit + glitch;
			sfxR += subHit - glitch * 0.8;
		}
	}

	// 6. Resolving Crystalline FM Chime on Closing Lockup (32.0s)
	if (t >= 31.95) {
		const ct = t - 31.95;
		const notes = [523.25, 659.25, 783.99, 1046.5, 1174.66];
		for (let k = 0; k < notes.length; k++) {
			const nt = Math.max(0, ct - k * 0.05);
			if (nt <= 0) continue;
			const f = notes[k];
			const mod = Math.sin(2 * Math.PI * f * 2 * nt) * Math.exp(-nt * 7) * 0.65;
			const env = Math.min(1, nt / 0.01) * Math.exp(-nt * 1.35) * 0.12;
			sfxL += Math.sin(2 * Math.PI * f * nt + mod) * env;
			sfxR += Math.sin(2 * Math.PI * (f * 1.002) * nt + mod + 0.3) * env;
		}
	}

	// Master fade-in (0.3s) and smooth cinema fade-out (34.4s -> 36.0s)
	const fadeIn = Math.min(1, t / 0.3);
	const fadeOut = t > 34.4 ? Math.max(0, (36.0 - t) / 1.6) : 1;
	const master = fadeIn * fadeOut;

	L[i] = (padL + sub + kick + pluck + fbL * 0.55 + hatL + sfxL) * master;
	R[i] = (padR + sub + kick + pluck * 0.85 + fbR * 0.55 + hatR + sfxR) * master;
}

// Write intermediate 48kHz stereo WAV
const wavPath = path.join(AUDIO_DIR, 'cinematic_score.wav');
const mp3Path = path.join(AUDIO_DIR, 'cinematic_score.mp3');
const dataBytes = N * 4;
const buf = Buffer.alloc(44 + dataBytes);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + dataBytes, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt16LE(16, 16);
buf.writeUInt32LE(0x00020001, 20);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write('data', 36);
buf.writeUInt32LE(dataBytes, 40);

let off = 44;
for (let i = 0; i < N; i++) {
	const l = Math.max(-0.98, Math.min(0.98, Math.tanh(L[i])));
	const r = Math.max(-0.98, Math.min(0.98, Math.tanh(R[i])));
	buf.writeInt16LE(Math.round(l * 32767), off);
	buf.writeInt16LE(Math.round(r * 32767), off + 2);
	off += 4;
}
fs.writeFileSync(wavPath, buf);

const remotionBin = path.join(ROOT, 'node_modules/.bin/remotion');
const hasSys = spawnSync('ffmpeg', ['-version'], {stdio: 'ignore'}).status === 0;
const args = ['-y', '-i', wavPath, '-t', '36', '-af', 'loudnorm=I=-14:TP=-1.0:LRA=9', '-codec:a', 'libmp3lame', '-b:a', '192k', mp3Path];
if (hasSys) {
	execFileSync('ffmpeg', args, {stdio: 'ignore', cwd: ROOT});
} else {
	execFileSync(remotionBin, ['ffmpeg', ...args], {stdio: 'ignore', cwd: ROOT});
}
fs.unlinkSync(wavPath);
console.log(`Generated 36.0s mastered cinema trailer score -> ${mp3Path}`);
