// Camera for "Karcis di Kepala": family B, tight cuts, 24 shots; push-in lands on the story noun; arc only in two-shots; no whip.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {kaleng: [[1.2, 0.85, 4.2], 0.14], dinding: [[0, 1.5, 3.4], 1.0], meja: [[1.2, 0.85, 4.2], 0.3], helm: [[4, 0.95, 14.6], 0.12], kelapa: [[-1.275, 2.0, 3.4], 0.3]};   // dinding radius 1.0 (= half the wall height): radius 0.5 framed only ~2 cells in the WS reveal, the brief wants all 8 pictures readable
export const TAKES: Take[] = [
  {name: 'hook', why: 'Sarto at his post, low MS push, open palm on "karcis"', keys: [K(R.hook, 'pk_sarto', 'MS', -15, 3, 40, {push: 1.06})]},
  {name: 'hook2', why: 'WS pull-back over the row of parked motors', keys: [K(R.hook2, 'prop:helm', 'WS', -10, 6, 44, {push: 1.04})]},
  {name: 'sarto', why: 'MS on Sarto, short arc feel via push', keys: [K(R.sarto, 'pk_sarto', 'MS', 10, 4, 40, {push: 1.05})]},
  {name: 'sarto2', why: 'WS sweep over motors and pos table, then ECU on the empty table at "kertas"', keys: [
    K(R.sarto2, 'prop:meja', 'WS', 0, 5, 42, {push: 1.04}),
    K(T('sarto2', 'kertas'), 'prop:meja', 'ECU', 0, 20, 34, {push: 1.06, ecu: true})]},
  {name: 'complain', why: 'close on the angry customer', keys: [K(R.complain, 'pk_pelanggan', 'MCU', -15, 3, 38, {push: 1.05})]},
  {name: 'complain2', why: 'two-shot customer vs Sarto, arc onto his shrug at "Nggak"', keys: [
    K(R.complain2, ['pk_pelanggan', 'pk_sarto'], 'MS', 10, 4, 42, {push: 1.05}),
    K(T('complain2', 'Nggak'), 'pk_sarto', 'MS', -15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.05})]},
  {name: 'boss', why: 'suspicious owner in front of the shop, MS push', keys: [K(R.boss, 'pk_pemilik', 'MS', -10, 4, 40, {push: 1.06})]},
  {name: 'boss2', why: 'ECU insert: the setoran can (his "pocket")', keys: [K(R.boss2, 'prop:kaleng', 'ECU', 0, 48, 34, {push: 1.08, ecu: true})]},
  {name: 'count', why: 'CU hands counting the setoran', keys: [K(R.count, 'pk_pemilik', 'CU', -10, 3, 38, {push: 1.06})]},
  {name: 'count2', why: 'ECU insert: the can label "Rp90.000"', keys: [K(R.count2, 'prop:kaleng', 'ECU', 0, 48, 34, {push: 1.08, ecu: true})]},
  {name: 'pas', why: 'MCU on the owner, quick short push on "Pas."', keys: [K(R.pas, 'pk_pemilik', 'MCU', 10, 3, 38, {push: 1.08})]},
  {name: 'test', why: 'two-shot owner whispers the order to Rudi', keys: [K(R.test, ['pk_pemilik', 'pk_rudi'], 'MS', 0, 5, 42, {push: 1.05})]},
  {name: 'test2', why: 'low WS following Rudi toward Bu Ratna\'s motor', keys: [K(R.test2, 'pk_rudi', 'WS', -30, 6, 44, {push: 1.04})]},
  {name: 'stop', why: 'CU Sarto blocks him, then CU Rudi at "menahannya"', keys: [
    K(R.stop, 'pk_sarto', 'CU', 0, 3, 38, {push: 1.04, sx: 0.06}),
    K(T('stop', 'menahannya'), 'pk_rudi', 'CU', 10, 3, 38, {push: 1.06})]},
  {name: 'stop2', why: 'two-shot Sarto + Rudi, then insert CU Bu Ratna in the doorway at "Dia"', keys: [
    K(R.stop2, ['pk_sarto', 'pk_rudi'], 'MS', -20, 5, 42, {push: 1.05}),
    K(T('stop2', 'Dia'), 'pk_ratna', 'CU', 0, 3, 38, {push: 1.06})]},
  {name: 'confused', why: 'CU on the baffled owner', keys: [K(R.confused, 'pk_pemilik', 'CU', -10, 3, 38, {push: 1.06})]},
  {name: 'confused2', why: 'ECU pan over the empty pos table: no notes anywhere', keys: [K(R.confused2, 'prop:meja', 'ECU', 0, 30, 34, {push: 1.05, ecu: true})]},
  {name: 'wall', why: 'MS owner points at the wall, surprised', keys: [K(R.wall, 'pk_pemilik', 'MS', -10, 4, 40, {push: 1.06})]},
  {name: 'wall2', why: 'WS pull-back reveal of the whole picture wall', keys: [K(R.wall2, 'prop:dinding', 'WS', 0, 5, 42, {push: 1.04})]},
  {name: 'draw', why: 'ECU the coconut picture, then two-shot wall and Bu Ratna at "Satu"', keys: [
    K(R.draw, 'prop:kelapa', 'ECU', 0, 10, 34, {push: 1.06, ecu: true}),
    K(T('draw', 'Satu'), ['prop:dinding', 'pk_ratna'], 'MS', 0, 4, 40, {push: 1.05})]},
  {name: 'explain', why: 'MS Sarto taps his temple, then CU on "menghafal"', keys: [
    K(R.explain, 'pk_sarto', 'MS', -10, 4, 40, {push: 1.05}),
    K(T('explain', 'menghafal'), 'pk_sarto', 'CU', 0, 3, 38, {push: 1.06})]},
  {name: 'ask', why: 'MS owner happy beside his own motor', keys: [K(R.ask, 'pk_pemilik', 'MS', -10, 4, 40, {push: 1.05})]},
  {name: 'ask2', why: 'ECU his open hands asking for a ticket', keys: [K(R.ask2, 'arms:pk_pemilik', 'ECU', 0, 10, 34, {push: 1.06, ecu: true})]},
  {name: 'end', why: 'same frame as the hook, MCU to CU push on "Karcisnya"', keys: [
    K(R.end, 'pk_sarto', 'MCU', -10, 3, 38, {push: 1.06}),
    K(T('end', 'Karcisnya'), 'pk_sarto', 'CU', 0, 3, 38, {push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
