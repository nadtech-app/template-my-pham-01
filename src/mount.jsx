import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

// Legacy template scripts query the DOM once, so render synchronously, then load them in order.
const load = (src) => new Promise((ok, fail) => {
  const s = document.createElement('script');
  s.src = src; s.onload = ok; s.onerror = fail;
  document.body.appendChild(s);
});

export function mount(Page) {
  const root = createRoot(document.getElementById('root'));
  flushSync(() => root.render(<Page />));
  const base = import.meta.env.BASE_URL;
  load(`${base}assets/legacy.js`).then(() => load(`${base}assets/site-enhance.js`));
}
