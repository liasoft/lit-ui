import { noChange } from 'lit';
import { AsyncDirective } from 'lit/async-directive.js';
import { directive, PartType, type AttributePart, type PartInfo } from 'lit/directive.js';
import type { StyleInfo } from 'lit/directives/style-map.js';

const IMPORTANT = ' !important';

/** `maxHeight` → `max-height`, `webkitAppearance` → `-webkit-appearance`; dashed and custom names stay. */
function cssName(name: string): string {
  return name.includes('-')
    ? name
    : name.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, '-$&').toLowerCase();
}

// An AsyncDirective, because Lit tells only those when a binding stops using them: when the template puts `nothing`
// (or another value) where `cssStyle(...)` was, `disconnected()` takes the properties off again. Lit itself would not,
// since it never committed a value for the attribute.
class CssStyleDirective extends AsyncDirective {
  private previous = new Set<string>();
  private element?: HTMLElement;
  private styles: Readonly<StyleInfo> = {};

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
    this.element = part.element as HTMLElement;
    this.styles = styles;
    // While disconnected, only remember: reconnected() applies them, and a replacement in between leaves no trace.
    if (this.isConnected) this.apply();
    return noChange;
  }

  protected override disconnected(): void {
    const style = this.element?.style;
    if (!style) return;
    for (const name of this.previous) style.removeProperty(cssName(name));
    this.previous.clear();
  }

  protected override reconnected(): void {
    this.apply();
  }

  private apply(): void {
    const style = this.element!.style;
    for (const name of this.previous) {
      if (this.styles[name] == null) {
        style.removeProperty(cssName(name));
        this.previous.delete(name);
      }
    }
    for (const [name, value] of Object.entries(this.styles)) {
      if (value == null) continue;
      const important = typeof value === 'string' && value.endsWith(IMPORTANT);
      style.setProperty(
        cssName(name),
        important ? String(value).slice(0, -IMPORTANT.length) : String(value),
        important ? 'important' : ''
      );
      this.previous.add(name);
    }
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
