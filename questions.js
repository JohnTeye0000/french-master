/* French question bank: turns the rows in q_a.js, q_b.js and q_c.js into the objects the game expects.
   Row = [topic, difficulty 1-5, stem, correct, [wrong...], explanation, source]. Options are shuffled at play time (x:1). */
window.FR_TOPICS = [
  /* only the parts on my list */
  ["examsim", "Au restaurant worksheet (my parts)"], ["pasco", "PASCO past paper (FC181 / FC182)"],
  ["art", "Articles: le la l' les un une des"], ["de", "Le / la / du / de la / de l' / des / de"], ["partitif", "Du / de la / des / de (partitive)"],
  ["colours", "Colours"], ["body", "Body parts"], ["conj", "Être, avoir, aller, pouvoir… forms & sounds"], ["aller", "Aller: vont, vais, allons…"],
  ["sva", "Subject-verb agreement"], ["dine", "Dining & restaurant"], ["time", "Telling the time"], ["reading", "Reading passages (Vrai / Faux)"],
  ["prep", "Prepositions of place"], ["nation", "Nationalities"], ["jobs", "Occupations (masc / fem)"],
];
window.FR_MY_PARTS = ["1.2", "3.2", "7.1", "12.1", "12.2", "12.3", "13.1"];
(function () {
  const seen = new Set(), out = [];
  (window.FR_ROWS || []).forEach(r => {
    const [t, d, stem, c, wrong, e, s] = r;
    const key = stem + "|" + c; if (seen.has(key)) return; seen.add(key);
    const w = []; (wrong || []).forEach(x => { if (x !== c && !w.includes(x)) w.push(x); });
    if (w.length < 2) return;
    const n = out.length + 1;
    const id = "F" + String(n).padStart(4, "0"), nb = (window.FR_NOTE_BY_KEY || {})[key]; if (nb) { window.FR_NOTES = window.FR_NOTES || {}; window.FR_NOTES[id] = nb; }
    out.push({ id, t, d, y: "m", b: [["t", stem]], o: [c].concat(w.slice(0, 4)), a: 0, e: e || "", p: "d", n: "", s: s || "", x: 1 });
  });
  const keep = new Set(window.FR_TOPICS.map(x => x[0]));
  window.FR_QUESTIONS = out.filter(q => {
    if (!keep.has(q.t)) return false;
    if (q.t !== "examsim") return true;
    const m = /^Ex\. (\d+\.\d+)/.exec(q.b[0][1]); return !m || window.FR_MY_PARTS.includes(m[1]);
  });
})();
