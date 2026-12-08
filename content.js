// LiveHop – Scroll to Switch LIVEs
// The featured LIVE player on /live (and its category tabs) has up/down arrow
// buttons but ignores the mouse wheel. This script turns wheel input into clicks
// on those arrows, but only while the cursor is over the player itself.
// Individual LIVE rooms (/@user/live) already support the wheel, so they are left alone.

(() => {
  const COOLDOWN_MS = 500; // minimum time between two switches
  const THRESHOLD = 40;    // accumulated wheel delta (px) needed to switch (smooths trackpads)

  let accumulated = 0;
  let lastSwitch = 0;

  const isDiscoverPage = () => location.pathname.startsWith('/live');

  // The arrows: a container with exactly two round buttons, each holding an SVG icon.
  function findArrowColumn() {
    for (const col of document.querySelectorAll('div.flex-col')) {
      const kids = col.children;
      if (
        kids.length === 2 &&
        [...kids].every((k) => k.classList.contains('rounded-full') && k.querySelector(':scope > svg'))
      ) {
        return col;
      }
    }
    return null;
  }

  // The player: the first ancestor of the arrows that is big enough to be the video box.
  function findPlayer(col) {
    for (let el = col.parentElement; el && el !== document.body; el = el.parentElement) {
      const r = el.getBoundingClientRect();
      if (r.width > 400 && r.height > 200) return el;
    }
    return null;
  }

  function isInside(rect, x, y) {
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  }

  // TikTok marks a disabled arrow with cursor-default instead of cursor-pointer.
  const isEnabled = (btn) => btn.classList.contains('cursor-pointer');

  function onWheel(e) {
    if (!isDiscoverPage() || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

    const col = findArrowColumn();
    const player = col && findPlayer(col);
    if (!player || !isInside(player.getBoundingClientRect(), e.clientX, e.clientY)) return;

    // Over the player: the wheel belongs to us, don't scroll the page.
    e.preventDefault();
    e.stopPropagation();

    const delta = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * 800 : e.deltaY;
    // Reset the accumulator if the direction flips.
    if (Math.sign(delta) !== Math.sign(accumulated)) accumulated = 0;
    accumulated += delta;

    const now = Date.now();
    if (Math.abs(accumulated) < THRESHOLD || now - lastSwitch < COOLDOWN_MS) return;

    const btn = col.children[accumulated > 0 ? 1 : 0]; // 0 = up (previous), 1 = down (next)
    accumulated = 0;
    if (!isEnabled(btn)) return;

    lastSwitch = now;
    btn.click();
  }

  // Capture phase + passive:false so we run before TikTok and can cancel page scroll.
  window.addEventListener('wheel', onWheel, { capture: true, passive: false });
})();
