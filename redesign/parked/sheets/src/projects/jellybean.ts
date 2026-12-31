// The first song made fully in Jello. LOUDNESS is measured from the recording, one number
// for each of 96 equal parts of it, where 100 is the loudest part.
export const SONG = { name: 'jellybean', src: '/media/jellybean.m4a', seconds: 266 };

export const LOUDNESS = [
  34, 36, 27, 34, 28, 28, 30, 32, 37, 28, 36, 34, 37, 35, 34, 36, 37, 41, 44, 40, 48, 40, 50, 44, 49, 54, 57, 89, 71, 73,
  74, 74, 74, 78, 79, 72, 79, 80, 63, 36, 33, 36, 37, 39, 51, 39, 44, 35, 57, 58, 64, 65, 78, 86, 82, 87, 87, 99, 87, 77,
  92, 83, 100, 91, 90, 94, 90, 86, 77, 82, 100, 91, 64, 28, 45, 45, 34, 33, 41, 25, 34, 54, 38, 36, 30, 36, 27, 29, 26,
  31, 37, 32, 34, 30, 13, 4,
];

export function clock(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = String(Math.floor(seconds % 60)).padStart(2, '0');
  return `${minutes}:${rest}`;
}
