import type { PlaceId } from '../places';
import { AISLE } from './walk';
import type { Point } from './walk';

// Every place he has sat, seen from above, on one floor.
export const FLOOR = { width: 710, height: 556 };

// `facing` is in degrees. Zero looks up the page, 90 looks right.
export interface Seat extends Point {
  facing: number;
}

export interface Box extends Point {
  width: number;
  height: number;
}

export interface Desk {
  id: PlaceId;
  // The part of the floor that can be pressed.
  box: Box;
  tops: Box[];
  // Where he sits, how he gets there from the aisle, and everybody else.
  his: Seat;
  wayIn: Point[];
  others: Seat[];
}

const BLACKBOARD = { x: 0, y: 0, width: 236, height: 12 };
const CLASS_TOPS = [48, 140].flatMap((y) => [0, 86, 172].map((x) => ({ x, y, width: 64, height: 26 })));
const CLASS_SEATS = CLASS_TOPS.map((top) => ({ x: top.x + 32, y: top.y + 50, facing: 0 }));
const HIS_CLASS_SEAT = 4;

// Since September 2026: one chair, three desks around it. He only has to turn.
const SHARED_SEAT = { x: 560, y: 424 };
const SHARED_WAY_IN = [{ x: AISLE, y: 590 }, { x: 560, y: 590 }, SHARED_SEAT];

export const DESKS: Desk[] = [
  {
    id: 'school',
    box: { x: 0, y: 0, width: 236, height: 206 },
    tops: [BLACKBOARD, ...CLASS_TOPS],
    his: CLASS_SEATS[HIS_CLASS_SEAT],
    wayIn: [{ x: AISLE, y: 250 }, { x: 118, y: 250 }, CLASS_SEATS[HIS_CLASS_SEAT]],
    others: CLASS_SEATS.filter((_, index) => index !== HIS_CLASS_SEAT),
  },
  {
    id: 'blinkadz',
    box: { x: 0, y: 432, width: 210, height: 124 },
    tops: [{ x: 0, y: 432, width: 210, height: 74 }],
    his: { x: 146, y: 532, facing: 0 },
    wayIn: [{ x: AISLE, y: 532 }, { x: 146, y: 532 }],
    others: [{ x: 60, y: 532, facing: 0 }],
  },
  {
    id: 'anchorate',
    box: { x: 360, y: 0, width: 350, height: 204 },
    tops: [{ x: 410, y: 48, width: 300, height: 108 }],
    his: { x: 384, y: 102, facing: 90 },
    wayIn: [{ x: AISLE, y: 102 }, { x: 384, y: 102 }],
    others: [
      { x: 470, y: 22, facing: 180 },
      { x: 560, y: 22, facing: 180 },
      { x: 650, y: 22, facing: 180 },
      { x: 470, y: 182, facing: 0 },
      { x: 560, y: 182, facing: 0 },
      { x: 650, y: 182, facing: 0 },
    ],
  },
  {
    id: 'pde',
    box: { x: 450, y: 300, width: 220, height: 88 },
    tops: [{ x: 450, y: 300, width: 220, height: 88 }],
    his: { ...SHARED_SEAT, facing: 0 },
    wayIn: SHARED_WAY_IN,
    others: [],
  },
  {
    id: 'freelance',
    box: { x: 430, y: 398, width: 88, height: 158 },
    tops: [{ x: 430, y: 398, width: 88, height: 158 }],
    his: { ...SHARED_SEAT, facing: -90 },
    wayIn: SHARED_WAY_IN,
    others: [],
  },
  {
    id: 'anthology',
    box: { x: 602, y: 398, width: 88, height: 158 },
    tops: [{ x: 602, y: 398, width: 88, height: 158 }],
    his: { ...SHARED_SEAT, facing: 90 },
    wayIn: SHARED_WAY_IN,
    others: [],
  },
];

export function deskOf(id: PlaceId) {
  return DESKS.find((desk) => desk.id === id) ?? DESKS[0];
}
