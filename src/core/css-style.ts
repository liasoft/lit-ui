import { noChange } from 'lit';
import { Directive, directive, PartType, type AttributePart, type PartInfo } from 'lit/directive.js';
import type { StyleInfo } from 'lit/directives/style-map.js';

const IMPORTANT = ' !important';

/** `maxHeight` → `max-height`, `webkitAppearance` → `-webkit-appearance`; dashed and custom names stay. */
function cssName(name: string): string {
  return name.includes('-')
    ? name
    : name.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, '-$&').toLowerCase();
}

class CssStyleDirective extends Directive {
  private previous = new Set<string>();

  constructor(partInfo: PartInfo) {
    super(partInfo);
    // Text around the binding (even a space) or a second binding makes Lit write the attribute as a string.
    if (
      partInfo.type !== PartType.ATTRIBUTE ||
      partInfo.name !== 'style' ||
      (partInfo.strings?.length ?? 2) > 2 ||
      (partInfo.strings ?? []).some((text) => text !== '')
    ) {
      throw new Error('`cssStyle` must be the only content of a `style` attribute, without text around it.');
    }
  }

  render(_styles: Readonly<StyleInfo>): typeof noChange {
    return noChange;
  }

  override update(part: AttributePart, [styles]: [Readonly<StyleInfo>]): typeof noChange {
    const { style } = part.element as HTMLElement;
    for (const name of this.previous) {
      if (styles[name] == null) {
        style.removeProperty(cssName(name));
        this.previous.delete(name);
      }
    }
    for (const [name, value] of Object.entries(styles)) {
      if (value == null) continue;
      const important = typeof value === 'string' && value.endsWith(IMPORTANT);
      style.setProperty(
        cssName(name),
        important ? String(value).slice(0, -IMPORTANT.length) : String(value),
        important ? 'important' : ''
      );
      this.previous.add(name);
    }
    return noChange;
  }
}

/**
 * Sets inline styles through the CSSOM (`element.style.setProperty`), on the first render as well.
 *
 * Lit's `styleMap` writes its first render as a `style="..."` attribute, which a Content-Security-Policy
 * without `'unsafe-inline'` blocks; CSSOM changes are not affected. Same input as `styleMap`: camelCase,
 * dashed or custom property names, `null`/`undefined` to remove a property, a trailing ` !important`.
 *
 * ```ts
 * html`<div style=${cssStyle({ maxHeight: this.maxHeight })}></div>`
 * ```
 */
export const cssStyle = directive(CssStyleDirective);
