const SHARP = new Array('C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B');
const FLAT  = new Array('C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B');

const DEG_SEMI = {
  '1':0, 'b2':1, '2':2, '#2':3, 'b3':3, '3':4, '4':5, '#4':6,
  'b5':6, '5':7, '#5':8, 'b6':8, '6':9, 'bb7':9, 'b7':10, '7':11,
  'b9':13, '9':14, '#9':15, '11':17, '#11':18, 'b13':20, '13':21
};

const SCALES = {
  'Ионийский (натуральный мажор)': new Array(0, 2, 4, 5, 7, 9, 11),
  'Лидийский (мажор с #4)': new Array(0, 2, 4, 6, 7, 9, 11),
  'Миксолидийский (доминантовый)': new Array(0, 2, 4, 5, 7, 9, 10),
  'Дорийский (джазовый минор)': new Array(0, 2, 3, 5, 7, 9, 10),
  'Эолийский (натуральный минор)': new Array(0, 2, 3, 5, 7, 8, 10),
  'Мелодический минор': new Array(0, 2, 3, 5, 7, 9, 11),
  'Локрийский (полууменьшённый)': new Array(0, 1, 3, 5, 6, 8, 10),
  'Альтерированный лад (Super Locrian)': new Array(0, 1, 3, 4, 6, 8, 10),
  'Уменьшённый (тон-полутон)': new Array(0, 2, 3, 5, 6, 8, 9, 11)
};

function detectScale(degs) {
  const has = d => degs.includes(d);
  if (has('b3') && has('b5') && has('bb7')) return 'Уменьшённый (тон-полутон)';
  if (has('b3') && has('b5') && has('b7')) return 'Локрийский (полууменьшённый)';
  if (has('b3') && has('7')) return 'Мелодический минор';
  if (has('b3') && has('b7')) return has('b13') ? 'Эолийский (натуральный минор)' : 'Дорийский (джазовый минор)';
  if (has('3') && has('7')) return has('#11') ? 'Лидийский (мажор с #4)' : 'Ионийский (натуральный мажор)';
  if (has('3') && has('b7')) {
    if (has('b9') || has('#9') || has('b13') || has('#5') || has('b5')) return 'Альтерированный лад (Super Locrian)';
    return 'Миксолидийский (доминантовый)';
  }
  return has('b3') ? 'Эолийский (натуральный минор)' : 'Ионийский (натуральный мажор)';
}

function parseChord(symbol, voicingMode = 'full') {
  const slashParts = symbol.trim().split('/');
  const mainPart = slashParts[0];
  const bassPart = slashParts[1] ? slashParts[1].trim() : null;

  const m = mainPart.match(/^([A-G][#b]?)(.*)$/);
  if (!m) return null;
  let [_, root, mods] = m;
  const useFlats = root.includes('b') || new Array('F','Dm','Gm','Cm','Fm','Bbm').includes(root);
  const names = useFlats ? FLAT : SHARP;
  const norm = {'Db':'C#','Eb':'D#','Gb':'F#','Ab':'G#','Bb':'A#'};
  const rootIdx = SHARP.indexOf(norm[root] || root);

  let bassIdx = rootIdx;
  let bassNote = names[rootIdx];
  if (bassPart) {
    const bm = bassPart.match(/^([A-G][#b]?)/);
    if (bm) {
      bassIdx = SHARP.indexOf(norm[bm[1]] || bm[1]);
      bassNote = bm[1];
    }
  }

  let degs = new Array('1', '3', '5');
  if (mods.startsWith('dim')) degs = new Array('1', 'b3', 'b5');
  else if (mods.startsWith('aug') || mods.startsWith('+')) degs = new Array('1', '3', '#5');
  else if (mods.startsWith('m') && !mods.startsWith('maj')) degs = new Array('1', 'b3', '5');
  else if (mods.includes('sus2')) degs = new Array('1', '2', '5');
  else if (mods.includes('sus')) degs = new Array('1', '4', '5');

  if (mods.includes('dim7')) degs.push('bb7');
  else if (/maj13|M13/.test(mods)) degs.push('7','9','13');
  else if (/maj11|M11/.test(mods)) degs.push('7','9','11');
  else if (/maj9|M9/.test(mods)) degs.push('7','9');
  else if (/maj7|M7/.test(mods)) degs.push('7');
  else if (mods.includes('13') && !mods.includes('b13')) degs.push('b7','9','13');
  else if (mods.includes('11') && !mods.includes('#11')) degs.push('b7','9','11');
  else if (mods.includes('9') && !/[b#]9|add9/.test(mods)) degs.push('b7','9');
  else if (mods.includes('7')) degs.push('b7');
  else if (mods.includes('6')) degs.push('6');

  if (mods.includes('add9')) degs.push('9');

  const alts = mods.match(/(b5|#5|b9|#9|#11|b13)/g) || new Array();
  alts.forEach(alt => {
    const base = alt.replace(/^[b#]/, '');
    const idx = degs.indexOf(base);
    if (idx !== -1) degs[idx] = alt;
    else degs.push(alt);
  });

  degs = new Array(...new Set(degs));
  let voicingDegs = new Array(...degs);
  if (voicingDegs.length > 4 && voicingDegs.includes('5')) {
    voicingDegs = voicingDegs.filter(d => d !== '5');
  }
  if (voicingMode === 'rootless' && voicingDegs.length >= 4 && voicingDegs.includes('1')) {
    voicingDegs = voicingDegs.filter(d => d !== '1');
  }

  const pitchClasses = voicingDegs.map(d => (rootIdx + DEG_SEMI[d]) % 12);
  const scaleName = detectScale(degs);
  const scaleIntervals = SCALES[scaleName];
  const scalePCs = scaleIntervals.map(iv => (rootIdx + iv) % 12);
  const scaleNotes = scalePCs.map(pc => names[pc]);

  return { symbol, root, rootIdx, bassIdx, bassNote, hasSlash: Boolean(bassPart), names, degs, pitchClasses, scaleName, scaleIntervals, scalePCs, scaleNotes };
}

function optimizeVoicing(chord, prevVoicing) {
  const pcs = chord.pitchClasses;
  let candidates = new Array();
  for (let inv = 0; inv < pcs.length; inv++) {
    const rotated = new Array(...pcs.slice(inv), ...pcs.slice(0, inv));
    for (let baseOctave of new Array(-12, 0)) {
      let voicing = new Array();
      let current = baseOctave + rotated[0];
      voicing.push(current);
      for (let i = 1; i < rotated.length; i++) {
        let next = rotated[i];
        while (next <= current) next += 12;
        voicing.push(next);
        current = next;
      }
      if (voicing[0] >= 0 && voicing[voicing.length - 1] < 24) {
        candidates.push({ voicing, inversion: inv });
      }
    }
  }

  if (candidates.length === 0) {
    const fallback = pcs.map((pc, i) => pc + (i > 2 ? 12 : 0)).sort((a,b) => a - b);
    return { voicing: fallback, inversion: 0 };
  }

  if (!prevVoicing) {
    return candidates.sort((a, b) => Math.abs(a.voicing[0] - 4) - Math.abs(b.voicing[0] - 4))[0];
  }

  let best = candidates[0];
  let minCost = Infinity;
  for (const cand of candidates) {
    let cost = 0;
    const len = Math.min(cand.voicing.length, prevVoicing.length);
    for (let i = 0; i < len; i++) {
      cost += Math.abs(cand.voicing[i] - prevVoicing[i]);
    }
    cost += Math.abs(cand.voicing[cand.voicing.length - 1] - prevVoicing[prevVoicing.length - 1]) * 0.5;
    if (cost < minCost) {
      minCost = cost;
      best = cand;
    }
  }
  return best;
}

function getFingerings(voicing) {
  const span = voicing[voicing.length - 1] - voicing[0];
  if (voicing.length === 3) {
    return {
      rh: span > 9 ? new Array('1', '2', '5') : new Array('1', '3', '5'),
      lh: span > 9 ? new Array('5', '2', '1') : new Array('5', '3', '1')
    };
  }
  if (voicing.length === 4) {
    return {
      rh: span > 10 ? new Array('1', '2', '4', '5') : new Array('1', '2', '3', '5'),
      lh: span > 10 ? new Array('5', '4', '2', '1') : new Array('5', '3', '2', '1')
    };
  }
  const rhAll = new Array('1', '2', '3', '4', '5');
  const lhAll = new Array('5', '4', '3', '2', '1');
  return {
    rh: rhAll.slice(0, voicing.length),
    lh: lhAll.slice(lhAll.length - voicing.length)
  };
}
