let currentLang = localStorage.getItem('chord_parser_lang') || 'ru';

const I18N = {
  ru: {
    title: 'aChorder — парсер аккордов, ладов и синтезатор',
    helpBtn: '❓ Справка',
    placeholder: 'Например: Dm7 G7 Cmaj7',
    spaceBtn: 'Пробел',
    doneBtn: '✓ Готово',
    semiDown: '−1 пт',
    semiUp: '+1 пт',
    playBtn: '▶ Играть',
    stopBtn: '■ Стоп',
    tempoLabel: 'Темп:',
    waves: {
      epiano: 'Тембр: Rhodes / E-Piano',
      guitar: 'Тембр: Акустическая гитара',
      pad: 'Тембр: Мягкий Pad',
      pluck: 'Тембр: Синт-щипок / Pluck'
    },
    rhythms: {
      block: 'Ритм: Ровный аккорд',
      swing: 'Ритм: Джазовый свинг',
      bossa: 'Ритм: Босса-нова',
      arp: 'Ритм: Арпеджио / Перебор'
    },
    hands: {
      rh: 'Клавиши: Правая рука (ПР)',
      lh: 'Клавиши: Левая рука (ЛР)'
    },
    voicings: {
      full: 'Раскладка: Полная',
      rootless: 'Раскладка: Rootless (без тоники)'
    },
    views: {
      both: 'Вид: Пианино + Гитара',
      piano: 'Вид: Только Пианино',
      guitar: 'Вид: Только Гитара'
    },
    presetPlaceholder: '-- Выбрать готовую прогрессию --',
    presetBuiltIn: 'Встроенные шаблоны',
    presetCustom: 'Мои сохранённые прогрессии',
    presets: {
      'Cm7': 'Одиночный аккорд: Cm7',
      'Dm7 G7 Cmaj7': 'Джаз II–V–I (мажор)',
      'Dm7b5 G7b9 Cm(maj7)': 'Джаз II–V–i (минор)',
      'Dm9 G7#9b13 Cmaj9#11': 'Альтерированный II–V–I',
      'Fmaj7 Em7 Dm7 Cmaj7': 'Нео-соул спуск',
      'Cmaj7 C7/E Fmaj7 Dm7/G': 'Слэш-бас: C7/E, Dm7/G'
    },
    saveBtn: '⭐ Сохранить',
    legendChord: 'Звуки аккорда (клик = звук)',
    legendScale: 'Ноты лада (импровизация)',
    rootOrder: 'Основной вид',
    invSuffix: '-е обращение',
    cardChordBtn: '🎹 Аккорд',
    cardGuitarBtn: '🎸 Гитара',
    cardScaleBtn: '🎵 Гамма',
    scaleLabel: 'Лад:',
    formulaLabel: 'Формула:',
    bassLabel: 'Бас:',
    rhLabel: 'Пальцы ПР (правая):',
    lhLabel: 'Пальцы ЛР (левая):',
    tabLabel: 'Табулатура (6→1 струны):',
    scaleNotesLabel: 'Звукоряд лада:',
    fretTitle: '🎸 Гриф:',
    posLabel: 'Позиция',
    onePosLabel: '1 позиция',
    tabShort: 'Таб:',
    keyTitle: 'Нажмите, чтобы сыграть',
    fretStr: 'Струна',
    fretNum: 'лад',
    promptPresetName: 'Введите название для этой прогрессии (например, «Моя песня»):',
    alertSelectCustom: 'Выберите сначала вашу сохранённую прогрессию из раздела «Мои сохранённые прогрессии».',
    confirmDelete: 'Удалить',
    scales: {
      'Ионийский (натуральный мажор)': 'Ионийский (натуральный мажор)',
      'Лидийский (мажор с #4)': 'Лидийский (мажор с #4)',
      'Миксолидийский (доминантовый)': 'Миксолидийский (доминантовый)',
      'Дорийский (джазовый минор)': 'Дорийский (джазовый минор)',
      'Эолийский (натуральный минор)': 'Эолийский (натуральный минор)',
      'Мелодический минор': 'Мелодический минор',
      'Локрийский (полууменьшённый)': 'Локрийский (полууменьшённый)',
      'Альтерированный лад (Super Locrian)': 'Альтерированный лад (Super Locrian)',
      'Уменьшённый (тон-полутон)': 'Уменьшённый (тон-полутон)'
    },
    helpTitle: 'Как пользоваться aChorder',
    helpClose: '✕ Закрыть',
    helpBody: `
      <h4>0. Главная задача: расшифровка любого аккорда</h4>
      <ul>
        <li><strong>Перевод из букв в ноты:</strong> введите обозначение аккорда (например, <code>Am</code>, <code>F#m7</code> или <code>G7#9</code>), и программа найдёт все его ноты.</li>
        <li><strong>Готовая постановка рук:</strong> подсвечивает нужные клавиши на пианино и лады на 6-струнном гитарном грифе с удобными пальцами.</li>
      </ul>
      <h4>1. Зачем нужны прогрессии и готовые шаблоны</h4>
      <ul>
        <li><strong>Прогрессия</strong> — это цепочка аккордов через пробел (например, <code>Dm7 G7 Cmaj7</code>). Программа показывает, как плавно переходить от аккорда к аккорду без скачков рук.</li>
        <li><strong>Слэш-аккорды (<code>C7/E</code>)</strong> — аккорд слева играется сверху, а нота справа (<code>E</code>) звучит как отдельный бас.</li>
        <li><strong>Кнопки −1 пт / +1 пт</strong> — сдвигают всю песню ниже или выше под ваш голос.</li>
      </ul>
      <h4>2. Умное голосоведение и раскладки</h4>
      <ul>
        <li><strong>Голосоведение</strong> — автоматический подбор обращений для плавного перехода между аккордами.</li>
        <li><strong>Режим Rootless</strong> — убирает бас из аккорда, оставляя джазовые «краски» (удобно при игре с басистом).</li>
        <li><strong>Цифры [1] – [5]</strong> — рекомендуемые пальцы: <strong>1</strong> — большой, <strong>5</strong> — мизинец.</li>
      </ul>
      <h4>3. Цвета, звук и сохранение</h4>
      <ul>
        <li><strong style="color:#60a5fa;">Синие ноты</strong> — звуки аккорда. <strong style="color:#34d399;">Зелёные ноты</strong> — гамма (лад) для импровизации.</li>
        <li><strong>Loop и Ритм-паттерны</strong> — зацикливают проигрывание в стиле ровного аккорда, свинга, босса-новы или перебора.</li>
        <li><strong>⭐ Сохранить</strong> — запоминает ваши прогрессии в память устройства. <strong>💾 MIDI</strong> — скачивает нотный файл для редакторов (MuseScore и др.).</li>
      </ul>`
  },
  en: {
    title: 'aChorder — Any Chord Parser, Scales & Synth',
    helpBtn: '❓ Help',
    placeholder: 'e.g. Dm7 G7 Cmaj7',
    spaceBtn: 'Space',
    doneBtn: '✓ Done',
    semiDown: '−1 st',
    semiUp: '+1 st',
    playBtn: '▶ Play',
    stopBtn: '■ Stop',
    tempoLabel: 'Tempo:',
    waves: {
      epiano: 'Tone: Rhodes / E-Piano',
      guitar: 'Tone: Acoustic Guitar',
      pad: 'Tone: Warm Pad',
      pluck: 'Tone: Synth Pluck'
    },
    rhythms: {
      block: 'Rhythm: Block Chords',
      swing: 'Rhythm: Jazz Swing',
      bossa: 'Rhythm: Bossa Nova',
      arp: 'Rhythm: Arpeggio / Strum'
    },
    hands: {
      rh: 'Keys: Right Hand (RH)',
      lh: 'Keys: Left Hand (LH)'
    },
    voicings: {
      full: 'Voicing: Full',
      rootless: 'Voicing: Rootless'
    },
    views: {
      both: 'View: Piano + Guitar',
      piano: 'View: Piano Only',
      guitar: 'View: Guitar Only'
    },
    presetPlaceholder: '-- Choose a preset progression --',
    presetBuiltIn: 'Built-in Templates',
    presetCustom: 'My Saved Progressions',
    presets: {
      'Cm7': 'Single Chord: Cm7',
      'Dm7 G7 Cmaj7': 'Jazz II–V–I (Major)',
      'Dm7b5 G7b9 Cm(maj7)': 'Jazz II–V–i (Minor)',
      'Dm9 G7#9b13 Cmaj9#11': 'Altered II–V–I',
      'Fmaj7 Em7 Dm7 Cmaj7': 'Neo-Soul Descent',
      'Cmaj7 C7/E Fmaj7 Dm7/G': 'Slash Bass: C7/E, Dm7/G'
    },
    saveBtn: '⭐ Save',
    legendChord: 'Chord tones (click = play)',
    legendScale: 'Scale tones (improvisation)',
    rootOrder: 'Root position',
    invSuffix: ' inv.',
    cardChordBtn: '🎹 Chord',
    cardGuitarBtn: '🎸 Guitar',
    cardScaleBtn: '🎵 Scale',
    scaleLabel: 'Scale:',
    formulaLabel: 'Formula:',
    bassLabel: 'Bass:',
    rhLabel: 'RH Fingering:',
    lhLabel: 'LH Fingering:',
    tabLabel: 'Tab (6→1 strings):',
    scaleNotesLabel: 'Scale notes:',
    fretTitle: '🎸 Fretboard:',
    posLabel: 'Position',
    onePosLabel: '1 position',
    tabShort: 'Tab:',
    keyTitle: 'Click to play',
    fretStr: 'String',
    fretNum: 'fret',
    promptPresetName: 'Enter a name for this progression (e.g., "My Song"):',
    alertSelectCustom: 'Please select a custom progression from "My Saved Progressions" first.',
    confirmDelete: 'Delete',
    scales: {
      'Ионийский (натуральный мажор)': 'Ionian (Major Scale)',
      'Лидийский (мажор с #4)': 'Lydian (#4 Major)',
      'Миксолидийский (доминантовый)': 'Mixolydian (Dominant)',
      'Дорийский (джазовый минор)': 'Dorian (Jazz Minor)',
      'Эолийский (натуральный минор)': 'Aeolian (Natural Minor)',
      'Мелодический минор': 'Melodic Minor',
      'Локрийский (полууменьшённый)': 'Locrian (Half-Diminished)',
      'Альтерированный лад (Super Locrian)': 'Altered Scale (Super Locrian)',
      'Уменьшённый (тон-полутон)': 'Diminished (Whole-Half)'
    },
    helpTitle: 'How to Use aChorder',
    helpClose: '✕ Close',
    helpBody: `
      <h4>0. Core Purpose: Instant Chord Decoder</h4>
      <ul>
        <li><strong>Letters to Notes:</strong> Type any chord symbol (e.g., <code>Am</code>, <code>F#m7</code>, or <code>G7#9</code>) to instantly find all its notes.</li>
        <li><strong>Hand Fingerings:</strong> Highlights keys on the piano and frets on the 6-string guitar with comfortable fingerings.</li>
      </ul>
      <h4>1. Progressions & Templates</h4>
      <ul>
        <li><strong>Progression</strong> — a sequence of chords separated by spaces (e.g., <code>Dm7 G7 Cmaj7</code>). Shows smooth transitions without awkward hand jumps.</li>
        <li><strong>Slash Chords (<code>C7/E</code>)</strong> — plays the chord on top with the specified bass note (<code>E</code>) at the bottom.</li>
        <li><strong>−1 st / +1 st buttons</strong> — transpose the entire progression down or up by semitones.</li>
      </ul>
      <h4>2. Voice Leading & Voicings</h4>
      <ul>
        <li><strong>Voice Leading</strong> — automatically picks chord inversions for minimal finger movement.</li>
        <li><strong>Rootless Mode</strong> — omits the root note, leaving rich jazz extensions (ideal when playing with a bassist).</li>
        <li><strong>Numbers [1] – [5]</strong> — recommended piano fingers: <strong>1</strong> = thumb, <strong>5</strong> = pinky.</li>
      </ul>
      <h4>3. Colors, Audio & Export</h4>
      <ul>
        <li><strong style="color:#60a5fa;">Blue notes</strong> — chord tones. <strong style="color:#34d399;">Green notes</strong> — safe scale notes for soloing.</li>
        <li><strong>Loop & Rhythms</strong> — loops playback using block chords, jazz swing, bossa nova, or arpeggio patterns.</li>
        <li><strong>⭐ Save</strong> — stores custom progressions locally. <strong>💾 MIDI</strong> — downloads a standard MIDI file for DAWs or MuseScore.</li>
      </ul>`
  }
};

function t(key) {
	return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ru[key] || key;
}