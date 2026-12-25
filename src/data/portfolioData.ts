/**
 * 100% Authentic Portfolio Data extracted verbatim from https://muhammadsatria.web.app
 * (i18n-data.js & index.html). Zero fabricated facts or achievements.
 */

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION_SEC = 36;
export const TOTAL_FRAMES = DURATION_SEC * FPS; // 1080 frames @ 30 FPS

/** Scene boundaries in seconds (sum = 36.0s). */
export const SCENES = {
	intro: {start: 0.0, end: 5.5}, // 5.5s
	identity: {start: 5.5, end: 11.5}, // 6.0s
	profile: {start: 11.5, end: 17.5}, // 6.0s
	projects: {start: 17.5, end: 26.5}, // 9.0s (3 acts × 3.0s)
	skills: {start: 26.5, end: 31.5}, // 5.0s
	closing: {start: 31.5, end: 36.0}, // 4.5s
} as const;

export const TRANSITION_TIMES = [5.5, 11.5, 17.5, 20.5, 23.5, 26.5, 31.5] as const;

export const IDENTITY = {
	fullName: 'Muhammad Satria Putra Rismaya',
	firstName: 'MUHAMMAD',
	lastName: 'SATRIA',
	shortBrand: 'SATRIA',
	tagline: 'Reliable power, smart automation.',
	degree: 'Undergraduate Electrical Engineering (S.T. Program · 5th Semester)',
	university: 'Telkom University — Purwokerto Campus Directorate',
	vocational: 'SMKS Penerbangan AAG Adisutjipto · Aircraft Electricity (2021 – 2024)',
	location: 'Sleman, DIY · Indonesia',
	website: 'muhammadsatria.web.app',
	linkedin: 'linkedin.com/in/muhammadsatriaputrarismaya',
	whatsapp: '+62 8146-0428-210',
	email: 'muhammadsatriaputrarismaya@gmail.com',
	seeking: 'Seeking Internship (Kerja Praktik) · Industrial Automation & Power Systems',
	focusAreas: [
		'Power Systems & MRO',
		'Industrial Automation (PLC · SCADA · HMI)',
		'Embedded Systems & IoT',
		'UI/UX & Media Design',
	],
	stats: [
		{value: 14, label: 'Experiences'},
		{value: 5, label: 'Projects'},
		{value: 4, label: 'Certificates'},
		{value: 6, label: 'Leadership Roles'},
	],
} as const;

export const INDUSTRY_EXPERIENCE = [
	{
		code: '01',
		org: 'GMF AeroAsia',
		role: 'Mechanic Assistant Intern',
		headline: 'Boeing 747-400 Aircraft Electrical Maintenance',
		detail: 'Hands-on MRO inspection, wiring harnesses & aircraft power systems',
		logo: 'assets/logos/gmf-aeroasia-icon.png',
		accent: '#38BDF8',
	},
	{
		code: '02',
		org: 'Skatek 043 TNI AU',
		role: 'Lanud Adisutjipto · Competent 2024',
		headline: 'Relay-Contactor Motor Control',
		detail: 'Motor control circuits, wiring schematics & aviation electrical assembly',
		logo: 'assets/logos/tni-au.svg',
		accent: '#60A5FA',
	},
	{
		code: '03',
		org: 'Kominfo Sleman',
		role: 'Electrical Panel Audit Intern',
		headline: 'Electrical Panel Auditing (50+ MCBs)',
		detail: 'Traced 50+ MCB circuits & diagnosed Floor 2 phase imbalance',
		logo: 'assets/logos/sleman.svg',
		accent: '#2563EB',
	},
] as const;

export const PROJECTS = {
	tonara: {
		id: 'tonara-smart-cane',
		category: 'COURSE PROJECT · EMBEDDED & IoT',
		year: 'Nov – Dec 2026',
		title: 'Tonara Smart Cane',
		role: 'Embedded Systems, PCB & IoT Engineer',
		org: 'Telkom University · Purwokerto Campus Directorate',
		summary:
			'Smart assistive cane featuring GPS tracking, SOS emergency alert, and fall detection — custom embedded hardware, compact PCB layout, and IoT telemetry.',
		logo: 'assets/logos/tonara-icon.png',
		metrics: [
			{value: 'GPS + SOS', label: 'Tracking & Alert'},
			{value: 'Custom PCB', label: 'Embedded Layout'},
			{value: 'Fall Detect', label: 'IoT Telemetry'},
		],
	},
	plcLighting: {
		id: 'plc-street-lighting',
		category: 'INDUSTRIAL AUTOMATION · PLC · HMI · SCADA',
		year: 'Dec 2026',
		title: 'PLC Park Street Lighting Miniature',
		role: 'PLC, HMI & SCADA Developer',
		org: 'Telkom University · Purwokerto Campus Directorate',
		summary:
			'Automated park street lighting built with Schneider PLC (Machine Expert Basic), Vijeo Designer HMI, and SCADA using PIR motion & LDR ambient sensors.',
		logo: 'assets/apps/plc.svg',
		metrics: [
			{value: 'Schneider PLC', label: 'Machine Expert Basic'},
			{value: 'PIR + LDR', label: 'Dusk 1 / Night All'},
			{value: 'HMI & SCADA', label: 'Dim → Bright on Pass'},
		],
	},
	moistTrack: {
		id: 'moist-track',
		category: 'RESEARCH · RASPBERRY PI & WEB',
		year: 'Sep 2026 – Present',
		title: 'Moist Track — Corn Monitoring',
		role: 'Web Developer & Raspberry Pi Integration',
		summary:
			'Ongoing corn crop monitoring research powered by a 7-in-1 soil sensor with live Raspberry Pi-to-web dashboard streaming.',
		logo: 'assets/logos/moist-track-icon.png',
		metrics: ['7-in-1 Soil Sensor', 'RPi → Web Link', 'Active Research'],
	},
	solarPump: {
		id: 'windujaya-community',
		category: 'COMMUNITY SERVICE · HKI CONTRIBUTOR',
		year: 'Nov 2026',
		title: 'Smart Solar Water Pump — Windujaya',
		role: 'Technical Builder & Listed HKI Contributor',
		summary:
			'Assembled, wired, and demonstrated the smart solar water pump for Windujaya Village and produced the official HKI registration video.',
		photo: 'assets/gallery/solar-water-pump.jpg',
		logo: 'assets/logos/telkom-univ.png',
		metrics: ['Listed HKI', 'Solar Unit', 'Windujaya Village'],
	},
} as const;

export const TOOLS = [
	{name: 'Arduino', icon: 'assets/apps/arduino.svg', glow: '#00979C'},
	{name: 'Raspberry Pi', icon: 'assets/apps/raspberrypi.svg', glow: '#C51A4A'},
	{name: 'PLC', icon: 'assets/apps/plc.svg', glow: '#2584FF'},
	{name: 'SCADA', icon: 'assets/apps/scada.svg', glow: '#00B4B4'},
	{name: 'HMI', icon: 'assets/apps/hmi.svg', glow: '#3DCD58'},
	{name: 'MATLAB', icon: 'assets/apps/matlab.svg', glow: '#F06E3E'},
	{name: 'Python', icon: 'assets/apps/python.svg', glow: '#3776AB'},
	{name: 'OpenCV', icon: 'assets/apps/opencv.svg', glow: '#128DFF'},
	{name: 'VS Code', icon: 'assets/apps/vscode.svg', glow: '#007ACC'},
	{name: 'Photoshop', icon: 'assets/apps/photoshop.svg', glow: '#31A8FF'},
	{name: 'CapCut', icon: 'assets/apps/capcut.svg', glow: '#E2E8F0'},
	{name: 'Canva', icon: 'assets/apps/canva.svg', glow: '#00C4CC'},
] as const;

export const CORE_SKILLS = [
	'Power Systems',
	'Aircraft Electrical MRO',
	'PLC · SCADA · HMI',
	'PCB Layout',
	'Relay Motor Control',
	'Electrical Panel Audit',
	'Embedded & IoT Systems',
	'Computer Vision (OpenCV)',
] as const;
