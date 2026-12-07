// The Lantern Keeper of Misty Hollow — game data: dialogue, hotspots, items.
// All names, lines and art are original, written for this game.

var LK = window.LK || (window.LK = {});

LK.DATA = {
  title: 'The Lantern Keeper of Misty Hollow',

  // Dialogue lines, keyed by id. speaker: who says it.
  lines: {
    intro: { speaker: 'Mara', text: 'Fog\u2019s rolling in and the lamp\u2019s gone dark. Tonight, the ships need me.' },
    intro2: { speaker: 'Mara', text: 'I carry my brass key and my oil lantern. The lamp room is up in the tower.' },
    doorLocked: { speaker: 'Mara', text: 'Locked tight, as it should be. Good thing I carry the brass key.' },
    doorOpen: { speaker: 'Mara', text: 'The key turns\u2026 the old door swings open. Up the stairs, then.' },
    seagull: { speaker: 'Gull', text: 'Squawk! Squawk!' },
    seagull2: { speaker: 'Mara', text: 'Even the gulls are nervous tonight. The lamp room is up top, past the door.' },
    cottage: { speaker: 'Mara', text: 'Home. Warm light, cold tea. No time for tea tonight \u2014 the fog won\u2019t wait.' },
    mara: { speaker: 'Mara', text: 'Mara, keeper of this light for twelve years. The sea keeps me honest.' },
    lampCold: { speaker: 'Mara', text: 'The great lamp is cold as a stone. My lantern\u2019s flame can wake it.' },
    lampLit: { speaker: 'Mara', text: 'There \u2014 the flame catches! The beam is turning again.' },
    gears: { speaker: 'Mara', text: 'The turning gears, oiled and patient. They have never once let me down.' },
    window: { speaker: 'Mara', text: 'Out there the fog eats the horizon. But the ships will see us now.' },
    wrongKey: { speaker: 'Mara', text: 'That won\u2019t work here. Let me think about what this needs.' },
    win: { speaker: 'Mara', text: 'The light is back. Ships are safe tonight.' },
  },

  // Hotspots per scene. x, y are canvas coordinates; r is the click radius.
  // use: what item (if any) the hotspot needs; action: dialogue id or handler name.
  hotspots: {
    exterior: [
      { id: 'door', label: 'Lighthouse Door', x: 940, y: 512, r: 52,
        needs: 'key', lockedLine: 'doorLocked', openLine: 'doorOpen', after: 'enterTower' },
      { id: 'gull', label: 'Seagull', x: 566, y: 396, r: 40,
        lines: ['seagull', 'seagull2'] },
      { id: 'cottage', label: 'Cottage Window', x: 196, y: 492, r: 48,
        lines: ['cottage'] },
    ],
    interior: [
      { id: 'lamp', label: 'The Great Lamp', x: 640, y: 330, r: 90,
        needs: 'lantern', lockedLine: 'lampCold', openLine: 'lampLit', after: 'lightLamp' },
      { id: 'gears', label: 'Brass Gears', x: 240, y: 420, r: 60,
        lines: ['gears'] },
      { id: 'window', label: 'Round Window', x: 1060, y: 300, r: 64,
        lines: ['window'] },
    ],
  },

  items: {
    key: { name: 'Brass Key', slot: 'slot-key' },
    lantern: { name: 'Oil Lantern', slot: 'slot-lantern' },
  },
};
