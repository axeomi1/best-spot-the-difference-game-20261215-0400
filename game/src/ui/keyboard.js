// Keyboard play: arrow-key cursor on the left panel, Enter to guess.
export function attachKeyboard(handlers) {
  const cursor = { side: 'left', x: 298, y: 300, active: false };
  window.addEventListener('keydown', (ev) => {
    const step = ev.shiftKey ? 42 : 18;
    if (ev.key.startsWith('Arrow')) {
      cursor.active = true;
      if (ev.key === 'ArrowLeft') cursor.x -= step;
      if (ev.key === 'ArrowRight') cursor.x += step;
      if (ev.key === 'ArrowUp') cursor.y -= step;
      if (ev.key === 'ArrowDown') cursor.y += step;
      cursor.x = Math.max(10, Math.min(586, cursor.x));
      cursor.y = Math.max(10, Math.min(590, cursor.y));
      ev.preventDefault();
    } else if (ev.key === 'Enter' || ev.key === ' ') {
      if (cursor.active) handlers.guess(cursor.x, cursor.y, cursor.side);
      ev.preventDefault();
    } else if (ev.key === 'Tab') {
      cursor.side = cursor.side === 'left' ? 'right' : 'left';
      cursor.active = true;
      ev.preventDefault();
    } else if (ev.key === 'h' || ev.key === 'H') handlers.hint();
    else if (ev.key === 'm' || ev.key === 'M') handlers.mute();
    else if (ev.key === 'Escape') handlers.menu();
  });
  return cursor;
}
