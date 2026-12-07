// The Lantern Keeper of Misty Hollow — inventory: two objects Mara carries,
// the Brass Key and the Oil Lantern. Click a slot (or press 1 / 2) to select
// it, then click a hotspot to use it there.

var LK = window.LK || (window.LK = {});

LK.inventory = (function () {
  let selected = null; // 'key' | 'lantern' | null

  function select(item) {
    if (selected === item) { selected = null; }
    else { selected = item; LK.audio.select(); }
    render();
    return selected;
  }

  function clear() { selected = null; render(); }

  function getSelected() { return selected; }

  function render() {
    for (const [id, def] of Object.entries(LK.DATA.items)) {
      const slot = document.getElementById(def.slot);
      if (!slot) continue;
      slot.classList.toggle('selected', selected === id);
    }
  }

  function bind() {
    for (const [id, def] of Object.entries(LK.DATA.items)) {
      const slot = document.getElementById(def.slot);
      if (slot) slot.addEventListener('click', (e) => { e.stopPropagation(); select(id); });
    }
  }

  return { select, clear, getSelected, render, bind };
})();
