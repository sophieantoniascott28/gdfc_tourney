// Teams, fixtures, scoring and league tables. No UI code here.
(function (root) {
  const TEAMS = {
    top: [
      { name: 'MistleHoes', color: '#ead1ec' },
      { name: 'Festive Toones', color: '#a65a2e' },
      { name: 'Merry Earps', color: '#ffff3d' },
      { name: 'Dyke The Halls', color: '#f4b942' },
      { name: 'Harry Candy Kane', color: '#111111' },
      { name: 'Sleigh-a Williamson', color: '#ffffff' }
    ],
    bottom: [
      { name: 'Rudolph Van Nistelrooy', color: '#4caf50' },
      { name: 'The North Goal', color: '#ec6fcf' },
      { name: 'Jingle Balls', color: '#e53324' },
      { name: 'Silent Night, Goalie Night', color: '#5b8fd6' },
      { name: 'Yule Never Walk Alone', color: '#111111' },
      { name: 'Sleigh Diggers', color: '#ffffff' }
    ]
  };

  const GROUPS = [
    { key: 'top', label: 'Top row · Pitches 1–3', pitchBase: 1 },
    { key: 'bottom', label: 'Bottom row · Pitches 4–6', pitchBase: 4 }
  ];

  // Round robin by the circle method: 6 teams -> 5 rounds of 3 games, every pair meets once.
  // Pitches rotate each round so teams don't stay on the same pitch all day.
  function buildFixtures() {
    const list = [];
    for (const g of GROUPS) {
      let rot = [1, 2, 3, 4, 5];
      for (let r = 0; r < 5; r++) {
        const arr = [0, ...rot];
        const pairs = [[arr[0], arr[5]], [arr[1], arr[4]], [arr[2], arr[3]]];
        pairs.forEach(([a, b], i) => {
          if (i === 0 && r % 2 === 1) [a, b] = [b, a];
          list.push({
            id: `${g.key}-R${r + 1}-${i}`,
            group: g.key,
            round: r + 1,
            pitch: g.pitchBase + ((i + r) % 3),
            home: a,
            away: b
          });
        });
        rot = [rot[4], ...rot.slice(0, 4)];
      }
    }
    return list;
  }

  // Result {hg, ag, hp, ap}: goals and penalties (0-2) for home/away.
  // Win 3 / draw 1 / loss 0, plus 1 per penalty scored.
  function pointsFor(r) {
    const draw = r.hg === r.ag;
    const home = (r.hg > r.ag ? 3 : draw ? 1 : 0) + r.hp;
    const away = (r.ag > r.hg ? 3 : draw ? 1 : 0) + r.ap;
    return [home, away];
  }

  // Keep only well-formed results so one bad write can't break the page.
  function sanitise(raw) {
    const out = {};
    const int = (v, max) => Number.isInteger(v) && v >= 0 && v <= max;
    for (const [id, r] of Object.entries(raw || {})) {
      if (r && int(r.hg, 99) && int(r.ag, 99) && int(r.hp, 2) && int(r.ap, 2)) out[id] = r;
    }
    return out;
  }

  // Sorted by points, then goal difference, then goals scored, then name.
  function computeTable(groupKey, fixtures, results) {
    const rows = TEAMS[groupKey].map(team => ({ team, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pens: 0, pts: 0 }));
    for (const m of fixtures) {
      if (m.group !== groupKey) continue;
      const r = results[m.id];
      if (!r) continue;
      const [hPts, aPts] = pointsFor(r);
      const h = rows[m.home], a = rows[m.away];
      h.p++; a.p++;
      h.gf += r.hg; h.ga += r.ag; a.gf += r.ag; a.ga += r.hg;
      h.pens += r.hp; a.pens += r.ap;
      h.pts += hPts; a.pts += aPts;
      if (r.hg > r.ag) { h.w++; a.l++; } else if (r.hg < r.ag) { a.w++; h.l++; } else { h.d++; a.d++; }
    }
    rows.forEach(x => { x.gd = x.gf - x.ga; });
    return rows.sort((x, y) => y.pts - x.pts || y.gd - x.gd || y.gf - x.gf || x.team.name.localeCompare(y.team.name));
  }

  const api = { TEAMS, GROUPS, buildFixtures, pointsFor, sanitise, computeTable };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Tournament = api;
})(this);
