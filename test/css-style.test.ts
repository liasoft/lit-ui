import { html, nothing, render } from 'lit';
import { describe, expect, it } from 'vitest';
import { cssStyle } from '../src/core/css-style.js';

/** Renders `<div style=...>` into a fresh host and returns the div. */
function host() {
  const container = document.createElement('div');
  document.body.append(container);
  const draw = (value: unknown) => {
    render(html`<div style=${value}></div>`, container);
    return container.querySelector('div')!;
  };
  return draw;
}

describe('cssStyle', () => {
  it('sets camelCase, dashed and custom properties from the first render', () => {
    // happy-dom reflects CSSOM changes into the attribute itself, so the absence of a written style attribute is
    // checked in a real browser by the consumers' CSP runs, not here.
    const div = host()(cssStyle({ maxHeight: '10rem', 'margin-top': '1px', '--lia-gutter': '2ch' }));
    expect(div.style.getPropertyValue('max-height')).toBe('10rem');
    expect(div.style.getPropertyValue('margin-top')).toBe('1px');
    expect(div.style.getPropertyValue('--lia-gutter')).toBe('2ch');
  });

  it('removes a property that is no longer given, and keeps !important', () => {
    const draw = host();
    draw(cssStyle({ width: '5px', height: '6px !important' }));
    const div = draw(cssStyle({ height: '7px !important' }));
    expect(div.style.getPropertyValue('width')).toBe('');
    expect(div.style.getPropertyValue('height')).toBe('7px');
    expect(div.style.getPropertyPriority('height')).toBe('important');
  });

  it('takes its styles off when the binding switches to nothing, and puts them back when it returns', () => {
    const draw = host();
    draw(cssStyle({ width: '5px' }));
    let div = draw(nothing);
    expect(div.style.getPropertyValue('width')).toBe('');
    div = draw(cssStyle({ width: '8px' }));
    expect(div.style.getPropertyValue('width')).toBe('8px');
  });

  it('refuses text around the binding, which would make Lit write the attribute', () => {
    const container = document.createElement('div');
    expect(() => render(html`<div style=" ${cssStyle({ width: '1px' })}"></div>`, container)).toThrow(/only content/);
  });
});

describe('cssStyle while disconnected', () => {
  it('leaves nothing behind when replaced by nothing while the tree is disconnected', () => {
    const container = document.createElement('div');
    document.body.append(container);
    const draw = (value: unknown) => render(html`<div style=${value}></div>`, container);
    const root = draw(cssStyle({ display: 'none' }));
    root.setConnected(false);
    draw(cssStyle({ display: 'none' }));
    draw(nothing);
    root.setConnected(true);
    expect(container.querySelector('div')!.style.getPropertyValue('display')).toBe('');
  });

  it('applies the styles given while disconnected once the tree reconnects', () => {
    const container = document.createElement('div');
    document.body.append(container);
    const draw = (value: unknown) => render(html`<div style=${value}></div>`, container);
    const root = draw(cssStyle({ width: '5px' }));
    root.setConnected(false);
    draw(cssStyle({ width: '9px' }));
    expect(container.querySelector('div')!.style.getPropertyValue('width')).toBe('');
    root.setConnected(true);
    expect(container.querySelector('div')!.style.getPropertyValue('width')).toBe('9px');
  });
});
