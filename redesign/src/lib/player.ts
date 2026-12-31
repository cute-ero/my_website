/** Plays it, also when the last try could not reach the file. */
export async function play(player: HTMLMediaElement) {
  if (player.error) player.load();
  try {
    await player.play();
  } catch {
    // Pressed again before it came, or it cannot be reached. The browser still counts the second as playing.
    if (player.error) player.pause();
  }
}

export function toggle(player: HTMLMediaElement) {
  if (player.paused) play(player);
  else player.pause();
}
