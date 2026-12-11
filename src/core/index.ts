/**
 * The kit's core without registering a single element: base classes, shared
 * types, utilities and the colour-scheme helpers (`initTheme()`).
 *
 * Import it from `@liasoft/lit-ui/core` together with the component families
 * you use (`@liasoft/lit-ui/components/layout`, ...) to keep a bundle to those
 * families; the root entry registers all of them.
 */

export * from './base-element.js';
export * from './data-element.js';
export * from './types.js';
export * from './utils.js';
export * from './theme.js';
export * from './css-style.js';
