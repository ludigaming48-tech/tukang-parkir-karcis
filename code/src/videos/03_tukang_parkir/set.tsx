// Set: the kampung kit (warung + workshop + road) + a local PosParkir (back wall, roof, side wall + window,
// pos table, dingklik, SETORAN can, HD picture wall, paper ticket) + Bu Ratna's scooter accessories.
// Scooters come from st.cars (kind 'scooter').
import React from 'react';
import * as THREE from 'three';
import {hdCanvas as cv} from '../../engine/look/hdcanvas';
import {lookToon} from '../../engine/look/look';
import type {Tod} from '../../engine/look/look';
import {KampungWorld, Scooter} from '../../engine/kits/spbu/spbu';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
import type {V3} from '../../engine/kits/spbu/spbuData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif', toon = lookToon;
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 20), sph = new THREE.SphereGeometry(1, 16, 12), plane = new THREE.PlaneGeometry(1, 1);

// ---------- painted textures (cached) ----------
const signCache = new Map<string, THREE.Texture>();
const signTex = (text: string, bg = '#241726', fg = '#f2e3c0', w = 512, h = 128) => { const k = [text, bg, fg, w, h].join('|'); if (!signCache.has(k)) {
  const c = cv(w, h), g = c.getContext('2d')!, L = text.split('\n'); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = h * 0.07; g.strokeStyle = fg; g.strokeRect(g.lineWidth, g.lineWidth, w - 2 * g.lineWidth, h - 2 * g.lineWidth);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; let fs = (h * 0.62) / L.length; const fit = () => { g.font = `900 ${fs}px ${FONT}`; return Math.max(...L.map((s) => g.measureText(s).width)); };
  while (fit() > w * 0.86) fs -= 2; L.forEach((s, i) => g.fillText(s, w / 2, h / 2 + (i - (L.length - 1) / 2) * fs * 1.1)); signCache.set(k, tex(c)); } return signCache.get(k)!; };

/** the picture wall: 8 silly ink drawings, one per cell, no text. Logical canvas 2048x1200 (HD: TEX_SCALE 2). */
const wallTex = (() => { let t: THREE.Texture | null = null; return () => { if (t) return t;
  const c = cv(2048, 1200), g = c.getContext('2d')!;
  const CW = 512, CH = 600, BG = ['#f6efdc', '#eef3e2', '#fdf6e0', '#f2e8f5', '#e8f3f8', '#fbeed6', '#eaf6ee', '#fbeae2'];
  const ink = (w = 7) => { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; };
  const circ = (x: number, y: number, r: number, fill: string) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fill; g.fill(); ink(); g.stroke(); };
  const ell = (x: number, y: number, rx: number, ry: number, fill: string, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fillStyle = fill; g.fill(); ink(); g.stroke(); };
  const line = (x0: number, y0: number, x1: number, y1: number) => { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); ink(); g.stroke(); };
  const wheel = (x: number, y: number, r = 62) => { circ(x, y, r, '#f4ead6'); circ(x, y, 12, INK); };
  const draw: ((cx: number, cy: number) => void)[] = [
    (cx, cy) => { circ(cx, cy + 40, 110, '#8a5a32'); circ(cx - 38, cy + 20, 12, INK); circ(cx + 38, cy + 20, 12, INK); // 1 coconut in a yellow helmet
      g.beginPath(); g.arc(cx, cy - 30, 95, Math.PI, 0); g.closePath(); g.fillStyle = '#f2c230'; g.fill(); ink(9); g.stroke(); line(cx - 95, cy - 30, cx + 95, cy - 30); },
    (cx, cy) => { wheel(cx - 95, cy + 90); wheel(cx + 95, cy + 90); line(cx - 95, cy + 90, cx + 95, cy + 90); line(cx, cy + 90, cx + 40, cy - 10); // 2 chicken on a motor
      ell(cx + 10, cy - 60, 85, 65, '#fbf7ee'); circ(cx + 75, cy - 130, 42, '#fbf7ee'); g.beginPath(); g.moveTo(cx + 105, cy - 140); g.lineTo(cx + 125, cy - 118); g.lineTo(cx + 100, cy - 112); g.closePath(); g.fillStyle = '#e8a02a'; g.fill(); ink(); g.stroke();
      g.beginPath(); g.arc(cx + 75, cy - 168, 26, Math.PI, 0); g.fillStyle = '#c8372a'; g.fill(); ink(6); g.stroke(); circ(cx + 88, cy - 132, 7, INK); },
    (cx, cy) => { g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 95, cy - 105); g.quadraticCurveTo(cx + 55, cy - 25, cx - 35, cy + 145); g.lineWidth = 66; g.strokeStyle = INK; g.stroke(); g.lineWidth = 52; g.strokeStyle = '#f2c230'; g.stroke(); // 3 banana in a helmet (thick outlined curve)
      g.beginPath(); g.arc(cx - 75, cy - 125, 78, Math.PI, 0); g.closePath(); g.fillStyle = '#f2c230'; g.fill(); ink(9); g.stroke();
      g.beginPath(); g.moveTo(cx - 95, cy - 105); g.lineTo(cx - 75, cy - 145); g.lineWidth = 12; g.strokeStyle = '#8a5a32'; g.stroke(); },
    (cx, cy) => { g.beginPath(); g.moveTo(cx - 130, cy + 40); g.quadraticCurveTo(cx - 120, cy - 60, cx - 40, cy - 50); g.lineTo(cx + 110, cy - 40); g.quadraticCurveTo(cx + 130, cy + 30, cx + 60, cy + 60); g.quadraticCurveTo(cx - 40, cy + 90, cx - 130, cy + 40); g.closePath(); g.fillStyle = '#3a7fd0'; g.fill(); ink(8); g.stroke(); // 4 flying sandal
      line(cx - 60, cy - 20, cx + 40, cy - 30); for (const [x, y] of [[-170, -40], [-150, 0], [-160, 40]] as const) line(cx + x, cy + y, cx + x + 45, cy + y);
      g.beginPath(); g.moveTo(cx - 90, cy - 60); g.quadraticCurveTo(cx - 140, cy - 140, cx - 60, cy - 130); g.quadraticCurveTo(cx - 100, cy - 80, cx - 90, cy - 60); g.fillStyle = '#fbf7ee'; g.fill(); ink(6); g.stroke(); },
    (cx, cy) => { ell(cx - 10, cy - 40, 105, 62, '#7fc4e8'); g.beginPath(); g.moveTo(cx - 105, cy - 40); g.lineTo(cx - 165, cy - 95); g.lineTo(cx - 165, cy + 15); g.closePath(); g.fillStyle = '#7fc4e8'; g.fill(); ink(8); g.stroke(); circ(cx + 55, cy - 55, 10, INK); // 5 fish on a bicycle
      wheel(cx - 90, cy + 110, 58); wheel(cx + 90, cy + 110, 58); line(cx - 90, cy + 110, cx + 10, cy + 10); line(cx + 90, cy + 110, cx + 10, cy + 10); line(cx - 90, cy + 110, cx + 90, cy + 110); },
    (cx, cy) => { circ(cx, cy - 40, 100, '#e8a02a'); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 55, cy - 110); g.lineTo(cx + s * 95, cy - 175); g.lineTo(cx + s * 105, cy - 95); g.closePath(); g.fillStyle = '#e8a02a'; g.fill(); ink(7); g.stroke(); } // 6 cat with a tie
      circ(cx - 38, cy - 55, 11, INK); circ(cx + 38, cy - 55, 11, INK); g.beginPath(); g.moveTo(cx - 55, cy + 90); g.lineTo(cx + 55, cy + 90); g.lineTo(cx + 18, cy + 190); g.lineTo(cx, cy + 165); g.lineTo(cx - 18, cy + 190); g.closePath(); g.fillStyle = '#c8372a'; g.fill(); ink(7); g.stroke(); },
    (cx, cy) => { circ(cx, cy - 30, 95, '#fbf7ee'); g.beginPath(); g.moveTo(cx + 80, cy - 20); g.lineTo(cx + 150, cy + 5); g.lineTo(cx + 80, cy + 30); g.closePath(); g.fillStyle = '#e8a02a'; g.fill(); ink(7); g.stroke(); // 7 duck with glasses
      circ(cx - 35, cy - 45, 34, 'rgba(255,255,255,.25)'); circ(cx + 35, cy - 45, 34, 'rgba(255,255,255,.25)'); line(cx - 1, cy - 45, cx + 1, cy - 45); circ(cx - 35, cy - 45, 8, INK); circ(cx + 35, cy - 45, 8, INK); },
    (cx, cy) => { ell(cx, cy - 50, 110, 85, '#fbf7ee'); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 60, cy - 110); g.quadraticCurveTo(cx + s * 75, cy - 175, cx + s * 95, cy - 150); g.quadraticCurveTo(cx + s * 80, cy - 105, cx + s * 60, cy - 110); g.fillStyle = '#fbf7ee'; g.fill(); ink(7); g.stroke(); } // 8 cow on a bicycle
      ell(cx, cy + 5, 62, 34, '#f2a0b0'); circ(cx - 22, cy + 0, 9, INK); circ(cx + 22, cy + 0, 9, INK); circ(cx - 38, cy - 65, 10, INK); circ(cx + 38, cy - 65, 10, INK);
      wheel(cx - 90, cy + 130, 55); wheel(cx + 90, cy + 130, 55); line(cx - 90, cy + 130, cx, cy + 40); line(cx + 90, cy + 130, cx, cy + 40); },
  ];
  for (let i = 0; i < 8; i++) { const cx = (i % 4) * CW + CW / 2, cy = Math.floor(i / 4) * CH + CH / 2;
    g.fillStyle = BG[i]; g.fillRect((i % 4) * CW, Math.floor(i / 4) * CH, CW, CH);
    g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect((i % 4) * CW + 14, Math.floor(i / 4) * CH + 14, CW - 28, CH - 28);
    draw[i](cx, cy); }
  t = tex(c); return t; }; })();

// ---------- materials (built once, on first render) ----------
let _M: any; const M = () => (_M ??= (() => { const flat = (c: string, gl = 0) => toon({color: c}, gl), basic = (c: any, o: any = {}) => new THREE.MeshBasicMaterial({color: c, ...o}); return {
  flat, basic, white: flat('#f1ede2'), cream: flat('#e8dcc0'), wood: flat('#8a5a32'), grey: flat('#9aa0a6'), teal: flat('#2a9a8c'), yellow: flat('#f4bc2a'),
  red: flat('#c8372a'), green: flat('#2a9d5c'), blue: flat('#3a7fd0'),
  glass: basic('#a8d4ee', {transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide}),
  lamp: basic(new THREE.Color(1.6, 1.5, 1.2)),
  wall: new THREE.MeshBasicMaterial({map: wallTex()}),
  sign: (t: string, bg?: string, fg?: string, w?: number, h?: number) => new THREE.MeshBasicMaterial({map: signTex(t, bg, fg, w, h)}),
}; })());
const Sign: React.FC<{t: string; bg?: string; fg?: string; p: V3; s: [number, number]; ry?: number; px?: [number, number]}> = ({t, bg, fg, p, s, ry = 0, px}) => <mesh geometry={plane} material={M().sign(t, bg, fg, px?.[0], px?.[1])} position={p} rotation={[0, ry, 0]} scale={[s[0], s[1], 1]} />;
const B: React.FC<{m: any; p: V3; s: V3; r?: V3; shadow?: boolean}> = ({m, p, s, r = [0, 0, 0], shadow = true}) => <mesh geometry={box} material={m} position={p} rotation={r} scale={s} castShadow={shadow} receiveShadow />;
const Cy: React.FC<{m: any; p: V3; s: V3; r?: V3}> = ({m, p, s, r = [0, 0, 0]}) => <mesh geometry={cyl} material={m} position={p} rotation={r} scale={s} castShadow />;
const Sp: React.FC<{m: any; p: V3; s: V3}> = ({m, p, s}) => <mesh geometry={sph} material={m} position={p} scale={s} castShadow />;

/** the parking post: back wall + roof + side wall with a window, pos table, dingklik, SETORAN can, picture wall, paper ticket */
const PosParkir: React.FC = () => { const m = M(); return (<group>
  <B m={m.cream} p={[0, 1.3, 3.2]} s={[4, 2.6, 0.3]} />
  <B m={m.wood} p={[0, 2.75, 3.4]} s={[4.6, 0.15, 1.2]} />
  <B m={m.cream} p={[2.1, 1.3, 3.9]} s={[0.15, 2.6, 1.4]} />
  <mesh geometry={plane} material={m.glass} position={[2.0, 1.6, 3.9]} rotation={[0, -Math.PI / 2, 0]} scale={[0.8, 0.9, 1]} />
  <B m={m.wood} p={[2.0, 2.08, 3.9]} s={[0.06, 0.08, 0.9]} shadow={false} /><B m={m.wood} p={[2.0, 1.12, 3.9]} s={[0.06, 0.08, 0.9]} shadow={false} />
  <mesh geometry={plane} material={m.wall} position={[0, 1.5, 3.4]} scale={[3.4, 2.0, 1]} />
  <B m={m.wood} p={[1.2, 0.38, 4.2]} s={[0.9, 0.72, 0.5]} /><B m={m.wood} p={[1.2, 0.78, 4.2]} s={[1.0, 0.06, 0.6]} />
  <B m={m.wood} p={[-0.5, 0.22, 5.0]} s={[0.6, 0.44, 0.4]} />
  <Cy m={m.grey} p={[1.2, 0.95, 4.2]} s={[0.09, 0.3, 0.09]} />
  <Sign t={'SETORAN\nRp90.000'} bg="#241726" fg="#f2e3c0" p={[1.2, 0.98, 4.31]} s={[0.3, 0.15]} px={[256, 128]} />
  <mesh geometry={plane} material={m.white} position={[0.9, 0.82, 4.2]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.25, 0.12, 1]} />
  {/* Bu Ratna's scooter accessories: yellow helmet + green coconut on her scooter (x 4, z 14.6) */}
  <Sp m={m.yellow} p={[4, 0.95, 14.6]} s={[0.12, 0.12, 0.12]} />
  <Sp m={m.green} p={[4, 1.12, 14.6]} s={[0.09, 0.09, 0.09]} />
</group>); };

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({st}) => (<>
  <KampungWorld warung="TOKO BANGUNAN" bengkel="SUMBER REJEKI" bengkelBg="#6b3a2a" />
  <PosParkir />
  {st.cars.map((c, i) => c.kind === 'scooter' ? <Scooter key={i} c={c} /> : <Car key={i} c={c} />)}
</>);
export const SetAfter: React.FC<P> = () => null;
