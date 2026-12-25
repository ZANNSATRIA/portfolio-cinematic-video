#!/usr/bin/env node
/**
 * Layered DSP Fallback Audio Generator (Node Float32 Synthesis + FFmpeg Mastering)
 * --------------------------------------------------------------------------------
 * Generates TEMPORARY studio-like multi-layered placeholder audio ONLY when real
 * studio files are not yet placed in `public/audio/`:
 *   - public/audio/sfx/whoosh.wav    (bandpass-swept Paul-Kellet pink noise + stereo pan)
 *   - public/audio/sfx/click.wav     (micro mechanical UI transient + low-mid body)
 *   - public/audio/sfx/power-on.wav  (sub-bass pitch-drop transient + harmonic sweep)
 *   - public/audio/sfx/pop.wav       (upward pitch-enveloped modal pop + bell overtone)
 *   - public/audio/sfx/chime.wav     (FM glass bell + warm Cmaj9 shimmer tail)
 *   - public/audio/bgm-placeholder.wav & public/audio/bgm.mp3
 *     (120 BPM sleek modern tech chord pad: Am9 -> Fmaj7 -> Cmaj9 -> G6,
 *      sidechained sub-pulse, muted pluck arpeggio, brushed 16th shaker)
 */
import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const AUDIO_DIR = path.resolve(ROOT_DIR, 'public/audio');
const SFX_DIR = path.join(AUDIO_DIR, 'sfx');
const SR = 48000;

const remotionBin = path.join(ROOT_DIR, 'node_modules/.bin/remotion');
const hasSystemFfmpeg = spawnSync('ffmpeg', ['-version'], {stdio: 'ignore'}).status === 0;

function runFfmpeg(args) {
	if (hasSystemFfmpeg) {
		execFileSync('ffmpeg', args, {stdio: 'ignore', cwd: ROOT_DIR});
	} else {
		execFileSync(remotionBin, ['ffmpeg', ...args], {stdio: 'ignore', cwd: ROOT_DIR});
	}
}

fs.mkdirSync(SFX_DIR, {recursive: true});

/** Write 48kHz 16-bit stereo WAV from Float32 L/R arrays. */
function writeWav(filePath, left, right) {
	const frames = left.length;
	const dataBytes = frames * 4;
	const buf = Buffer.alloc(44 + dataBytes);
	buf.write('RIFF', 0);
	buf.writeUInt32LE(36 + dataBytes, 4);
	buf.write('WAVE', 8);
	buf.write('fmt ', 12);
	buf.writeUInt16LE(16, 16);
	buf.writeUInt32LE(0x00020001, 20); // PCM=1, channels=2
	buf.writeUInt32LE(SR, 24);
	buf.writeUInt32LE(SR * 4, 28);
	buf.writeUInt16LE(4, 32);
	buf.writeUInt16LE(16, 34);
	buf.write('data', 36);
	buf.writeUInt32LE(dataBytes, 40);

	let off = 44;
	for (let i = 0; i < frames; i++) {
		const l = Math.max(-0.98, Math.min(0.98, Math.tanh(left[i])));
		const r = Math.max(-0.98, Math.min(0.98, Math.tanh(right[i])));
		buf.writeInt16LE(Math.round(l * 32767), off);
		buf.writeInt16LE(Math.round(r * 32767), off + 2);
		off += 4;
	}
	fs.writeFileSync(filePath, buf);
}

/** Deterministic PRNG so fallback renders are reproducible. */
let rngState = 0x13579bdf;
function rand() {
	rngState ^= rngState << 13;
	rngState ^= rngState >>> 17;
	rngState ^= rngState << 5;
	return ((rngState >>> 0) / 0xffffffff) * 2 - 1;
}

/** Paul Kellet's 7-pole pink noise generator. */
function makePinkNoise() {
	let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
	return () => {
		const w = rand();
		b0 = 0.99886 * b0 + w * 0.0555179;
		b1 = 0.99332 * b1 + w * 0.0750759;
		b2 = 0.96900 * b2 + w * 0.1538520;
		b3 = 0.86650 * b3 + w * 0.3104856;
		b4 = 0.55000 * b4 + w * 0.5329522;
		b5 = -0.7616 * b5 - w * 0.0168980;
		const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
		b6 = w * 0.115926;
		return pink;
	};
}

/** Chamberlin state-variable filter returning {lp, bp, hp}. */
function makeSvf() {
	let lp = 0, bp = 0;
	return (x, cutoffHz, q = 2.0) => {
		const f = 2 * Math.sin(Math.PI * Math.min(0.42, cutoffHz / SR));
		const damp = 1 / Math.max(0.5, q);
		lp += f * bp;
		const hp = x - lp - damp * bp;
		bp += f * hp;
		return {lp, bp, hp};
	};
}

// 1. WHOOSH — Bandpass-swept pink noise + sub-air layer + stereo glide
function genWhoosh(target) {
	if (fs.existsSync(target)) return false;
	const dur = 0.48;
	const N = Math.floor(dur * SR);
	const L = new Float32Array(N);
	const R = new Float32Array(N);
	const pinkL = makePinkNoise();
	const pinkR = makePinkNoise();
	const svfL = makeSvf();
	const svfR = makeSvf();
	const airL = makeSvf();
	const airR = makeSvf();

	for (let i = 0; i < N; i++) {
		const u = i / N;
		const env = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 1.7);
		const cutoff = 220 + 2550 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.78)), 1.4);
		const pan = -0.45 + 0.9 * u;
		const nL = pinkL();
		const nR = pinkR();
		const bodyL = svfL(nL, cutoff, 2.35).bp * 1.65 + airL(nL, cutoff * 1.85, 1.2).bp * 0.55;
		const bodyR = svfR(nR, cutoff * 1.03, 2.35).bp * 1.65 + airR(nR, cutoff * 1.9, 1.2).bp * 0.55;
		L[i] = bodyL * env * Math.sqrt(0.5 * (1 - pan));
		R[i] = bodyR * env * Math.sqrt(0.5 * (1 + pan));
	}
	writeWav(target, L, R);
	return true;
}

// 2. CLICK — Crisp tactile UI transient + damped low-mid thump
function genClick(target) {
	if (fs.existsSync(target)) return false;
	const dur = 0.085;
	const N = Math.floor(dur * SR);
	const L = new Float32Array(N);
	const R = new Float32Array(N);
	const pink = makePinkNoise();
	const svf = makeSvf();
	let ph1 = 0, ph2 = 0, ph3 = 0;

	for (let i = 0; i < N; i++) {
		const t = i / SR;
		ph1 += (2 * Math.PI * (2650 * Math.exp(-t * 45))) / SR;
		ph2 += (2 * Math.PI * 5100) / SR;
		ph3 += (2 * Math.PI * (185 * Math.exp(-t * 28))) / SR;
		const snap = (Math.sin(ph1) * 0.55 + Math.sin(ph2) * 0.25) * Math.exp(-t * 260);
		const thump = Math.sin(ph3) * 0.45 * Math.exp(-t * 95);
		const burst = svf(pink(), 3400, 1.8).bp * 1.2 * Math.exp(-t * 320);
		const v = (snap + thump + burst) * 0.9;
		L[i] = v;
		R[i] = v * 0.98;
	}
	writeWav(target, L, R);
	return true;
}

// 3. POWER-ON — Sub-bass transient drop + harmonic upward sweep + lock shimmer
function genPowerOn(target) {
	if (fs.existsSync(target)) return false;
	const dur = 0.86;
	const N = Math.floor(dur * SR);
	const L = new Float32Array(N);
	const R = new Float32Array(N);
	const pink = makePinkNoise();
	const svf = makeSvf();
	let subPh = 0, sw1 = 0, sw2 = 0, sw3 = 0;

	for (let i = 0; i < N; i++) {
		const t = i / SR;
		const u = t / dur;
		// Sub-bass impact drop 110Hz -> 44Hz
		const subFreq = 44 + 66 * Math.exp(-t * 16);
		subPh += (2 * Math.PI * subFreq) / SR;
		const sub = Math.sin(subPh) * Math.exp(-t * 6.5) * 0.62;

		// Harmonic upward sweep 145Hz -> 880Hz (root + fifth + octave)
		const f0 = 145 * Math.pow(6.0, Math.pow(u, 0.68));
		sw1 += (2 * Math.PI * f0) / SR;
		sw2 += (2 * Math.PI * f0 * 1.498) / SR;
		sw3 += (2 * Math.PI * f0 * 2.003) / SR;
		const swEnv = Math.min(1, t / 0.03) * Math.exp(-t * 2.9);
		const sweepL = (Math.sin(sw1) * 0.36 + Math.sin(sw2) * 0.22 + Math.sin(sw3) * 0.14) * swEnv;
		const sweepR = (Math.sin(sw1 + 0.25) * 0.36 + Math.sin(sw2 - 0.3) * 0.22 + Math.sin(sw3 + 0.4) * 0.14) * swEnv;

		// Filtered air rush
		const air = svf(pink(), 400 + 3800 * u, 2.2).bp * Math.exp(-t * 4.2) * 0.55;
		L[i] = sub + sweepL + air;
		R[i] = sub + sweepR + air * 0.94;
	}
	writeWav(target, L, R);
	return true;
}

// 4. POP — Upward pitch-bent soft modal UI pop
function genPop(target) {
	if (fs.existsSync(target)) return false;
	const dur = 0.15;
	const N = Math.floor(dur * SR);
	const L = new Float32Array(N);
	const R = new Float32Array(N);
	let p1 = 0, p2 = 0;

	for (let i = 0; i < N; i++) {
		const t = i / SR;
		const freq = 310 + 470 * (1 - Math.exp(-t * 75));
		p1 += (2 * Math.PI * freq) / SR;
		p2 += (2 * Math.PI * freq * 2.42) / SR;
		const att = Math.min(1, t / 0.004);
		const v = att * (Math.sin(p1) * Math.exp(-t * 36) * 0.65 + Math.sin(p2) * Math.exp(-t * 90) * 0.2);
		L[i] = v * 0.95;
		R[i] = v;
	}
	writeWav(target, L, R);
	return true;
}

// 5. CHIME — Sleek Cmaj9 FM glass bell for brand outro
function genChime(target) {
	if (fs.existsSync(target)) return false;
	const dur = 1.25;
	const N = Math.floor(dur * SR);
	const L = new Float32Array(N);
	const R = new Float32Array(N);
	const notes = [523.25, 659.25, 783.99, 1174.66]; // C5, E5, G5, D6

	for (let i = 0; i < N; i++) {
		const t = i / SR;
		let sL = 0, sR = 0;
		for (let k = 0; k < notes.length; k++) {
			const nt = Math.max(0, t - k * 0.028);
			if (nt <= 0) continue;
			const f = notes[k];
			const att = Math.min(1, nt / 0.008);
			const mod = Math.sin(2 * Math.PI * f * 2.0 * nt) * Math.exp(-nt * 9.5) * 0.8;
			const carL = Math.sin(2 * Math.PI * f * nt + mod);
			const carR = Math.sin(2 * Math.PI * (f * 1.002) * nt + mod + 0.35);
			const dec = Math.exp(-nt * (2.6 + k * 0.35));
			sL += att * carL * dec * 0.22;
			sR += att * carR * dec * 0.22;
		}
		L[i] = sL;
		R[i] = sR;
	}
	writeWav(target, L, R);
	return true;
}

// 6. BGM — 30.0s 120 BPM Sleek Modern Tech Electronic Chord Pad + Pluck Arp + Sub Pulse
function genBgm(wavTarget, mp3Target) {
	const needWav = !fs.existsSync(wavTarget);
	const needMp3 = !fs.existsSync(mp3Target);
	if (!needWav && !needMp3) return false;

	const dur = 30.2;
	const N = Math.floor(dur * SR);
	const L = new Float32Array(N);
	const R = new Float32Array(N);

	const bpm = 120;
	const beatSec = 60 / bpm; // 0.5s
	const barSec = beatSec * 4; // 2.0s

	// 4-chord modern tech progression (2 bars = 4.0s per chord): Am9 -> Fmaj7 -> Cmaj9 -> G6
	const chords = [
		{sub: 55.0, pad: [220.0, 261.63, 329.63, 392.0, 493.88], arp: [440.0, 523.25, 659.25, 783.99]},
		{sub: 43.65, pad: [174.61, 220.0, 261.63, 329.63, 392.0], arp: [349.23, 440.0, 523.25, 659.25]},
		{sub: 65.41, pad: [196.0, 261.63, 329.63, 392.0, 587.33], arp: [523.25, 587.33, 659.25, 783.99]},
		{sub: 49.0, pad: [196.0, 246.94, 293.66, 329.63, 440.0], arp: [392.0, 493.88, 587.33, 659.25]},
	];

	const pinkL = makePinkNoise();
	const pinkR = makePinkNoise();
	const padLpL = makeSvf();
	const padLpR = makeSvf();
	const hatHpL = makeSvf();
	const hatHpR = makeSvf();

	// Stereo ping-pong delay buffer for pluck arpeggio (3/16 dotted eighth = 0.375s)
	const dlySamples = Math.floor(0.375 * SR);
	const dlyL = new Float32Array(dlySamples);
	const dlyR = new Float32Array(dlySamples);
	let dlyIdx = 0;

	for (let i = 0; i < N; i++) {
		const t = i / SR;
		const chordIdx = Math.floor(t / (barSec * 2)) % chords.length;
		const ch = chords[chordIdx];

		// Gentle quarter-note sidechain pulse
		const beatPos = (t % beatSec) / beatSec;
		const sidechain = 0.62 + 0.38 * Math.min(1, beatPos / 0.38);

		// Warm detuned multi-voice pad (kept warm <1.4kHz so vocal 1-3kHz stays clean)
		let rawPadL = 0, rawPadR = 0;
		for (let v = 0; v < ch.pad.length; v++) {
			const f = ch.pad[v];
			// Soft saw-like 3-harmonic blend with stereo detune
			const det = 0.0025 * (v % 2 === 0 ? 1 : -1);
			const fL = f * (1 - det);
			const fR = f * (1 + det);
			rawPadL += (Math.sin(2 * Math.PI * fL * t) + 0.35 * Math.sin(4 * Math.PI * fL * t) + 0.14 * Math.sin(6 * Math.PI * fL * t)) * 0.1;
			rawPadR += (Math.sin(2 * Math.PI * fR * t + 0.4) + 0.35 * Math.sin(4 * Math.PI * fR * t) + 0.14 * Math.sin(6 * Math.PI * fR * t)) * 0.1;
		}
		const padCut = 920 + 380 * Math.sin(t * 0.42);
		const padL = padLpL(rawPadL, padCut, 0.85).lp * sidechain;
		const padR = padLpR(rawPadR, padCut * 1.04, 0.85).lp * sidechain;

		// Eighth-note sub-bass pulse + soft kick transient on beats
		const eighthPos = t % (beatSec / 2);
		const subEnv = Math.min(1, eighthPos / 0.012) * Math.exp(-eighthPos * 5.2);
		const sub = Math.sin(2 * Math.PI * ch.sub * t) * subEnv * 0.32;
		const kickT = t % beatSec;
		const kickFreq = 46 + 90 * Math.exp(-kickT * 38);
		const kick = Math.sin(2 * Math.PI * kickFreq * kickT) * Math.exp(-kickT * 14) * 0.24;

		// Muted 16th-note modern tech pluck arpeggio
		const stepSec = beatSec / 4; // 0.125s
		const stepIdx = Math.floor(t / stepSec);
		const stepT = t - stepIdx * stepSec;
		const arpPattern = [0, 2, 1, 3, 0, 3, 2, 1];
		const arpFreq = ch.arp[arpPattern[stepIdx % arpPattern.length]];
		const arpVel = stepIdx % 4 === 0 ? 0.13 : stepIdx % 2 === 0 ? 0.09 : 0.06;
		const pluck =
			Math.min(1, stepT / 0.004) *
			Math.exp(-stepT * 24) *
			(Math.sin(2 * Math.PI * arpFreq * stepT) + 0.25 * Math.sin(4 * Math.PI * arpFreq * stepT) * Math.exp(-stepT * 45)) *
			arpVel;

		const fbL = dlyL[dlyIdx];
		const fbR = dlyR[dlyIdx];
		dlyL[dlyIdx] = pluck * 0.7 + fbR * 0.36;
		dlyR[dlyIdx] = pluck * 0.4 + fbL * 0.36;
		dlyIdx = (dlyIdx + 1) % dlySamples;

		// Subtle brushed 16th shaker from high-passed pink noise
		const hatAcc = stepIdx % 4 === 2 ? 0.075 : 0.032;
		const hatEnv = Math.exp(-stepT * 58) * hatAcc;
		const hatL = hatHpL(pinkL(), 6200, 0.9).hp * hatEnv;
		const hatR = hatHpR(pinkR(), 6400, 0.9).hp * hatEnv;

		L[i] = padL + sub + kick + pluck + fbL * 0.55 + hatL;
		R[i] = padR + sub + kick + pluck * 0.85 + fbR * 0.55 + hatR;
	}

	const tmpWav = needWav ? wavTarget : path.join(AUDIO_DIR, '.tmp-bgm.wav');
	writeWav(tmpWav, L, R);

	if (needMp3) {
		const af = hasSystemFfmpeg
			? 'equalizer=f=2100:t=q:w=1.2:g=-3.0,loudnorm=I=-16:TP=-1.5:LRA=9'
			: 'loudnorm=I=-16:TP=-1.5:LRA=9';
		runFfmpeg(['-y', '-i', tmpWav, '-t', '30', '-af', af, '-codec:a', 'libmp3lame', '-b:a', '192k', mp3Target]);
	}
	if (!needWav && fs.existsSync(tmpWav)) {
		fs.unlinkSync(tmpWav);
	}
	return true;
}

const report = [
	['sfx/whoosh.wav', genWhoosh(path.join(SFX_DIR, 'whoosh.wav'))],
	['sfx/click.wav', genClick(path.join(SFX_DIR, 'click.wav'))],
	['sfx/power-on.wav', genPowerOn(path.join(SFX_DIR, 'power-on.wav'))],
	['sfx/pop.wav', genPop(path.join(SFX_DIR, 'pop.wav'))],
	['sfx/chime.wav', genChime(path.join(SFX_DIR, 'chime.wav'))],
	['bgm-placeholder.wav + bgm.mp3', genBgm(path.join(AUDIO_DIR, 'bgm-placeholder.wav'), path.join(AUDIO_DIR, 'bgm.mp3'))],
];

console.log('Fallback DSP Audio Check:');
for (const [name, created] of report) {
	console.log(`  - ${name}: ${created ? 'GENERATED (temporary layered DSP fallback)' : 'SKIPPED (existing studio file preserved)'}`);
}
