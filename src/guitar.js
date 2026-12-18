const GUITAR_TUNING = new Array(40, 45, 50, 55, 59, 64); // E2, A2, D3, G3, B3, E4
let guitarShapeIndices = {};

function findGuitarVoicings(chord) {
  const targetPCs = chord.pitchClasses;
  let allShapes = new Array();
  const zones = new Array(
    new Array(0, 4),
    new Array(3, 6),
    new Array(5, 8),
    new Array(7, 10),
    new Array(9, 12)
  );

  zones.forEach(([minF, maxF]) => {
    for (let bassStr = 0; bassStr <= 2; bassStr++) {
      const s0PC = GUITAR_TUNING[bassStr] % 12;
      let bassFret = -1;
      for (let f = minF; f <= maxF; f++) {
        if ((s0PC + f) % 12 === chord.bassIdx) { bassFret = f; break; }
      }
      if (bassFret === -1) continue;

      let frets = new Array(-1, -1, -1, -1, -1, -1);
      frets[bassStr] = bassFret;
      let usedPCs = new Set(new Array(chord.bassIdx));

      for (let s = bassStr + 1; s < 6; s++) {
        const sPC = GUITAR_TUNING[s] % 12;
        let bestF = -1;
        let bestScore = -999;

        for (let f = minF; f <= maxF; f++) {
          if (minF > 0 && f === 0) continue;
          const pc = (sPC + f) % 12;
          if (targetPCs.includes(pc)) {
            const isNew = !usedPCs.has(pc) ? 10 : 0;
            const dist = -Math.abs(f - bassFret);
            if (isNew + dist > bestScore) {
              bestScore = isNew + dist;
              bestF = f;
            }
          }
        }
        if (bestF !== -1) {
          frets[s] = bestF;
          usedPCs.add((sPC + bestF) % 12);
        }
      }

      let hasGap = false;
      for (let s = bassStr + 1; s < 5; s++) {
        if (frets[s] === -1 && frets[s + 1] !== -1) hasGap = true;
      }
      if (hasGap || usedPCs.size < Math.min(3, targetPCs.length)) continue;

      const key = frets.join(',');
      if (!allShapes.some(item => item.frets.join(',') === key)) {
        const active = frets.filter(f => f > 0);
        const avg = active.length ? active.reduce((a, b) => a + b, 0) / active.length : 0;
        allShapes.push({ frets, avg });
      }
    }
  });

  if (allShapes.length === 0) return new Array(new Array(-1, -1, -1, -1, -1, -1));
  allShapes.sort((a, b) => a.avg - b.avg);
  return allShapes.map(item => item.frets);
}

function changeGuitarShape(cardIdx, delta, total) {
  const current = guitarShapeIndices[cardIdx] || 0;
  guitarShapeIndices[cardIdx] = (current + delta + total) % total;
  render();
}
