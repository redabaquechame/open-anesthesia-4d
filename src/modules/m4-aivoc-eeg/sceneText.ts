import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

/** Plain DOM text pinned to a 3D point (axis ticks, axis titles, arrow names). Rendered by a CSS2DRenderer. */
export interface SceneText {
  obj: CSS2DObject;
  set(text: string): void;
}

export function makeSceneText(
  text: string,
  opts: {
    color?: string;
    size?: number;
    bold?: boolean;
    /** Horizontal anchor: 'center' (default), 'right' = text ends at the point, 'left' = text starts at the point. */
    align?: 'center' | 'left' | 'right';
    /** Dark pill behind the text for contrast on busy backgrounds. */
    pill?: boolean;
  } = {},
): SceneText {
  const el = document.createElement('div');
  el.style.cssText = [
    `font: ${opts.bold ? 600 : 500} ${opts.size ?? 11}px/1.2 Inter, system-ui, sans-serif`,
    `color: ${opts.color ?? '#cbd5e1'}`,
    'white-space: nowrap',
    'pointer-events: none',
    'text-shadow: 0 1px 2px rgba(0,0,0,0.9)',
    opts.pill ? 'background: rgba(2,6,23,0.78); padding: 1px 5px; border-radius: 4px' : '',
  ]
    .filter(Boolean)
    .join(';');
  el.textContent = text;
  const obj = new CSS2DObject(el);
  if (opts.align === 'right') obj.center.set(1, 0.5);
  else if (opts.align === 'left') obj.center.set(0, 0.5);
  let last = text;
  return {
    obj,
    set(t: string) {
      if (t === last) return;
      last = t;
      el.textContent = t;
    },
  };
}
