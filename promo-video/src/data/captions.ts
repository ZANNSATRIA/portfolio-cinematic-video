export type CaptionLang = 'id' | 'en';
export type AudioMode = 'vo-ready-bed' | 'with-vo' | 'full-music';

export interface CaptionCue {
	scene: number;
	startSec: number;
	endSec: number;
	id: string;
	en: string;
}

/**
 * Time-aligned VO cues across the 6 scenes.
 * Every cue leaves a 0.35–0.45s breath pause before the next scene cut.
 * Word counts: ID = 65 words (69 spoken), EN = 69 words (strictly <= 70–72 words).
 */
export const CAPTION_CUES: CaptionCue[] = [
	{
		scene: 1,
		startSec: 0.35,
		endSec: 3.6,
		id: 'Tenaga andal, otomasi cerdas. Rekayasa sistem tenaga, otomasi industri, dan IoT.',
		en: 'Reliable power, smart automation. Engineering resilient power systems, industrial automation, and IoT.',
	},
	{
		scene: 2,
		startSec: 4.3,
		endSec: 9.55,
		id: 'Saya Muhammad Satria Putra Rismaya, mahasiswa Teknik Elektro Telkom University Purwokerto.',
		en: "I'm Muhammad Satria Putra Rismaya, an Electrical Engineering undergraduate at Telkom University Purwokerto.",
	},
	{
		scene: 3,
		startSec: 10.25,
		endSec: 15.6,
		id: 'Teruji di GMF AeroAsia Boeing 747, Skatek TNI AU, dan audit panel Kominfo.',
		en: 'Field-tested on GMF AeroAsia Boeing 747s, Air Force motor control, and panel audits.',
	},
	{
		scene: 4,
		startSec: 16.3,
		endSec: 21.6,
		id: 'Menghadirkan solusi nyata: Tonara Smart Cane IoT serta otomasi penerangan berbasis PLC.',
		en: 'Powering real builds: the IoT Tonara Smart Cane and Schneider PLC street lighting.',
	},
	{
		scene: 5,
		startSec: 22.25,
		endSec: 25.6,
		id: 'Didukung dua belas software rekayasa, SCADA, dan instrumen ukur presisi.',
		en: 'Backed by twelve engineering tools, SCADA workflows, and precision instrumentation.',
	},
	{
		scene: 6,
		startSec: 26.25,
		endSec: 29.55,
		id: 'Siap berkontribusi. Jelajahi portofolio lengkap saya di muhammadsatria.web.app.',
		en: 'Ready to build. Explore my work at muhammadsatria.web.app.',
	},
];
