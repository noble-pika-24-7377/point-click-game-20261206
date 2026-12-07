// The Lantern Keeper of Misty Hollow — dialogue: a typewriter line box
// at the bottom of the screen. Lines queue up; clicking hurries them.

var LK = window.LK || (window.LK = {});

LK.dialogue = (function () {
  const lineEl = document.getElementById('line');
  const speakerEl = document.getElementById('speaker');
  const nextEl = document.getElementById('next');
  let queue = [];
  let current = null;      // {speaker, text} being typed
  let shown = 0;           // characters shown so far
  let timer = null;
  let onDone = null;

  function show(id, done) {
    const def = LK.DATA.lines[id];
    if (!def) return;
    queue.push({ speaker: def.speaker, text: def.text, done: done || null });
    if (!current) next();
  }

  function next() {
    if (timer) { clearInterval(timer); timer = null; }
    current = queue.shift() || null;
    if (!current) { onDone = null; return; }
    speakerEl.textContent = current.speaker;
    shown = 0;
    lineEl.textContent = '';
    nextEl.textContent = '…';
    timer = setInterval(() => {
      shown += 2;
      lineEl.textContent = current.text.slice(0, shown);
      if (shown >= current.text.length) finish();
    }, 24);
    onDone = current.done;
  }

  function finish() {
    if (timer) { clearInterval(timer); timer = null; }
    if (!current) return;
    lineEl.textContent = current.text;
    nextEl.textContent = queue.length ? 'more ▸' : 'click ▸';
    const done = onDone;
    onDone = null;
    current = null;
    if (done) done();
  }

  // Clicking the dialogue bar: finish the line, or move to the next queued line.
  function advance() {
    if (current) { finish(); return; }
    if (queue.length) next();
  }

  function busy() { return !!current || queue.length > 0; }

  return { show, advance, busy };
})();
