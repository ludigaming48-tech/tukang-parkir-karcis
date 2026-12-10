// "Karcis di Kepala": golden-hour kampung street, one light shaft from the pos window onto the picture wall.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const LAMPS: [number, number, number][] = [];   // no practical lamps; the pos is lit by the low golden sun only
export const SHAFTS: [number, number][] = [[0, 4]];    // one shaft from the pos window onto the picture wall
