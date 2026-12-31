/** A song that plays on the page itself. */
export interface Song {
  name: string;
  src: string;
  seconds: number;
  // How loud it is from its start to its end, measured, in percent of its loudest part.
  loud: number[];
}

export const WILD_DREAM: Song = {
  name: 'A Wild Dream',
  src: '/media/a-wild-dream.m4a',
  seconds: 228.65,
  loud: [
    37, 44, 43, 50, 65, 66, 69, 69, 70, 68, 71, 71, 74, 77, 79, 81, 81, 80, 81, 81, 85, 89, 91, 89, 91, 90, 92, 94, 95, 96, 97, 96,
    96, 98, 96, 100, 99, 100, 96, 73, 57, 57, 74, 84, 82, 85, 84, 87, 87, 88, 88, 70, 34, 33, 25, 13, 21, 11, 6, 9, 6, 6, 6, 6,
  ],
};

/** 228.65 seconds are 3:48. */
export function clockOf(seconds: number): string {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
