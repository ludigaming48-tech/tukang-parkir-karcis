// "Karcis di Kepala" (fiction): who / what is where per frame (old frame = real frame, identity timeline).
// Pos parkir: wall x -2..2 z 3.1..3.5, meja x 0.7..1.7 z 3.9..4.5, dingklik x -0.8..-0.2 z 4.8..5.2.
// People stand CLEAR of those boxes (LOGIC PS uses a 0.16 m margin): Sarto stands just BEHIND the dingklik
// (z 5.45) because the rig has no sit pose and standing on the stool would fail the logic gate.
import {TOTAL, shotAt, ease, type V3} from '../../engine/core/clock';
import {autoGaze, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SCOOTER} from '../../engine/kits/spbu/spbuData';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

/** a scooter standing still */
const park = (p: V3, ry: number, col: string, box?: string, fuel = 0.7): CarP => ({p, ry, col, box, fuel, kind: 'scooter', hl: SCOOTER.hl, hw: SCOOTER.hw});
/** the row of 10 parked scooters, z 14.6; index 7 (x 4) is Bu Ratna's, colour #e8a02a (helm kuning + kelapa on it, see set.tsx) */
const SCOOT_X = [-8, -6.3, -4.6, -2.9, -1.2, 0.5, 2.2, 4, 5.7, 7.4];   // even ~1.7 m gaps (a 1.2 m gap would leave the scooters bumper-to-bumper)
const SCOOT_C = ['#c8432a', '#3a7fd0', '#2a9a8c', '#f2c230', '#7a3aa8', '#e0507a', '#2f6f73', '#e8a02a', '#5a7a3a', '#b8402a'];
const row = (): CarP[] => SCOOT_X.map((x, i) => park([x, 0, 14.6], Math.PI, SCOOT_C[i]));
const SARTO: V3 = [-0.5, 0, 5.45];   // at his post, just behind the dingklik (no sit pose in the rig)

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = row(), Mt: MeterP[] = [];
  switch (s.name) {
    case 'hook': P.push({who: 'pk_sarto', p: SARTO, ...seq(lf, [[0, 'idle', 'smug'], [30, 'shrug', 'smug']]), gaze: 'cam'}); break;
    case 'hook2': break;   // only the row of motors, no people
    case 'sarto': P.push({who: 'pk_sarto', p: SARTO, act: 'idle', expr: 'neutral', gaze: 'cam'}); break;
    case 'sarto2': break;   // motors + pos table, no people
    case 'complain': P.push({who: 'pk_pelanggan', p: [0.6, 0, 5.8], act: 'point', expr: 'angry', talk: true}); break;
    case 'complain2': P.push({who: 'pk_pelanggan', p: [0.6, 0, 5.8], act: 'point', expr: 'angry', talk: true}, {who: 'pk_sarto', p: SARTO, ...seq(lf, [[0, 'idle', 'smug'], [25, 'shrug', 'smug']])}); break;
    case 'boss': P.push({who: 'pk_pemilik', p: [-1.8, 0, 5.2], act: 'cross', expr: 'smirk'}); break;
    case 'boss2': P.push({who: 'pk_sarto', p: SARTO, act: 'idle', expr: 'neutral'}); break;   // camera is on the kaleng (ECU); Sarto idles far behind
    case 'count': P.push({who: 'pk_pemilik', p: [0.2, 0, 4.6], act: 'talk', expr: 'neutral', talk: true}); break;
    case 'count2': break;   // ECU kaleng, no people
    case 'pas': P.push({who: 'pk_pemilik', p: [0.2, 0, 4.6], act: 'idle', expr: 'surprised'}); break;
    case 'test': P.push({who: 'pk_pemilik', p: [-1.8, 0, 5.2], act: 'point', expr: 'smirk'}, {who: 'pk_rudi', p: [0.8, 0, 5.4], act: 'point', expr: 'smirk'}); break;
    case 'test2': { const u = ease(lf / 70); P.push({who: 'pk_rudi', p: [1 + 3 * u, 0, 7 + 4.4 * u], act: 'walk', expr: 'smirk'}); break; }   // walks toward Bu Ratna's motor (x 4, z 14.6); Sarto intercepts him 3 m short of it
    case 'stop': P.push({who: 'pk_sarto', p: [3.0, 0, 10.8], act: 'push', expr: 'angry'}, {who: 'pk_rudi', p: [4, 0, 11.4], act: 'idle', expr: 'surprised'}); break;
    case 'stop2': P.push({who: 'pk_sarto', p: [3.0, 0, 10.8], act: 'point', expr: 'angry'}, {who: 'pk_rudi', p: [4, 0, 11.4], act: 'idle', expr: 'worried'}, {who: 'pk_ratna', p: [-1.5, 0, 4.0], act: 'idle', expr: 'happy'}); break;
    case 'confused': P.push({who: 'pk_pemilik', p: [-1.8, 0, 5.2], act: 'think', expr: 'worried'}); break;
    case 'confused2': break;   // empty pos table, no people
    case 'wall': P.push({who: 'pk_pemilik', p: [-1.2, 0, 5.2], act: 'point', expr: 'surprised'}); break;
    case 'wall2': break;   // the picture wall alone
    case 'draw': { const u = ease(lf / 90); P.push({who: 'pk_ratna', p: [-1.5 + 1.8 * u, 0, 4.0], act: 'walk', expr: 'happy'}); break; }   // Ratna walks out in front of the wall toward her motor
    case 'explain': P.push({who: 'pk_sarto', p: SARTO, ...seq(lf, [[0, 'point', 'smug'], [40, 'idle', 'smug']]), gaze: 'cam'}); break;
    case 'ask': P.push({who: 'pk_pemilik', p: [-2.9, 0, 15.4], act: 'idle', expr: 'happy'}); break;   // beside his own motor (scooter x -2.9), on the far side of the row so the camera is not behind a scooter
    case 'ask2': P.push({who: 'pk_pemilik', p: [-2.9, 0, 15.4], act: 'present', expr: 'happy'}); break;
    case 'end': P.push({who: 'pk_sarto', p: SARTO, ...seq(lf, [[0, 'idle', 'proud'], [40, 'present', 'proud']]), gaze: 'cam'}); break;   // same frame as hook
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
