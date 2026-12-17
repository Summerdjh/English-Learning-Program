// In the downloadable HTML edition, the local media is embedded by tools/offline.mjs.
export function asset(path) {
  // #ifdef H5
  if (window.yayaMedia) return window.yayaMedia[path]
  // #endif
  return '/static/' + path
}
