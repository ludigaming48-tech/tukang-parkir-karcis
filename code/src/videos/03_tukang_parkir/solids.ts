// Solids for the checkers: the warung + workshop of the kampung kit (no petrol parts) + the new PosParkir.
// Every waiver needs a reason the user accepted.
import {spbuSolids} from '../../engine/kits/spbu/spbuData';
type Box = [number, number, number, number, number, number, string];
const KEEP = ['bldg warung', 'bldg bengkel'];
export const SOLIDS: Box[] = [
  ...spbuSolids().filter((b) => KEEP.includes(b[6])),
  [-2, 2, 0, 2.6, 3.1, 3.5, 'pos wall'],
  [0.7, 1.7, 0, 0.8, 3.9, 4.5, 'pos table'],
  [-0.8, -0.2, 0, 0.45, 4.8, 5.2, 'dingklik'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
