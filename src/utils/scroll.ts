/**
 * Perilaku scroll untuk navigasi: bergulir halus, kecuali pengguna meminta gerakan dikurangi
 * (prefers-reduced-motion), maka langsung lompat ke tujuan.
 */
export function scrollBehavior(): ScrollBehavior {
  const reduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return reduced ? 'auto' : 'smooth';
}
