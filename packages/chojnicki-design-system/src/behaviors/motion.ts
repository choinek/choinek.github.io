/** Starts `<Motion>` videos, unless the reader asked for reduced motion: then the poster stays until they press play. */
export function init(root: ParentNode = document): void {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const video of root.querySelectorAll<HTMLVideoElement>('video.sg-motion')) {
    video.muted = true;
    // A browser may refuse to autoplay; the controls are still there.
    video.play()?.catch(() => {});
  }
}
