import type { Locale } from './types';

export const LOCALES: Locale[] = ['en', 'es'];

const STRINGS = {
  'app.title': { en: 'Nachess', es: 'Nachess' },
  'app.tagline': { en: 'Learn chess openings, line by line', es: 'Aprendé aperturas de ajedrez, línea por línea' },

  'nav.openings': { en: 'Openings', es: 'Aperturas' },
  'nav.explore': { en: 'Explore', es: 'Explorar' },
  'nav.train': { en: 'Train', es: 'Entrenar' },

  'filter.search': { en: 'Search openings or variations…', es: 'Buscar aperturas o variantes…' },
  'filter.empty': { en: 'No openings match your search.', es: 'Ninguna apertura coincide con la búsqueda.' },

  'side.white': { en: 'White', es: 'Blancas' },
  'side.black': { en: 'Black', es: 'Negras' },
  'side.forWhite': { en: 'For White', es: 'Para blancas' },
  'side.forBlack': { en: 'For Black', es: 'Para negras' },
  'side.toMove': { en: '{side} to move', es: 'Juegan {side}' },

  'opening.lines': { en: '{count} lines', es: '{count} líneas' },
  'opening.back': { en: '← All openings', es: '← Todas las aperturas' },
  'opening.study': { en: 'Study', es: 'Estudiar' },
  'opening.practice': { en: 'Practice', es: 'Practicar' },
  'opening.explore': { en: 'Open in explorer', es: 'Abrir en el explorador' },
  'opening.notFound': { en: 'Opening not found.', es: 'Apertura no encontrada.' },
  'opening.selectLine': { en: 'Select a line to study it on the board.', es: 'Elegí una línea para estudiarla en el tablero.' },

  'controls.start': { en: 'Start', es: 'Inicio' },
  'controls.prev': { en: 'Previous', es: 'Anterior' },
  'controls.next': { en: 'Next', es: 'Siguiente' },
  'controls.end': { en: 'End', es: 'Final' },
  'controls.undo': { en: 'Undo', es: 'Deshacer' },
  'controls.reset': { en: 'Reset', es: 'Reiniciar' },
  'controls.flip': { en: 'Flip board', es: 'Girar tablero' },

  'explore.title': { en: 'Explorer', es: 'Explorador' },
  'explore.intro': {
    en: 'Play moves on the board (for both sides) and see which opening and line you are in.',
    es: 'Mové las piezas (de ambos bandos) y descubrí en qué apertura y línea estás.',
  },
  'explore.startPosition': { en: 'Starting position — make a move!', es: 'Posición inicial — ¡hacé una jugada!' },
  'explore.unknown': { en: 'Unknown opening', es: 'Apertura desconocida' },
  'explore.outOfBook': { en: 'Out of book since move {move}', es: 'Fuera de teoría desde la jugada {move}' },
  'explore.inBook': { en: 'In book', es: 'En teoría' },
  'explore.bookMoves': { en: 'Book moves', es: 'Jugadas de teoría' },
  'explore.noBookMoves': { en: 'No more book moves in our repertoire.', es: 'No hay más jugadas de teoría en nuestro repertorio.' },
  'explore.linesHere': { en: 'Lines through this position', es: 'Líneas que pasan por esta posición' },
  'explore.moves': { en: 'Moves', es: 'Jugadas' },

  'train.title': { en: 'Training', es: 'Entrenamiento' },
  'train.mode': { en: 'Mode', es: 'Modo' },
  'train.mode.replicate': { en: 'Replicate a line', es: 'Replicar una línea' },
  'train.mode.replicate.desc': {
    en: 'Play your side’s moves of a line; the computer answers with the book reply.',
    es: 'Jugá las jugadas de tu bando en una línea; la computadora responde con la jugada de teoría.',
  },
  'train.mode.guess': { en: 'Guess the next move', es: 'Adiviná la próxima jugada' },
  'train.mode.guess.desc': {
    en: 'You get a position from an opening line. Find the book move.',
    es: 'Recibís una posición de una línea de apertura. Encontrá la jugada de teoría.',
  },
  'train.opening': { en: 'Opening', es: 'Apertura' },
  'train.anyOpening': { en: 'Any opening', es: 'Cualquier apertura' },
  'train.line': { en: 'Line', es: 'Línea' },
  'train.randomLine': { en: 'Random line', es: 'Línea al azar' },
  'train.side': { en: 'Your side', es: 'Tu bando' },
  'train.side.auto': { en: 'Opening’s side', es: 'Según la apertura' },
  'train.side.any': { en: 'Both', es: 'Ambos' },
  'train.depth': { en: 'Up to move', es: 'Hasta la jugada' },
  'train.depth.full': { en: 'Full line', es: 'Línea completa' },
  'train.start': { en: 'Start', es: 'Comenzar' },
  'train.setup': { en: 'Change settings', es: 'Cambiar configuración' },
  'train.youPlay': { en: 'You play {side}', es: 'Jugás con {side}' },
  'train.yourMove': { en: 'Your move', es: 'Tu jugada' },
  'train.hint': { en: 'Hint', es: 'Pista' },
  'train.showAnswer': { en: 'Show answer', es: 'Ver respuesta' },
  'train.hintText': { en: 'Move the piece on {square}.', es: 'Mové la pieza de {square}.' },
  'train.answerText': { en: 'The book move is {move}.', es: 'La jugada de teoría es {move}.' },
  'train.correct': { en: 'Correct!', es: '¡Correcto!' },
  'train.wrong': { en: '{move} is not the move. Try again.', es: '{move} no es la jugada. Probá de nuevo.' },
  'train.bookElsewhere': {
    en: '{move} is also theory ({name}), but not in this line. Try again.',
    es: '{move} también es teoría ({name}), pero no en esta línea. Probá de nuevo.',
  },
  'train.lineDone': { en: 'Line completed!', es: '¡Línea completada!' },
  'train.lineDoneStats': {
    en: '{moves} moves played with {mistakes} mistakes.',
    es: '{moves} jugadas con {mistakes} errores.',
  },
  'train.again': { en: 'Repeat line', es: 'Repetir línea' },
  'train.nextLine': { en: 'Another line', es: 'Otra línea' },
  'train.nextPuzzle': { en: 'Next position', es: 'Siguiente posición' },
  'train.findMove': { en: 'Find the next move in this line', es: 'Encontrá la próxima jugada de esta línea' },
  'train.score': { en: 'Score', es: 'Puntaje' },
  'train.streak': { en: 'Streak', es: 'Racha' },
  'train.mistakes': { en: 'Mistakes', es: 'Errores' },
  'train.progress': { en: 'Move {current} of {total}', es: 'Jugada {current} de {total}' },
  'train.noLines': { en: 'No lines match these settings.', es: 'Ninguna línea coincide con esta configuración.' },
  'train.computerThinking': { en: 'Opponent is replying…', es: 'El rival está respondiendo…' },

  'home.subtitle': {
    en: 'Choose how you want to practice today.',
    es: 'Elegí cómo querés practicar hoy.',
  },
  'home.stats': { en: '{openings} openings · {lines} variations', es: '{openings} aperturas · {lines} variantes' },
  'home.study.title': { en: 'Study openings', es: 'Estudiar aperturas' },
  'home.study.desc': {
    en: 'Browse the catalog and step through every variation, move by move, with the ideas behind it.',
    es: 'Recorré el catálogo y cada variante jugada por jugada, con las ideas detrás.',
  },
  'home.study.cta': { en: 'Browse catalog', es: 'Ver catálogo' },
  'home.explore.title': { en: 'Explore freely', es: 'Explorar libremente' },
  'home.explore.desc': {
    en: 'Play any moves on the board and discover which opening and variation you are in.',
    es: 'Mové libremente en el tablero y descubrí en qué apertura y variante estás.',
  },
  'home.explore.cta': { en: 'Open explorer', es: 'Abrir explorador' },
  'home.replicate.title': { en: 'Replicate lines', es: 'Replicar líneas' },
  'home.replicate.desc': {
    en: 'Play a variation from memory up to the move you choose. The opponent answers by the book.',
    es: 'Jugá una variante de memoria hasta la jugada que elijas. El rival responde según la teoría.',
  },
  'home.replicate.cta': { en: 'Start replicating', es: 'Empezar a replicar' },
  'home.guess.title': { en: 'Guess the move', es: 'Adiviná la jugada' },
  'home.guess.desc': {
    en: 'Get a position from an opening and find the next book move. Build your streak!',
    es: 'Recibí una posición de una apertura y encontrá la próxima jugada de teoría. ¡Armá tu racha!',
  },
  'home.guess.cta': { en: 'Start guessing', es: 'Empezar a adivinar' },
  'home.learn': { en: 'Learn', es: 'Aprender' },
  'home.practice': { en: 'Practice', es: 'Practicar' },

  'catalog.title': { en: 'Opening catalog', es: 'Catálogo de aperturas' },
  'catalog.white': { en: 'White openings', es: 'Aperturas con blancas' },
  'catalog.black': { en: 'Black defenses', es: 'Defensas con negras' },
  'catalog.white.desc': {
    en: 'Openings you choose with White, from the first move.',
    es: 'Aperturas que elegís con blancas desde la primera jugada.',
  },
  'catalog.black.desc': {
    en: 'How to answer White’s first move when you play Black.',
    es: 'Cómo responder a la primera jugada blanca cuando jugás con negras.',
  },
  'catalog.white.e4': { en: '1.e4 openings', es: 'Aperturas con 1.e4' },
  'catalog.white.d4': { en: '1.d4 openings', es: 'Aperturas con 1.d4' },
  'catalog.white.flank': { en: 'Flank openings', es: 'Aperturas de flanco' },
  'catalog.black.e4': { en: 'Against 1.e4', es: 'Contra 1.e4' },
  'catalog.black.d4': { en: 'Against 1.d4', es: 'Contra 1.d4' },
  'catalog.black.flank': { en: 'Against other first moves', es: 'Contra otras primeras jugadas' },

  'lang.label': { en: 'Language', es: 'Idioma' },
} as const satisfies Record<string, Record<Locale, string>>;

export type StringKey = keyof typeof STRINGS;

export function translate(locale: Locale, key: StringKey, params?: Record<string, string | number>): string {
  let text: string = STRINGS[key][locale];
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.split(`{${name}}`).join(String(value));
    }
  }
  return text;
}

const SPANISH_PIECES: Record<string, string> = { K: 'R', Q: 'D', R: 'T', B: 'A', N: 'C' };

/** Localizes piece letters in SAN (Spanish: R, D, T, A, C). */
export function localizeSan(san: string, locale: Locale): string {
  if (locale === 'en') return san;
  return san.replace(/[KQRBN]/g, (p) => SPANISH_PIECES[p]);
}
