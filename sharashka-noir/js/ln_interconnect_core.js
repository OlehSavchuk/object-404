// INTERCONNECTED ENSEMBLE CORE ENGINE (LOSSLESS BILINGUAL SCENE WEAVER & MEMORY HELPERS)
(function () {
  "use strict";

  const L = (uk, en) => (window.LANG === "uk" ? uk : en);

  /**
   * Losslessly upgrades any static or dynamic scene (merging & retiring any legacy
   * window.STORY_UK[sceneId] index array so line indices can never drift) and weaves
   * dynamic cross-character interaction beats into its lines(st) output.
   */
  window.weaveScene = function (sceneId, splicerFn) {
    const sc = window.STORY_SCENES && window.STORY_SCENES[sceneId];
    if (!sc || typeof splicerFn !== "function") return;

    const ukOv = window.STORY_UK && window.STORY_UK[sceneId];
    let getBaseBeats;

    if (ukOv) {
      const origLines = Array.isArray(sc.lines) ? sc.lines.slice() : sc.lines;
      const ukLines = Array.isArray(ukOv.lines) ? ukOv.lines.slice() : null;

      if (ukOv.chapter !== undefined) {
        const origCh = sc.chapter;
        sc.chapter = (st) =>
          window.LANG === "uk"
            ? ukOv.chapter
            : typeof origCh === "function"
              ? origCh(st)
              : origCh;
      }

      if (ukOv.choicePrompt !== undefined) {
        const origPr = sc.choicePrompt;
        sc.choicePrompt = (st) =>
          window.LANG === "uk"
            ? ukOv.choicePrompt
            : typeof origPr === "function"
              ? origPr(st)
              : origPr;
      }

      if (Array.isArray(ukOv.choices) && sc.choices) {
        const origChoices = sc.choices;
        const ukChoices = ukOv.choices.slice();
        sc.choices = (st) => {
          const raw = typeof origChoices === "function" ? origChoices(st) : origChoices;
          if (!Array.isArray(raw) || window.LANG !== "uk") return raw;
          return raw.map((ch, idx) => {
            const u = ukChoices[idx];
            if (!u) return ch;
            return Object.assign({}, ch, {
              label: u.label || ch.label,
              tag: u.tag !== undefined ? u.tag : ch.tag
            });
          });
        };
      }

      delete window.STORY_UK[sceneId];

      getBaseBeats = (st) => {
        const raw = typeof origLines === "function" ? origLines(st) : origLines;
        if (!Array.isArray(raw)) return [];
        const isUk = window.LANG === "uk";
        return raw.map((beat, idx) => {
          let txt = typeof beat.text === "function" ? beat.text(st) : beat.text;
          if (isUk && ukLines && ukLines[idx] !== undefined) {
            const entry = ukLines[idx];
            if (typeof entry === "string") txt = entry;
            else if (entry && typeof entry.text === "string") txt = entry.text;
          }
          return Object.assign({}, beat, { text: txt });
        });
      };
    } else {
      const prevLines = sc.lines;
      getBaseBeats = (st) => {
        const raw = typeof prevLines === "function" ? prevLines(st) : prevLines;
        return Array.isArray(raw) ? raw.slice() : [];
      };
    }

    sc.lines = (st) => {
      const safeSt = st || { week: 1, affection: {}, resentment: {}, charChapter: {}, flags: {} };
      safeSt.flags = safeSt.flags || {};
      safeSt.affection = safeSt.affection || {};
      safeSt.charChapter = safeSt.charChapter || {};
      const base = getBaseBeats(safeSt);
      return splicerFn(base, safeSt, L);
    };
  };

  /**
   * Helper to splice an array of extra beats cleanly before the last N beats (or at exact index).
   */
  window.spliceBeatsBeforeEnd = function (base, extraBeats, offsetFromEnd) {
    if (!Array.isArray(extraBeats) || extraBeats.length === 0) return base;
    const off = typeof offsetFromEnd === "number" ? offsetFromEnd : 2;
    const idx = Math.max(1, base.length - off);
    const copy = base.slice();
    copy.splice(idx, 0, ...extraBeats);
    return copy;
  };
})();
