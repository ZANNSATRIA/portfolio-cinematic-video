import React, {useEffect, useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import helvetikerBold from 'three/examples/fonts/helvetiker_bold.typeface.json';
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js';
import {Font, FontLoader} from 'three/examples/jsm/loaders/FontLoader.js';
import heroPortraitRaw from '../data/heroPortrait.json';
import {SCENES} from '../data/portfolioData';
import {EASE_CINEMA, EASE_EXPO_OUT, EASE_WHIP, easeRange} from '../lib/gsapMotion';
import {
	BOKEH_PARTICLE_FRAG,
	BOKEH_PARTICLE_VERT,
	FLOOR_GRID_FRAG,
	FLOOR_GRID_VERT,
	PORTRAIT_CLOUD_FRAG,
	PORTRAIT_CLOUD_VERT,
	VOLUMETRIC_BEAM_FRAG,
	VOLUMETRIC_BEAM_VERT,
} from '../shaders/cinematicShaders';

type PortraitJson = {w: number; h: number; d: [number, number, number][]};
const PORTRAIT_DATA = heroPortraitRaw as unknown as PortraitJson;

interface StageHandles {
	renderer: THREE.WebGLRenderer;
	scene: THREE.Scene;
	camera: THREE.PerspectiveCamera;
	keyLight: THREE.PointLight;
	rimLight: THREE.PointLight;
	cyanLight: THREE.PointLight;
	beamUniforms: {uTime: {value: number}; uOpacity: {value: number}};
	particleUniforms: {uTime: {value: number}; uFocusDist: {value: number}};
	gridUniforms: {uTime: {value: number}; uSpeed: {value: number}; uOpacity: {value: number}};
	portraitUniforms: {uProgress: {value: number}; uTime: {value: number}; uScanY: {value: number}};
	streaks: THREE.Group;
	gIntro: THREE.Group;
	introRings: THREE.Object3D[];
	introWord: THREE.Object3D;
	gIdentity: THREE.Group;
	portraitCloud: THREE.Points;
	idRing: THREE.Mesh;
	gProfile: THREE.Group;
	profilePylons: THREE.Group;
	gProjTonara: THREE.Group;
	tonaraPulseRing: THREE.Mesh;
	tonaraLed: THREE.MeshStandardMaterial;
	gProjPlc: THREE.Group;
	plcLampMats: THREE.MeshStandardMaterial[];
	plcConeMats: THREE.ShaderMaterial[];
	plcIoLeds: THREE.MeshStandardMaterial[];
	plcMotionRing: THREE.Mesh;
	gProjMoist: THREE.Group;
	moistCore: THREE.Group;
	gSkills: THREE.Group;
	skillsCore: THREE.Mesh;
	skillsCage: THREE.LineSegments;
	skillsRings: THREE.Mesh[];
	gClosing: THREE.Group;
	closeD: THREE.Mesh;
	closeA: THREE.Mesh;
}

function makeExtrudedWord(
	font: Font,
	text: string,
	size: number,
	depth: number,
	faceMat: THREE.Material,
	sideMat: THREE.Material,
): {mesh: THREE.Mesh; width: number} {
	const geom = new TextGeometry(text, {
		font,
		size,
		depth,
		curveSegments: 8,
		bevelEnabled: true,
		bevelThickness: depth * 0.11,
		bevelSize: size * 0.025,
		bevelOffset: 0,
		bevelSegments: 4,
	});
	geom.computeBoundingBox();
	const bb = geom.boundingBox!;
	const width = bb.max.x - bb.min.x;
	const height = bb.max.y - bb.min.y;
	geom.translate(-bb.min.x - width / 2, -bb.min.y - height / 2, -depth / 2);
	return {mesh: new THREE.Mesh(geom, [faceMat, sideMat]), width};
}

function buildStage(canvas: HTMLCanvasElement, width: number, height: number): StageHandles {
	const renderer = new THREE.WebGLRenderer({
		canvas,
		antialias: true,
		alpha: false,
		powerPreference: 'high-performance',
		preserveDrawingBuffer: true,
	});
	renderer.setPixelRatio(1);
	renderer.setSize(width, height, false);
	renderer.toneMapping = THREE.ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1.24;

	const scene = new THREE.Scene();
	scene.background = new THREE.Color('#03060E');
	scene.fog = new THREE.FogExp2('#03060E', 0.042);

	// Studio reflections for chrome/metallic bevels
	const pmrem = new THREE.PMREMGenerator(renderer);
	const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
	scene.environment = envTex;
	pmrem.dispose();

	const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
	camera.position.set(0, 0, 10);

	// Cinema 3-point + electric rim lighting
	scene.add(new THREE.AmbientLight('#1E3A8A', 0.8));
	const hemi = new THREE.HemisphereLight('#60A5FA', '#020617', 0.9);
	scene.add(hemi);

	const keyLight = new THREE.PointLight('#E0F2FE', 65, 36, 1.5);
	keyLight.position.set(4, 5, 7);
	scene.add(keyLight);

	const rimLight = new THREE.PointLight('#2563EB', 80, 40, 1.4);
	rimLight.position.set(-6, 3, -2);
	scene.add(rimLight);

	const cyanLight = new THREE.PointLight('#38BDF8', 55, 34, 1.5);
	cyanLight.position.set(5, -2, 4);
	scene.add(cyanLight);

	// Shared PBR materials
	const chromeFace = new THREE.MeshStandardMaterial({
		color: '#F8FAFC',
		metalness: 0.92,
		roughness: 0.14,
		envMapIntensity: 1.5,
	});
	const blueExtrude = new THREE.MeshStandardMaterial({
		color: '#2563EB',
		emissive: '#1D4ED8',
		emissiveIntensity: 0.72,
		metalness: 0.82,
		roughness: 0.22,
	});
	const brightBlueAccent = new THREE.MeshStandardMaterial({
		color: '#38BDF8',
		emissive: '#2563EB',
		emissiveIntensity: 1.35,
		metalness: 0.85,
		roughness: 0.12,
	});
	const darkMetal = new THREE.MeshStandardMaterial({
		color: '#0F172A',
		metalness: 0.88,
		roughness: 0.24,
	});
	const goldMetal = new THREE.MeshStandardMaterial({
		color: '#F59E0B',
		emissive: '#B45309',
		emissiveIntensity: 0.35,
		metalness: 0.95,
		roughness: 0.18,
	});

	// 1. Global Volumetric God-Rays
	const beamUniforms = {
		uTime: {value: 0},
		uColor: {value: new THREE.Color('#3B82F6')},
		uOpacity: {value: 0.2},
	};
	const beamMat = new THREE.ShaderMaterial({
		vertexShader: VOLUMETRIC_BEAM_VERT,
		fragmentShader: VOLUMETRIC_BEAM_FRAG,
		uniforms: beamUniforms,
		transparent: true,
		depthWrite: false,
		blending: THREE.AdditiveBlending,
		side: THREE.DoubleSide,
	});
	const beamConfigs = [
		{pos: [-4.5, 6.5, -5.5], rot: [0.1, 0, -0.32], rTop: 0.4, rBot: 4.2, h: 18},
		{pos: [2.2, 7.2, -7.0], rot: [0.15, 0, 0.22], rTop: 0.6, rBot: 5.0, h: 19},
		{pos: [6.5, 6.0, -5.0], rot: [0.05, 0, 0.42], rTop: 0.3, rBot: 3.4, h: 16},
	];
	for (const b of beamConfigs) {
		const cone = new THREE.Mesh(new THREE.CylinderGeometry(b.rTop, b.rBot, b.h, 24, 1, true), beamMat);
		cone.position.set(b.pos[0], b.pos[1], b.pos[2]);
		cone.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
		scene.add(cone);
	}

	// 2. Global DOF Bokeh 3D Particle Field (1,300 particles)
	const P_COUNT = 1300;
	const pPos = new Float32Array(P_COUNT * 3);
	const pSizes = new Float32Array(P_COUNT);
	const pSeeds = new Float32Array(P_COUNT);
	const pCols = new Float32Array(P_COUNT * 3);
	const palette = [new THREE.Color('#60A5FA'), new THREE.Color('#38BDF8'), new THREE.Color('#E0F2FE'), new THREE.Color('#2563EB')];
	for (let i = 0; i < P_COUNT; i++) {
		pPos[i * 3] = (random(`px${i}`) - 0.5) * 32;
		pPos[i * 3 + 1] = (random(`py${i}`) - 0.5) * 18;
		pPos[i * 3 + 2] = (random(`pz${i}`) - 0.5) * 28 - 4;
		pSizes[i] = 0.08 + random(`ps${i}`) * 0.26;
		pSeeds[i] = random(`pd${i}`);
		const c = palette[Math.floor(random(`pc${i}`) * palette.length)];
		pCols[i * 3] = c.r;
		pCols[i * 3 + 1] = c.g;
		pCols[i * 3 + 2] = c.b;
	}
	const pGeom = new THREE.BufferGeometry();
	pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
	pGeom.setAttribute('aSize', new THREE.BufferAttribute(pSizes, 1));
	pGeom.setAttribute('aSeed', new THREE.BufferAttribute(pSeeds, 1));
	pGeom.setAttribute('aColor', new THREE.BufferAttribute(pCols, 3));
	const particleUniforms = {
		uTime: {value: 0},
		uPixelRatio: {value: 1},
		uFocusDist: {value: 9.0},
	};
	const pMat = new THREE.ShaderMaterial({
		vertexShader: BOKEH_PARTICLE_VERT,
		fragmentShader: BOKEH_PARTICLE_FRAG,
		uniforms: particleUniforms,
		transparent: true,
		depthWrite: false,
		blending: THREE.AdditiveBlending,
	});
	scene.add(new THREE.Points(pGeom, pMat));

	// 3. Global Infinite Energy Floor Grid
	const gridUniforms = {
		uTime: {value: 0},
		uSpeed: {value: 0.45},
		uGridColor: {value: new THREE.Color('#2563EB')},
		uOpacity: {value: 0.52},
	};
	const floorGrid = new THREE.Mesh(
		new THREE.PlaneGeometry(75, 75),
		new THREE.ShaderMaterial({
			vertexShader: FLOOR_GRID_VERT,
			fragmentShader: FLOOR_GRID_FRAG,
			uniforms: gridUniforms,
			transparent: true,
			depthWrite: false,
			blending: THREE.AdditiveBlending,
		}),
	);
	floorGrid.rotation.x = -Math.PI / 2;
	floorGrid.position.y = -3.35;
	scene.add(floorGrid);

	// 4. Global 3D Light Streaks
	const streaks = new THREE.Group();
	const streakMat = new THREE.MeshBasicMaterial({
		color: '#38BDF8',
		transparent: true,
		opacity: 0.55,
		blending: THREE.AdditiveBlending,
		depthWrite: false,
	});
	for (let i = 0; i < 24; i++) {
		const len = 1.6 + random(`sl${i}`) * 3.8;
		const m = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, len), streakMat);
		const angle = random(`sa${i}`) * Math.PI * 2;
		const rad = 3.2 + random(`sr${i}`) * 6.5;
		m.position.set(Math.cos(angle) * rad, Math.sin(angle) * rad * 0.55, (random(`sz${i}`) - 0.5) * 34);
		m.userData = {speed: 9 + random(`sv${i}`) * 14, z0: m.position.z};
		streaks.add(m);
	}
	scene.add(streaks);

	// Parse Helvetiker Bold font synchronously for real 3D extruded typography
	const font = new FontLoader().parse(helvetikerBold as unknown as Parameters<FontLoader['parse']>[0]);

	// =========================================================================
	// SCENE 01 GROUP: Massive 3D Extruded Typography + Stator Gyro Rings
	// =========================================================================
	const gIntro = new THREE.Group();
	const introWord = new THREE.Group();
	const {mesh: satriaMesh} = makeExtrudedWord(font, 'SATRIA', 1.55, 0.54, chromeFace, blueExtrude);
	satriaMesh.position.y = 0.25;
	introWord.add(satriaMesh);

	const {mesh: engMesh} = makeExtrudedWord(font, 'ELECTRICAL ENGINEERING', 0.28, 0.14, brightBlueAccent, blueExtrude);
	engMesh.position.y = -0.92;
	introWord.add(engMesh);
	gIntro.add(introWord);

	const introRings: THREE.Object3D[] = [];
	const ringSpecs = [
		{r: 3.7, tube: 0.045, mat: brightBlueAccent, rot: [0.45, 0.2, 0.1]},
		{r: 4.35, tube: 0.025, mat: chromeFace, rot: [-0.62, 0.35, 0.4]},
		{r: 5.1, tube: 0.032, mat: blueExtrude, rot: [1.1, -0.45, 0.2]},
	];
	for (const rs of ringSpecs) {
		const ring = new THREE.Mesh(new THREE.TorusGeometry(rs.r, rs.tube, 16, 96), rs.mat);
		ring.rotation.set(rs.rot[0], rs.rot[1], rs.rot[2]);
		gIntro.add(ring);
		introRings.push(ring);
	}
	scene.add(gIntro);

	// =========================================================================
	// SCENE 02 GROUP: True 3D Sculpted Point-Cloud Hologram (11,624 site dots)
	// =========================================================================
	const gIdentity = new THREE.Group();
	const dotN = PORTRAIT_DATA.d.length;
	const cPos = new Float32Array(dotN * 3);
	const cScat = new Float32Array(dotN * 3);
	const cInt = new Float32Array(dotN);
	const cDel = new Float32Array(dotN);
	for (let i = 0; i < dotN; i++) {
		const [x, y, v] = PORTRAIT_DATA.d[i];
		const nx = (x / PORTRAIT_DATA.w - 0.5) * 3.1;
		const ny = -(y / PORTRAIT_DATA.h - 0.5) * 5.8;
		const normV = (v - 2) / 7;
		// Real 3D sculptural relief curvature
		const radial = Math.max(0, 1 - (nx * nx) / 2.6 - (ny * ny) / 9.5);
		const nz = radial * 0.95 + normV * 0.42;
		cPos[i * 3] = nx;
		cPos[i * 3 + 1] = ny;
		cPos[i * 3 + 2] = nz;
		cScat[i * 3] = nx + (random(`cx${i}`) - 0.5) * 9;
		cScat[i * 3 + 1] = ny + (random(`cy${i}`) - 0.5) * 7;
		cScat[i * 3 + 2] = nz + (random(`cz${i}`) - 0.5) * 12;
		cInt[i] = normV;
		cDel[i] = random(`cd${i}`) * 0.42;
	}
	const cloudGeom = new THREE.BufferGeometry();
	cloudGeom.setAttribute('position', new THREE.BufferAttribute(cPos, 3));
	cloudGeom.setAttribute('aScatter', new THREE.BufferAttribute(cScat, 3));
	cloudGeom.setAttribute('aIntensity', new THREE.BufferAttribute(cInt, 1));
	cloudGeom.setAttribute('aDelay', new THREE.BufferAttribute(cDel, 1));
	const portraitUniforms = {
		uProgress: {value: 0},
		uTime: {value: 0},
		uScanY: {value: 3.5},
	};
	const portraitCloud = new THREE.Points(
		cloudGeom,
		new THREE.ShaderMaterial({
			vertexShader: PORTRAIT_CLOUD_VERT,
			fragmentShader: PORTRAIT_CLOUD_FRAG,
			uniforms: portraitUniforms,
			transparent: true,
			depthWrite: false,
			blending: THREE.AdditiveBlending,
		}),
	);
	portraitCloud.position.set(-2.95, 0.1, 0);
	gIdentity.add(portraitCloud);

	const idRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.025, 12, 80), brightBlueAccent);
	idRing.position.set(-2.95, 0.1, -0.4);
	gIdentity.add(idRing);
	scene.add(gIdentity);

	// =========================================================================
	// SCENE 03 GROUP: 3D Architectural Light-Corridor (Pylons along Z)
	// =========================================================================
	const gProfile = new THREE.Group();
	const profilePylons = new THREE.Group();
	for (let i = 0; i < 12; i++) {
		const z = -i * 4.2 + 4;
		for (const side of [-1, 1]) {
			const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.28, 7.2, 0.55), darkMetal);
			pylon.position.set(side * 5.8, 0.2, z);
			profilePylons.add(pylon);
			const strip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 6.8, 0.08), brightBlueAccent);
			strip.position.set(side * 5.62, 0.2, z + 0.26);
			profilePylons.add(strip);
		}
	}
	gProfile.add(profilePylons);
	scene.add(gProfile);

	// =========================================================================
	// SCENE 04A GROUP: 3D Custom PCB Board & GPS Radar (Tonara Smart Cane)
	// =========================================================================
	const gProjTonara = new THREE.Group();
	const pcbBoard = new THREE.Mesh(
		new THREE.BoxGeometry(3.8, 0.16, 2.35),
		new THREE.MeshStandardMaterial({color: '#0A2540', metalness: 0.65, roughness: 0.28}),
	);
	gProjTonara.add(pcbBoard);
	// Metallic PCB edge bezel
	const pcbRim = new THREE.LineSegments(
		new THREE.EdgesGeometry(new THREE.BoxGeometry(3.84, 0.18, 2.39)),
		new THREE.LineBasicMaterial({color: '#38BDF8'}),
	);
	gProjTonara.add(pcbRim);

	// Central MCU QFN IC
	const mcu = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 0.95), darkMetal);
	mcu.position.set(-0.2, 0.16, 0);
	gProjTonara.add(mcu);
	// Gold pins around MCU
	for (let k = -3; k <= 3; k++) {
		const pinA = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.16), goldMetal);
		pinA.position.set(-0.2 + k * 0.12, 0.1, 0.54);
		gProjTonara.add(pinA);
		const pinB = pinA.clone();
		pinB.position.z = -0.54;
		gProjTonara.add(pinB);
	}
	// GPS ceramic antenna module + glowing traces
	const gpsMod = new THREE.Mesh(
		new THREE.BoxGeometry(0.82, 0.24, 0.82),
		new THREE.MeshStandardMaterial({color: '#CBD5E1', metalness: 0.4, roughness: 0.35}),
	);
	gpsMod.position.set(1.15, 0.2, -0.35);
	gProjTonara.add(gpsMod);

	// Glowing circuit trace lines
	const traceMat = new THREE.MeshStandardMaterial({color: '#38BDF8', emissive: '#38BDF8', emissiveIntensity: 1.5, metalness: 0.8, roughness: 0.2});
	for (const [tx, tz, w, d] of [
		[-1.1, 0.45, 1.1, 0.05],
		[-1.1, -0.45, 1.1, 0.05],
		[0.45, -0.35, 0.85, 0.05],
		[0.55, 0.52, 1.6, 0.05],
		[-1.4, 0.0, 0.05, 1.5],
	]) {
		const tr = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), traceMat);
		tr.position.set(tx, 0.095, tz);
		gProjTonara.add(tr);
	}
	// SOS beacon dome + pulsing GPS radar ring
	const tonaraLed = new THREE.MeshStandardMaterial({color: '#38BDF8', emissive: '#EF4444', emissiveIntensity: 1.8});
	const sosDome = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 16), tonaraLed);
	sosDome.position.set(-1.35, 0.2, 0.55);
	gProjTonara.add(sosDome);

	const tonaraPulseRing = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.64, 48), new THREE.MeshBasicMaterial({color: '#38BDF8', side: THREE.DoubleSide, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending}));
	tonaraPulseRing.rotation.x = -Math.PI / 2;
	tonaraPulseRing.position.set(1.15, 0.45, -0.35);
	gProjTonara.add(tonaraPulseRing);

	// Orbiting GPS satellite ring
	const satRing = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.022, 12, 72), brightBlueAccent);
	satRing.rotation.set(1.15, 0.25, 0);
	gProjTonara.add(satRing);
	gProjTonara.position.set(-1.65, -0.15, 0);
	scene.add(gProjTonara);

	// =========================================================================
	// SCENE 04B GROUP: 3D PLC Rig + Adaptive Park Street Lighting Miniature
	// =========================================================================
	const gProjPlc = new THREE.Group();
	// Industrial platform slab
	const parkBase = new THREE.Mesh(
		new THREE.BoxGeometry(4.8, 0.18, 2.5),
		new THREE.MeshStandardMaterial({color: '#0B1324', metalness: 0.72, roughness: 0.3}),
	);
	parkBase.position.y = -1.05;
	gProjPlc.add(parkBase);

	// Schneider-inspired PLC DIN Module
	const plcBox = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.05, 0.7), darkMetal);
	plcBox.position.set(-1.6, -0.42, -0.5);
	gProjPlc.add(plcBox);
	const plcGreenBand = new THREE.Mesh(
		new THREE.BoxGeometry(1.17, 0.14, 0.72),
		new THREE.MeshStandardMaterial({color: '#22C55E', emissive: '#16A34A', emissiveIntensity: 0.9}),
	);
	plcGreenBand.position.set(-1.6, 0.04, -0.5);
	gProjPlc.add(plcGreenBand);

	const plcIoLeds: THREE.MeshStandardMaterial[] = [];
	for (let k = 0; k < 6; k++) {
		const m = new THREE.MeshStandardMaterial({color: '#38BDF8', emissive: '#38BDF8', emissiveIntensity: 1.5});
		const led = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.05), m);
		led.position.set(-1.95 + k * 0.14, -0.25, -0.14);
		gProjPlc.add(led);
		plcIoLeds.push(m);
	}

	// 3 Adaptive Park Street Lamps with real glowing volumetric cones
	const plcLampMats: THREE.MeshStandardMaterial[] = [];
	const plcConeMats: THREE.ShaderMaterial[] = [];
	const lampXs = [-0.25, 0.95, 2.05];
	for (const lx of lampXs) {
		const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 2.1, 12), chromeFace);
		pole.position.set(lx, 0.08, -0.35);
		gProjPlc.add(pole);

		const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 0.55), chromeFace);
		arm.position.set(lx, 1.12, -0.1);
		gProjPlc.add(arm);

		const bulbMat = new THREE.MeshStandardMaterial({color: '#E0F2FE', emissive: '#38BDF8', emissiveIntensity: 0.4});
		const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.18), bulbMat);
		bulb.position.set(lx, 1.07, 0.15);
		gProjPlc.add(bulb);
		plcLampMats.push(bulbMat);

		const cMat = new THREE.ShaderMaterial({
			vertexShader: VOLUMETRIC_BEAM_VERT,
			fragmentShader: VOLUMETRIC_BEAM_FRAG,
			uniforms: {uTime: {value: 0}, uColor: {value: new THREE.Color('#60A5FA')}, uOpacity: {value: 0.35}},
			transparent: true,
			depthWrite: false,
			blending: THREE.AdditiveBlending,
			side: THREE.DoubleSide,
		});
		const lCone = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.72, 2.0, 20, 1, true), cMat);
		lCone.position.set(lx, 0.04, 0.15);
		gProjPlc.add(lCone);
		plcConeMats.push(cMat);
	}

	// PIR Motion detection ripple ring on park path
	const plcMotionRing = new THREE.Mesh(
		new THREE.RingGeometry(0.45, 0.53, 40),
		new THREE.MeshBasicMaterial({color: '#38BDF8', side: THREE.DoubleSide, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending}),
	);
	plcMotionRing.rotation.x = -Math.PI / 2;
	plcMotionRing.position.set(0.95, -0.94, 0.35);
	gProjPlc.add(plcMotionRing);
	gProjPlc.position.set(-2.15, 0.02, 0);
	gProjPlc.scale.setScalar(0.88);
	scene.add(gProjPlc);

	// =========================================================================
	// SCENE 04C GROUP: 3D 7-in-1 Telemetry Sensor Cube + Solar Array Core
	// =========================================================================
	const gProjMoist = new THREE.Group();
	const moistCore = new THREE.Group();
	const outerCube = new THREE.LineSegments(
		new THREE.EdgesGeometry(new THREE.BoxGeometry(2.15, 2.15, 2.15)),
		new THREE.LineBasicMaterial({color: '#38BDF8'}),
	);
	moistCore.add(outerCube);
	const innerGlass = new THREE.Mesh(
		new THREE.BoxGeometry(1.5, 1.5, 1.5),
		new THREE.MeshStandardMaterial({color: '#1D4ED8', emissive: '#1E40AF', emissiveIntensity: 0.55, transparent: true, opacity: 0.38, metalness: 0.8, roughness: 0.1}),
	);
	moistCore.add(innerGlass);
	// 7 Glowing sensor spheres inside the cube (7-in-1 soil telemetry)
	const nodeOffsets: [number, number, number][] = [
		[0, 0, 0], [0.55, 0, 0], [-0.55, 0, 0], [0, 0.55, 0], [0, -0.55, 0], [0, 0, 0.55], [0, 0, -0.55],
	];
	for (const [nx, ny, nz] of nodeOffsets) {
		const n = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), brightBlueAccent);
		n.position.set(nx, ny, nz);
		moistCore.add(n);
	}
	const orbitA = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.025, 12, 64), chromeFace);
	orbitA.rotation.set(0.7, 0.4, 0);
	moistCore.add(orbitA);
	gProjMoist.add(moistCore);
	gProjMoist.position.set(0, 0.15, -1.2);
	scene.add(gProjMoist);

	// =========================================================================
	// SCENE 05 GROUP: 3D Polyhedral Energy Core + Orbital Electron Rings
	// =========================================================================
	const gSkills = new THREE.Group();
	const skillsCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), brightBlueAccent);
	gSkills.add(skillsCore);
	const skillsCage = new THREE.LineSegments(
		new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.72, 1)),
		new THREE.LineBasicMaterial({color: '#93C5FD'}),
	);
	gSkills.add(skillsCage);
	const skillsRings: THREE.Mesh[] = [];
	for (let k = 0; k < 3; k++) {
		const ring = new THREE.Mesh(new THREE.TorusGeometry(2.15 + k * 0.42, 0.026, 12, 80), k === 1 ? chromeFace : blueExtrude);
		ring.rotation.set(0.6 + k * 0.8, k * 0.7, 0.3);
		gSkills.add(ring);
		skillsRings.push(ring);
	}
	gSkills.position.set(-3.35, 0.0, 0);
	scene.add(gSkills);

	// =========================================================================
	// SCENE 06 GROUP: Massive Extruded 3D Closing Wordmark (MUHAMMAD SATRIA)
	// =========================================================================
	const gClosing = new THREE.Group();
	const {mesh: muhMesh, width: muhW} = makeExtrudedWord(font, 'MUHAMMA', 1.02, 0.38, chromeFace, blueExtrude);
	const {mesh: closeD, width: dW} = makeExtrudedWord(font, 'D', 1.08, 0.42, brightBlueAccent, blueExtrude);
	const row1W = muhW + dW + 0.12;
	muhMesh.position.set(-row1W / 2 + muhW / 2, 0.72, 0);
	closeD.position.set(-row1W / 2 + muhW + dW / 2 + 0.12, 0.84, 0.18);
	gClosing.add(muhMesh, closeD);

	const {mesh: satMesh, width: satW} = makeExtrudedWord(font, 'SATRI', 1.02, 0.38, chromeFace, blueExtrude);
	const {mesh: closeA, width: aW} = makeExtrudedWord(font, 'A', 1.08, 0.42, brightBlueAccent, blueExtrude);
	const row2W = satW + aW + 0.12;
	satMesh.position.set(-row2W / 2 + satW / 2, -0.52, 0);
	closeA.position.set(-row2W / 2 + satW + aW / 2 + 0.12, -0.4, 0.18);
	gClosing.add(satMesh, closeA);

	const closingRing = new THREE.Mesh(new THREE.TorusGeometry(4.9, 0.022, 12, 100), blueExtrude);
	closingRing.rotation.set(1.22, 0.12, 0);
	closingRing.position.set(0, 0.15, -1.6);
	gClosing.add(closingRing);
	gClosing.position.set(-0.88, 0.62, 0);
	gClosing.scale.setScalar(0.84);
	scene.add(gClosing);

	return {
		renderer,
		scene,
		camera,
		keyLight,
		rimLight,
		cyanLight,
		beamUniforms,
		particleUniforms,
		gridUniforms,
		portraitUniforms,
		streaks,
		gIntro,
		introRings,
		introWord,
		gIdentity,
		portraitCloud,
		idRing,
		gProfile,
		profilePylons,
		gProjTonara,
		tonaraPulseRing,
		tonaraLed,
		gProjPlc,
		plcLampMats,
		plcConeMats,
		plcIoLeds,
		plcMotionRing,
		gProjMoist,
		moistCore,
		gSkills,
		skillsCore,
		skillsCage,
		skillsRings,
		gClosing,
		closeD,
		closeA,
	};
}

export const CinemaStage: React.FC = () => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const handlesRef = useRef<StageHandles | null>(null);
	const frame = useCurrentFrame();
	const {width, height, fps} = useVideoConfig();

	useEffect(() => {
		return () => {
			handlesRef.current?.renderer.dispose();
			handlesRef.current = null;
		};
	}, []);

	useLayoutEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		if (!handlesRef.current) {
			handlesRef.current = buildStage(canvas, width, height);
		}
		const h = handlesRef.current;
		const t = frame / fps;

		// Global shader clocks
		h.beamUniforms.uTime.value = t;
		h.particleUniforms.uTime.value = t;
		h.gridUniforms.uTime.value = t;

		// Animate studio lights gently across metallic 3D bevels
		h.keyLight.position.set(Math.sin(t * 0.7) * 5.5 + 2, 4.5 + Math.cos(t * 0.5) * 1.2, 6.5);
		h.rimLight.position.set(-5.5 + Math.cos(t * 0.6) * 2, 2.5, -2.5);
		h.cyanLight.position.set(Math.cos(t * 0.85) * 5, -1.5, 4.5);

		// Determine active scene group
		const inIntro = t < SCENES.intro.end;
		const inIdentity = t >= SCENES.identity.start && t < SCENES.identity.end;
		const inProfile = t >= SCENES.profile.start && t < SCENES.profile.end;
		const inProjA = t >= 17.5 && t < 20.5;
		const inProjB = t >= 20.5 && t < 23.5;
		const inProjC = t >= 23.5 && t < 26.5;
		const inSkills = t >= SCENES.skills.start && t < SCENES.skills.end;
		const inClosing = t >= SCENES.closing.start;

		h.gIntro.visible = inIntro;
		h.gIdentity.visible = inIdentity;
		h.gProfile.visible = inProfile;
		h.gProjTonara.visible = inProjA;
		h.gProjPlc.visible = inProjB;
		h.gProjMoist.visible = inProjC;
		h.gSkills.visible = inSkills;
		h.gClosing.visible = inClosing;

		// Light streaks speed up during high-energy transitions & profile corridor
		const streakBoost = inProfile ? 1.85 : inSkills ? 1.35 : 0.7;
		h.streaks.visible = inIntro || inProfile || inSkills || inClosing;
		h.streaks.children.forEach((child) => {
			const ud = child.userData as {speed: number; z0: number};
			child.position.z = ((ud.z0 + t * ud.speed * streakBoost + 18) % 36) - 18;
		});

		// Reset camera roll default
		let camRoll = 0;

		if (inIntro) {
			const lt = t;
			const sweep = easeRange(lt, [0, 3.8], [0, 1], EASE_EXPO_OUT);
			const exitWhip = easeRange(lt, [4.85, 5.5], [0, 1], EASE_WHIP);
			h.camera.position.set(-4.0 * (1 - sweep) + 0.15, -0.95 * (1 - sweep) + 0.1, 4.9 + 2.55 * sweep - exitWhip * 5.2);
			h.camera.lookAt(0, -0.05, 0);
			camRoll = 0.15 * (1 - sweep) - exitWhip * 0.22;
			h.introWord.rotation.y = (1 - sweep) * 0.45 + Math.sin(lt * 0.7) * 0.05;
			h.introWord.scale.setScalar(0.84 + 0.16 * sweep);
			h.introRings[0].rotation.z = lt * 0.85;
			h.introRings[1].rotation.x = -0.62 + lt * 0.52;
			h.introRings[2].rotation.y = -0.45 - lt * 0.65;
			h.beamUniforms.uOpacity.value = 0.24;
			h.gridUniforms.uSpeed.value = 0.65;
			h.gridUniforms.uOpacity.value = 0.55;
			h.particleUniforms.uFocusDist.value = 7.2;
		} else if (inIdentity) {
			const lt = t - SCENES.identity.start;
			const push = easeRange(lt, [0, 5.6], [0, 1], EASE_CINEMA);
			h.camera.position.set(0.35 * (1 - push), 0.15, 8.8 - push * 1.45);
			h.camera.lookAt(-0.5, 0.05, 0);
			h.portraitUniforms.uProgress.value = easeRange(lt, [0.05, 2.2], [0, 1], EASE_EXPO_OUT);
			h.portraitUniforms.uTime.value = lt;
			h.portraitUniforms.uScanY.value = 3.6 - easeRange(lt, [0.4, 3.1], [0, 7.2], EASE_CINEMA);
			h.portraitCloud.rotation.y = -0.35 + lt * 0.11;
			h.idRing.rotation.z = lt * 0.55;
			h.idRing.rotation.x = Math.sin(lt * 0.6) * 0.35;
			h.beamUniforms.uOpacity.value = 0.18;
			h.gridUniforms.uSpeed.value = 0.35;
			h.gridUniforms.uOpacity.value = 0.42;
			h.particleUniforms.uFocusDist.value = 7.8;
		} else if (inProfile) {
			const lt = t - SCENES.profile.start;
			h.camera.position.set(Math.sin(lt * 0.7) * 0.35, 0.1, 8.5);
			h.camera.lookAt(0, 0, -10);
			camRoll = Math.sin(lt * 0.65) * 0.035;
			// Endless pylon corridor fly-through
			h.profilePylons.position.z = (lt * 5.2) % 4.2;
			h.beamUniforms.uOpacity.value = 0.24;
			h.gridUniforms.uSpeed.value = 2.1;
			h.gridUniforms.uOpacity.value = 0.62;
			h.particleUniforms.uFocusDist.value = 8.5;
		} else if (inProjA) {
			// Tonara Smart Cane — Cinema 4D Camera Orbit around 3D PCB
			const lt = t - 17.5;
			const orb = -0.55 + easeRange(lt, [0, 3.0], [0, 1.05], EASE_CINEMA);
			const r = 6.2;
			h.camera.position.set(-1.45 + Math.sin(orb) * r * 0.55, 2.25 - lt * 0.16, Math.cos(orb) * r);
			h.camera.lookAt(-0.6, -0.1, 0);
			h.gProjTonara.rotation.y = lt * 0.52;
			h.gProjTonara.rotation.x = 0.22 + Math.sin(lt * 1.1) * 0.07;
			const pulse = (lt * 1.4) % 1;
			h.tonaraPulseRing.scale.setScalar(0.35 + pulse * 2.1);
			(h.tonaraPulseRing.material as THREE.MeshBasicMaterial).opacity = (1 - pulse) * 0.85;
			h.tonaraLed.emissiveIntensity = 1.0 + 1.5 * Math.abs(Math.sin(lt * 5.5));
			h.beamUniforms.uOpacity.value = 0.22;
			h.gridUniforms.uSpeed.value = 0.5;
			h.gridUniforms.uOpacity.value = 0.55;
			h.particleUniforms.uFocusDist.value = 6.2;
		} else if (inProjB) {
			// PLC Park Street Lighting — 3D Orbit + Authentic Dusk/Night/PIR Adaptive Simulation
			const lt = t - 20.5;
			const orb = 0.45 - easeRange(lt, [0, 3.0], [0, 0.92], EASE_CINEMA);
			h.camera.position.set(-1.35 + Math.sin(orb) * 4.4, 1.65, 5.8 + Math.cos(orb) * 1.1);
			h.camera.lookAt(-0.55, -0.1, 0);
			h.gProjPlc.rotation.y = -0.25 + lt * 0.28;

			// Phase 1 (0..0.9s): Dusk — 1 lamp ON; Phase 2 (0.9..1.8s): Night — all 3 DIM; Phase 3 (1.8..3.0s): PIR Motion — all BRIGHT!
			const dusk = easeRange(lt, [0.1, 0.5], [0, 1]);
			const night = easeRange(lt, [0.85, 1.3], [0, 1]);
			const motion = easeRange(lt, [1.75, 2.2], [0, 1]);

			h.plcLampMats.forEach((mat, idx) => {
				const baseOn = idx === 0 ? dusk : night;
				const level = baseOn * (0.55 + motion * 1.85);
				mat.emissiveIntensity = 0.15 + level;
				mat.emissive.set(motion > 0.4 ? '#E0F2FE' : '#38BDF8');
			});
			h.plcConeMats.forEach((cm, idx) => {
				const baseOn = idx === 0 ? dusk : night;
				cm.uniforms.uTime.value = lt;
				cm.uniforms.uOpacity.value = baseOn * (0.2 + motion * 0.45);
			});
			h.plcIoLeds.forEach((lm, k) => {
				lm.emissiveIntensity = (Math.floor(lt * 7 + k) % 2 === 0 ? 1.9 : 0.25);
			});
			const mPulse = ((lt - 1.65) * 1.5) % 1;
			h.plcMotionRing.visible = lt >= 1.65;
			if (lt >= 1.65) {
				h.plcMotionRing.scale.setScalar(0.3 + Math.max(0, mPulse) * 2.4);
				(h.plcMotionRing.material as THREE.MeshBasicMaterial).opacity = (1 - Math.max(0, mPulse)) * 0.9;
			}
			h.beamUniforms.uOpacity.value = 0.16;
			h.gridUniforms.uSpeed.value = 0.4;
			h.gridUniforms.uOpacity.value = 0.48;
			h.particleUniforms.uFocusDist.value = 6.5;
		} else if (inProjC) {
			// Moist Track 7-in-1 Sensor + Solar Water Pump 3D Sensor Core
			const lt = t - 23.5;
			h.camera.position.set(Math.sin(lt * 0.6) * 0.85, 0.35, 8.2 - lt * 0.25);
			h.camera.lookAt(0, 0, 0);
			h.moistCore.rotation.y = lt * 0.72;
			h.moistCore.rotation.x = lt * 0.38;
			h.beamUniforms.uOpacity.value = 0.2;
			h.gridUniforms.uSpeed.value = 0.5;
			h.gridUniforms.uOpacity.value = 0.45;
			h.particleUniforms.uFocusDist.value = 8.0;
		} else if (inSkills) {
			// Scene 05: 3D Polyhedral Energy Core rotating at left-center
			const lt = t - SCENES.skills.start;
			h.camera.position.set(-0.3 + Math.sin(lt * 0.5) * 0.45, 0.2, 8.6 - lt * 0.22);
			h.camera.lookAt(0, 0, 0);
			h.skillsCore.rotation.y = lt * 0.9;
			h.skillsCore.rotation.x = lt * 0.55;
			h.skillsCage.rotation.y = -lt * 0.45;
			h.skillsCage.rotation.z = lt * 0.3;
			h.skillsRings[0].rotation.z = lt * 1.1;
			h.skillsRings[1].rotation.x = lt * 0.85;
			h.skillsRings[2].rotation.y = -lt * 0.95;
			h.beamUniforms.uOpacity.value = 0.22;
			h.gridUniforms.uSpeed.value = 0.85;
			h.gridUniforms.uOpacity.value = 0.52;
			h.particleUniforms.uFocusDist.value = 8.0;
		} else if (inClosing) {
			// Scene 06: Massive 3D Extruded Wordmark MUHAMMAD SATRIA + Dramatic Pull-Back
			const lt = t - SCENES.closing.start;
			const settle = easeRange(lt, [0, 3.6], [0, 1], EASE_EXPO_OUT);
			h.camera.position.set(-1.35 * (1 - settle), 0.3 + 0.35 * (1 - settle), 6.2 + 3.15 * settle);
			h.camera.lookAt(0.25, 0.25, 0);
			h.gClosing.rotation.y = (1 - settle) * -0.28 + Math.sin(lt * 0.7) * 0.04;
			// Signature tilted glowing blue D & A floating animation
			h.closeD.rotation.z = -0.1 + Math.sin(lt * 2.4) * 0.06;
			h.closeD.position.y = 0.86 + Math.sin(lt * 2.4) * 0.08;
			h.closeA.rotation.z = 0.1 + Math.cos(lt * 2.2) * 0.06;
			h.closeA.position.y = -0.38 + Math.cos(lt * 2.2) * 0.08;
			h.beamUniforms.uOpacity.value = 0.26;
			h.gridUniforms.uSpeed.value = 0.32;
			h.gridUniforms.uOpacity.value = 0.45;
			h.particleUniforms.uFocusDist.value = 8.4;
		}

		h.camera.rotation.z += camRoll;
		h.renderer.render(h.scene, h.camera);
	}, [frame, fps, width, height]);

	return (
		<AbsoluteFill>
			<canvas ref={canvasRef} width={width} height={height} style={{width: '100%', height: '100%', display: 'block'}} />
		</AbsoluteFill>
	);
};
