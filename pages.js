// Scrolling past the top or bottom of a page opens the page before or after it, in menu order.
// Loaded in the head so the slide direction is set before the first paint.
const QUIET = 250; // ms without wheel events that ends one scroll gesture
const PUSH = 100;  // wheel distance, about one notch of a mouse wheel
const SWIPE = 80;  // finger distance in px

const arrived = sessionStorage.getItem('slide');
sessionStorage.removeItem('slide');
if (arrived) document.documentElement.dataset.slide = arrived;

// Momentum left over from the previous page counts as the same gesture, so it cannot skip a page.
let direction = { down: 1, up: -1 }[arrived] || 0;
let last = performance.now();
let armed = false;
let push = 0;
let leaving = false;
let touch = null;

function atEdge(dir) {
  return dir > 0
    ? innerHeight + scrollY >= document.documentElement.scrollHeight - 2
    : scrollY <= 0;
}

function go(dir) {
  const links = [...document.querySelectorAll('header nav a[href$=".html"]')];
  const pages = ['index.html', ...links.map(a => a.href)];
  const here = links.findIndex(a => a.hasAttribute('aria-current')) + 1;
  const typed = [...document.querySelectorAll('form[action] :is(input, textarea)')].some(field => field.value);
  const target = pages[here + dir];
  if (!target || typed || leaving) return;
  leaving = true;
  sessionStorage.setItem('slide', dir > 0 ? 'down' : 'up');
  location.href = target;
}

const busy = e => document.querySelector('dialog[open]') || e.target.closest?.('textarea');

addEventListener('wheel', e => {
  const dir = Math.sign(e.deltaY);
  if (!dir || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || busy(e)) return;
  const now = performance.now();
  if (now - last > QUIET || dir !== direction) {
    direction = dir;
    armed = atEdge(dir);
    push = 0;
  }
  last = now;
  push += Math.abs(e.deltaY);
  if (armed && push >= PUSH) go(dir);
}, { passive: true });

addEventListener('touchstart', e => {
  const zoomed = visualViewport.scale > 1.01;
  touch = e.touches.length > 1 || zoomed || busy(e)
    ? null
    : { x: e.touches[0].clientX, y: e.touches[0].clientY, top: atEdge(-1), bottom: atEdge(1) };
}, { passive: true });

addEventListener('touchend', e => {
  if (!touch) return;
  const dx = touch.x - e.changedTouches[0].clientX;
  const dy = touch.y - e.changedTouches[0].clientY;
  if (Math.abs(dy) > SWIPE && Math.abs(dy) > Math.abs(dx) * 1.5 && (dy > 0 ? touch.bottom : touch.top)) go(Math.sign(dy));
  touch = null;
});

// Coming back up lands at the end of the previous page, as it would on one long page.
addEventListener('DOMContentLoaded', () => {
  if (arrived === 'up') scrollTo(0, document.documentElement.scrollHeight);
});

// The Back button can restore this page exactly as it was left.
addEventListener('pageshow', e => {
  if (!e.persisted) return;
  leaving = false;
  armed = false;
  sessionStorage.removeItem('slide');
  delete document.documentElement.dataset.slide;
});
