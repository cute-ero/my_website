/** The song that plays right now. The music of the site makes room for it (Sound.svelte). */
export const heard = $state<{ song?: HTMLMediaElement }>({});

export function startSong(player: HTMLMediaElement) {
  heard.song = player;
}

export function endSong(player: HTMLMediaElement) {
  if (heard.song === player) heard.song = undefined;
}
